import { CanDeactivateFn } from '@angular/router';
import { FormulaireLivreComponent } from '../components/formulaire-livre/formulaire-livre.component';

export const unsavedChangesGuard: CanDeactivateFn<FormulaireLivreComponent> = (component) => {
  if (component.peutQuitter()) {
    return true;
  }

  return confirm('Vous avez des modifications non sauvegardées. Voulez-vous vraiment quitter cette page ?');
};
