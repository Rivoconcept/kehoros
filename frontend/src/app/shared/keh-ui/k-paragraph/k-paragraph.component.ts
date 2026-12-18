import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-paragraph',
  imports: [CommonModule],
  templateUrl: './k-paragraph.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-paragraph.component.scss',
})
export class KParagraphComponent {
  @Input({ required: true })
  Question!: Question;
}