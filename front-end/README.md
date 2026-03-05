# Casa das Flores - Frontend (Vue.js + Quasar)

E-commerce frontend built with Vue.js 3 and Quasar Framework.

## Features

- 🛍️ Product catalog with pagination
- 🛒 Shopping cart functionality
- 🔐 User authentication (JWT)
- 👤 User profile management
- 👨‍💼 Admin dashboard
- 📱 Fully responsive design
- ⚡ Fast and modern with Vite

## Tech Stack

- **Framework**: Vue.js 3 (Composition API)
- **UI Framework**: Quasar 2
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **HTTP Client**: Axios
- **Validation**: Yup
- **Language**: TypeScript
- **Build Tool**: Vite

## Project Structure

```
src/
├── assets/          # Static assets
├── boot/            # Quasar boot files (axios, auth)
├── components/      # Vue components
│   ├── atoms/       # Basic reusable components
│   ├── molecules/   # Composite components
│   ├── organisms/   # Complex components
│   └── ecosystems/  # Layout components
├── layouts/         # Page layouts (Main, Admin)
├── pages/           # Application pages
├── router/          # Vue Router configuration
├── stores/          # Pinia stores
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
├── css/             # Global styles
└── main.ts          # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 16+ or 18+ or 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_URL=http://localhost:3333
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## API Integration

The frontend connects to the backend API running on port 3333. API calls are made through the Axios instance configured in `src/boot/axios.ts`.

## Authentication

Authentication is handled using JWT tokens stored in LocalStorage. The auth store (`src/stores/auth.ts`) manages authentication state and provides methods for login, signup, and logout.

## License

MIT
