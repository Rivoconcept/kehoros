import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { Question } from 'src/app/features/forms/models/question.model';

@Component({
  selector: 'app-k-location',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
    ButtonModule,
  ],
  templateUrl: './k-location.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-location.component.scss',
})
export class KLocationComponent implements OnInit {
  @Input({ required: true })
  Question!: Question;

  @Input({ required: true })
  control!: FormControl;

  latitude = -18.8792;
  longitude = 47.5079;

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get errorMessage(): string | null {
    if (
      !this.control ||
      this.control.valid ||
      !this.control.touched
    ) {
      return null;
    }

    if (this.control.hasError('required')) {
      return 'Location is required';
    }

    return 'Invalid location';
  }

  ngOnInit(): void {
    const value = this.control?.value;

    if (value) {
      this.latitude = value.latitude ?? this.latitude;
      this.longitude = value.longitude ?? this.longitude;
    }

    this.updateValue();
  }

  updateValue(): void {
    this.control.setValue({
      latitude: this.latitude,
      longitude: this.longitude,
    });

    this.control.markAsDirty();
  }

  updateLatitude(value: string): void {
    this.latitude = Number(value);
    this.updateValue();
  }

  updateLongitude(value: string): void {
    this.longitude = Number(value);
    this.updateValue();
  }

  getCurrentLocation(): void {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
      this.updateValue();
    });
  }
}