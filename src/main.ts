import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Changed from AppComponent to App

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
