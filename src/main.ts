
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const baseHref =
  document.querySelector('base')?.getAttribute('href') || '/';

document.documentElement.style.setProperty(
  '--app-base-path',
  baseHref.endsWith('/') ? baseHref : `${baseHref}/`
);

document.documentElement.style.setProperty(
  '--banner-background-image',
  `url("${baseHref}assets/images/banner.webp")`
);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
