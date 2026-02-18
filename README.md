# User CRUD API

A simple and efficient REST API built with Node.js for managing users with CRUD (Create, Read, Update, Delete) operations.

## Features

- ✅ **Create User** - Add new users to the database
- ✅ **Read User** - Retrieve user information by ID or list all users
- ✅ **Update User** - Modify existing user details
- ✅ **Delete User** - Remove users from the database

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (or your chosen database)
- **Package Manager**: npm

## Installation

```bash
git clone <https://github.com/Ram79github/REST-API-using-Nodejs-.git >
cd <>
npm install
```

## Getting Started

```bash
npm start
```

The server will run on `http://localhost:8000` (or your configured port).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create a new user | you can check post new user request by using postman |also, for creat new user you must send first_name,last_name,email,gender,job_title of the user in raw (x-www-urlencoded) in this form
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PATCH| `api/users/:id` | Update user by ID |
| DELETE | `/api/users/:id` | Delete user by ID |

## Usage Examples
to create ,update ,patch,delete use postman. iam not create UI yet so please check manually

### Create a User
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{"first_name": "John","last_name":"Doe" "email": "john@example.com", "gender":"male","job_title":"software egg"}'
```

### Get All Users
```bash
curl http://localhost:8000/api/users
```

### Update a User
```bash
curl -X PUT http://localhost:8000/api/users/id \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe"}'
```

### Delete a User
```bash
curl -X DELETE http://localhost:8000/api/users/1
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is licensed under the MIT License.
