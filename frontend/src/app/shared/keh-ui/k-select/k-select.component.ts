import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { Question } from '../../../features/forms/models/question.model';
import { FieldContainerComponent } from '../core/field-container/field-container.component';

@Component({
  selector: 'app-k-select',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SelectModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-select.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-select.component.scss',
})
export class KSelectComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }
}