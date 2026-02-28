# CipherSQLStudio

A browser-based SQL learning platform where students practice SQL queries against pre-configured assignments with real-time execution and AI-powered hints.

---

## Tech Stack

**Frontend**
- React (Vite)
- React Router DOM
- Monaco Editor (`@monaco-editor/react`)
- Axios
- SCSS

**Backend**
- Node.js + Express
- MongoDB + Mongoose (assignment storage)
- PostgreSQL + pg (query sandbox execution)
- Groq API (LLaMA 3.3 — AI hints)

---

## Project Structure

```
cipherSqlStudio/
├── backend/
│   └── src/
│       ├── config/
│       │   ├── mongoDb.config.js
│       │   ├── postgresSQL.c.js
│       │   └── serverConfig.js
│       ├── controler/
│       │   ├── assignmentController.js
│       │   ├── queryController.js
│       │   └── hintController.js
│       ├── models/
│       │   └── Assignment.js
│       ├── repository/
│       │   └── assignmentRepository.js
│       ├── routes/
│       │   ├── index.js
│       │   ├── assignment.routes.js
│       │   ├── query.routes.js
│       │   └── hint.routes.js
│       ├── scripts/
│       │   └── seed.js
│       ├── service/
│       │   ├── assignmentService.js
│       │   ├── queryService.js
│       │   └── hintService.js
│       ├── utils/
│       │   └── errorHandler.js
│       └── index.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.jsx
        │   ├── AssignmentCard.jsx
        │   ├── SampleDataViewer.jsx
        │   ├── ResultsTable.jsx
        │   └── HintBox.jsx
        ├── pages/
        │   ├── HomePage.jsx
        │   └── AttemptPage.jsx
        ├── services/
        │   └── api.js
        ├── styles/
        │   ├── _variables.scss
        │   ├── _mixins.scss
        │   ├── _navbar.scss
        │   ├── _home.scss
        │   ├── _attempt.scss
        │   └── main.scss
        ├── App.jsx
        └── main.jsx
```

---

## Prerequisites

