import { Component, input, output } from '@angular/core';
import { Modal } from './modal';

@Component({
  selector: 'app-confirm',
  imports: [Modal],
  template: `
    <app-modal [title]="title()" (closed)="cancelled.emit()">
      <p class="muted text-sm leading-relaxed">{{ message() }}</p>
      <div class="modal-actions">
        <button type="button" class="button button--outline" (click)="cancelled.emit()">
          Cancel
        </button>
        <button type="button" class="button"
                [class.button--danger]="danger()"
                (click)="confirmed.emit()">
          <span class="material-icons-outlined icon" aria-hidden="true">
            {{ danger() ? 'delete_outline' : 'check' }}
          </span>
          {{ confirmLabel() }}
        </button>
      </div>
    </app-modal>
  `
})
export class ConfirmDialog {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly confirmLabel = input('Confirm');
  readonly danger = input(false);
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
