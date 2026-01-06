# YS Backend – Neon PostgreSQL + Drizzle + Express

This backend project demonstrates how to connect **Neon Serverless PostgreSQL**
with **Node.js (Express)** using **Drizzle ORM**, following a clean and modular
backend architecture.

---

## 🛠️ Tech Stack

- Node.js (ES Modules)
- Express.js
- Drizzle ORM
- Neon Serverless PostgreSQL
- bcrypt (password hashing)
- zod (input validation)

---

## 📂 Project Structure
```
src/
├── config/
│ └── database.js
├── db/
│ └── schema.js
├── modules/
│ └── users/
│ ├── users.routes.js
│ ├── users.controller.js
│ ├── users.service.js
│ ├── users.repository.js
│ └── users.validation.js
├── routes.js
├── app.js
└── server.js
```
---

## 🚀 1. Create a Neon PostgreSQL Project

Go to **https://neon.tech** and click **New Project**.


<img src="readme/1.jpg" width=650>


Fill in:
- Project name (e.g. `ys` or `yesterday_story`)
- Cloud provider: **AWS**
- Region: **AWS US East 1 (N. Virginia)**


<img src="readme/2.jpg" width=650>


Click **Create** to finish.

---

## 🔑 2. Get Database Connection String

Open your project dashboard → click **Connect**.

<img src="readme/3.jpg" width=650>


Select:
- Branch: `production`
- Database: `neondb`
- Role: `neondb_owner`
- Enable **Connection pooling**

Copy the **PostgreSQL connection string**.


<img src="readme/4.jpg" width=650>


Example: 'postgresql://neondb_owner:password@ep-xxxx-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require'

---

## ⚙️ 3. Environment Configuration

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://neondb_owner:password@ep-xxxx-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require"
PORT=3000
```

<img src="readme/5.jpg" width=650>

---
## ⚙️ 4. Install Dependencies
```bash
npm install bcrypt dotenv drizzle-orm express zod
```
---
## ⚙️ 5. Create Tables with Drizzle ORM
Run this code in terminal 
```bash
npm run db:push
```
## ⚙️ 6. Run the Server
Run this
```bash
npm run dev
```
<img src="readme/6.jpg" width=650>

## 🔌 7. User API – Testing with API Client
➕ Create User

POST http://localhost:3000/api/users
## Request: 
body: 
```json
{
  "username": "jimmy",
  "email": "jimmy@test.com",
  "password": "123456"
}
```
## Response
```json
{
  "userId": 1,
  "username": "jimmy",
  "email": "jimmy@test.com",
  "passwordHash": "$2b$10$...",
  "role": "user",
  "createdAt": "2025-12-15T09:18:03.651Z"
}
```
<img src="readme/7.jpg" width=650>
<img src="readme/8.jpg" width=650>
<img src="readme/9.jpg" width=650>
<img src="readme/10.jpg" width=650>





