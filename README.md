# Bank Lite Internet Banking

Bank Lite is a configurable internet banking experience built with Angular. It showcases a Golden Gate Bridge inspired visual theme, JSON-driven layout configuration, resilient API integration, and a complete authentication flow with session management.

## Highlights

- **Modern Dashboard** with accounts, loans, and transfers widgets driven by configuration
- **Authentication System** including login screen, remember-me option, route guards, and logout
- **Banking API Service** that performs HTTP calls and gracefully falls back to mock data
- **Configurable Theme & Layout** controlled through `public/config/layout-config.json`
- **Responsive UI** featuring polished styling, loading states, and user-friendly error messaging
- **Engineering Metrics Dashboard** surfacing DORA and PR trends with built-in charts

## Project Structure

```
bank-lite-frontend/          # Angular front-end
└── ...

server/                      # Stateless Express API
├── src/
│   ├── data.js              # In-memory accounts & transactions
│   └── index.js             # Express app entry point
└── package.json
```

## Quick Start

```bash
git clone https://github.com/HarkRehal/InternetBanking.git
cd InternetBanking

# Install and start the Express API (port 4300)
cd server
npm install
npm start

# In a new terminal, run the Angular client (port 4200)
cd ../bank-lite-frontend
npm install
npm start

# Or from the repo root (proxies to the Bank Lite dev server)
cd ..
npm start

# Launch the Angular learning playground (optional)
npm run start:angular-learning

## Containerized Setup

```bash
# Build and run both services
docker compose up --build

# Frontend is available at http://localhost:4200
# Backend API + metrics exposed at http://localhost:4300

# Stop and clean up containers
docker compose down
```

### Images (optional manual build)

```bash
# Backend
docker build -t bank-lite-api:latest server

# Frontend
docker build -t bank-lite-frontend:latest bank-lite-frontend
```
```

### Demo Credentials
- Username: `demo`
- Password: `password123`

## Core Features

- **Login & Auth**: Template-driven login form with validation, remember-me, and an `AuthService` backed by `BehaviorSubject`
- **Protected Routes**: Functional `authGuard` ensures the dashboard is only accessible to authenticated users
- **Dashboard Experience**: Landing page renders configured widgets and shows personalized welcome messaging
- **API Integration**: `banking-api.service` consumes the Express API for live data and gracefully falls back to mock data if the API is unreachable
- **Config Driven UI**: Adjust branding, layout slots, and theming via JSON without rebuilding the app
- **Engineering Metrics**: Angular learning app route `/admin/metrics` pulls DORA and PR stats from the Express API and renders them with ng2-charts

## Configuration

Update `public/config/layout-config.json` to change:

- **Branding** – bank name, logo URLs, welcome messages
- **Theme** – gradient colors, typography, accent palette
- **Layout** – enable/disable slots and control ordering

Changes are loaded at runtime by the layout configuration service.

## NPM Scripts

```bash
# Front-end (bank-lite-frontend)
npm start          # Run local development server on port 4200
npm run build      # Create production build in dist/
npm test           # Placeholder for future tests

# Back-end (server)
npm start          # Run Express API on port 4300
npm run dev        # Run API with nodemon auto-reload

# Repository Root
npm start                     # Delegates to bank-lite-frontend start
npm run start:angular-learning # Run the Angular learning app on port 4200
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
