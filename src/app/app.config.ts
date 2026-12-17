import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth/auth-interceptor';
import { MessageService } from 'primeng/api';
import { definePreset } from '@primeuix/themes';

const BusTicketPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399',
      500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22'
    },
    colorScheme: {
      light: {
        primary: {
          color: '{primary.700}',
          contrastColor: '#ffffff',
          hoverColor: '{primary.800}',
          activeColor: '{primary.900}'
        }
      }
    }
  }
});

export const appConfig: ApplicationConfig = {
  providers: [
        providePrimeNG({
        theme: {
            preset: BusTicketPreset,
            options: {
                darkModeSelector: false,
                cssLayer: {
                    name: 'primeng',
                    order: 'primeng'
                }
            }
        }
    }),
    MessageService,
    provideHttpClient(withInterceptors([authInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
