import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { environment } from "../../../environments/environment.development";
import { catchError, map, Observable, of } from "rxjs";
import { LoginResponse } from "../interfaces/autenticacion/login";
import { User } from "../interfaces/autenticacion/user";
import { Router } from "@angular/router";
type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

@Injectable({
    providedIn: 'root'
})
export class AuthService {


    private router = inject(Router);
    private _authStatus = signal<AuthStatus>('checking');
    private _user = signal<User | null>(null);
    private _token = signal<string | null>(localStorage.getItem('token'));

    private http = inject(HttpClient);

    authStatus = computed<AuthStatus>(() => {
        if (this._authStatus() === 'checking') return 'checking';

        if (this._user()) {
            return 'authenticated';
        }

        return 'not-authenticated';
    });

    user = computed(() => this._user());
    token = computed(this._token);

    login(email: string, password: string): Observable<boolean> {
        return this.http
            .post<LoginResponse>(`${environment.apiUrl}/Token`, {
                email: email,
                password: password,
            })
            .pipe(
                map((resp) => this.handleAuthSuccess(resp)),
                catchError((error: any) => this.handleAuthError(error))
            );
    }


    logout() {
        this._user.set(null);
        this._token.set(null);
        this._authStatus.set('not-authenticated');

        localStorage.removeItem('token');
        this.router.navigateByUrl('/login');
    }

    private handleAuthSuccess({ accessToken, user }: any) {
        this._user.set(user);
        this._authStatus.set('authenticated');
        this._token.set(accessToken);

        localStorage.setItem('token', accessToken);

        return true;
    }

    private handleAuthError(error: any) {
        this.logout();
        return of(false);
    }

}