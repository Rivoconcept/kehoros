import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ColorPickerChangeEvent, ColorPickerModule } from 'primeng/colorpicker';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { Question } from 'src/app/features/forms/models/question.model';
import { FieldErrorsComponent } from '../core/field-errors/field-errors.component';

@Component({
  selector: 'app-k-color',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
    ColorPickerModule,
    FieldErrorsComponent,
  ],
  templateUrl: './k-color.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-color.component.scss',
})
export class KColorComponent implements OnInit {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  colorValue = '#000000';

  ngOnInit(): void {
    this.colorValue =
      this.control.value ??
      this.Question.defaultValue ??
      '#000000';

    if (!this.control.value) {
      this.control.setValue(this.colorValue, {
        emitEvent: false,
      });
    }
  }

  onColorChange(event: ColorPickerChangeEvent): void {
    this.colorValue = String(event.value ?? '#000000');
    this.updateValue();
  }

  updateText(value: string): void {
    this.colorValue = value;
    this.updateValue();
  }

  updateValue(): void {
    this.control.setValue(this.colorValue);
    this.control.markAsDirty();
  }
}