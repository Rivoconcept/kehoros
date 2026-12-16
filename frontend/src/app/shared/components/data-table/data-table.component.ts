import { NgTemplateOutlet } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    TemplateRef,
    contentChild,
    input,
    output,
    viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FileExport } from '@primeicons/angular/file-export';
import { FilterSlash } from '@primeicons/angular/filter-slash';
import { Search } from '@primeicons/angular/search';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Table, TableFilterEvent, TableModule } from 'primeng/table';

export interface DataTableColumn {
    field: string;
    header: string;
    minWidth?: string;
    frozen?: boolean;
}

export interface DataTableExportColumn {
    field: string;
    header: string;
    customExportHeader?: string;
}

@Component({
    selector: 'app-data-table',
    templateUrl: './data-table.component.html',
    styleUrl: './data-table.component.scss',
    standalone: true,
    imports: [
        NgTemplateOutlet,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        IconFieldModule,
        InputIconModule,
        FilterSlash,
        Search,
        FileExport,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableComponent<T extends object = Record<string, unknown>> {
    value = input.required<T[]>();
    columns = input.required<DataTableColumn[]>();
    exportColumns = input<DataTableExportColumn[]>([]);
    globalFilterFields = input<string[]>([]);
    dataKey = input<string>('id');
    loading = input<boolean>(false);
    scrollHeight = input<string>('min(60vh, 560px)');
    tableMinWidth = input<string>('68rem');
    searchPlaceholder = input<string>('Rechercher...');
    emptyMessage = input<string>('Aucun enregistrement trouvé.');
    filteredEmptyMessage = input<string>('Aucun résultat ne correspond à la recherche.');
    showClearButton = input<boolean>(false);
    showExportButton = input<boolean>(true);

    filteredCountChange = output<number>();
    filterEvent = output<TableFilterEvent>();

    rowTemplate = contentChild<TemplateRef<{ $implicit: T }>>('row');
    private tableRef = viewChild<Table>('dt');

    searchValue = '';
    hasColumnFilters = false;

    resolvedExportColumns(): DataTableExportColumn[] {
        const explicit = this.exportColumns();
        if (explicit.length > 0) {
            return explicit;
        }
        return this.columns().map((col) => ({
            field: col.field,
            header: col.header,
        }));
    }

    onGlobalFilter(event: Event): void {
        const table = this.tableRef();
        if (!table) return;
        const target = event.target as HTMLInputElement | null;
        table.filterGlobal(target?.value ?? '', 'contains');
    }

    onTableFilter(event: TableFilterEvent): void {
        this.hasColumnFilters = Object.entries(event.filters ?? {}).some(([field, filter]) => {
            if (field === 'global' || filter == null) {
                return false;
            }

            const constraints = Array.isArray(filter) ? filter : [filter];
            return constraints.some(
                (constraint) =>
                    constraint.value !== null &&
                    constraint.value !== undefined &&
                    constraint.value !== '',
            );
        });

        const count = Array.isArray(event.filteredValue)
            ? event.filteredValue.length
            : this.value().length;
        this.filteredCountChange.emit(count);
        this.filterEvent.emit(event);
    }

    clear(): void {
        const table = this.tableRef();
        this.searchValue = '';
        this.hasColumnFilters = false;

        if (table) {
            table.clear();
            table.filterGlobal('', 'contains');
        }

        this.filteredCountChange.emit(this.value().length);
    }

    exportCSV(): void {
        this.tableRef()?.exportCSV();
    }
}