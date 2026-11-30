# CarForRent

A car rental web application built with Next.js, NestJS, PostgreSQL, and Prisma.

## Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS, shadcn/ui
- **Backend:** NestJS
- **Database:** PostgreSQL 17
- **ORM:** Prisma
- **Database Management:** pgAdmin 4
- **Containerization:** Docker & Docker Compose

## Prerequisites

Make sure the following tools are installed before running the project:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/chanissara12/funch-assignment-backend.git
cd funch-assignment-backend
```

### 2. Start PostgreSQL and pgAdmin

Run Docker Compose to start the database and pgAdmin.

```bash
docker compose up -d
```

Check running containers:

```bash
docker compose ps
```

### 3. Database Configuration

PostgreSQL is running inside Docker with the following configuration:

| Setting | Value |
|---|---|
| Database | mydb |
| Username | myuser |
| Password | mypassword |
| Host | localhost |
| Port | 5433 |

### 4. Access pgAdmin

Open pgAdmin in your browser:

http://localhost:5050

Login credentials:

| Setting | Value |
|---|---|
| Email | admin@admin.com |
| Password | root |

To connect pgAdmin to PostgreSQL, register a new server with the following settings:

**General**
- Name: CarForRent Database

**Connection**
- Host: postgres
- Port: 5432
- Maintenance Database: mydb
- Username: myuser
- Password: mypassword

> When connecting from pgAdmin running inside Docker, use `postgres` as the hostname instead of `localhost`.

### 5. Backend Setup

Navigate to the backend directory:

```bash
cd funch-assignment-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend root directory.

```env
DATABASE_URL="postgresql://myuser:mypassword@localhost:5433/mydb?schema=public"
```

### 6. Prisma Setup

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Run seed data:

```bash
npx prisma db seed
```

### 7. Run Backend

Start the backend development server:

```bash
npm run start:dev
```

The backend will be available at:

http://localhost:8000

### 8. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd funch-assignment-frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend environment variables in `.env.local` according to your backend API configuration.

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

http://localhost:3000

### 9. Admin User for testing

username: admin@admin.com
password: admin

## Docker Commands

Stop containers:

```bash
docker compose down
```

Stop containers and remove database data:

```bash
docker compose down -v
```

View container logs:

```bash
docker compose logs -f
```

## Notes

- Make sure Docker Desktop is running before starting the database.
- PostgreSQL data is persisted using a Docker volume.
- `docker compose down` does not delete database data.
- `docker compose down -v` removes the database volume and permanently deletes stored data.
