import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Livre } from '../../models/livre.model';
import { LivreService } from '../../services/livre.service';
import { RouterLink, Router } from '@angular/router';
import { AnneeDepuisPipe } from '../../annees-depuis.pipe';

@Component({
  selector: 'app-liste-livres',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, AnneeDepuisPipe],
  templateUrl: './liste-livres.component.html',
  styleUrl: './liste-livres.component.css'
})
export class ListeLivresComponent implements OnInit {

  livres: Livre[] = [];
  isLoading: boolean = true;
  erreur: string = '';
  recherche: string = '';
  messageSucces: string = '';

  filtreDisponibilite: string = 'tous';
  tri: string = 'titreAsc';

  pageActuelle: number = 1;
  livresParPage: number = 5;

  constructor(
    private livreService: LivreService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const navigation = this.router.getCurrentNavigation();

    if (history.state && history.state.message) {
      this.messageSucces = history.state.message;

      setTimeout(() => {
        this.messageSucces = '';
      }, 3000);
    }
    this.livreService.getLivres().subscribe({
      next: (data) => {
        this.livres = data;
        this.isLoading = false;
      },
      error: () => {
        this.erreur = 'Impossible de charger les livres. Vérifiez que json-server est démarré.';
        this.isLoading = false;
      }
    });
  }

  get livresFiltres(): Livre[] {
    const terme = this.recherche.trim().toLowerCase();

    let resultat = this.livres.filter(livre => {
      const correspondRecherche =
        livre.titre.toLowerCase().includes(terme) ||
        livre.auteur.toLowerCase().includes(terme);

      const correspondDisponibilite =
        this.filtreDisponibilite === 'tous' ||
        (this.filtreDisponibilite === 'disponibles' && livre.disponible === true) ||
        (this.filtreDisponibilite === 'indisponibles' && livre.disponible === false);

      return correspondRecherche && correspondDisponibilite;
    });

    resultat = [...resultat];

    if (this.tri === 'titreAsc') {
      resultat.sort((a, b) => a.titre.localeCompare(b.titre));
    } else if (this.tri === 'titreDesc') {
      resultat.sort((a, b) => b.titre.localeCompare(a.titre));
    } else if (this.tri === 'anneeAsc') {
      resultat.sort((a, b) => a.annee - b.annee);
    } else if (this.tri === 'anneeDesc') {
      resultat.sort((a, b) => b.annee - a.annee);
    }

    return resultat;
  }

  get livresPagine(): Livre[] {
    const debut = (this.pageActuelle - 1) * this.livresParPage;
    return this.livresFiltres.slice(debut, debut + this.livresParPage);
  }

  get nombrePages(): number {
    return Math.ceil(this.livresFiltres.length / this.livresParPage);
  }

  changerFiltres(): void {
    this.pageActuelle = 1;
  }

  pagePrecedente(): void {
    if (this.pageActuelle > 1) {
      this.pageActuelle--;
    }
  }

  pageSuivante(): void {
    if (this.pageActuelle < this.nombrePages) {
      this.pageActuelle++;
    }
  }

  supprimerLivre(id: number): void {
    if (confirm('Supprimer ce livre définitivement ?')) {
      this.livreService.supprimerLivre(id).subscribe(() => {
        this.livres = this.livres.filter(livre => livre.id !== id);
        this.changerFiltres();
      });
    }
  }
}
