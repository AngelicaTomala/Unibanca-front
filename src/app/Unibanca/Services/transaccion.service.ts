import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment.development";
import { Cliente } from "../interfaces/clientes/Cliente";
import { Cuenta } from "../interfaces/cuentas/cuenta";
import { transaccionResponse } from "../interfaces/Transacciones/transaccionResponse";
import { transaccionRequest } from "../interfaces/Transacciones/transaccionRequest";

@Injectable({
    providedIn: 'root'
})
export class TransaccionService {


    private http = inject(HttpClient);

    RegistrarTransaccion(transaccion: transaccionRequest) {
        return this.http.post<transaccionResponse>(`${environment.apiUrl}/transacciones`, transaccion)
    }

}