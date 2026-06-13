import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css',
})
export class DashboardPage {

  protected readonly title = signal('Unibanca');
  authService = inject(AuthService);
  userMenuOpen = signal(false);

  menuItems = [
    { label: 'Clientes', route: '/clientes', icon: 'group' },
    { label: 'Cuentas', route: '/cuentas', icon: 'payments' },
    { label: 'Transacciones', route: '/transacciones', icon: 'sync_alt' },
  ];

  toggleUserMenu() {
    this.userMenuOpen.update(v => !v);
  }
}
