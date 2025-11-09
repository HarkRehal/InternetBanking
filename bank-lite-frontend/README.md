# Bank Lite Frontend - Configurable Landing Page

This is the frontend part of the **bank-lite-on-eks** application featuring a configurable landing page system.

## 🚀 What We've Built

### ✅ Completed Features

1. **Angular Project Structure** - Modern Angular 18+ setup with standalone components
2. **Configuration System** - JSON-based layout configuration for dynamic component placement  
3. **Modular Components** - Three banking components that can be arranged dynamically:
   - **Account Display**: Shows account balances and recent transactions
   - **Loan Display**: Shows loan information and payment details  
   - **Transfers**: Quick transfer functionality with form inputs
4. **Dynamic Landing Page** - Renders components based on configuration with 3 configurable slots

### 🎯 Key Architecture Features

- **Configuration-Driven Layout**: Components are positioned based on `layout-config.json`
- **3-Slot System**: Landing page has exactly 3 slots that can display any available component
- **User-Customizable**: Layout can be changed by modifying the configuration file
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Angular**: Uses standalone components, signals, and latest Angular patterns

## 📁 Project Structure

```
bank-lite-frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable banking components
│   │   │   ├── account-display.component.ts
│   │   │   ├── loan-display.component.ts
│   │   │   └── transfers.component.ts
│   │   ├── pages/              # Page components
│   │   │   └── landing-page.component.ts
│   │   ├── services/           # Business logic services
│   │   │   └── layout-config.service.ts
│   │   ├── interfaces/         # TypeScript interfaces
│   │   │   └── layout-config.interface.ts
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   └── app.html
│   └── assets/
│       └── config/
│           └── layout-config.json    # Layout configuration
```

## 🔧 Configuration System

The entire application is controlled by `public/config/layout-config.json`. This single file controls:
- **Branding**: Bank name, logo, welcome messages
- **Theme**: Colors, gradients, visual appearance  
- **Typography**: Fonts, sizes, weights
- **Layout**: Component arrangement and positioning

### How to Customize Everything

#### 🎨 **Branding & Identity**
```json
"branding": {
  "bankName": "Your Bank Name",
  "logoUrl": "/assets/images/your-logo.svg", 
  "logoAlt": "Your Bank Logo",
  "welcomeMessage": "Welcome back to Your Bank!",
  "tagline": "Your custom tagline here"
}
```

#### 🌈 **Color Theme**
```json
"theme": {
  "primary": "#667eea",      // Main brand color
  "secondary": "#764ba2",    // Secondary brand color  
  "accent": "#3498db",       // Accent color for buttons
  "success": "#27ae60",      // Success/positive amounts
  "warning": "#f39c12",      // Warning/neutral
  "error": "#e74c3c",        // Error/negative amounts
  "gradientStart": "#667eea", // Background gradient start
  "gradientEnd": "#764ba2"   // Background gradient end
}
```

#### ✏️ **Typography**
```json
"typography": {
  "fontFamily": "Inter, sans-serif",
  "headingFont": "Inter Tight, serif", 
  "fontSize": {
    "small": "0.875rem",
    "medium": "1rem", 
    "large": "1.25rem",
    "xlarge": "2.5rem"
  },
  "fontWeights": { "light": 300, "normal": 400, "medium": 500, "bold": 700 }
}
```

#### 📱 **Layout Configuration**
1. **Change Component Order**: Modify the `position` values in slots
2. **Switch Components**: Change the `component` field to any available component ID
3. **Enable/Disable Slots**: Set `enabled` to true/false
4. **Update Titles**: Modify the `title` field for each slot

### 🎪 **Try Different Themes**

We've included an alternative configuration example at:
`public/config/layout-config-alternative.json`

To switch themes:
1. Rename current `layout-config.json` to `layout-config-bank-lite.json`
2. Rename `layout-config-alternative.json` to `layout-config.json` 
3. Refresh your browser to see the new "Premier Financial" theme!

## 🚀 Running the Application

**Currently running at: http://localhost:4200** 🎉

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
