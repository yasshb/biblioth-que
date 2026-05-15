import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LivreService } from './services/livre.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar [totalLivres]="total"></app-navbar>

    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .container {
      max-width: 1100px;
      margin: 20px auto 0;
      padding: 20px;
    }
  `]
})
export class AppComponent implements OnInit {
  total: number = 0;

  constructor(private livreService: LivreService) {}

  ngOnInit(): void {
    this.livreService.getLivres().subscribe({
      next: (livres) => {
        this.total = livres.length;
      }
    });
  }
}
