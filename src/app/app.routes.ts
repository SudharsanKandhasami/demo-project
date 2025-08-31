import { Routes } from '@angular/router';
import { LoginComponent } from './layout/login';
import { MainComponent } from './layout/main';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent
    }, {
        path: 'app',
        component: MainComponent,
        children: [
            {
                path: 'pages',
                loadChildren: () => import('./pages/pages.module').then(s => s.PagesModule)
            }
        ]
    }, {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login'
    }
];
