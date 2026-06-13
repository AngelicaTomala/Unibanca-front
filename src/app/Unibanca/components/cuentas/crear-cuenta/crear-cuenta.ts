import { Component, inject, input, output } from '@angular/core';
import { CuentaService } from '../../../Services/cuentas.service';

@Component({
  selector: 'app-aperturar-cuenta',
  imports: [],
  templateUrl: './crear-cuenta.html',
  styleUrl: './crear-cuenta.css',
})
export class CrearCuenta {

  private CuentaService = inject(CuentaService)

  nombreCliente = input.required<string>();
  idCliente = input.required<number>();
  onGuardoExitoso = output<void>();
  onCerrar = output<void>();


  Guardar(saldoInicial: string) {

    const saldo = parseFloat(saldoInicial);
    if (isNaN(saldo) || saldo < 0) {
      alert('Por favor ingrese un saldo inicial valido');
      return;
    }

    this.CuentaService.crearCuenta(this.idCliente(), saldo).subscribe({
      next: () => {
        this.onGuardoExitoso.emit();
      },
      error: () => alert('Error al aperturar cuenta.')
    });

  }
}
