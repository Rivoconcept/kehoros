import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Question } from '../../../features/forms/models/question.model';
import { FieldContainerComponent } from '../core/field-container/field-container.component';

@Component({
  selector: 'app-k-text',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-text.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-text.component.scss',
})
export class KTextComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;
}