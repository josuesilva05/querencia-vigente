import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { config } from '@fortawesome/fontawesome-svg-core';

// Disable automatic CSS injection since we import it in styles.css
config.autoAddCss = false;

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
