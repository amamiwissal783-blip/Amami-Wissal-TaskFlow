import {
  ApplicationConfig,
  LOCALE_ID
} from '@angular/core';

import {
  provideHttpClient
} from '@angular/common/http';

import {
  provideRouter,
  withComponentInputBinding,
  withRouterConfig
} from '@angular/router';

import {
  routes
} from './app.routes';


export const appConfig:
  ApplicationConfig = {

  providers: [

    provideHttpClient(),

    { provide: LOCALE_ID, useValue: 'fr-FR' },

    provideRouter(routes, withComponentInputBinding(), withRouterConfig({ paramsInheritanceStrategy: 'always' }))

  ]

};
