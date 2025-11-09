# Bank Lite Internet Banking

Bank Lite is a configurable internet banking experience built with Angular. It showcases a Golden Gate Bridge inspired visual theme, JSON-driven layout configuration, resilient API integration, and a complete authentication flow with session management.

## Highlights

- **Modern Dashboard** with accounts, loans, and transfers widgets driven by configuration
- **Authentication System** including login screen, remember-me option, route guards, and logout
- **Banking API Service** that performs HTTP calls and gracefully falls back to mock data
- **Configurable Theme & Layout** controlled through `public/config/layout-config.json`
- **Responsive UI** featuring polished styling, loading states, and user-friendly error messaging

## Project Structure

```
bank-lite-frontend/
├── public/                  # Static assets and configuration
├── src/
│   ├── app/
│   │   ├── components/      # Standalone UI components (login, account, loan, transfers)
│   │   ├── guards/          # Route protection helpers
│   │   ├── interfaces/      # Shared TypeScript contracts
│   │   ├── pages/           # Page-level components (dashboard)
│   │   └── services/        # Auth, API, layout, and theme services
│   ├── assets/              # Runtime configuration assets
│   ├── main.ts              # Angular bootstrap
│   └── styles.scss          # Global styling
└── README.md
```

## Quick Start

```bash
git clone https://github.com/HarkRehal/InternetBanking.git
cd InternetBanking/bank-lite-frontend
npm install
npm start
# open http://localhost:4200
```

### Demo Credentials
- Username: `demo`
- Password: `password123`

## Core Features

- **Login & Auth**: Template-driven login form with validation, remember-me, and an `AuthService` backed by `BehaviorSubject`
- **Protected Routes**: Functional `authGuard` ensures the dashboard is only accessible to authenticated users
- **Dashboard Experience**: Landing page renders configured widgets and shows personalized welcome messaging
- **API Integration**: `banking-api.service` fetches data via HTTP with mock fallbacks and simulated latency
- **Config Driven UI**: Adjust branding, layout slots, and theming via JSON without rebuilding the app

## Configuration

Update `public/config/layout-config.json` to change:

- **Branding** – bank name, logo URLs, welcome messages
- **Theme** – gradient colors, typography, accent palette
- **Layout** – enable/disable slots and control ordering

Changes are loaded at runtime by the layout configuration service.

## NPM Scripts

```bash
npm start          # Run local development server
npm run build      # Create production build in dist/
npm test           # Placeholder for future tests
```

## Technology Stack

- Angular 17+ with standalone components
- TypeScript for strict typing
- RxJS observables for async data handling
- SCSS and CSS custom properties for theming

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request for review

---

Enjoy exploring Bank Lite and adapting it to your own banking scenarios!
