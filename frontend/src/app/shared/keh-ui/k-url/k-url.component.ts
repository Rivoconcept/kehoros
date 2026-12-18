import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { Question } from '../../../features/forms/models/question.model';
import { FieldContainerComponent } from '../core/field-container/field-container.component';

@Component({
  selector: 'app-k-url',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-url.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-url.component.scss',
})
export class KUrlComponent {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;
}