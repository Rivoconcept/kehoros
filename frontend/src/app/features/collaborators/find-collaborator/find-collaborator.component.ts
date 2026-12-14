import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputTextModule } from 'primeng/inputtext';
import { CollaboratorsService } from '../services/collaborators.service';

@Component({
  selector: 'app-find-collaborator',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './find-collaborator.component.html',
  styleUrl: './find-collaborator.component.scss',
})
export class FindCollaboratorComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly collaboratorsService = inject(CollaboratorsService);
  private readonly dialogRef = inject(DynamicDialogRef);

  readonly form = this.formBuilder.group({
    matricule: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  loading = false;
  errorMessage = '';

  find(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.loading) return;

    this.loading = true;
    this.errorMessage = '';
    const matricule = this.form.controls.matricule.value.trim();

    this.collaboratorsService.getByMatricule(matricule).subscribe({
      next: (collaborator) => this.dialogRef.close(collaborator),
      error: (error: unknown) => {
        this.errorMessage = this.getErrorMessage(error);
        this.loading = false;
      },
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 404) {
        return 'Aucun collaborateur trouvé avec ce matricule.';
      }

      const message = error.error?.message;
      if (Array.isArray(message)) return message.join(' ');
      if (typeof message === 'string') return message;
    }

    return 'Impossible de rechercher ce collaborateur. Réessayez.';
  }
}
