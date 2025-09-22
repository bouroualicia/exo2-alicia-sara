import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Film } from '../models/film'; 

@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste.html',
  styleUrls: ['./liste.scss'] 
})
export class Liste {
  public films: Film[] = [
    { titre: 'Barbie et le Secret Des Sirenes', affiche: 'assets/barbiesds.jpg' },
    { titre: 'Barbie : La Magie de la mode', affiche: 'assets/barbiemdlm.jpg' },
    { titre: 'Barbie : La Princesse et la Popstar', affiche: 'assets/barbiepp.jpg' },
    { titre: 'Barbie, apprentie princesse', affiche: 'assets/barbieap.jpg' },
    { titre: 'Barbie et les Trois Mousquetaires', affiche: 'assets/barbie.jpg' }
  ];

  public selectedFilm: Film | null = null;

  public selectFilm(film: Film): void {
    this.selectedFilm = film;
  }
}
