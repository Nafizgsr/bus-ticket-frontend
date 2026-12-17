import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth/auth-guard';

export const routes: Routes = [
  {path:'login',loadComponent: ()=> import('./pages/auth/login/login').then(c=>c.Login)},

  {path:'main',loadComponent:()=> import('./layout/main-layout/main-layout').then(c=>c.MainLayout),canActivate:[authGuard],children:[
    {path:'dashboard',data:{routeName:'Dashboard'},loadComponent:()=>import('./pages/main/dashboard/dashboard').then(c=>c.Dashboard)},
    {path:'users',data:{routeName:'Users'},loadComponent:()=>import('./pages/main/users/users').then(c=>c.Users)},
    {path:'',redirectTo:'dashboard',pathMatch:'full'}
  ]},
  {path:'',redirectTo:'login',pathMatch:'full'},
  {path:'**',redirectTo:'login',pathMatch:'full'}
];
