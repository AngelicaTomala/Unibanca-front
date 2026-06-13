import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment.development";
import { Cliente } from "../interfaces/clientes/Cliente";
import { Cuenta } from "../interfaces/cuentas/cuenta";

@Injectable({
    providedIn: 'root'
})
export class CuentaService {


    private http = inject(HttpClient);

    obtenerCuentasPorCliente(numeroDocumento: string) {
        return this.http.get<Cuenta[]>(`${environment.apiUrl}/cuentas/cliente/${numeroDocumento}`);
    }

    crearCuenta(idCliente: number, saldoInicial: number) {
        const body = { idCliente: idCliente, saldoInicial: saldoInicial };

        return this.http.post<any>(`${environment.apiUrl}/cuentas`, body)
    }

}