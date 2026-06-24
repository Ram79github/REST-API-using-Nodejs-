# 🚀 User CRUD REST API

A simple and efficient **RESTful API** built with **Node.js**, **Express.js**, and **MongoDB** that performs complete **CRUD (Create, Read, Update, Delete)** operations for user management.

This project is ideal for learning backend development fundamentals, REST API design, Express routing, database integration, and API testing using Postman.

---

## ✨ Features

### 👤 User Management

* ✅ Create new users
* ✅ Retrieve all users
* ✅ Retrieve a specific user by ID
* ✅ Update existing user details
* ✅ Delete users from the database

### ⚡ API Capabilities

* RESTful API architecture
* Express.js routing
* MongoDB database integration
* JSON responses
* Request validation
* Postman testing support

---

# 🛠️ Tech Stack

| Technology   | Purpose            |
| ------------ | ------------------ |
| 🟢 Node.js   | JavaScript Runtime |
| ⚡ Express.js | Backend Framework  |
| 🍃 MongoDB   | Database           |
| 📦 npm       | Package Manager    |
| 🧪 Postman   | API Testing        |

---

# 📂 Project Structure

```text
User-CRUD-API/
│
├── models/
├── routes/
├── controllers/
├── database/
├── index.js
├── package.json
└── README.md
```

---

# 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/Ram79github/REST-API-using-Nodejs-.git
```

Navigate to the project directory:

```bash
cd REST-API-using-Nodejs-
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Run the Server

Start the development server:

```bash
npm start
```

The server will run on:

```text
http://localhost:8000
```

Or on the port specified in your environment configuration.

---

# 📡 API Endpoints

| Method | Endpoint         | Description         |
| ------ | ---------------- | ------------------- |
| POST   | `/api/users`     | Create a new user   |
| GET    | `/api/users`     | Get all users       |
| GET    | `/api/users/:id` | Get user by ID      |
| PATCH  | `/api/users/:id` | Update user details |
| DELETE | `/api/users/:id` | Delete a user       |

---

# 📝 Request Body

When creating a new user, send the following fields:

| Field      | Type   |
| ---------- | ------ |
| first_name | String |
| last_name  | String |
| email      | String |
| gender     | String |
| job_title  | String |

### Example Request Body

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "gender": "Male",
  "job_title": "Software Engineer"
}
```

---

# 🧪 Testing with Postman

Since this project currently focuses on backend functionality, there is **no frontend UI available yet**.

You can test all API endpoints using:

* Postman
* Thunder Client
* Insomnia
* cURL

For **POST**, **PATCH**, and **DELETE** requests, use Postman or any API testing tool.

---

# 📖 Usage Examples

## Create User

```bash
curl -X POST http://localhost:8000/api/users \
-H "Content-Type: application/json" \
-d '{
  "first_name":"John",
  "last_name":"Doe",
  "email":"john@example.com",
  "gender":"Male",
  "job_title":"Software Engineer"
}'
```

---

## Get All Users

```bash
curl http://localhost:8000/api/users
```

---

## Get User By ID

```bash
curl http://localhost:8000/api/users/:id
```

---

## Update User

```bash
curl -X PATCH http://localhost:8000/api/users/:id \
-H "Content-Type: application/json" \
-d '{
  "job_title":"Senior Software Engineer"
}'
```

---

## Delete User

```bash
curl -X DELETE http://localhost:8000/api/users/:id
```

---

# 🎯 Learning Outcomes

This project demonstrates:

* REST API Development
* Express.js Routing
* CRUD Operations
* MongoDB Integration
* Request Handling
* Middleware Usage
* API Testing
* Backend Project Structure

---

# 🔮 Future Improvements

Planned enhancements:

* 🔐 JWT Authentication
* 🔑 User Login & Registration
* 📄 Pagination
* 🔍 Search & Filtering
* ✅ Input Validation
* 🛡️ Error Handling Middleware
* 📚 Swagger API Documentation
* 🎨 React Frontend Dashboard

---

# 🤝 Contributing

Contributions are welcome!

If you'd like to improve this project:

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Open a Pull Request

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps support future development and improvements.

---

# 📄 License

This project is licensed under the MIT License.

---

### 👨‍💻 Built With

* Node.js
* Express.js
* MongoDB
* JavaScript (ES6+)
* Postman
