import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { AuthService } from "../Services/auth.service";

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    const token = inject(AuthService).token();

    const newRequest = req.clone({
        headers: req.headers.append('Authorization', `Bearer ${token}`)
    });

    return next(newRequest);
}