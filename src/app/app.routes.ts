import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { ListeLivresComponent } from './components/liste-livres/liste-livres.component';
import { DetailLivreComponent } from './components/detail-livre/detail-livre.component';

import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [

  { path: '', redirectTo: 'livres', pathMatch: 'full' },

  { path: 'livres', component: ListeLivresComponent },

  { path: 'livres/:id', component: DetailLivreComponent },

  {
    path: 'ajouter',
    loadComponent: () =>
      import('./components/formulaire-livre/formulaire-livre.component')
        .then(m => m.FormulaireLivreComponent),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: 'modifier/:id',
    loadComponent: () =>
      import('./components/formulaire-livre/formulaire-livre.component')
        .then(m => m.FormulaireLivreComponent),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard]
  },

  { path: '**', redirectTo: 'livres' }

];

