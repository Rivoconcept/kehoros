import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-rating',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RatingModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-rating.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-rating.component.scss',
})
export class KRatingComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get maxRating(): number {
    return this.Question?.maxScale ?? 5;
  }

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isDisabled(): boolean {
    return Boolean(this.control?.disabled);
  }
}