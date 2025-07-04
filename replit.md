# Multi-Chain Token Lookup Application

## Overview

This is a comprehensive full-stack token lookup application that allows users to search for cryptocurrency token information using contract addresses or native tokens from 100+ blockchain networks. The application supports major Layer 1 networks (Ethereum, Bitcoin, Solana, etc.), Layer 2 solutions (Arbitrum, Optimism, Base, etc.), and specialized chains. It provides detailed token metadata including name, symbol, market cap rank, categories, and links by integrating with the CoinGecko API. Users can lookup both contract-based tokens and native network tokens without providing contract addresses.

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

1. **User Input**: User selects blockchain network and enters contract address in the search form
2. **Client Validation**: React Hook Form validates input using Zod schema with network-specific address validation
3. **API Request**: TanStack Query sends POST request to `/api/token/lookup` with address and network
4. **Server Processing**: Express server validates request and calls appropriate CoinGecko API endpoint based on network
5. **External API**: CoinGecko API returns token metadata from the specified blockchain platform
6. **Response Handling**: Server validates and returns structured token data with network information
7. **UI Update**: React components display token information with network context and responsive design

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
- June 26, 2025. Initial setup with Ethereum-only support
- June 26, 2025. Extended to multi-chain support (8 networks: Ethereum, BSC, Polygon, Avalanche, Fantom, Arbitrum, Optimism, Solana)
- June 26, 2025. Added prominent icon download functionality with mobile-responsive design and cross-platform compatibility
- July 4, 2025. Fixed USDC example contract address (corrected from 0xA0b86a33... to 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48)
- July 4, 2025. Enhanced UI design with improved download controls, gradient backgrounds, and better organized size selection dropdown
- July 4, 2025. MAJOR EXPANSION: Extended support to 100+ blockchain networks including all major Layer 1, Layer 2, and specialized chains
- July 4, 2025. Added native token lookup functionality - users can now get native network tokens (ETH, BTC, SOL, etc.) without providing contract addresses
- July 4, 2025. Reorganized examples UI to separate native tokens from contract tokens for better user understanding
- July 4, 2025. Updated schema validation to support optional contract addresses and comprehensive network validation
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```