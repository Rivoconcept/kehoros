import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterSlash } from '@primeicons/angular/filter-slash';
import { FileExport } from '@primeicons/angular/file-export';
import { Search } from '@primeicons/angular/search';
import { finalize, timeout } from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Table, TableFilterEvent, TableModule } from 'primeng/table';
import { Collaborator } from '../models/collaborator.model';
import { CollaboratorsService } from '../services/collaborators.service';

interface ExportColumn {
    field: string;
    header: string;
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
        FileExport
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TableCollabComponent implements OnInit {
    collaborators = signal<Collaborator[]>([]);
    loading = signal(false);
    error = signal('');
    filteredCount = signal(0);

    searchValue = '';

    constructor(private collaboratorsService: CollaboratorsService) {}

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

    clear(table: Table): void {
        this.searchValue = '';
        table.clear();
        this.filteredCount.set(this.collaborators().length);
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
}