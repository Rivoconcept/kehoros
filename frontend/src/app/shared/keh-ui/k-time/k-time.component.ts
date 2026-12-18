import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { Question } from '../../../features/forms/models/question.model';
import { FieldContainerComponent } from '../core/field-container/field-container.component';

@Component({
  selector: 'app-k-time',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DatePickerModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-time.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-time.component.scss',
})
export class KTimeComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isDisabled(): boolean {
    return Boolean(this.control?.disabled);
  }
}