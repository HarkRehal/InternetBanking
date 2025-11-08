# AI Coding Assistant Instructions

## Project Overview

This is an **Angular Learning Project** designed to demonstrate core Angular concepts through practical examples. It's a single-page application showcasing:

- **Component Architecture**: Reusable UI components with clear separation of concerns
- **Service Layer**: Dependency injection and data management patterns
- **Routing**: Navigation between different application views
- **Form Handling**: Template-driven forms with validation
- **Component Communication**: @Input/@Output patterns for parent-child communication

**Tech Stack**: Angular 17, TypeScript, RxJS, CSS3

## Development Workflow

**Start Development Server**:
```bash
npm start
# Runs ng serve on http://localhost:4200
```

**Build Project**:
```bash
npm run build
# Creates dist/ folder with compiled application
```

**Install Dependencies**:
```bash
npm install
# Install all Angular dependencies
```

## Code Patterns & Conventions

### Component Structure
- **File Organization**: `component-name/component-name.component.{ts,html,css}`
- **Naming**: PascalCase for classes, kebab-case for selectors (`app-user-list`)
- **Lifecycle Hooks**: Always implement OnDestroy for cleanup, use OnInit for initialization
- **Type Safety**: Use TypeScript interfaces for all data structures

### Service Patterns
- **Injectable Services**: Use `@Injectable({ providedIn: 'root' })` for singletons
- **Observable Patterns**: Return Observables from service methods, handle subscriptions in components
- **Error Handling**: Use RxJS `catchError` operator in services, display user-friendly messages in components
- **Mock Data**: Services simulate HTTP calls with delay() operator for realistic async behavior

### Template Conventions
- **Data Binding**: `{{ }}` interpolation, `[property]` binding, `(event)` binding, `[(ngModel)]` two-way binding
- **Structural Directives**: `*ngFor` with trackBy for performance, `*ngIf` for conditional rendering
- **Component Communication**: `[input]="data"` for parent-to-child, `(output)="handler()"` for child-to-parent
- **Form Handling**: Template-driven forms with `[(ngModel)]`, validation with required attributes

## Key Files & Directories

```
src/
├── app/
│   ├── components/           # Feature components
│   │   ├── home/            # Landing page with feature overview
│   │   ├── user-list/       # Demonstrates @Input/@Output, services
│   │   ├── user-detail/     # Child component with forms
│   │   └── todo-list/       # Simple CRUD operations
│   ├── services/            # Business logic and data management
│   │   ├── user.service.ts  # User data with full CRUD operations
│   │   └── todo.service.ts  # Todo data with simpler operations
│   ├── app.component.*      # Root component with navigation
│   ├── app.module.ts        # Root module with routing config
│   └── main.ts             # Application bootstrap
├── styles.css              # Global styles and utility classes
└── index.html              # Main HTML file
```

### Component Examples
- **`UserListComponent`**: Demonstrates service injection, Observable subscriptions, error handling
- **`UserDetailComponent`**: Shows @Input/@Output usage, forms, validation, OnChanges lifecycle
- **`HomeComponent`**: Simple component with basic data binding and method calls
- **`TodoListComponent`**: CRUD operations with two-way binding

## Getting Started

For new AI coding assistants working on this project:

1. Explore the project structure first using file search and directory listing
2. Look for configuration files (package.json, requirements.txt, etc.) to understand the tech stack
3. Check for existing tests to understand the testing approach
4. Review any documentation in the root directory

## Notes for AI Assistants

- Always analyze the existing codebase before making changes
- Follow established patterns found in the code
- When in doubt about conventions, examine similar implementations in the project
- Update this file as you discover important project patterns

---

*This file should be updated as the project develops to reflect actual patterns and conventions discovered in the codebase.*