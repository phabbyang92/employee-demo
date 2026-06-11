# Employee Management Demo

一个使用 MongoDB + Node.js + Express + React 搭建的员工管理系统 Demo。
该项目实现了基础的数据库增删改查功能，包括新增员工、查看员工列表、编辑员工信息和删除员工。

## Tech Stack

Frontend

- React
- Vite
- Axios
- CSS

Backend

- Node.js
- Express
- Mongoose
- CORS
- dotenv
- nodemon

Database

- MongoDB

## Important Notes

1. node_modules is not included
   - After cloning this project, you need to install dependencies manually:

```txt
npm install
```

2. .env is not included
   - After cloning the project, create your own .env file inside the backend folder:
   - Your backend/.env file should look like this:

```txt
MONGO_URI=mongodb://127.0.0.1:27017/employee_demo
PORT=5001
```

## Features

- Add new employees
- View all employees
- Edit employee information
- Delete employees
- Store employee data in MongoDB
- Connect React frontend with Express backend through RESTful APIs

## Project Structure

```txt
employee-demo/
├── backend/
│   ├── models/
│   │   └── Employee.js
│   ├── routes/
│   │   └── employees.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
└── README.md
```

## API Endpoints

The backend provides the following RESTful APIs:

```txt
Method	Endpoint	Description
GET	/api/employees	Get all employees
GET	/api/employees/:id	Get one employee by ID
POST	/api/employees	Create a new employee
PUT	/api/employees/:id	Update an employee
DELETE	/api/employees/:id	Delete an employee
```

## Employee Data Model

Each employee has the following fields:

{
name: String,
email: String,
position: String,
department: String,
salary: Number
}

Example:

{
name: "Alice Wang",
email: "alice@example.com",
position: "Software Engineer",
department: "Engineering",
salary: 90000
}

## How to Run This Project Locally

Follow the steps below to run this project on your local machine.

### 1. Clone the Repository

```bash
https://github.com/phabbyang92/employee-demo.git
```

---

### 2. Install Backend Dependencies

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

This command will recreate the `backend/node_modules` folder.

The `node_modules` folder is not included in GitHub because it is large and can be regenerated from `package.json`.

---

### 3. Create the Backend `.env` File

The real `.env` file is not included in GitHub because it may contain sensitive information such as database URLs, usernames, passwords, or API keys.

Inside the `backend` folder, create a new file named:

```txt
.env
```

Your `backend/.env` file should look like this:

```env
MONGO_URI=mongodb://127.0.0.1:27017/employee_demo
PORT=5001
```

Make sure MongoDB is running locally before starting the backend.

---

### 4. Start the Backend Server

Inside the `backend` folder, run:

```bash
npm run dev
```

If the backend starts successfully, you should see:

```txt
MongoDB connected
Server running on port 5001
```

The backend server will run at:

```txt
http://localhost:5001
```

You can also test the backend in your browser:

```txt
http://localhost:5001
```

---

### 5. Install Frontend Dependencies

Open a new terminal window.

From the project root folder, go to the frontend folder:

```bash
cd frontend
```

If you are currently inside the `backend` folder, run:

```bash
cd ../frontend
```

Install frontend dependencies:

```bash
npm install
```

This command will recreate the `frontend/node_modules` folder.

---

### 6. Start the Frontend Server

Inside the `frontend` folder, run:

```bash
npm run dev
```

The frontend will usually run at:

```txt
http://localhost:5173
```

Open this URL in your browser.

---

## Running the Full Demo

You need to keep both the backend and frontend running at the same time.

### Terminal 1: Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```txt
http://localhost:5001
```

### Terminal 2: Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

The frontend sends API requests to the backend at:

```txt
http://localhost:5001/api/employees
```

## Main CRUD Workflow

Create

The user fills out the employee form and submits it.
The frontend sends a POST request to the backend.

axios.post("http://localhost:5001/api/employees", employeeData);

Read

When the page loads, the frontend sends a GET request to fetch all employees.

axios.get("http://localhost:5001/api/employees");

Update

When the user clicks the edit button, the employee data is loaded into the form.
After submitting, the frontend sends a PUT request.

axios.put(`http://localhost:5001/api/employees/${id}`, employeeData);

Delete

When the user clicks the delete button, the frontend sends a DELETE request.

axios.delete(`http://localhost:5001/api/employees/${id}`);

## Notes

- Make sure MongoDB is running before starting the backend.
- Make sure the backend is running before using the frontend.
- The backend runs on port 5001.
- The frontend usually runs on port 5173.
- The .env file should be placed inside the backend folder.
- If the frontend cannot find axios, run npm install axios inside the frontend folder.
