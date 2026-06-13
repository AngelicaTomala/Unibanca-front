import { Component, inject, input, output, signal } from '@angular/core';
import { ClienteService } from '../../../Services/clientes.service';
import { Cliente } from '../../../interfaces/clientes/Cliente';

@Component({
  selector: 'app-detalle-cliente',
  imports: [],
  templateUrl: './detalle-cliente.html',
  styleUrl: './detalle-cliente.css',
})
export class DetalleCliente {

  private clienteService = inject(ClienteService)
  idCliente = input.required<number>();
  cliente = signal<Cliente | null>(null);
  onCerrar = output<void>();


  ngOnInit(): void {
    this.clienteService.obtenerClientePorId(this.idCliente())
      .subscribe({
        next: (cli) => {
          this.cliente.set(cli)
        },
        error: (err) => {
          console.error('No se pudo cargar el detalle', err)
        }
      });
  }
}
