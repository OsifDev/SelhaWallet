# Overview

This is a cryptocurrency wallet application specifically designed for the Binance Smart Chain (BSC) network, with a focus on the Sela (SLH) token. The application features a mobile-first design with Hebrew language support (RTL layout) and provides comprehensive wallet functionality including token management, transaction history, and BSC network integration.

**NEW: Personal Area & Social Commerce Platform** (January 2025): The app now includes a comprehensive personal area where users can create profiles, manage stores with product categories, write personal blogs, and engage with community members through a full social commerce platform integrated within the wallet interface.

# User Preferences

Preferred communication style: Simple, everyday language.

**Project Requirements** (January 3, 2025):
- Focus on Sela (SLH) token - 15 decimals, BSC contract: 0xACb0A09414CEA1C879c67bB7A877E4e19480f022
- Hebrew language interface with RTL text direction
- Digital receipt functionality for purchases (tokens represent receipts with real monetary value)
- Smart contracts for purchase verification and product feedback
- Community features for product improvement
- Multi-token support with staking mechanisms
- Mobile-first design for eventual Google Play Store deployment
- Complete development guide from creation to deployment
- Token purchase integration (Transak for BNB, PancakeSwap for SLH)

# System Architecture

## Frontend Architecture
The frontend is built using **React with TypeScript** and follows a component-based architecture:

- **UI Framework**: Utilizes shadcn/ui components with Radix UI primitives for accessible, customizable UI components
- **Styling**: Tailwind CSS with custom CSS variables for theming, including BSC brand colors and wallet-specific gradients
- **State Management**: React Query (TanStack Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Layout**: Mobile-first responsive design with RTL (right-to-left) text direction for Hebrew language support

## Backend Architecture
The backend follows a **REST API pattern** built with Express.js:

- **Server Framework**: Express.js with TypeScript for type safety
- **Development Setup**: Vite for development tooling with hot module replacement
- **Storage Pattern**: Abstract storage interface (`IStorage`) with in-memory implementation for development
- **API Structure**: RESTful endpoints for wallets, tokens, transactions, and wallet balances

## Data Storage Solutions
**Database Integration**: 
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL) for production
- **Schema Management**: Shared schema definitions between client and server using Drizzle and Zod for validation
- **Migration System**: Drizzle Kit for database schema migrations

**Key Database Tables**:
- `wallets`: User wallet information with addresses and private keys
- `tokens`: Token metadata including contract addresses and symbols
- `transactions`: Transaction history with BSC network data
- `wallet_balances`: Current token balances per wallet

**Key Features Implemented**:
- PWA Configuration: Full manifest.json, service worker, offline support
- Digital Receipts: IPFS storage with Pinata, QR code generation
- Token Purchase: Transak integration for BNB, PancakeSwap for SLH
- Staking System: Multiple pools with APY tracking and rewards
- Mobile Navigation: 5-tab bottom navigation with RTL Hebrew interface
- Security: Environment variables, Trust Wallet integration, BSC network validation
- Welcome Screen: Multi-slide introduction with technology overview and user agreement
- Trust Wallet Guide: Comprehensive setup and security instructions
- Advanced Splash Screen: 3D coin animation with particles, sparkles, floating orbs, and gradient backgrounds
- Enhanced Trust Wallet Integration: Automatic BSC network addition and improved error handling
- Download Guide: Complete instructions for sharing the app with friends

**Personal Area Features** (New - January 2025):
- User Profiles: Complete profile management with avatars, cover images, bio, and social stats
- Store Management: Create and manage personal stores with product categories and inventory
- Blog System: Personal blogging platform with draft/publish functionality and rich content support
- Community Platform: Social interaction with posts, comments, likes, and threaded discussions
- PostgreSQL Database: Full schema with users, stores, products, blog posts, comments, and social features

## Authentication and Authorization
Currently implements **session-based authentication**:
- Express session middleware configured with SESSION_SECRET
- Wallet addresses serve as user identifiers
- Private key management for transaction signing
- Production-ready session configuration with secure cookies

## External Service Integrations

### Blockchain Integration
- **BSC Network**: Direct integration with Binance Smart Chain for transaction processing
- **Web3 Provider**: Custom Web3 service for blockchain interactions
- **Token Standards**: ERC-20 token support with 15-decimal precision for SLH token

### BSCScan Integration
- **Transaction History**: BSCScan API integration for comprehensive transaction data
- **Token Information**: Real-time token metadata and pricing information
- **Network Monitoring**: Block confirmation and gas fee tracking

### Development Tools
- **Replit Integration**: Specialized Vite plugins for Replit development environment
- **Error Handling**: Runtime error overlay for development debugging
- **Build System**: ESBuild for production bundling with Node.js compatibility

## Deployment Configuration

### Production Environment Setup
- **Session Management**: Express session middleware with SESSION_SECRET environment variable
- **Port Configuration**: Server correctly binds to PORT environment variable and 0.0.0.0 host
- **Environment Validation**: Production mode validates required environment variables on startup
- **Health Monitoring**: `/api/health` endpoint for deployment health checks
- **Graceful Shutdown**: SIGTERM and SIGINT handlers for clean server shutdown

### Required Environment Variables
**Production Deployment:**
- `SESSION_SECRET`: Required for secure session management
- `DATABASE_URL`: PostgreSQL connection string (handled by drizzle.config.ts)
- `PORT`: Server port (defaults to 5000)
- `NODE_ENV`: Environment mode (production/development)

**Optional for Full Functionality:**
- `VITE_TRANSAK_API_KEY`: Fiat-to-crypto payment integration
- `VITE_PINATA_API_KEY` & `VITE_PINATA_SECRET_KEY`: IPFS receipt storage
- BSC network configuration variables (have defaults)

## Key Architectural Decisions

**Monorepo Structure**: Single repository with shared TypeScript types between client and server for type consistency across the full stack.

**Mobile-First Design**: Optimized for mobile devices with responsive breakpoints and touch-friendly interfaces.

**Internationalization**: Built-in RTL support for Hebrew language with proper text direction and cultural formatting.

**Type Safety**: End-to-end TypeScript implementation with Zod schemas for runtime validation and type generation.

**Modular Component System**: Reusable UI components with consistent theming and accessibility features.