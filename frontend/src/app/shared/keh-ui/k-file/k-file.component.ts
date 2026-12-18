import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-file',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FileUploadModule,
  ],
  templateUrl: './k-file.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-file.component.scss',
})
export class KFileComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get files(): File[] {
    return this.control?.value ?? [];
  }

  get acceptTypes(): string | undefined {
    const types = this.Question?.acceptedFileTypes;
    return Array.isArray(types) && types.length > 0 ? types.join(',') : undefined;
  }

  get isMultiple(): boolean {
    return Boolean(this.Question?.multipleFiles);
  }

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }

  onFileSelect(event: FileSelectEvent): void {
    const selectedFiles = event.currentFiles ? Array.from(event.currentFiles) : [];

    this.control.setValue(selectedFiles);
    this.control.markAsDirty();
    this.control.markAsTouched();
  }

  removeFile(file: File): void {
    const updatedFiles = this.files.filter((f) => f !== file);

    this.control.setValue(updatedFiles);
    this.control.markAsDirty();
    this.control.markAsTouched();
  }
}
