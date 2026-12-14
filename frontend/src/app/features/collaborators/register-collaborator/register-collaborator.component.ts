import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import {
  Collaborator,
  CreateCollaboratorPayload,
  UpdateCollaboratorPayload,
} from '../models/collaborator.model';
import { CollaboratorsService } from '../services/collaborators.service';

@Component({
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule],
  selector: 'app-register-collaborator',
  styleUrl: './register-collaborator.component.scss',
  templateUrl: './register-collaborator.component.html',
})
export class RegisterCollaboratorComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly collaboratorsService = inject(CollaboratorsService);
  private readonly dialogRef = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig<{ collaborator?: Collaborator }>, { optional: true });
  readonly collaborator = this.config?.data?.collaborator;
  readonly isEditMode = Boolean(this.collaborator);

  readonly form = this.formBuilder.group({
    matricule: [this.collaborator?.matricule ?? '', [Validators.required, Validators.pattern(/\S/)]],
    nom: [this.collaborator?.nom ?? '', [Validators.required, Validators.pattern(/\S/)]],
    prenoms: [this.collaborator?.prenoms ?? ''],
    email: [this.collaborator?.email ?? '', [Validators.required, Validators.email]],
    fonction: [this.collaborator?.fonction ?? ''],
    niveau: [this.collaborator?.niveau ?? ''],
    pole: [this.collaborator?.pole ?? ''],
    departement: [this.collaborator?.departement ?? ''],
    manager: [this.collaborator?.manager ?? ''],
    supervisor: [this.collaborator?.supervisor ?? ''],
    pays: [this.collaborator?.pays ?? ''],
    accesDrive: [this.collaborator?.accesDrive ?? false],
    abilityDelegation: [this.collaborator?.abilityDelegation ?? false],
    delegatedMail: [this.collaborator?.delegatedMail ?? '', Validators.email],
    noticed: [this.collaborator?.noticed ?? ''],
  });

  saving = false;
  errorMessage = '';

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving) return;

    this.saving = true;
    this.errorMessage = '';

    const values = this.form.getRawValue();
    const payload = {
      nom: values.nom.trim(),
      email: values.email.trim(),
      prenoms: this.optionalValue(values.prenoms),
      fonction: this.optionalValue(values.fonction),
      niveau: this.optionalValue(values.niveau),
      pole: this.optionalValue(values.pole),
      departement: this.optionalValue(values.departement),
      manager: this.optionalValue(values.manager),
      supervisor: this.optionalValue(values.supervisor),
      pays: this.optionalValue(values.pays),
      accesDrive: values.accesDrive,
      abilityDelegation: values.abilityDelegation,
      delegatedMail: this.optionalValue(values.delegatedMail),
      noticed: this.optionalValue(values.noticed),
    };

    const request = this.collaborator
      ? this.collaboratorsService.update(this.collaborator.matricule, payload satisfies UpdateCollaboratorPayload)
      : this.collaboratorsService.create({
          ...payload,
          matricule: values.matricule.trim(),
        } satisfies CreateCollaboratorPayload);

    request.subscribe({
      next: (collaborator) => this.dialogRef.close(collaborator),
      error: (error: unknown) => {
        this.errorMessage = this.getErrorMessage(error);
        this.saving = false;
      },
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  private optionalValue(value: string): string | undefined {
    return value.trim() || undefined;
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 409) {
        const message = error.error?.message;
        if (typeof message === 'string') return message;
        if (Array.isArray(message)) return message.join(' ');
        return 'Un collaborateur existe déjà avec ce matricule ou cette adresse e-mail.';
      }

      const message = error.error?.message;
      if (Array.isArray(message)) return message.join(' ');
      if (typeof message === 'string') return message;
    }

    return "Impossible d'enregistrer le collaborateur. Réessayez.";
  }
}