# Transaction Processing System

This project is a full-stack application consisting of:

* **Backend**: Ruby on Rails API (`transaction-api`)
* **Frontend**: React dashboard (`transaction-dashboard`)

It allows users to:

* View transactions
* Filter by category
* Calculate total spending
* Handle API failures gracefully
---

## 🧱 Tech Stack

### Backend

* Ruby `3.1+`
* Rails `8.0.4`
* PostgreSQL
* Puma
* Rack CORS

### Frontend

* React (with hooks)
* Fetch API
---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd interview-aqb-kb
```
---

## 🚀 Backend Setup (`transaction-api`)

### Install dependencies

```bash
cd transaction-api
bundle install
```

### Database setup

```bash
rails db:create
rails db:migrate
```

### Seed data

```bash
rails db:seed
```

### Start the server

```bash
rails server
```

Backend will run on:

```
http://localhost:3000
```

---

## 💻 Frontend Setup (`transaction-dashboard`)

### Install dependencies

```bash
cd transaction-dashboard
npm install
```

### Start the app

```bash
npm start
```

Frontend will run on:

```
http://localhost:3001
```

---

## 🔗 API Endpoint

```
GET /api/transactions
```

### Sample Response

```json
[
  {
    "id": 1,
    "description": "Transaction One",
    "amount": 200,
    "category": "food",
    "status": "settled"
  }
]
```

---

## 🌐 CORS Configuration

CORS is enabled using `rack-cors` to allow requests from the frontend.

File:

```
config/initializers/cors.rb
```

---


## 📦 Services Used

* PostgreSQL (database)
---

## 📁 Project Structure

```
interview-aqb-kb/
├── transaction-api/        # Rails API
├── transaction-dashboard/  # React App
```

---

## ✨ Future Improvements

* Authentication (JWT)
* Pagination & sorting
* Docker setup for full stack
---

## 👨‍💻 Author

Kashish Bhutani
