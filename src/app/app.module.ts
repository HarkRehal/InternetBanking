/**
 * app.module.ts - Root Module
 * 
 * The root module is the main module of our Angular application.
 * It declares components, imports other modules, and provides services.
 * Every Angular app has at least one module - the root module.
 */

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { NgChartsModule } from 'ng2-charts';

import { AppComponent } from './app.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserDetailComponent } from './components/user-detail/user-detail.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { HomeComponent } from './components/home/home.component';
import { EngineeringMetricsComponent } from './components/engineering-metrics/engineering-metrics.component';

import { UserService } from './services/user.service';
import { TodoService } from './services/todo.service';

/**
 * @NgModule decorator configures the module
 * 
 * - declarations: Components, directives, and pipes that belong to this module
 * - imports: Other modules whose exported classes are needed by component templates
 * - providers: Services that are available for dependency injection
 * - bootstrap: The main application view (root component)
 */
@NgModule({
  declarations: [
    AppComponent,        // Root component
    UserListComponent,   // Component to display list of users
    UserDetailComponent, // Component to show user details
    TodoListComponent,   // Component to manage todos
    HomeComponent,       // Home page component
    EngineeringMetricsComponent // Admin metrics dashboard
  ],
  imports: [
    BrowserModule,       // Provides services essential for running in browser
    FormsModule,         // Enables template-driven forms (ngModel, etc.)
    HttpClientModule,    // Enables HttpClient for API calls
    NgChartsModule,      // Chart.js bindings for Angular
    RouterModule.forRoot([
      // Define routes for navigation
      { path: '', component: HomeComponent },
      { path: 'users', component: UserListComponent },
      { path: 'todos', component: TodoListComponent },
      { path: 'admin/metrics', component: EngineeringMetricsComponent },
      { path: '**', redirectTo: '' } // Wildcard route - redirect unknown paths to home
    ])
  ],
  providers: [
    UserService,  // Service for managing user data
    TodoService   // Service for managing todo data
  ],
  bootstrap: [AppComponent] // The component to bootstrap when app starts
})
export class AppModule { }