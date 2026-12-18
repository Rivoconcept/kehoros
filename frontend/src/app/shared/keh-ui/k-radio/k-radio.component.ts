import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-radio',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RadioButtonModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-radio.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-radio.component.scss',
})
export class KRadioComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }
}