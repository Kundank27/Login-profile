# 🚀 Full Stack Profile App

A complete full-stack application with authentication, profile management, image upload, and protected routes.

---

## 🧰 Tech Stack

### Frontend

* React
* Axios
* React Router
* Tailwind CSS

### Backend

* NestJS
* TypeORM
* MySQL

---

## ✨ Features

* 🔐 User Registration & Login
* 🔑 Password Hashing (bcrypt)
* 🛡️ Protected Routes
* 👤 Profile Management
* 🖼️ Profile Image Upload
* 📝 Bio Update
* 💾 MySQL Database Integration

---

## 📁 Project Structure

```
profile-app/
 ├── client/       # React frontend
 ├── backend/      # NestJS backend
```

---

## ⚙️ Prerequisites

Before running this project, make sure you have:

* Node.js (v16+ recommended)
* npm
* MySQL (via XAMPP or standalone)
* Git

---

## 📥 Installation (Step-by-Step)

### 1️⃣ Clone the repository

```
git clone https://github.com/Kundank27/Login-profile.git
cd Login-profile
```

---

## 🛠️ Backend Setup (NestJS)

### Go to backend folder:

```
cd login-profile
```

### Install dependencies:

```
npm install
```

### Configure Database:

* Open phpMyAdmin
* Create a database:

```
nest_app
```

### Update database config (if needed):

Inside `app.module.ts`:

```
username: 'root'
password: ''
database: 'nest_app'
```

---

### Start backend server:

```
npm run start
```

Backend will run on:

```
http://localhost:3000
```

---

## 🎨 Frontend Setup (React)

### Open new terminal and go to client:

```
cd client
```

### Install dependencies:

```
npm install
```

### Start frontend:

```
npm start
```

Frontend will run on:

```
http://localhost:3001
```

---

## 🔗 API Endpoints

### Auth

* POST `/auth/register`
* POST `/auth/login`

### User

* GET `/users/profile?email=...`
* PUT `/users/update`
* POST `/users/upload`

---

## 📸 Image Upload

* Uploaded images are stored in `/uploads` folder
* This folder is ignored in `.gitignore`

---

## 🔐 Important Notes

❌ Do NOT upload these to Git:

* `node_modules/`
* `.env`
* `uploads/`
* `dist/`

---

## ▶️ How to Use

1. Register a new user
2. Login with same credentials
3. Access dashboard
4. Go to profile page
5. Upload profile image
6. Update bio and details

---

## 🚀 Future Improvements

* JWT Authentication
* Cloud image upload (Cloudinary)
* Better UI/UX
* Deployment (Vercel + Render)

---

## 👨‍💻 Author

Developed by **Kundan Kumawat**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
