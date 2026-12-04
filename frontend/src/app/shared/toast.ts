import { Component, inject } from '@angular/core';
import { ToastService } from '../core/toast.service';

@Component({
  selector: 'app-toast',
  template: `
    @if (toastService.toast(); as toast) {
      <div class="toast" [class.toast--error]="toast.type === 'error'"
           role="status" aria-live="polite">
        <span class="material-icons-outlined icon toast__icon" aria-hidden="true">
          {{ toast.type === 'success' ? 'check_circle' : 'error' }}
        </span>
        <div class="toast__body">
          <p class="toast__message">{{ toast.message }}</p>
        </div>
        <button type="button" class="toast__close" aria-label="Dismiss notification"
                (click)="toastService.dismiss()">
          <span class="material-icons-outlined icon" aria-hidden="true">close</span>
        </button>
      </div>
    }
  `
})
export class Toast {
  readonly toastService = inject(ToastService);
}
