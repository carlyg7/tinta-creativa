import { Component, signal } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [Header, RouterLink],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
})
export class Contacto {
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');

  protected sendMessage(event: SubmitEvent): void {
    event.preventDefault();

    const text = [
      'Hola, me gustaría ponerme en contacto con Tinta Creativa.',
      '',
      `Nombre: ${this.name()}`,
      `Correo electrónico: ${this.email()}`,
      '',
      'Mensaje:',
      this.message(),
    ].join('\n');

    const url = `https://wa.me/34622563618?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
