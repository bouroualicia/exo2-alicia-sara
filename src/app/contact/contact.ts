import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { StockageService } from '../services/stockage';
import { Information } from '../models/information';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class Contact {
  public prenom = '';
  public nom = '';
  public age?: number;
  public email = '';
  public commentaire = '';
  public hideEmail = false;
  public emailInvalid = false;

  constructor(
    private router: Router,
    private stockage: StockageService
  ) {}

  public toggleHideEmail(): void {
    if (this.hideEmail) {
      this.email = '';
      this.emailInvalid = false;
    }
  }

  public onEmailBlur(): void {
    this.emailInvalid = this.email !== '' && !this.email.includes('@');
  }

  public envoyer(form: NgForm): void {
    if (form.valid && !this.emailInvalid) {
      alert('Le formulaire est valide');

      const info: Information = {
        prenom: this.prenom,
        nom: this.nom,
        age: this.age,
        email: this.hideEmail ? undefined : this.email,
        commentaire: this.commentaire
      };

      this.stockage.saveInformation(info);
      this.router.navigate(['/']);
    }
  }

  public isFormValid(form: NgForm): boolean {
    return form.form.valid && !this.emailInvalid;
  }
}
