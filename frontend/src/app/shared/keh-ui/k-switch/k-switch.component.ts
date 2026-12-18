import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-switch',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToggleSwitchModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-switch.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-switch.component.scss',
})
export class KSwitchComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  get isDisabled(): boolean {
    return Boolean(this.Question?.readOnly) || Boolean(this.control?.disabled);
  }
}