import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../Services/clientes.service';
import { CuentaService } from '../../Services/cuentas.service';
import { Cuenta } from '../../interfaces/cuentas/cuenta';
import { CrearCuenta } from "../../components/cuentas/crear-cuenta/crear-cuenta";
import { ListarTransacciones } from "../../components/transaccion/listar-transacciones/listar-transacciones";

@Component({
  selector: 'app-cuentas-page',
  imports: [CrearCuenta, ListarTransacciones],
  templateUrl: './cuentas-page.html',
  styleUrl: './cuentas-page.css',
})
export default class CuentasPage {

  private ClienteService = inject(ClienteService)
  private CuentaService = inject(CuentaService)

  listaCuentas = signal<Cuenta[]>([]);
  buscando = signal(false);
  nombreCliente = signal<string>('');
  mostrarModalCuenta = signal(false);
  idClienteActual = signal<number>(0);
  nroDocumento = signal<string>('');

  cuentaSeleccionada = signal<any | null>(null);

  buscarClientesPorDocumento(numeroDocumento: string) {

    if (!numeroDocumento) return
    this.buscando.set(true)
    this.nombreCliente.set('');

    this.ClienteService.obtenerClientePorDoc(numeroDocumento).subscribe({
      next: (cliente) => {
        this.nombreCliente.set(cliente.nombre);
        this.idClienteActual.set(cliente.id);
        this.nroDocumento.set(cliente.numeroDocumento);

        this.CuentaService.obtenerCuentasPorCliente(numeroDocumento).subscribe({
          next: (cuenta) => {
            this.listaCuentas.set(cuenta);
            this.buscando.set(false);
          }
        })
      },
      error: () => {
        alert('Cliente no encontrado')
        this.buscando.set(false);
      }
    })

  }

  abrirModalCuenta() {
    this.mostrarModalCuenta.set(true);
  }

  manejarCuentaCreada() {
    this.mostrarModalCuenta.set(false);
    if (this.idClienteActual()) {
      this.CuentaService.obtenerCuentasPorCliente(this.nroDocumento()).subscribe(
        cuentas => {
          this.listaCuentas.set(cuentas);
        }
      )
    }
  }

  VerDetalleTransacciones(cuenta: any) {
    console.log(cuenta);
    this.cuentaSeleccionada.set(cuenta);
  }
}
