# Student Team Management App

## Project Description
The Student Team Management App is a full-stack MERN (MongoDB, Express, React, Node.js) application that allows users to manage a team of students or members. It provides a user-friendly interface to add new members with their profile pictures, view the list of all members, and see detailed information for each specific member. The application features a robust backend with MongoDB for data persistence and a responsive frontend built with React.

## Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <your-repository-name>
   ```

2. **Install Server Dependencies:**
   Navigate to the `server` directory and install the required npm packages:
   ```bash
   cd server
   npm install
   ```

3. **Install Client Dependencies:**
   Navigate to the `client` directory and install the required npm packages:
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup:**
   Ensure you have a MongoDB instance running locally on `mongodb://127.0.0.1:27017` or update the connection string in `server.js` accordingly.

## How to run the app

You will need two separate terminal windows to run both the frontend and backend servers simultaneously.

### 1. Run the Backend Server
In your first terminal window, navigate to the `server` directory and start the Node server:
```bash
cd server
npm run dev
```
*The backend server will start on `http://localhost:5000`.*

### 2. Run the Frontend Client
In your second terminal window, navigate to the `client` directory and start the React application:
```bash
cd client
npm start
```
*The frontend React app will start on `http://localhost:3000` and automatically open in your default browser.*

## API Endpoints

The backend Express server provides the following RESTful API endpoints under `/api/members`:

| Method | Endpoint | Description | Payload / Parameters |
|--------|----------|-------------|----------------------|
| `POST` | `/api/members` | Add a new member | Form data including `name`, `role`, `email`, `contact`, `additionalDetails`, and a profile `image` file |
| `GET` | `/api/members` | Get a list of all members | None |
| `GET` | `/api/members/:id` | Get details of a specific member | `id`: The MongoDB ObjectId of the member |
