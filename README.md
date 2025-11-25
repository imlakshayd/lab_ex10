# React Redux and JWT Demo Application

A full-stack demonstration application showcasing **React Redux** for state management and **JWT (JSON Web Token)** for authentication.

## 📋 Table of Contents
- [Concepts Demonstrated](#concepts-demonstrated)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [How It Works](#how-it-works)
- [Redux Concepts Explained](#redux-concepts-explained)
- [JWT Concepts Explained](#jwt-concepts-explained)
- [Demo Credentials](#demo-credentials)

## 🎯 Concepts Demonstrated

### Redux Concepts
1. **State** - Application state stored in Redux store
2. **Store** - Centralized store managing authentication state
3. **Reducer** - `authSlice` handles state updates
4. **Action** - `loginStart`, `loginSuccess`, `loginFailure`, `logout`
5. **Dispatch** - Triggering actions from components
6. **Subscribe** - Components subscribing to state changes via `useSelector`

### JWT Concepts
- Token generation on successful login
- Token storage in localStorage
- Token verification for protected routes
- Token-based authentication flow

## 📁 Project Structure

```
lab_ex10/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx          # Login component (Dispatch)
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.jsx      # Protected component (Subscribe)
│   │   │   └── Dashboard.css
│   │   ├── store/
│   │   │   ├── store.js           # Redux Store configuration
│   │   │   └── authSlice.js       # Auth Reducer & Actions
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
└── server/                 # Express backend
    ├── index.js            # JWT authentication server
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm

### Install Dependencies

#### Backend (Server)
```bash
cd server
npm install
```

#### Frontend (Client)
```bash
cd client
npm install
```

## ▶️ Running the Application

### Start the Backend Server
```bash
cd server
npm start
```
Server will run on `http://localhost:5000`

### Start the Frontend
```bash
cd client
npm start
```
Client will run on `http://localhost:3000`

## 🔧 How It Works

### Authentication Flow

1. **User Login**
   - User enters credentials in Login component
   - `loginStart` action is dispatched (loading state)
   - Credentials sent to backend `/login` endpoint
   - Backend validates credentials and generates JWT token
   - Frontend receives token and user data
   - `loginSuccess` action is dispatched with token and user
   - Token stored in Redux state and localStorage

2. **Accessing Protected Data**
   - Dashboard component subscribes to auth state via `useSelector`
   - User clicks "Fetch Protected Data"
   - Request sent to `/protected` endpoint with JWT in Authorization header
   - Backend verifies JWT token
   - Protected data returned if token is valid

3. **Logout**
   - User clicks logout button
   - `logout` action is dispatched
   - Redux state cleared
   - Token removed from localStorage
   - User redirected to login screen

## 🔴 Redux Concepts Explained

### 0 - State
The application state is defined in `authSlice.js`:
```javascript
{
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null
}
```

### 1 - Store
Configured in `store.js` using Redux Toolkit's `configureStore`:
```javascript
const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
```

### 2 - Reducer
The `authSlice` reducer handles state updates based on dispatched actions:
- Manages authentication state transitions
- Updates user, token, loading, and error states

### 3 - Action
Four main actions are defined:
- `loginStart()` - Sets loading state
- `loginSuccess(payload)` - Stores user and token
- `loginFailure(error)` - Stores error message
- `logout()` - Clears authentication state

### 4 - Dispatch
Actions are dispatched from components:
```javascript
dispatch(loginStart());
dispatch(loginSuccess({ user, token }));
dispatch(logout());
```

### 5 - Subscribe
Components subscribe to state changes using `useSelector`:
```javascript
const { user, token, isAuthenticated } = useSelector((state) => state.auth);
```

## 🔐 JWT Concepts Explained

### Token Generation (Backend)
```javascript
const token = jwt.sign(
  { id: user.id, username: user.username, name: user.name },
  SECRET_KEY,
  { expiresIn: '1h' }
);
```

### Token Verification (Backend)
```javascript
jwt.verify(token, SECRET_KEY, (err, decoded) => {
  if (err) return res.status(401).json({ message: 'Invalid token' });
  req.user = decoded;
  next();
});
```

### Token Usage (Frontend)
```javascript
axios.get('http://localhost:5000/protected', {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

## 🔑 Demo Credentials

- **Username:** demo | **Password:** password123
- **Username:** admin | **Password:** admin123

## 📸 Features

- ✅ User authentication with JWT
- ✅ Redux state management
- ✅ Protected routes
- ✅ Token persistence in localStorage
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive UI design
- ✅ Logout functionality

## 🛠️ Technologies Used

### Frontend
- React
- Redux Toolkit
- React-Redux
- Axios

### Backend
- Express
- JSON Web Token (jsonwebtoken)
- CORS

## 📝 Notes

- This is a demonstration application for learning purposes
- In production, use environment variables for secrets
- Implement HTTPS for secure token transmission
- Add token refresh mechanism for better security
- Use secure password hashing (bcrypt) for real applications

---

**Created for educational purposes to demonstrate React Redux and JWT concepts.**
