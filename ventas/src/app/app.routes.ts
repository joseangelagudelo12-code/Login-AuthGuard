import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio';
import { LoginComponent } from './components/login/login';
import { PerfilComponent } from './components/perfil/perfil';
import { ProductosComponent } from './components/productos/productos';
import { authGuard } from './guards/auth-guard';


export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'inicio',
        component: InicioComponent,
        canActivate: [authGuard]
    },
    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: 'perfil',
        component: PerfilComponent,
        canActivate: [authGuard]

    },
    {
        path: 'productos',
        component: ProductosComponent,
        canActivate: [authGuard]

    },
    {
        path: '**',
        redirectTo: '/login',
    }
];
