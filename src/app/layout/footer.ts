import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Pied de page commun à toutes les pages. */
@Component({ selector: 'app-footer', imports: [RouterLink], templateUrl: './footer.html' })
export class Footer {}
