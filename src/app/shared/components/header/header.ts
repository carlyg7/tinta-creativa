
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly router = inject(Router);

  private pendingNavigation: string | null = null;
  private closeTimer?: ReturnType<typeof setTimeout>;

  protected readonly menuOpen = signal(false);
  protected readonly menuClosing = signal(false);

  protected readonly menuItems = [
    {
      label: 'Inicio',
      path: '/home',
      icon: 'home',
      variant: 'home',
    },
    {
      label: 'Catálogo',
      path: '/catalogo',
      icon: 'apparel',
      variant: 'catalog',
    },
    {
      label: 'Contacto',
      path: '/contacto',
      icon: 'forum',
      variant: 'contact',
    },
  ];

  protected get currentPath(): string {
    return this.router.url.split('?')[0].split('#')[0];
  }

  protected get pageTitle(): string {
    return this.menuItems.find(
      (item) => item.path === this.currentPath
    )?.label ?? 'TINTA CREATIVA';
  }

  protected toggleMenu(): void {
    if (this.menuOpen()) {
      this.closeMenu();
      return;
    }

    this.pendingNavigation = null;
    this.menuClosing.set(false);

    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }

    this.menuOpen.set(true);
  }

  protected closeMenu(): void {
    if (!this.menuOpen() || this.menuClosing()) {
      return;
    }

    this.menuClosing.set(true);

    // Respaldo por si no se recibe transitionend.
    // Incluye el tiempo de salida escalonada.
    this.closeTimer = setTimeout(() => {
      this.finishClosing();
    }, 1400);
  }

  protected navigateTo(event: MouseEvent, path: string): void {
    event.preventDefault();

    if (this.menuOpen()) {
      this.pendingNavigation = path;
      this.closeMenu();
      return;
    }

    void this.router.navigateByUrl(path);
  }

  protected onMenuTransitionEnd(event: TransitionEvent): void {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'transform' ||
      !this.menuClosing()
    ) {
      return;
    }

    this.finishClosing();
  }

  private finishClosing(): void {
    if (!this.menuOpen() || !this.menuClosing()) {
      return;
    }

    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }

    this.menuOpen.set(false);
    this.menuClosing.set(false);

    if (this.pendingNavigation) {
      const path = this.pendingNavigation;
      this.pendingNavigation = null;

      void this.router.navigateByUrl(path);
    }
  }
}
