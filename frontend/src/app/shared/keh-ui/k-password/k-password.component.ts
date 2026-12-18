import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputPasswordModule } from 'primeng/inputpassword';
import { Question } from 'src/app/features/forms/models/question.model';

@Component({
  selector: 'app-k-password',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputPasswordModule,
    ButtonModule,
  ],
  templateUrl: './k-password.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-password.component.scss',
})
export class KPasswordComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  hidePassword = true;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isDisabled(): boolean {
    return this.isReadOnly || Boolean(this.control?.disabled);
  }

  togglePassword(): void {
    this.hidePassword = !this.hidePassword;
  }

  get errorMessage(): string | null {
    if (
      !this.control ||
      !this.control.touched ||
      this.control.valid
    ) {
      return null;
    }

    if (this.control.hasError('required')) {
      return 'Password is required';
    }

    if (this.control.hasError('minlength')) {
      return `Minimum ${this.Question.minLength} characters`;
    }

    if (this.control.hasError('maxlength')) {
      return `Maximum ${this.Question.maxLength} characters`;
    }

    if (this.control.hasError('pattern')) {
      return (
        this.Question.errorMessage ??
        'Invalid password format'
      );
    }

    return 'Invalid password';
  }
}