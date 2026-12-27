import { Routes } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';

export const routes: Routes = [
    {path:'', redirectTo:'',pathMatch:'full'},

    {path:'side', component:Sidebar}
];
