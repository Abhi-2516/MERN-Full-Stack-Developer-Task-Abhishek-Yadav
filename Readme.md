# 📝 Simple Task Management System

A **full‑stack task management system** built with **React, Node.js, Express, and MongoDB**.
The application supports **authentication, role‑based access (Admin/User), task assignment, priority management, pagination, and a modern UI**.

This project was built as an end‑to‑end system focusing on **real‑world workflows, clean architecture, and production‑ready UX**.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* User registration and login
* JWT‑based authentication
* Protected routes
* Role‑based access (Admin / User)

---

### 👥 User Management (Admin)

* View all registered users
* Delete users (except admins)
* Assign tasks to specific users
* Users can only see tasks assigned to them

---

### 📝 Task Management

* Create tasks with:

  * Title
  * Description
  * Due date
  * Priority (High / Medium / Low)
* Edit existing tasks
* Delete tasks with confirmation dialog
* View full task details on a separate page
* Mark tasks as **Pending / Completed**

---

### 📋 Task Listing

* Paginated task list
* AJAX‑based data fetching (no page reload)
* User‑specific task visibility

---

### 🎯 Priority Management

* High / Medium / Low priorities
* Color‑coded task cards
* Priority can be updated while editing tasks

| Priority | Color  |
| -------- | ------ |
| High     | Red    |
| Medium   | Yellow |
| Low      | Green  |

---

### 🎨 UI / UX

* Modern authentication screens (Login & Register)
* Clean, readable dashboard layout
* Responsive design
* Clear visual hierarchy

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React Router
* Context API

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

## 📂 Project Structure

```
task-management-system/
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── context/
    │   ├── services/
    │   └── App.jsx
```

---

## ▶️ How to Run Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Abhi-2516/MERN-Full-Stack-Developer-Task-Abhishek-Yadav
cd task-management-system
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create a `.env` file in `backend/`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

Backend runs on:

```
http://localhost:5000
```

---

## 🎥 Demo Video

A short walkthrough video (5–7 minutes) demonstrates:

* Authentication flow
* Role‑based access
* Task creation, editing, deletion
* Pagination and priority management
* Admin user management

Video link shared in submission google form

---

## 📌 Key Highlights

* Role‑based access control
* Scalable backend architecture
* Clean frontend component structure
* Real‑world UX decisions
* Fully meets all assignment requirements

---

## 👨‍💻 Author

**Abhishek Yadav**
B.Tech CSE | Full‑Stack Developer

## Contact 
**2516abhi43@gmail.com**
---

