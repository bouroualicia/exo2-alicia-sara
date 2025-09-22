import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockageService } from '../services/stockage';
import { Information } from '../models/information';
import { ErrorComponent } from '../error/error';

@Component({
  selector: 'app-gestion',
  standalone: true,
  imports: [CommonModule, ErrorComponent],
  templateUrl: './gestion.html',
  styleUrls: ['./gestion.scss']
})
export class Gestion implements OnInit {
  public lastContact: Information | null = null;

  constructor(private stockage: StockageService) {}

  public ngOnInit(): void {
    this.lastContact = this.stockage.getInformation();
    this.stockage.clearInformation();
  }
}
