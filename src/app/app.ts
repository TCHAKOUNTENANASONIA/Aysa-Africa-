import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header';
import { Footer } from './layout/footer';
import { TranslateContentDirective } from './i18n/language';

/** Composant racine : en-tête, page courante, pied de page. */
@Component({ selector: 'app-root', imports: [RouterOutlet, Header, Footer, TranslateContentDirective], templateUrl: './app.html' })
export class App {}
