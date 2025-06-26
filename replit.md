# Token Lookup Application

## Overview

This is a full-stack token lookup application that allows users to search for cryptocurrency token information using Ethereum contract addresses. The application provides detailed token metadata including name, symbol, market cap rank, categories, and links by integrating with the CoinGecko API.

## System Architecture

The application follows a modern full-stack architecture with clear separation between frontend and backend components:

- **Frontend**: React-based SPA with TypeScript
- **Backend**: Express.js REST API server
- **Database**: PostgreSQL with Drizzle ORM (configured but not actively used for core functionality)
- **External Integration**: CoinGecko API for token data
- **Deployment**: Replit-optimized with autoscale deployment

## Key Components

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Components**: Radix UI primitives with custom shadcn/ui components
- **Styling**: Tailwind CSS with CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with TypeScript support

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with structured error handling
- **Validation**: Zod schemas for request/response validation
- **Development**: Hot reloading with tsx

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Database**: PostgreSQL 16 (Neon serverless)
- **Migrations**: Drizzle Kit for schema management
- **Storage**: In-memory storage implementation with interface for future database integration

## Data Flow

1. **User Input**: User enters Ethereum contract address in the search form
2. **Client Validation**: React Hook Form validates input using Zod schema
3. **API Request**: TanStack Query sends POST request to `/api/token/lookup`
4. **Server Processing**: Express server validates request and calls CoinGecko API
5. **External API**: CoinGecko API returns token metadata
6. **Response Handling**: Server validates and returns structured token data
7. **UI Update**: React components display token information with responsive design

## External Dependencies

### Primary Dependencies
- **CoinGecko API**: Token metadata and market data
- **Neon Database**: PostgreSQL hosting (serverless)
- **Replit Services**: Deployment and hosting platform

### Key Libraries
- **Frontend**: React, TanStack Query, Radix UI, Tailwind CSS, Wouter
- **Backend**: Express.js, Drizzle ORM, Zod validation
- **Development**: Vite, TypeScript, tsx, PostCSS

## Deployment Strategy

The application is configured for Replit's autoscale deployment:

- **Development**: `npm run dev` - Runs both frontend and backend with hot reloading
- **Build**: `npm run build` - Creates production builds for both frontend and backend
- **Production**: `npm run start` - Serves the application from built assets
- **Port Configuration**: Backend runs on port 5000, exposed as port 80
- **Environment**: Requires `DATABASE_URL` environment variable for PostgreSQL connection

### Build Process
1. Vite builds the React frontend to `dist/public`
2. esbuild bundles the Express server to `dist/index.js`
3. Static assets are served from the server in production

## Changelog

```
Changelog:
- June 26, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```