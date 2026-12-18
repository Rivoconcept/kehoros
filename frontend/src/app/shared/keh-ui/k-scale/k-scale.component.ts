import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SliderModule } from 'primeng/slider';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-scale',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SliderModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-scale.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-scale.component.scss',
})
export class KScaleComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get min(): number {
    return this.Question.minScale ?? 1;
  }

  get max(): number {
    return this.Question.maxScale ?? 10;
  }

  get step(): number {
    return this.Question.step ?? 1;
  }

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }
}