- Node.js v18+
- MongoDB (local) or MongoDB Atlas
- PostgreSQL running locally
- Groq API key (free at https://console.groq.com)

---

## Setup

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd cipherSqlStudio
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create `.env` file in `/backend`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cipherSqlStudio
POSTGRESQL_URI=postgresql://postgres:yourpassword@localhost:5432/ciphersqlstudio
GROQ_API_KEY=your_groq_api_key_here
```

Seed the database:
```bash
node src/scripts/seed.js
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/assignments` | Get all assignments |
| GET | `/api/v1/assignments/:id` | Get single assignment with sample data |
| POST | `/api/v1/query/execute` | Execute SQL query in sandbox |
| POST | `/api/v1/hint` | Get AI hint for current query |

### POST `/api/v1/query/execute`
```json
// Request
{ "sql": "SELECT * FROM employees WHERE salary > 50000", "assignmentId": "..." }

// Response
{ "success": true, "data": { "columns": [...], "rows": [...], "rowCount": 2, "isCorrect": true } }
```

### POST `/api/v1/hint`
```json
// Request
{ "assignmentId": "...", "userSql": "SELECT ...", "errorMessage": null }

// Response
{ "success": true, "hint": "Think about using a WHERE clause to filter rows..." }
```

---

## How Query Execution Works

1. User writes SQL in Monaco Editor and clicks Run Query
2. Frontend sends POST to `/api/v1/query/execute` with `{ sql, assignmentId }`
3. Backend fetches assignment from MongoDB — gets `sampleTables` and `expectedQuery`
4. A unique temporary PostgreSQL schema is created — `sandbox_<timestamp>_<random>`
5. Sample tables and rows are inserted into the sandbox schema
6. Both user SQL and `expectedQuery` are executed against the same sandbox
7. Results of both queries are compared using value-based comparison
8. Sandbox schema is dropped immediately in `finally` block
9. `{ columns, rows, rowCount, isCorrect }` returned to frontend
10. Frontend shows ✅ Correct or ❌ Wrong Answer verdict

This sandbox approach ensures:
- Each query runs in complete isolation
- No data leaks between users
- Dangerous queries (DROP, DELETE, INSERT etc.) are blocked before execution
- Both user query and expected query run on identical data

---

## How Answer Checking Works

Instead of storing static expected output rows, each assignment stores an `expectedQuery` — the correct SQL solution. Both the student's query and the expected query are executed against the same sandbox data and their outputs are compared.

```
Student SQL  → run in sandbox → student_rows  ┐
                                                ├── compareResults() → ✅ or ❌
Expected SQL → run in sandbox → expected_rows ┘
```

This approach handles:
- Different column aliases (`AS count` vs `AS employee_count` vs `AS total`) ✅
- Different row ordering ✅
- Different column ordering ✅
- Numbers vs strings from database ✅

---

## MongoDB Assignment Schema

```json
{
  "title": "Find High Salary Employees",
  "description": "Easy",
  "question": "List all employees earning more than 50,000",
  "sampleTables": [
    {
      "tableName": "employees",
      "columns": [
        { "columnName": "id",         "dataType": "INTEGER" },
        { "columnName": "name",       "dataType": "TEXT" },
        { "columnName": "salary",     "dataType": "INTEGER" },
        { "columnName": "department", "dataType": "TEXT" }
      ],
      "rows": [
        { "id": 1, "name": "Alice",   "salary": 45000, "department": "HR" },
        { "id": 2, "name": "Bob",     "salary": 60000, "department": "Engineering" },
        { "id": 3, "name": "Charlie", "salary": 75000, "department": "Engineering" },
        { "id": 4, "name": "Diana",   "salary": 48000, "department": "Sales" }
      ]
    }
  ],
  "expectedQuery": "SELECT * FROM employees WHERE salary > 50000"
}
```

---

## Test Queries

### Assignment 1 — Find High Salary Employees (Easy)
```sql
-- correct
SELECT * FROM employees WHERE salary > 50000

-- wrong condition
SELECT * FROM employees WHERE salary > 70000

-- syntax error
SELECT * FORM employees WHERE salary > 50000
```

### Assignment 2 — Department-wise Employee Count (Medium)
```sql
-- correct
SELECT department, COUNT(*) AS employee_count
FROM employees
GROUP BY department

-- missing GROUP BY
SELECT department, COUNT(*) FROM employees
```

### Assignment 3 — Total Order Value per Customer (Medium)
```sql
-- correct
SELECT c.name, SUM(o.amount) AS total_order_value
FROM customers c
JOIN orders o ON c.id = o.customer_id
GROUP BY c.name

-- missing JOIN
SELECT name, SUM(amount) FROM orders GROUP BY name
```

### Assignment 4 — Highest Paid Employee (Hard)
```sql
-- correct
SELECT * FROM employees
WHERE salary = (SELECT MAX(salary) FROM employees)

-- wrong approach
SELECT * FROM employees ORDER BY salary DESC
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Backend server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `POSTGRESQL_URI` | PostgreSQL connection string |
| `GROQ_API_KEY` | Groq API key for AI hints |

---

## Key Design Decisions

**Why MongoDB for assignments?**
Assignment data (questions, sample tables, expected query) is document-shaped and varies per assignment. MongoDB's flexible schema fits this perfectly.

**Why PostgreSQL for query execution?**
Students write real SQL — PostgreSQL gives accurate, production-grade SQL execution with proper error messages.

**Why store `expectedQuery` instead of expected output rows?**
Storing a correct SQL query as ground truth is more robust than storing static rows. Both queries run on the same sandbox data so comparison is always accurate regardless of column aliases or ordering.

**Why the sandbox pattern?**
Creating a temporary schema per query ensures complete isolation. Even if a student writes `DROP TABLE`, it only affects their temporary sandbox which gets cleaned up immediately in a `finally` block.

**Why Groq over OpenAI/Gemini?**
Groq is completely free with no billing setup required, and LLaMA 3.3-70b is fast and accurate enough for SQL tutoring hints. It also receives the table schema and any error messages so hints are context-aware.