import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Liste des actualités et lecture d'un article. */
@Component({ selector: 'app-actualites', imports: [RouterLink], templateUrl: './actualites.html' })
export class Actualites {
  /** true : l'article est affiché ; false : la liste. */
  readonly article = signal(false);
}
