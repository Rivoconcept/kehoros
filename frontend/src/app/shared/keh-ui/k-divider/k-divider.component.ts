import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { DividerModule } from 'primeng/divider';
import { Question } from 'src/app/features/forms/models/question.model';

@Component({
  selector: 'app-k-divider',
  imports: [
    CommonModule,
    DividerModule,
  ],
  templateUrl: './k-divider.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-divider.component.scss',
})
export class KDividerComponent {
  @Input({ required: true })
  Question!: Question;

  /**
   * Présent uniquement pour uniformiser
   * l'API des composants keh-ui.
   * Divider n'utilise pas de FormControl.
   */
  @Input()
  control?: FormControl;

  get color(): string | null {
    return this.Question?.color ?? null;
  }

  get width(): string {
    return this.Question?.width ?? '100%';
  }

  get cssClass(): string {
    return this.Question?.cssClass ?? '';
  }

  get style(): string {
    return this.Question?.labelStyle ?? '';
  }
}