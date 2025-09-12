# Overview

This is a real estate listing agreement management application built with a modern full-stack architecture. The system allows users to create, manage, and track listing agreements with comprehensive form data including contact information, property details, financial terms, and document uploads. The application features a multi-section collapsible form interface with progress tracking and file upload capabilities for PDF documents.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The client-side is built using **React 18** with **TypeScript** and follows a component-based architecture:

- **UI Framework**: Uses **shadcn/ui** component library built on **Radix UI** primitives for accessible, customizable components
- **Styling**: **Tailwind CSS** with a custom design system including CSS variables for theming
- **Routing**: **Wouter** for lightweight client-side routing
- **State Management**: **React Hook Form** with **Zod** schema validation for form state and validation
- **Data Fetching**: **TanStack Query (React Query)** for server state management and caching
- **Build Tool**: **Vite** for fast development and optimized production builds

The form is organized into collapsible sections (Contact Info, Second Seller, Property Info, Dates, Financial, Other Info, Document Upload) with progress tracking and real-time validation.

## Backend Architecture

The server-side uses **Node.js** with **Express.js** in a modern ESM setup:

- **Runtime**: Node.js with native ES modules
- **Framework**: Express.js for HTTP server and API routes
- **File Upload**: **Multer** middleware for handling PDF document uploads with file size limits and type validation
- **Development**: **tsx** for TypeScript execution in development
- **Production**: **esbuild** for fast compilation and bundling

The API follows RESTful conventions with dedicated routes for listing agreement CRUD operations.

## Data Storage Solutions

The application uses a flexible storage architecture:

- **Database**: **PostgreSQL** as the primary database
- **ORM**: **Drizzle ORM** for type-safe database operations and schema management
- **Schema Definition**: Centralized schema definitions in TypeScript with Zod validation
- **Migrations**: Drizzle Kit for database schema migrations
- **Connection**: **Neon Database Serverless** driver for PostgreSQL connections

The storage layer includes an in-memory implementation for development/testing and can easily switch to PostgreSQL for production.

## Authentication and Authorization

Currently uses a simple user model with username/password authentication. The system is prepared for session-based authentication with:

- User management through the storage interface
- Session handling capabilities via **connect-pg-simple** for PostgreSQL session storage
- Protected routes structure ready for implementation

## External Dependencies

### Database Services
- **Neon Database** - Serverless PostgreSQL hosting
- **Drizzle ORM** - Type-safe database toolkit and query builder
- **connect-pg-simple** - PostgreSQL session store for Express sessions

### Frontend Libraries
- **@radix-ui/* components** - Accessible UI primitives (accordion, dialog, form controls, etc.)
- **@tanstack/react-query** - Server state management and caching
- **react-hook-form** - Form state management and validation
- **@hookform/resolvers** - Form validation resolvers
- **wouter** - Lightweight routing library
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **date-fns** - Date manipulation utilities

### Backend Libraries
- **multer** - File upload middleware
- **drizzle-zod** - Zod schema integration for Drizzle
- **express** - Web application framework

### Development Tools
- **Vite** - Build tool and development server
- **@replit/vite-plugin-*** - Replit-specific development plugins
- **esbuild** - Fast JavaScript bundler for production
- **tsx** - TypeScript execution for Node.js
- **PostCSS** with **Autoprefixer** - CSS processing

### Validation and Utilities
- **zod** - Schema validation library
- **nanoid** - Unique ID generation
- **clsx** and **tailwind-merge** - Utility for conditional CSS classes