import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { Livre } from '../../models/livre.model';
import { LivreService } from '../../services/livre.service';


@Component({
  selector: 'app-formulaire-livre',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './formulaire-livre.component.html',
  styleUrl: './formulaire-livre.component.css'
})
export class FormulaireLivreComponent implements OnInit {

  livreForm!: FormGroup;
  isModification: boolean = false;
  livreId: number | null = null;
  messageSucces: string = '';
  formulaireSoumis: boolean = false;

  constructor(
    private fb: FormBuilder,
    private livreService: LivreService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.livreForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(2)]],
      auteur: ['', [Validators.required, Validators.minLength(3)]],
      annee: ['', [Validators.required, Validators.min(1800), Validators.max(2030)]],
      disponible: [true]
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isModification = true;
      this.livreId = Number(id);

      this.livreService.getLivreById(this.livreId).subscribe(livre => {
        this.livreForm.patchValue(livre);
      });
    }
  }

  onSubmit(): void {
    if (this.livreForm.invalid) return;

    this.formulaireSoumis = true;

    const livre: Livre = this.livreForm.value;

    if (this.isModification && this.livreId) {
      this.livreService.modifierLivre(this.livreId, livre).subscribe(() => {
        this.router.navigate(['/livres'], {
          state: { message: 'Livre modifié avec succès !' }
        });
      });
    } else {
      this.livreService.ajouterLivre(livre).subscribe(() => {
        this.router.navigate(['/livres'], {
          state: { message: 'Livre ajouté avec succès !' }
        });
      });
    }
  }

  peutQuitter(): boolean {
    return this.formulaireSoumis || !this.livreForm.dirty;
  }
}
