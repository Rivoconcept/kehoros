import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-email',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
  ],
  templateUrl: './k-email.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-email.component.scss',
})
export class KEmailComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get errorMessage(): string | null {
    if (
      !this.control ||
      this.control.valid ||
      !(
        this.control.touched ||
        this.control.dirty
      )
    ) {
      return null;
    }

    if (this.control.hasError('required')) {
      return 'Email is required.';
    }

    if (this.control.hasError('email')) {
      return this.Question.errorMessage
        ?? 'Invalid email address.';
    }

    return 'Invalid email.';
  }
}