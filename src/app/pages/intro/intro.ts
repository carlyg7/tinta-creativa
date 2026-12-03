
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-intro',
  imports: [RouterLink],
  templateUrl: './intro.html',
  styleUrl: './intro.scss',
})
export class Intro {
  protected readonly menuOpen = signal(false);
  protected readonly logoRotating = signal(false);

  protected readonly entryButtonText = signal('DESCUBRE NUESTROS DISEÑOS');

  protected readonly menuItems = [
    {
      label: 'Inicio',
      path: '/home',
      variant: 'home',
    },
    {
      label: 'Catálogo',
      path: '/catalogo',
      variant: 'catalog',
    },
    {
      label: 'Contacto',
      path: '/contacto',
      variant: 'contact',
    },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected spinLogo(): void {
    this.logoRotating.set(false);

    requestAnimationFrame(() => {
      this.logoRotating.set(true);
    });
  }

  protected onLogoAnimationEnd(event: AnimationEvent): void {
    if (event.animationName === 'spin-logo') {
      this.logoRotating.set(false);
    }
  }
}
