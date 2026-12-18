import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-datetime',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    DatePickerModule,
  ],
  templateUrl: './k-datetime.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-datetime.component.scss',
})
export class KDatetimeComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isRequired(): boolean {
    return Boolean(this.Question?.required);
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
      return 'Date and time is required';
    }

    if (this.control.hasError('min')) {
      return 'Date and time is too old';
    }

    if (this.control.hasError('max')) {
      return 'Date and time is too recent';
    }

    return 'Invalid date and time';
  }
}