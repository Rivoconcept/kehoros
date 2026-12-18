import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputNumberModule } from 'primeng/inputnumber';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-number',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputNumberModule,
  ],
  templateUrl: './k-number.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-number.component.scss',
})
export class KNumberComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get minValue(): number | null {
    return this.Question?.minValue ?? null;
  }

  get maxValue(): number | null {
    return this.Question?.maxValue ?? null;
  }

  get errorMessage(): string | null {
    if (
      !this.control ||
      this.control.valid ||
      !this.control.touched
    ) {
      return null;
    }

    if (this.control.hasError('required')) {
      return 'This field is required.';
    }

    if (this.control.hasError('min')) {
      return `Minimum value: ${this.Question.minValue}`;
    }

    if (this.control.hasError('max')) {
      return `Maximum value: ${this.Question.maxValue}`;
    }

    return 'Invalid number.';
  }
}