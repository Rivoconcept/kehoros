import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-crud-toolbar',
    templateUrl: './crud-toolbar.component.html',
    styleUrl: './crud-toolbar.component.scss',
    standalone: true,
    imports: [ButtonModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CrudToolbarComponent {
    createLabel = input<string>('Nouveau');
    updateLabel = input<string>('Modifier');
    deleteLabel = input<string>('Supprimer');

    createDisabled = input<boolean>(false);
    updateDisabled = input<boolean>(false);
    deleteDisabled = input<boolean>(false);

    create = output<void>();
    update = output<void>();
    delete = output<void>();
}