import { Component, inject, output } from '@angular/core';
import { ClienteService } from '../../../Services/clientes.service';
import { NuevoClienteDto } from '../../../interfaces/clientes/NuevoCliente';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'

@Component({
  selector: 'app-nuevo-cliente',
  imports: [ReactiveFormsModule],
  templateUrl: './nuevo-cliente.html',
  styleUrl: './nuevo-cliente.css',
})
export class NuevoCliente {

  onFinalizado = output<void>();
  onCancelar = output<void>();
  private ClienteServicio = inject(ClienteService)


  private fb = inject(FormBuilder)

  formulario = this.fb.group({
    nombre: ['', [
      Validators.required,
      Validators.minLength(4)

    ]],

    numeroDocumento: ['', [
      Validators.required,
      Validators.minLength(8)
    ]]

  });


  guardar() {

    console.log('this.formulario.invalid', this.formulario.invalid)
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched()
      return;
    }

    const nuevoCliente: NuevoClienteDto = {
      numeroDocumento: this.formulario.value.numeroDocumento!,
      nombre: this.formulario.value.nombre!
    }


    this.ClienteServicio.crearClientes(nuevoCliente)
      .subscribe({
        next: () => {
          this.onFinalizado.emit();
        },
        error: (err) => {
          alert('Error al registrar en Unibanca')
          console.log(err);
        }
      });
  }


  cerrar() {
    this.onCancelar.emit();
  }
}
