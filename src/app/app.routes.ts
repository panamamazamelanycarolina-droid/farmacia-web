import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio.component';
import { MedicamentosComponent } from './pages/medicamentos/medicamentos.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { VentasComponent } from './pages/ventas/ventas.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'medicamentos', component: MedicamentosComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'ventas', component: VentasComponent },
  { path: '**', redirectTo: '' }
];
