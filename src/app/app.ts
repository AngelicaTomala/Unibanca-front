import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Unibanca');

  // user = signal({
  //   name: 'José Perez Perez',
  //   role: 'Plataforma',
  //   email: 'Jose@unibanca.com',
  //   initials: 'JP'
  // });

  // menuItems = [
  //   { label: 'Clientes', route: '/clientes', icon: 'group' },
  //   { label: 'Cuentas', route: '/cuentas', icon: 'payments' },
  //   { label: 'Transacciones', route: '/transacciones', icon: 'sync_alt' },
  // ];
}
