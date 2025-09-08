# Overview

This is a full-stack photography portfolio application built with React, Express, and PostgreSQL. The application showcases the work of photographer "Yoru" with a clean, modern design featuring project galleries, an about section, and individual project pages. The frontend uses modern React with TypeScript, while the backend provides a REST API structure with database integration through Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent UI patterns
- **Routing**: Wouter for lightweight client-side routing with support for project detail pages
- **State Management**: TanStack Query for server state management and data fetching
- **Component Structure**: Modular component-based architecture with reusable UI components

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Development Setup**: Vite middleware integration for hot reloading in development
- **Storage Layer**: Abstracted storage interface supporting both in-memory and database implementations

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Neon Database serverless connection for cloud PostgreSQL
- **Current Schema**: Basic user authentication structure with username/password fields

## Authentication and Authorization
- **Session Management**: PostgreSQL session store using connect-pg-simple
- **User Model**: Basic user schema with UUID primary keys and unique username constraints
- **Password Storage**: Text field for password storage (implementation details not visible)

## External Dependencies
- **Database**: Neon Database (PostgreSQL-compatible serverless database)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Image Hosting**: Unsplash for placeholder photography content
- **Fonts**: Google Fonts integration (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Development Tools**: Replit integration for development environment and error handling