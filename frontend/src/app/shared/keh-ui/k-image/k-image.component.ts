import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-image',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FileUploadModule,
  ],
  templateUrl: './k-image.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-image.component.scss',
})
export class KImageComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  previews: string[] = [];

  get isMultiple(): boolean {
    return Boolean(this.Question?.multipleFiles);
  }

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }

  onImageSelect(event: FileSelectEvent): void {
    const files = event.currentFiles ? Array.from(event.currentFiles) : [];

    this.previews = [];

    for (const file of files) {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.previews.push(reader.result);
        }
      };

      reader.readAsDataURL(file);
    }

    this.control.setValue(files);
    this.control.markAsDirty();
    this.control.markAsTouched();
  }
}