# Web Engineering – Assignment 2

A real integration test for `POST /users` using Express, PostgreSQL, Jest and Supertest, plus a GitHub Actions workflow.

## Requirements
- Node.js 20 or later
- PostgreSQL

## 1. Create the test database
Open pgAdmin or the PostgreSQL SQL Shell and create a database named `ecommerce_test`:

```sql
CREATE DATABASE ecommerce_test;
```

## 2. Configure the database connection
Copy `.env.example` to `.env` and replace `YOUR_PASSWORD` with your PostgreSQL password. For example:

```env
DATABASE_URL=postgresql://postgres:your_actual_password@localhost:5432/ecommerce_test
PORT=3000
```

The test connects to this actual PostgreSQL database. It does not use mocks.

## 3. Install and run

```bash
npm install
npm test
```

The test creates the `users` table if needed, sends a real HTTP request to `POST /users`, checks the response, queries PostgreSQL to confirm the row was saved, and deletes its test row afterward.

## 4. Run the API (optional)

```bash
npm start
```

Example request body for `POST http://localhost:3000/users`:

```json
{
  "name": "Fahad",
  "email": "fahad@example.com"
}
```

## 5. GitHub Actions
The workflow is at `.github/workflows/test.yml`. It runs on every push, starts a PostgreSQL service, installs packages with `npm install`, and runs `npm test`.

## 6. Push to GitHub
Create a GitHub repository, then from this project folder run:

```bash
git init
git add .
git commit -m "Complete Web Engineering Assignment 2"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL. After pushing, open the repository's **Actions** tab and check that the workflow passes.
