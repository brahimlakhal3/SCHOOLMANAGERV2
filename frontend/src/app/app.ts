import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
import { homeFor } from './core/roles';
import { Toast } from './shared/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Toast],
  templateUrl: './app.html'
})
export class App {
  readonly auth = inject(AuthService);
  readonly homeFor = homeFor;

  logout(): void {
    this.auth.logout();
  }
}
