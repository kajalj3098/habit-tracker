# Habit Tracker - Serverless Backend

## Setup

1. **Install dependencies:**
   ```bash
   cd serverless
   npm install
   ```

2. **Create a PostgreSQL database:**
   - You can use [Neon](https://neon.tech), [Supabase](https://supabase.com), or any PostgreSQL provider
   - Copy `.env.example` to `.env` and fill in your `DATABASE_URL`

3. **Set environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your database URL and a secure JWT secret
   ```

4. **Deploy to AWS:**
   ```bash
   serverless deploy
   ```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create new account |
| POST | `/api/auth/login` | Login to account |
| POST | `/api/auth/logout` | Logout (client-side) |
| GET | `/api/auth/me` | Get current user |

### Habits

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/habits` | Get all habits for user |
| POST | `/api/habits` | Create new habit |
| DELETE | `/api/habits/{id}` | Delete a habit |
| POST | `/api/habits/{id}/toggle` | Toggle habit completion |

## Frontend Setup

1. Copy the frontend env example:
   ```bash
   cp .env.example .env.local
   ```

2. Update `NEXT_PUBLIC_API_URL` with your deployed API URL

3. Run the frontend:
   ```bash
   npm run dev
   ```
