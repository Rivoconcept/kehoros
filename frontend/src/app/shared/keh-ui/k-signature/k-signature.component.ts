import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  ViewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { FieldContainerComponent } from '../core/field-container/field-container.component';
import { Question } from '../../../features/forms/models/question.model';

@Component({
  selector: 'app-k-signature',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    FieldContainerComponent,
  ],
  templateUrl: './k-signature.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-signature.component.scss',
})
export class KSignatureComponent implements AfterViewInit {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  @ViewChild('canvas')
  canvas!: ElementRef<HTMLCanvasElement>;

  drawing = false;
  context!: CanvasRenderingContext2D;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isDisabled(): boolean {
    return this.isReadOnly || Boolean(this.control?.disabled);
  }

  ngAfterViewInit(): void {
    const canvas = this.canvas.nativeElement;
    this.context = canvas.getContext('2d')!;
    this.context.lineWidth = 2;
    this.context.lineCap = 'round';
  }

  startDrawing(event: MouseEvent): void {
    if (this.isDisabled) {
      return;
    }

    this.drawing = true;
    this.context.beginPath();
    this.context.moveTo(event.offsetX, event.offsetY);
  }

  draw(event: MouseEvent): void {
    if (!this.drawing || this.isDisabled) {
      return;
    }

    this.context.lineTo(event.offsetX, event.offsetY);
    this.context.stroke();
    this.save();
  }

  stopDrawing(): void {
    this.drawing = false;
  }

  clear(): void {
    if (this.isDisabled) {
      return;
    }

    const canvas = this.canvas.nativeElement;
    this.context.clearRect(0, 0, canvas.width, canvas.height);
    this.control.setValue(null);
    this.control.markAsDirty();
  }

  save(): void {
    const image = this.canvas.nativeElement.toDataURL('image/png');
    this.control.setValue(image);
    this.control.markAsDirty();
  }
}