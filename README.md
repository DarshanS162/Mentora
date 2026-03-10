# Mentora Backend

Mentorship platform API with three user roles — Parents, Students, and Mentors.

## Tech Stack

- **Runtime:** Node.js 20 LTS
- **Framework:** Express.js
- **Database:** PostgreSQL 16
- **ORM:** Prisma
- **Auth:** JWT + bcrypt
- **Validation:** Zod
- **LLM:** Anthropic Claude API

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
DATABASE_URL="your database url"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN=""
LLM_API="api-key"
PORT=3000
```

### 3. Set up the database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 4. Run the server

```bash
# Development (auto-restart on changes, Node.js 20+)
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication

| Method | Route           | Access        | Description              |
|--------|-----------------|---------------|--------------------------|
| POST   | `/auth/signup`  | Public        | Register (parent/mentor) |
| POST   | `/auth/login`   | Public        | Login, receive JWT       |
| GET    | `/me`           | Authenticated | Get current user profile |

### Students

| Method | Route       | Access      | Description                  |
|--------|-------------|-------------|------------------------------|
| POST   | `/students` | Parent only | Create a student             |
| GET    | `/students` | Parent only | List parent's students       |

### Lessons

| Method | Route          | Access        | Description        |
|--------|----------------|---------------|--------------------|
| POST   | `/lessons`     | Mentor only   | Create a lesson    |
| GET    | `/lessons`     | Authenticated | List all lessons   |
| GET    | `/lessons/:id` | Authenticated | Get lesson details |

### Bookings

| Method | Route       | Access      | Description              |
|--------|-------------|-------------|--------------------------|
| POST   | `/bookings` | Parent only | Book a student to lesson |
| GET    | `/bookings` | Parent only | List parent's bookings   |

### Sessions

| Method | Route                    | Access      | Description               |
|--------|--------------------------|-------------|---------------------------|
| POST   | `/sessions`              | Mentor only | Create a session          |
| GET    | `/lessons/:id/sessions`  | Authenticated | List sessions for lesson |
| POST   | `/sessions/:id/join`     | Parent only | Assign student to session |

### LLM

| Method | Route            | Access        | Description                |
|--------|------------------|---------------|----------------------------|
| POST   | `/llm/summarize` | Authenticated | Summarize text (see below) |

---

## LLM Text Summarization

The `POST /llm/summarize` endpoint returns a concise summary of the input text. **Nothing is stored in the database.**

### How to set the API key

- **With Anthropic Claude (recommended):** Add to `.env`:
  ```env
  ANTHROPIC_API_KEY=sk-ant-api...
  ```
  Get a key from [Anthropic Console](https://console.anthropic.com/).
- **Without an API key:** The endpoint still works using a built-in local summarizer (3–6 bullet points from the first sentences). Leave `ANTHROPIC_API_KEY` unset or empty.

### How to test the endpoint

1. Log in to get a JWT (e.g. `POST /auth/login`), then call summarize with the token:

```bash
curl -X POST http://localhost:3000/llm/summarize \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d "{\"text\":\"Your long text here. It must be at least 50 characters to pass validation. Add more sentences to get a useful summary with 3 to 6 bullet points or a short paragraph.\"}"
```

2. Example response:

```json
{
  "summary": "• First point.\\n• Second point.\\n• Third point.",
  "model": "claude-sonnet-4-20250514"
}
```
(or `"model": "local-summarizer"` when no API key is set)

### Assumptions

- **Format:** Summaries are returned as **3–6 bullet points** (or a short paragraph when using the local fallback), consistent with the requirement.
- **Length:** Summary is capped at ~120 words.
- **Limits:** Input text must be 50–10,000 characters (400 if missing/empty or &lt; 50 chars; 413 if &gt; 10,000 chars).
- **Rate limiting:** 10 requests per minute per IP for this endpoint.
- **Errors:** LLM provider failures return 502 with a clean error message; other errors use standard API error shape.

## Project Structure

```
mentora-backend/
├── src/
│   ├── config/          # DB connection, env config
│   ├── middleware/       # Auth guard, role check, rate limit, validation
│   ├── modules/
│   │   ├── auth/        # Signup, login, /me
│   │   ├── students/    # Student CRUD
│   │   ├── lessons/     # Lesson CRUD
│   │   ├── bookings/    # Booking logic
│   │   ├── sessions/    # Session CRUD + join
│   │   └── llm/         # LLM summarize endpoint
│   ├── utils/           # JWT helpers, error classes
│   └── app.js            # Express app setup
├── prisma/
│   └── schema.prisma    # All DB models
├── .env.example
├── package.json
└── README.md
```
