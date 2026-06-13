import { Routes } from '@angular/router';
import { ClientesPage } from './Unibanca/pages/clientes/clientes';
import { CuentasPage } from './Unibanca/pages/cuentas/cuentas-page';
import { TransaccionPage } from './Unibanca/pages/transaccion/transaccion-page';
import { DashboardPage } from './Unibanca/pages/dashboard/dashboard-page';
import { LoginPage } from './Unibanca/pages/login-page/login-page';
import { authGuard } from './Unibanca/guard/auth.guard';

export const routes: Routes = [

    {
        path: 'login',
        component: LoginPage
    },

    {
        path: '',
        component: DashboardPage,
        canActivate: [authGuard],
        children: [
            {
                path: 'contador',
                component: TransaccionPage
            },
            {
                path: 'clientes',
                component: ClientesPage

            },
            {
                path: 'cuentas',
                loadComponent: () => import('./Unibanca/pages/cuentas/cuentas-page')

            },
            {
                path: 'transacciones',
                component: TransaccionPage
            },
            {
                path: '**',
                component: ClientesPage,
            },
        ],
    },

    {
        path: '**',
        redirectTo: '',
    },
];
