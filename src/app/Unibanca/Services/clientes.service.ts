import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment.development";
import { Cliente } from "../interfaces/clientes/Cliente";
import { NuevoClienteDto } from "../interfaces/clientes/NuevoCliente";
import { Transaccion } from "../interfaces/Transacciones/transaccion";

@Injectable({
    providedIn: 'root'
})
export class ClienteService {


    private http = inject(HttpClient);

    obtenerClientes() {
        return this.http.get<Cliente[]>(`${environment.apiUrl}/clientes`);
    }

    crearClientes(nuevoCliente: NuevoClienteDto) {
        return this.http.post<Cliente>(`${environment.apiUrl}/clientes`, nuevoCliente);
    }

    obtenerClientePorId(id: number) {
        return this.http.get<Cliente>(`${environment.apiUrl}/clientes/${id}`);
    }

    obtenerClientePorDoc(numeroDocumento: string) {
        return this.http.get<Cliente>(`${environment.apiUrl}/clientes/numerodocumento/${numeroDocumento}`);
    }

    obtenerTrasaccionesPorNroCuenta(numerocCuenta: string) {
        return this.http.get<Transaccion[]>(`${environment.apiUrl}/clientes/${numerocCuenta}/transacciones`);
    }

}