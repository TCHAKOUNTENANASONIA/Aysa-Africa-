import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Page d'accueil : héro, galerie défilante, chiffres clés, programmes, actualités, partenaires. */
@Component({ selector: 'app-accueil', imports: [RouterLink], templateUrl: './accueil.html' })
export class Accueil {
}
