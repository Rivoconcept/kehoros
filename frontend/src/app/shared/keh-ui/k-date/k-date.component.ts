import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { Question } from 'src/app/features/forms/models/question.model';
import { FieldErrorsComponent } from '../core/field-errors/field-errors.component';

@Component({
  selector: 'app-k-date',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    DatePickerModule,
    FieldErrorsComponent,
  ],
  templateUrl: './k-date.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-date.component.scss',
})
export class KDateComponent {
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

  get minDate(): Date | null {
    return this.Question?.minDate ? new Date(this.Question.minDate) : null;
  }

  get maxDate(): Date | null {
    return this.Question?.maxDate ? new Date(this.Question.maxDate) : null;
  }
}