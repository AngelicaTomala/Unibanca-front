import { Component, inject, signal } from '@angular/core';
import { single } from 'rxjs';
import { BuscarCuenta } from "../../components/transaccion/buscar-cuenta/buscar-cuenta";
import { ClienteService } from '../../Services/clientes.service';
import { RegistrarTransaccion } from '../../components/transaccion/registrar-transaccion/registrar-transaccion';

@Component({
  selector: 'app-transaccion-page',
  imports: [BuscarCuenta, RegistrarTransaccion],
  templateUrl: './transaccion-page.html',
  styleUrl: './transaccion-page.css',
})
export class TransaccionPage {

  listaTransacciones = signal<any[]>([]);
  MostrarBuscardor = signal(false);
  CuentaActiva = signal<any | null>(null)
  NombreCliente = signal<string>('');
  mostrarNuevaOperacion = signal(false);

  private clienteService = inject(ClienteService)



  manejarCuentaSeleccionada(datos: { cuenta: any, nombreCliente: string }) {
    // buscar transacciones por numero de cuenta.
    console.log(datos)
    this.MostrarBuscardor.set(false);
    this.CuentaActiva.set(datos.cuenta);
    this.NombreCliente.set(datos.nombreCliente)

    this.clienteService.obtenerTrasaccionesPorNroCuenta(datos.cuenta.numeroCuenta).subscribe({
      next: (transacciones) => {
        this.listaTransacciones.set(transacciones);
      },
      error: () => alert('No se encontraron transacciones')
    })
  }

  cargarTransaccionesActuales() {
    if (!this.CuentaActiva()) return
    this.clienteService.obtenerTrasaccionesPorNroCuenta(this.CuentaActiva()).subscribe({
      next: (transacciones) => {
        this.listaTransacciones.set(transacciones);
      },
      error: () => alert('No se encontraron transacciones')

    })
  }

  manejarOperacionGuardada(nuevoSaldo: number) {
    console.log();
    this.mostrarNuevaOperacion.set(false)

    this.CuentaActiva.update(cuenta => {
      if (cuenta) {
        return { ...cuenta, saldo: nuevoSaldo }
      }
      return cuenta;
    })

    this.cargarTransaccionesActuales();
  }

}
