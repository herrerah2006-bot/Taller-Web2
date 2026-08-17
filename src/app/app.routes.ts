import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Productos } from './productos/productos';
import { Nosotros } from './nosotros/nosotros';
import { Contacto } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home},
  { path: 'productos', component: Productos},
  { path: 'nosotros', component: Nosotros },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];

