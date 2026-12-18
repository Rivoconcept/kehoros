import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderModule } from 'primeng/slider';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-range',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SliderModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-range.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-range.component.scss',
})
export class KRangeComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get min(): number {
    return this.Question.rangeMin ?? 0;
  }

  get max(): number {
    return this.Question.rangeMax ?? 100;
  }

  get step(): number {
    return this.Question.rangeStep ?? 1;
  }

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }
}