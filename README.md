# Yuki Web Portal

Online boekhoudplatform voor accountants en ondernemers.

## Tech Stack

- **Vue.js 2.7** + Composition API
- **Vite** — build tooling
- **TypeScript** — type safety
- **Vuetify 2** — UI component library
- **Pinia** — state management
- **Vue Router 3** — SPA routing
- **Vue I18n** — internationalization (NL, FR, EN)
- **Chart.js** — financial visualizations
- **Mapbox GL** — partner map
- **Vitest** — unit testing

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Environment Variables

Copy `.env.example` to `.env` and fill in the required values:

```bash
cp .env.example .env
```

## Project Structure

```
src/
├── assets/          # Styles, images
├── components/      # Shared components
├── composables/     # Vue composition functions
├── layouts/         # App shell (navbar, footer)
├── locales/         # i18n translation files
├── modals/          # Modal dialogs
├── modules/         # Feature modules
│   ├── banking/     # Bank statements & reconciliation
│   ├── invoices/    # Invoicing (create, recurring, CSV import)
│   ├── ledger/      # General ledger & journal entries
│   └── reports/     # VAT, balance sheet, P&L
├── plugins/         # Vuetify, i18n setup
├── router/          # Route definitions & guards
├── services/        # API service layer
├── stores/          # Pinia stores
├── types/           # TypeScript interfaces
├── utils/           # Formatters, CSV helpers
└── views/           # Top-level route views
```

## Contributing

1. Create a feature branch from `main`
2. Write tests for new functionality
3. Ensure `npm run lint` and `npm run typecheck` pass
4. Submit a PR with a clear description

## License

Proprietary — © 2026 The Yuki Company (Visma)
