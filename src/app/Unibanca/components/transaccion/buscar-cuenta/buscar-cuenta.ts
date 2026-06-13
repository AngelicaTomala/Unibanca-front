import { Component, inject, output, signal } from '@angular/core';
import { ClienteService } from '../../../Services/clientes.service';
import { CuentaService } from '../../../Services/cuentas.service';
import { Cuenta } from '../../../interfaces/cuentas/cuenta';

@Component({
  selector: 'app-buscar-cuenta',
  imports: [],
  templateUrl: './buscar-cuenta.html',
  styleUrl: './buscar-cuenta.css',
})
export class BuscarCuenta {

  private ClienteService = inject(ClienteService)
  private CuentaService = inject(CuentaService)

  nombreCliente = signal<string>('');
  listaCuentas = signal<Cuenta[]>([]);

  onCuentaSeleccionada = output<{ cuenta: any, nombreCliente: string }>();
  onCerrar = output<void>();


  BuscarCliente(numeroDocumento: string) {

    this.ClienteService.obtenerClientePorDoc(numeroDocumento).subscribe({
      next: (cliente) => {
        this.nombreCliente.set(cliente.nombre);

        this.CuentaService.obtenerCuentasPorCliente(cliente.numeroDocumento).subscribe({
          next: (cuenta) => {
            this.listaCuentas.set(cuenta);
          }
        })
      },
      error: (err) => {
        alert('Cliente no encontrado.')
      }
    });
  }

  SeleccionarCuenta(cuenta: any) {

    this.onCuentaSeleccionada.emit({
      cuenta: cuenta,
      nombreCliente: this.nombreCliente()
    })
  }
}
