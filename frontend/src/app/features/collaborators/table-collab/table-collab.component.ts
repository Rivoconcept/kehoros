import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterSlash } from '@primeicons/angular/filter-slash';
import { FileExport } from '@primeicons/angular/file-export';
import { Search } from '@primeicons/angular/search';
import { finalize, timeout } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Table, TableFilterEvent, TableModule } from 'primeng/table';
import { Collaborator } from '../models/collaborator.model';
import { CollaboratorsService } from '../services/collaborators.service';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';
import { RegisterCollaboratorComponent } from '../register-collaborator/register-collaborator.component';
import { FindCollaboratorComponent } from '../find-collaborator/find-collaborator.component';

interface ExportColumn {
    field: string;
    header: string;
}

interface TableColumnHeader {
    field: keyof Collaborator & string;
    header: string;
    minWidth: string;
    frozen?: boolean;
}

@Component({
    selector: 'app-table-collab',
    styleUrl: './table-collab.component.scss',
    templateUrl: './table-collab.component.html',
    standalone: true,
    imports: [
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        IconFieldModule,
        InputIconModule,
        FilterSlash,
        Search,
        FileExport,
        DynamicDialogModule,
        ConfirmDialogModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [DialogService, ConfirmationService],
})
export class TableCollabComponent implements OnInit, OnDestroy {
    collaborators = signal<Collaborator[]>([]);
    loading = signal(false);
    error = signal('');
    filteredCount = signal(0);
    deleting = signal(false);

    searchValue = '';

    headerCols: TableColumnHeader[] = [
        { field: 'matricule', header: 'Matricule', minWidth: '7rem', frozen: true },
        { field: 'prenoms', header: 'Prénom', minWidth: '14rem' },
        { field: 'nom', header: 'Nom', minWidth: '14rem' },
        { field: 'email', header: 'E-mail', minWidth: '11rem' },
        { field: 'fonction', header: 'Fonction', minWidth: '14rem' },
        { field: 'niveau', header: 'Niveau', minWidth: '8rem' },
        { field: 'departement', header: 'Département', minWidth: '8rem' },
        { field: 'pole', header: 'Pôle', minWidth: '13rem' },
        { field: 'manager', header: 'Responsable', minWidth: '14rem' },
        { field: 'supervisor', header: 'Superviseur', minWidth: '14rem' },
        { field: 'pays', header: 'Pays', minWidth: '12rem' },
        { field: 'abilityDelegation', header: 'Délégation autorisée', minWidth: '14rem' },
        { field: 'delegatedMail', header: 'Adresse e-mail déléguée', minWidth: '18rem' }
    ];

    constructor(private collaboratorsService: CollaboratorsService) {}
    dialogService = inject(DialogService);
    confirmationService = inject(ConfirmationService);

    ref: DynamicDialogRef | null = null;

    ngOnDestroy(): void {
        if (this.ref) {
            this.ref.close();
        }
    }


    ngOnInit(): void {
        this.loadCollaborators();
    }

    loadCollaborators(): void {
        this.loading.set(true);
        this.error.set('');

        this.collaboratorsService.getAll().pipe(
            timeout({ first: 15000 }),
            finalize(() => this.loading.set(false)),
        ).subscribe({
            next: (collaborators) => {
                this.collaborators.set(collaborators);
                this.filteredCount.set(collaborators.length);
            },
            error: (error: unknown) => this.error.set(this.getErrorMessage(error)),
        });
    }

    cols = computed<ExportColumn[]>(() => [
        { field: 'matricule', header: 'Matricule' },
        { field: 'prenoms', header: 'Prénom' },
        { field: 'nom', header: 'Nom' },
        { field: 'email', header: 'E-mail' },
        { field: 'fonction', header: 'Fonction' },
        { field: 'niveau', header: 'Niveau' },
        { field: 'departement', header: 'Département' },
        { field: 'equipeFr', header: 'Équipe' },
        { field: 'pole', header: 'Pôle' },
        { field: 'manager', header: 'Responsable' },
        { field: 'supervisor', header: 'Superviseur' },
        { field: 'pays', header: 'Pays' },
        { field: 'abilityDelegation', header: 'Délégation autorisée' },
        { field: 'delegatedMail', header: 'Adresse e-mail déléguée' }
    ]);

    onGlobalFilter(table: Table, event: Event): void {
        const target = event.target as HTMLInputElement | null;
        const value = target?.value ?? '';
        table.filterGlobal(value, 'contains');
    }

    onTableFilter(event: TableFilterEvent): void {
        const count = Array.isArray(event.filteredValue)
            ? event.filteredValue.length
            : this.collaborators().length;
        this.filteredCount.set(count);
    }

    getInitials(collaborator: Collaborator): string {
        return [collaborator.prenoms, collaborator.nom]
            .filter((name): name is string => Boolean(name))
            .map((name) => name.trim().charAt(0))
            .join('')
            .toLocaleUpperCase();
    }

    private getErrorMessage(error: unknown): string {
        if (error instanceof HttpErrorResponse) {
            const message = error.error?.message;
            if (Array.isArray(message)) return message.join(' ');
            if (typeof message === 'string') return message;
        }

        if (error instanceof Error && error.name === 'TimeoutError') {
            return 'Le chargement des collaborateurs a dépassé le délai. Réessayez.';
        }

        return 'Impossible de charger les collaborateurs. Réessayez.';
    }

    showNewCollabForm(): void {
        this.openCollaboratorForm('Nouveau collaborateur');
    }

    showUpdateCollabForm(): void {
        this.findCollaborator('Rechercher le collaborateur à modifier', (collaborator) => {
            this.openCollaboratorForm('Modifier le collaborateur', collaborator);
        });
    }

    lookupCollaboratorForDeletion(): void {
        if (this.deleting()) return;

        this.findCollaborator('Rechercher le collaborateur à supprimer', (collaborator) => {
            this.confirmDeleteCollaborator(collaborator);
        });
    }

    private confirmDeleteCollaborator(collaborator: Collaborator): void {

        this.confirmationService.confirm({
            header: 'Supprimer le collaborateur',
            message: `Voulez-vous vraiment supprimer ${collaborator.prenoms ?? ''} ${collaborator.nom} (${collaborator.matricule}) ? Cette action supprimera également son compte utilisateur lié, s’il existe.`,
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Supprimer',
            rejectLabel: 'Annuler',
            accept: () => this.deleteCollaborator(collaborator),
        });
    }

    private findCollaborator(header: string, onFound: (collaborator: Collaborator) => void): void {
        const ref = this.dialogService.open(FindCollaboratorComponent, {
            header,
            modal: true,
            width: '32rem',
            closable: true,
            breakpoints: {
                '640px': '90vw'
            }
        });
        if (!ref) return;

        this.ref = ref;
        ref.onClose.subscribe((collaborator: Collaborator | undefined) => {
            if (collaborator) onFound(collaborator);
        });
    }

    private openCollaboratorForm(header: string, collaborator?: Collaborator): void {
        this.ref = this.dialogService.open(RegisterCollaboratorComponent, {
            header,
            modal: true,
            width: '50rem',
            closable: true,
            contentStyle: { overflow: 'auto' },
            breakpoints: {
                '960px': '75vw',
                '640px': '90vw'
            },
            data: collaborator ? { collaborator } : undefined,
        });

        this.ref?.onClose.subscribe((collaborator: Collaborator | undefined) => {
            if (collaborator) {
                this.loadCollaborators();
            }
        });
    }

    private deleteCollaborator(collaborator: Collaborator): void {
        this.deleting.set(true);
        this.error.set('');

        this.collaboratorsService.delete(collaborator.matricule).pipe(
            finalize(() => this.deleting.set(false)),
        ).subscribe({
            next: () => {
                this.loadCollaborators();
            },
            error: (error: unknown) => this.error.set(this.getErrorMessage(error)),
        });
    }
}