import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  template: `
    <div class="modal-backdrop" (click)="closed.emit()">
      <div class="modal-panel"
           [class.modal-panel--wide]="wide()"
           role="dialog"
           aria-modal="true"
           aria-labelledby="modal-title"
           (click)="$event.stopPropagation()">
        <div class="modal-head">
          <h2 id="modal-title" class="modal-title">{{ title() }}</h2>
          <button type="button" class="icon-button" aria-label="Close dialog"
                  (click)="closed.emit()">
            <span class="material-icons-outlined icon" aria-hidden="true">close</span>
          </button>
        </div>
        <ng-content />
      </div>
    </div>
  `,
  host: { '(document:keydown.escape)': 'closed.emit()' }
})
export class Modal {
  readonly title = input.required<string>();
  readonly wide = input(false);
  readonly closed = output<void>();
}
