const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'your-secret-key-demo-only'; // In production, use environment variables

// Middleware
app.use(cors());
app.use(express.json());

// Mock user database
const users = [
  { id: 1, username: 'demo', password: 'password123', name: 'Demo User' },
  { id: 2, username: 'admin', password: 'admin123', name: 'Admin User' }
];

// Login endpoint - generates JWT
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, username: user.username, name: user.name },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, username: user.username, name: user.name }
  });
});

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(403).json({ message: 'No token provided' });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
};

// Protected endpoint - requires valid JWT
app.get('/protected', verifyToken, (req, res) => {
  res.json({
    message: 'This is protected data',
    user: req.user,
    data: {
      secretInfo: 'You have successfully accessed protected content!',
      timestamp: new Date().toISOString()
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('\nDemo credentials:');
  console.log('Username: demo, Password: password123');
  console.log('Username: admin, Password: admin123');
});
