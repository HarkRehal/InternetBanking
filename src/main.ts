/**
 * main.ts - Application Entry Point
 * 
 * This file is the entry point for our Angular application.
 * It bootstraps (starts) the Angular application by loading the root module.
 */

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

/**
 * Bootstrap the Angular application
 * 
 * platformBrowserDynamic() creates a platform for running Angular in the browser
 * .bootstrapModule() loads our root module (AppModule) which contains our entire app
 * 
 * The catch block handles any errors during bootstrap
 */
platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => console.error('Error starting the Angular application:', err));