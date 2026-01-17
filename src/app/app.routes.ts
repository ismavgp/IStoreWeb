import { Routes } from '@angular/router';
import { Categorias } from './components/categorias/categorias';
import { Home } from './components/home/home';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { Videos } from './components/pages/videos/videos';
import { Analytics } from './components/pages/analytics/analytics';
import { Settings } from './components/pages/settings/settings';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'login', component: Categorias
    },
    {
        path: 'home', component: Home,
        children: [
            {
                path: 'category', component: Categorias
            },
            {
                path: 'videos', component: Videos
            },
            {
                path: 'analytics', component: Analytics
            },
            {
                path: 'settings', component: Settings
            },
        ]
    },

];
