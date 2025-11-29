# PropValue - Property Value Enhancement System

A responsive, AI-driven platform for Indian middle-class families to evaluate properties and get budget-friendly renovation recommendations (₹45L-₹1.2Cr range).

## Features

✨ **Core Features:**
- Property Evaluation with AI-driven recommendations
- Budget-friendly renovation suggestions (under ₹50k)
- Affordable property listings (₹45L-₹1.2Cr)
- Admin dashboard for content management
- Performance monitoring & system health
- Mobile-responsive design
- Indian Rupees (₹) pricing throughout

📊 **Tech Stack:**
- **Frontend:** React, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Express.js, Node.js
- **Database:** PostgreSQL (Drizzle ORM)
- **Build Tool:** Vite
- **Routing:** Wouter
- **State Management:** TanStack React Query

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**
- **PostgreSQL** (local installation or via Docker)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd property-value-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory with:
```env
DATABASE_URL=postgresql://username:password@localhost:5432/propvalue
NODE_ENV=development
```

If using Docker for PostgreSQL:
```bash
docker run --name propvalue-db \
  -e POSTGRES_USER=user \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=propvalue \
  -p 5432:5432 \
  -d postgres:15
```

### 4. Database Setup

Initialize the database schema:
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

Seed the database with initial data:
```bash
npm run seed
```

## Running Locally in VS Code

### 1. Open the Project
```bash
code .
```

### 2. Install VS Code Extensions (Recommended)
- **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
- **Tailwind CSS IntelliSense** (bradlc.vscode-tailwindcss)
- **Thunder Client** or **REST Client** (for API testing)
- **Prettier - Code formatter** (esbenp.prettier-vscode)

### 3. Start Development Server

**Terminal 1 - Run the development server:**
```bash
npm run dev
```

This will start both the backend (Express) and frontend (Vite) on:
- Frontend: `http://localhost:5173` (Vite dev server)
- Backend: `http://localhost:5000` (Express API)

**Terminal 2 - Watch database changes (Optional):**
```bash
npx drizzle-kit studio
```

This opens Drizzle Studio at `http://localhost:3001` for database visualization.

### 4. VS Code Debug Configuration

Create `.vscode/launch.json` for debugging:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "attach",
      "name": "Debug Backend",
      "port": 9229,
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

Run with debugging:
```bash
node --inspect-brk -r tsx server/index.ts
```

## Project Structure

```
├── client/                    # React Frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── PropertyFormPage.tsx
│   │   │   ├── Recommendations.tsx
│   │   │   ├── Properties.tsx
│   │   │   └── Admin.tsx
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/
│   │   │   └── api.ts        # API client functions
│   │   ├── App.tsx           # Main app component
│   │   └── index.css         # Global styles
│   └── index.html            # HTML entry point
│
├── server/                    # Express Backend
│   ├── index.ts              # Server entry point
│   ├── routes.ts             # API routes
│   └── storage.ts            # Database operations
│
├── db/                        # Database
│   ├── index.ts              # Drizzle client
│   └── seed.ts               # Seed script
│
├── shared/                    # Shared Types
│   └── schema.ts             # Data models & Zod schemas
│
└── package.json              # Dependencies & scripts
```

## Available npm Scripts

```bash
npm run dev          # Start development server (frontend + backend)
npm run build        # Build for production
npm run seed         # Seed database with initial data
npm run type-check   # Run TypeScript type checking
```

## API Endpoints

### Improvement Ideas
- `GET /api/improvement-ideas` - Get all improvement ideas
- `POST /api/improvement-ideas` - Create new idea
- `DELETE /api/improvement-ideas/:id` - Delete an idea

### Properties
- `GET /api/properties` - Get all properties

### Property Evaluations
- `POST /api/property-evaluations` - Create evaluation
- `GET /api/property-evaluations` - Get all evaluations

## Key Pages

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Landing page with value proposition |
| Property Form | `/evaluate` | Evaluate property details |
| Recommendations | `/recommendations` | View AI-driven suggestions |
| Properties | `/properties` | Browse affordable listings |
| Admin Dashboard | `/admin` | Manage content & monitor performance |

## Database Schema

### Tables
- **improvement_ideas** - Renovation recommendations
- **properties** - Property listings
- **property_evaluations** - User property evaluations

## Deployment

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
NODE_ENV=production node dist/server/index.js
```

## Troubleshooting

### Port 5000 Already in Use
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### Database Connection Error
- Verify PostgreSQL is running
- Check `DATABASE_URL` environment variable
- Ensure database exists: `createdb propvalue`

### Vite Hot Reload Not Working
```bash
# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

### Type Errors
```bash
# Regenerate types
npx drizzle-kit generate
```

## Performance Features

🚀 **Optimizations Implemented:**
- Code splitting with `React.lazy()`
- Lazy loading for images
- Error boundaries for crash protection
- Optimized meta tags for SEO
- TanStack React Query for data caching
- Framer Motion for smooth animations
- Tailwind CSS for minimal CSS bundle

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow functional component patterns
- Use Tailwind CSS for styling
- Add `data-testid` to interactive elements
- Keep components in single files when possible

### File Naming
- Components: `PascalCase.tsx`
- Utilities: `kebab-case.ts`
- Pages: `PascalCase.tsx`

### Database Operations
- All DB operations through `server/storage.ts`
- Use Drizzle ORM for queries
- Define schemas in `shared/schema.ts`
- Validate with Zod before storage

## Support & Contribution

For issues or contributions:
1. Check existing GitHub issues
2. Create a new issue with details
3. Submit pull requests with improvements

---

**Last Updated:** November 2024
**Version:** 1.0.0
**Status:** Production Ready ✅
# value-enhanced
# value-enhanced
# value-enhanced
# value-enhance
# value-enhance
# value-enhance
# value-enhance
