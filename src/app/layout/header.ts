import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../i18n/language';

/** En-tête fixe : logo, navigation principale et réseaux sociaux. */
@Component({ selector: 'app-header', imports: [RouterLink, RouterLinkActive], templateUrl: './header.html',
  host: { class: 'contents' } }) // "contents" préserve le comportement sticky
export class Header {
  readonly language = inject(LanguageService);
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
