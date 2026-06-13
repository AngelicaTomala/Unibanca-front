import { Component, inject, input, output, signal } from '@angular/core';
import { transaccionRequest } from '../../../interfaces/Transacciones/transaccionRequest';
import { TransaccionService } from '../../../Services/transaccion.service';

@Component({
  selector: 'app-registrar-transaccion',
  imports: [],
  templateUrl: './registrar-transaccion.html',
  styleUrl: './registrar-transaccion.css',
})
export class RegistrarTransaccion {

  private TransaccionService = inject(TransaccionService)
  numeroCuenta = input.required<string>();

  onCerrar = output<void>();
  onGuardarExitoso = output<number>();
  monto = signal<number | null>(null);
  tipoOperacion = signal<string>('');

  guardarOperacion() {

    const montoValor = this.monto();
    if (!montoValor || montoValor <= 0) {
      alert('Por favor ingrese un monto valido mayor a cero.')
      return;
    }

    const body: transaccionRequest = {
      numeroCuenta: this.numeroCuenta(),
      monto: montoValor,
      tipoOperacion: this.tipoOperacion()
    }

    this.TransaccionService.RegistrarTransaccion(body).subscribe(
      {
        next: (response) => {
          this.onGuardarExitoso.emit(response.saldo)
        },
        error: (err) => {
          alert('Hubo errores al procesar.')
        }
      }
    )

  }

  actualizarTipo(evento: Event) {
    const elemento = evento.target as HTMLSelectElement;
    this.tipoOperacion.set(elemento.value);
  }

  actualizarMonto(evento: Event) {
    const elemento = evento.target as HTMLInputElement;
    const valor = elemento.value ? parseFloat(elemento.value) : null
    this.monto.set(valor);

  }

}
