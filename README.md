# 💬 Full Stack Real-Time Chat Application

## 📌 About
I have created a **full-stack chat application** that allows users to send and receive messages instantly.  
The frontend is built with **React** and **Redux** for state management, while the backend is developed using **Node.js** and **Express.js**.  
For persistent data storage, I have used **MySQL** with **Sequelize ORM**, and **Socket.IO** is implemented for **real-time messaging**.

---

## 🚀 Features
- 🔑 **User Authentication** (JWT-based login and signup)
- 💬 **Real-time messaging** using Socket.IO
- 🗂 **Private chats** between users
- 🛠 **User-friendly UI** with responsive design
- 🗃 **Persistent storage** using MySQL and Sequelize ORM
- ⚡ **Optimized state management** using Redux
- 🐳 Ready for **Docker** containerization (optional)

---

## 🏗 Tech Stack

### **Frontend**
- React.js
- Redux Toolkit
- Axios
- CSS / Tailwind (if used)

### **Backend**
- Node.js
- Express.js
- Sequelize ORM
- JWT (JSON Web Tokens)
- Bcrypt (password hashing)
- Socket.IO

### **Database**
- MySQL

### **Tools & Others**
- Git & GitHub
- Postman (API testing)
- Docker (optional deployment)
- AWS / Any hosting service (if deployed)

---

## 📂 Project Structure

```
chat-app/
│── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.js
│   │   ├── index.js
│
│── .gitignore
│── package.json
│── README.md
```

---

## ⚙️ Installation & Setup

### **1. Clone the repository**
```bash
git clone https://github.com/your-username/chat-app.git
cd chat-app
```

### **2. Backend Setup**
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=chatdb
JWT_SECRET=your_jwt_secret
```
Run backend:
```bash
npm start
```

### **3. Frontend Setup**
```bash
cd ../frontend
npm install
```
Run frontend:
```bash
npm run dev
```

---

## 🔗 API Endpoints (Backend)

| Method | Endpoint           | Description             |
|--------|--------------------|-------------------------|
| POST   | /api/auth/register | Register a new user     |
| POST   | /api/auth/login    | Login user              |
| GET    | /api/users         | Get all users           |
| GET    | /api/messages/:id  | Get messages with user  |
| POST   | /api/messages      | Send a new message      |

---

## 🔴 Real-time Events (Socket.IO)
- **connect** → User connects to the socket
- **send_message** → Sends a new message to a user
- **receive_message** → Receives a message in real-time
- **disconnect** → User disconnects

---


## 🙌 Acknowledgements
Special thanks to:
- [React](https://reactjs.org/)
- [Node.js](https://nodejs.org/)
- [Socket.IO](https://socket.io/)
- [Sequelize](https://sequelize.org/)
- [MySQL](https://www.mysql.com/)
