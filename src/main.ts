
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const baseHref =
  document.querySelector('base')?.getAttribute('href') || '/';

document.documentElement.style.setProperty(
  '--app-base-path',
  baseHref
);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
