import { Transaccion } from "./transaccion"

export interface transaccionRequest {
    numeroCuenta: string,
    monto: number,
    tipoOperacion: string
}

