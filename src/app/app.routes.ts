import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Liste } from './liste/liste';
import { Contact } from './contact/contact';
import { Gestion } from './gestion/gestion';
import { ErrorComponent } from './error/error';


export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'liste', component: Liste },
  { path: 'contact', component: Contact },
  { path: 'gestion', component: Gestion },
  { path: '404', component: ErrorComponent },
  { path: '**', redirectTo: '404' }
];
