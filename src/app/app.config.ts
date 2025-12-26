import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  // providers: [
  //   provideBrowserGlobalErrorListeners(),
  //   provideRouter(routes), provideClientHydration(withEventReplay())
  // ]
    providers: [
    provideZonelessChangeDetection(),//no usamos zoneJS
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch()),//propio cliente para hacer peticiones
    provideClientHydration(withEventReplay()),
    provideBrowserGlobalErrorListeners(),
    ]
};
