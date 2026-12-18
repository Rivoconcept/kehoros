import { HttpErrorResponse } from '@angular/common/http';
import {
    ChangeDetectionStrategy,
    Component,
    OnDestroy,
    OnInit,
    computed,
    inject,
    signal,
} from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogService, DynamicDialogModule, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { finalize, timeout } from 'rxjs';
import { CrudToolbarComponent } from '../../../shared/components/crud-toolbar/crud-toolbar.component';
import {
    DataTableColumn,
    DataTableComponent,
    DataTableExportColumn,
} from '../../../shared/components/data-table/data-table.component';
import {
    AssetStatus,
    Computer,
    ComputerType,
    TechnicalStatus,
} from './models/computer.model';
import { ComputersService } from './services/computers.service';

@Component({
    selector: 'app-computers',
    templateUrl: './computers.component.html',
    styleUrl: './computers.component.scss',
    standalone: true,
    imports: [
        ConfirmDialogModule,
        CrudToolbarComponent,
        DataTableComponent,
        DynamicDialogModule,
        TableModule,
        TagModule,
    ],
    providers: [DialogService, ConfirmationService],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComputersComponent implements OnInit, OnDestroy {
    private computersService = inject(ComputersService);
    dialogService = inject(DialogService);
    confirmationService = inject(ConfirmationService);

    computers = signal<Computer[]>([]);
    loading = signal(false);
    deleting = signal(false);
    error = signal('');
    filteredCount = signal(0);

    ref: DynamicDialogRef | null = null;

    globalFilterFields: string[] = [
        'label',
        'type',
        'brand',
        'model',
        'processor',
        'ram',
        'storageCapacity',
        'osVersion',
        'location',
        'entity',
        'status',
        'technicalStatus',
        'collaborator.matricule',
        'collaborator.nom',
        'collaborator.prenoms',
    ];

    headerCols: DataTableColumn[] = [
        { field: 'label', header: 'Libellé / Tag', minWidth: '11rem', frozen: true },
        { field: 'type', header: 'Type', minWidth: '9rem' },
        { field: 'brand', header: 'Marque', minWidth: '11rem' },
        { field: 'model', header: 'Modèle', minWidth: '14rem' },
        { field: 'processor', header: 'Processeur', minWidth: '14rem' },
        { field: 'ram', header: 'RAM', minWidth: '8rem' },
        { field: 'storageCapacity', header: 'Stockage', minWidth: '10rem' },
        { field: 'osVersion', header: 'OS', minWidth: '12rem' },
        { field: 'location', header: 'Localisation', minWidth: '12rem' },
        { field: 'collaborator.nom', header: 'Collaborateur', minWidth: '15rem' },
        { field: 'status', header: 'Statut', minWidth: '11rem' },
        { field: 'technicalStatus', header: 'État technique', minWidth: '12rem' },
    ];

    exportCols = computed<DataTableExportColumn[]>(() => [
        { field: 'label', header: 'Libellé', customExportHeader: 'Label' },
        { field: 'type', header: 'Type' },
        { field: 'brand', header: 'Marque' },
        { field: 'model', header: 'Modèle' },
        { field: 'processor', header: 'Processeur' },
        { field: 'ram', header: 'RAM' },
        { field: 'storageCapacity', header: 'Stockage' },
        { field: 'osVersion', header: 'OS' },
        { field: 'location', header: 'Localisation' },
        { field: 'collaborator.matricule', header: 'Matricule collaborateur' },
        { field: 'collaborator.nom', header: 'Nom collaborateur' },
        { field: 'collaborator.prenoms', header: 'Prénom collaborateur' },
        { field: 'status', header: 'Statut' },
        { field: 'technicalStatus', header: 'État technique' },
    ]);

    ngOnInit(): void {
        this.loadComputers();
    }

    ngOnDestroy(): void {
        if (this.ref) {
            this.ref.close();
        }
    }

    loadComputers(): void {
        this.loading.set(true);
        this.error.set('');

        this.computersService
            .getAll()
            .pipe(
                timeout({ first: 15000 }),
                finalize(() => this.loading.set(false)),
            )
            .subscribe({
                next: (computers) => {
                    this.computers.set(computers);
                    this.filteredCount.set(computers.length);
                },
                error: (err: unknown) => this.error.set(this.getErrorMessage(err)),
            });
    }

    onFilteredCountChange(count: number): void {
        this.filteredCount.set(count);
    }

    showNewComputerForm(): void {
        this.openComputerForm('Nouvel ordinateur');
    }

    showUpdateComputerForm(): void {
        // Branche ici ton composant de recherche/sélection d'ordinateur si tu en crées un (ex. FindComputerComponent),
        // ou passe directement un ordinateur sélectionné à openComputerForm('Modifier l\'ordinateur', computer).
        this.openComputerForm("Modifier l'ordinateur");
    }

    lookupComputerForDeletion(): void {
        if (this.deleting()) return;

        // Si tu as un composant de sélection/recherche d'ordinateur, récupère l'élément ciblé avant confirmDeleteComputer(computer).
        const firstMatch = this.computers()[0];
        if (!firstMatch) {
            this.error.set('Aucun ordinateur disponible à supprimer.');
            return;
        }
        this.confirmDeleteComputer(firstMatch);
    }

    private confirmDeleteComputer(computer: Computer): void {
        this.confirmationService.confirm({
            header: "Supprimer l'ordinateur",
            message: `Voulez-vous vraiment supprimer l'ordinateur ${computer.label} (${computer.brand ?? ''} ${computer.model ?? ''}) ?`,
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Supprimer',
            rejectLabel: 'Annuler',
            accept: () => this.deleteComputer(computer),
        });
    }

    private openComputerForm(header: string, computer?: Computer): void {
        // Remplace ComputerFormComponent par ton composant de formulaire d'ordinateur lorsqu'il sera créé.
        void header;
        void computer;
    }

    private deleteComputer(computer: Computer): void {
        this.deleting.set(true);
        this.error.set('');

        this.computersService
            .delete(computer.label)
            .pipe(finalize(() => this.deleting.set(false)))
            .subscribe({
                next: () => {
                    this.loadComputers();
                },
                error: (err: unknown) => this.error.set(this.getErrorMessage(err)),
            });
    }

    formatCollaborator(computer: Computer): string {
        const collab = computer.collaborator;
        if (!collab) return '—';
        const fullName = [collab.prenoms, collab.nom].filter(Boolean).join(' ').trim();
        return fullName || collab.matricule || '—';
    }

    getTypeLabel(type: ComputerType | string | null): string {
        switch (type) {
            case ComputerType.LAPTOP:
                return 'Portable';
            case ComputerType.DESKTOP:
                return 'Bureau';
            case ComputerType.SERVER:
                return 'Serveur';
            default:
                return type || '—';
        }
    }

    getStatusLabel(status: AssetStatus | string | null): string {
        switch (status) {
            case AssetStatus.IN_USE:
                return 'En service';
            case AssetStatus.IN_STOCK:
                return 'En stock';
            case AssetStatus.REPAIR:
                return 'En réparation';
            case AssetStatus.RETIRED:
                return 'Réformé';
            default:
                return status || '—';
        }
    }

    getStatusSeverity(
        status: AssetStatus | string | null,
    ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
        switch (status) {
            case AssetStatus.IN_USE:
                return 'success';
            case AssetStatus.IN_STOCK:
                return 'info';
            case AssetStatus.REPAIR:
                return 'warn';
            case AssetStatus.RETIRED:
                return 'danger';
            default:
                return 'secondary';
        }
    }

    getTechnicalStatusLabel(status: TechnicalStatus | string | null): string {
        switch (status) {
            case TechnicalStatus.FUNCTIONAL:
                return 'Fonctionnel';
            case TechnicalStatus.DEFECTIVE:
                return 'Défectueux';
            case TechnicalStatus.TO_CHECK:
                return 'À vérifier';
            case TechnicalStatus.TO_REPLACE:
                return 'À remplacer';
            default:
                return status || '—';
        }
    }

    getTechnicalStatusSeverity(
        status: TechnicalStatus | string | null,
    ): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
        switch (status) {
            case TechnicalStatus.FUNCTIONAL:
                return 'success';
            case TechnicalStatus.TO_CHECK:
                return 'info';
            case TechnicalStatus.TO_REPLACE:
                return 'warn';
            case TechnicalStatus.DEFECTIVE:
                return 'danger';
            default:
                return 'secondary';
        }
    }

    private getErrorMessage(error: unknown): string {
        if (error instanceof HttpErrorResponse) {
            const message = error.error?.message;
            if (Array.isArray(message)) return message.join(' ');
            if (typeof message === 'string') return message;
        }

        if (error instanceof Error && error.name === 'TimeoutError') {
            return 'Le chargement des ordinateurs a dépassé le délai. Réessayez.';
        }

        return 'Impossible de charger les ordinateurs. Réessayez.';
    }
}