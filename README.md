# Zen Field - Monorepo

A clean monorepo structure with separate frontend and backend applications.

## Project Structure

```
project-root/
├── frontend/          # React + Vite + TypeScript SPA
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types.ts
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── pnpm-lock.yaml
│
├── backend/           # Express + TypeScript API
│   ├── src/
│   │   ├── server.ts
│   │   ├── index.ts
│   │   ├── routes/
│   │   └── api.ts
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## Development

### Frontend Development

```bash
cd frontend
pnpm install
pnpm dev
```

Frontend runs on `http://localhost:5173` (Vite default port).

### Backend Development

```bash
cd backend
pnpm install
pnpm dev
```

Backend runs on `http://localhost:3000` (or PORT env variable).

## Building

### Frontend Build

```bash
cd frontend
pnpm install
pnpm build
```

Output: `frontend/dist/`

### Backend Build

```bash
cd backend
pnpm install
pnpm build
```

Output: `backend/dist/`

## Deployment on Render

### Frontend Deployment (Static Site)

1. **Create a new Static Site** on Render
2. **Build Command**: `cd frontend && pnpm install && pnpm build`
3. **Publish Directory**: `frontend/dist`
4. **Environment Variables** (if needed):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Backend Deployment (Web Service)

1. **Create a new Web Service** on Render
2. **Root Directory**: `backend`
3. **Build Command**: `pnpm install && pnpm build`
4. **Start Command**: `pnpm start`
5. **Environment Variables**:
   - `PORT` (auto-set by Render, but can override)
   - `FRONTEND_URL` (your frontend URL for CORS)
   - `NODE_ENV=production`
   - Any other backend-specific env vars

### Environment Variables Setup

**Frontend (.env in frontend/):**
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Backend (.env in backend/):**
```
PORT=3000
FRONTEND_URL=https://your-frontend.onrender.com
NODE_ENV=production
```

## Path Aliases

### Frontend
- `@/*` → `frontend/src/*`

### Backend
- No path aliases (uses relative imports)

## Tech Stack

### Frontend
- React 18
- Vite 7
- TypeScript
- React Router 6
- TailwindCSS 3
- Radix UI
- TanStack Query

### Backend
- Express 5
- TypeScript
- CORS
- dotenv

## Notes

- Both projects use **pnpm** as package manager
- Frontend and backend are completely independent
- No shared code dependencies (types are duplicated where needed)
- Case-sensitive paths (Linux-compatible)
