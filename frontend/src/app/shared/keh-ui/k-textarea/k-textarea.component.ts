import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { Question } from '../../../features/forms/models/question.model';
import { FieldContainerComponent } from '../core/field-container/field-container.component';

@Component({
  selector: 'app-k-textarea',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextareaModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-textarea.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-textarea.component.scss',
})
export class KTextareaComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;
}