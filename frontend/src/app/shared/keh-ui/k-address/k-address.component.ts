import { CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    OnInit,
} from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { BaseFieldComponent } from '../core/base-field/base-field.component';
import { FieldErrorsComponent } from '../core/field-errors/field-errors.component';

export type AddressFieldKey = 'street' | 'city' | 'state' | 'zip' | 'country';

@Component({
    selector: 'app-k-address',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        FloatLabelModule,
        InputTextModule,
        FieldErrorsComponent,
    ],
    templateUrl: './k-address.component.html',
    changeDetection: ChangeDetectionStrategy.Default,
    styleUrl: './k-address.component.scss',
})
export class KAddressComponent extends BaseFieldComponent implements OnInit {
    address: Record<AddressFieldKey, string> = {
        street: '',
        city: '',
        state: '',
        zip: '',
        country: '',
    };

    ngOnInit(): void {
        if (this.control.value) {
            this.address = {
                ...this.address,
                ...this.control.value,
            };
        }
    }

    get fields() {
        return this.Question.addressFields ?? {
            street: true,
            city: true,
            state: false,
            zip: true,
            country: true,
        };
    }

    update(): void {
        let value = {
            ...this.address,
        };

        if (this.Question.trimValue) {
            value = {
                street: value.street.trim(),
                city: value.city.trim(),
                state: value.state.trim(),
                zip: value.zip.trim(),
                country: value.country.trim(),
            };
        }

        this.address = value;
        this.control.setValue(value);
        this.control.markAsDirty();
    }

    onChange(field: AddressFieldKey, event: Event): void {
        const input = event.target as HTMLInputElement;
        this.address[field] = input.value;
        this.update();
    }

    onBlur(): void {
        this.update();
        this.control.markAsTouched();
    }
}