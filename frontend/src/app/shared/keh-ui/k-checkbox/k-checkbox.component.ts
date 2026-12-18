import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CheckboxChangeEvent, CheckboxModule } from 'primeng/checkbox';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-checkbox',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CheckboxModule,
  ],
  templateUrl: './k-checkbox.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-checkbox.component.scss',
})
export class KCheckboxComponent implements OnInit {
  @Input()
  Question!: Question;

  @Input()
  control!: FormControl;

  ngOnInit(): void {
    if (!this.control) {
      this.control = new FormControl(
        this.Question?.defaultValue ?? []
      );
    }
  }

  get values(): string[] {
    return this.control?.value ?? [];
  }

  toggle(value: string, checked: boolean): void {
    let current = [...this.values];

    if (checked) {
      if (!current.includes(value)) {
        current.push(value);
      }
    } else {
      current = current.filter((v) => v !== value);
    }

    this.control.setValue(current);
    this.control.markAsDirty();
    this.control.markAsTouched();

    if (this.Question) {
      this.Question.defaultValue = current;
    }
  }

  onCheckboxChange(value: string, event: CheckboxChangeEvent): void {
    this.toggle(value, Boolean(event.checked));
  }

  isChecked(value: string): boolean {
    return this.values.includes(value);
  }
}