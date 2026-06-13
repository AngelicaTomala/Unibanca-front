import { Component, inject, input, output, signal } from '@angular/core';
import { ClienteService } from '../../../Services/clientes.service';
import { Transaccion } from '../../../interfaces/Transacciones/transaccion';

@Component({
  selector: 'app-listar-transacciones',
  imports: [],
  templateUrl: './listar-transacciones.html',
  styleUrl: './listar-transacciones.css',
})
export class ListarTransacciones {

  private ClienteService = inject(ClienteService);

  clienteNombre = input.required<string>();
  numerocCuenta = input.required<string>();
  saldo = input.required<number>();
  listatransacciones = signal<Transaccion[]>([]);
  cargando = signal(true);
  OnCerrar = output<void>();


  ngOnInit(): void {

    console.log(this.numerocCuenta())

    this.ClienteService.obtenerTrasaccionesPorNroCuenta(this.numerocCuenta()).subscribe({
      next: (transaccion) => {
        this.listatransacciones.set(transaccion);
        this.cargando.set(false);
      },
      error: (err) => {
        alert('Error al obtener transacciones')
        this.cargando.set(false);
      }
    })
  }

}
