import { Component, inject, signal } from '@angular/core';
import { ClienteService } from '../../Services/clientes.service';
import { Cliente } from '../../interfaces/clientes/Cliente';
import { NuevoCliente } from '../../components/clientes/nuevo-cliente/nuevo-cliente';
import { DetalleCliente } from "../../components/clientes/detalle-cliente/detalle-cliente";

@Component({
  selector: 'app-clientes',
  imports: [NuevoCliente, DetalleCliente],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class ClientesPage {

  private clienteService = inject(ClienteService);

  listaClientes = signal<Cliente[]>([]);
  mostrarModal = signal(false);
  clienteSeleccionadoId = signal<number | null>(null);


  constructor() {
    this.ListarClientes();
  }

  ListarClientes() {
    this.clienteService.obtenerClientes()
      .subscribe((resp) => {
        console.log(resp);
        this.listaClientes.set(resp);
      });
  }

  abrirFormulario() {
    this.mostrarModal.set(true);
  }

  registroExitoso() {
    this.ListarClientes();
    this.mostrarModal.set(false);
  }

  registroCancelado() {
    this.mostrarModal.set(false);
  }

  abrirDetalles(id: number) {
    this.clienteSeleccionadoId.set(id);
  }
}
