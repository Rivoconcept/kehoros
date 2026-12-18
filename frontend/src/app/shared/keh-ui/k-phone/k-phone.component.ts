import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Question } from 'src/app/features/forms/models/question.model';

interface CountryOption {
  code: string;
  name: string;
  displayLabel: string;
}

@Component({
  selector: 'app-k-phone',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
    SelectModule,
  ],
  templateUrl: './k-phone.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './k-phone.component.scss',
})
export class KPhoneComponent implements OnInit {
  @Input()
  Question!: Question;

  @Input()
  control!: FormControl;

  phoneValue = '';
  selectedCountry = '+261';
  errorMessage: string | null = null;

  countries: CountryOption[] = [
    { code: '+261', name: 'Madagascar', displayLabel: 'Madagascar (+261)' },
    { code: '+33', name: 'France', displayLabel: 'France (+33)' },
    { code: '+1', name: 'USA', displayLabel: 'USA (+1)' },
    { code: '+44', name: 'UK', displayLabel: 'UK (+44)' },
    { code: '+49', name: 'Germany', displayLabel: 'Germany (+49)' },
    { code: '+81', name: 'Japan', displayLabel: 'Japan (+81)' },
  ];

  get isRequired(): boolean {
    return Boolean(this.Question?.required);
  }

  get isReadOnly(): boolean {
    return Boolean(this.Question?.readOnly);
  }

  get isDisabled(): boolean {
    return this.isReadOnly || Boolean(this.control?.disabled);
  }

  ngOnInit(): void {
    this.selectedCountry = this.Question?.countryCode ?? '+261';

    const defaultValue =
      this.control?.value ??
      this.Question?.defaultValue ??
      '';

    if (typeof defaultValue === 'string' && defaultValue.startsWith('+')) {
      this.phoneValue = defaultValue.replace(this.selectedCountry, '');
    } else {
      this.phoneValue = defaultValue ?? '';
    }
  }

  updateCountry(code: string): void {
    if (!code) {
      return;
    }
    this.selectedCountry = code;
    if (this.Question) {
      this.Question.countryCode = code;
    }
    this.updateValue();
  }

  updatePhone(value: string): void {
    this.phoneValue = value;
    this.updateValue();
  }

  updateValue(): void {
    const value = this.selectedCountry + this.phoneValue;

    if (this.control) {
      this.control.setValue(value);
      this.control.markAsDirty();
    }

    this.validate();
  }

  validate(): void {
    this.errorMessage = null;

    if (this.isRequired && !this.phoneValue) {
      this.errorMessage = 'Phone number is required';
      return;
    }

    if (!this.phoneValue) {
      return;
    }

    const phone = this.phoneValue.replace(/\s/g, '');

    let regex = /^\d{6,15}$/;

    if (this.Question?.phoneFormat) {
      regex = new RegExp(this.Question.phoneFormat);
    }

    if (!regex.test(phone)) {
      this.errorMessage = 'Invalid phone number';
    }
  }
}