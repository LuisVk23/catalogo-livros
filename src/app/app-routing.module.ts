import { Routes } from '@angular/router';
import { CatalogoComponent } from './components/catalogo/catalogo.component';
import { CadastroComponent } from './components/cadastro/cadastro.component';

export const routes: Routes = [
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' }
];