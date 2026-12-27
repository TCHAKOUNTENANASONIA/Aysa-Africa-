import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Les quatre programmes ; les ancres (#map4, #aysa...) sont gérées par le routeur. */
@Component({ selector: 'app-programmes', imports: [RouterLink], templateUrl: './programmes.html' })
export class Programmes {
}
