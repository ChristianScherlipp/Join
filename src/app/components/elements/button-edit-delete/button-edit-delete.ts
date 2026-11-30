import { Component, computed, input, output } from '@angular/core';

const LABELS = { edit: 'Edit', delete: 'Delete', save: 'Save' }

/**
 * Button for editing, deleting or saving, optionally with icon only.
 */
@Component({
  imports: [],
  selector: 'app-button-edit-delete',
  styleUrl: './button-edit-delete.scss',
  templateUrl: './button-edit-delete.html',
})
export class ButtonEditDelete {

    readonly typeStr = input<'edit' | 'delete' | 'save'>('edit');

    readonly isDisabled = input(false);

    /** false = icon only, without text. */
    readonly needText = input(true);

    readonly actionClicked = output<void>();

    readonly label = computed(() => LABELS[this.typeStr()]);

}
