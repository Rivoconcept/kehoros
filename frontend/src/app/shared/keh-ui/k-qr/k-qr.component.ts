import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-qr',
  imports: [CommonModule],
  templateUrl: './k-qr.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-qr.component.scss',
})
export class KQrComponent {
  @Input({ required: true })
  Question!: Question;

  get value(): string {
    return this.Question?.defaultValue ?? '';
  }
}