// server.js - MySQL Backend Server

const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'medicare',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test Database Connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MySQL Database');
    connection.release();
  } catch (error) {
    console.error('❌ MySQL connection error:', error.message);
  }
}

testConnection();

// Create Tables if they don't exist
async function createTables() {
  try {
    const connection = await pool.getConnection();
    
    // Create users table with phone field
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(20),
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✅ Database tables ready');
    connection.release();
  } catch (error) {
    console.error('❌ Error creating tables:', error.message);
  }
}

createTables();

// ==================== ROUTES ====================

// 1. SIGNUP ROUTE
app.post('/api/auth/signup', async (req, res) => {
  let connection;
  try {
    const { name, email, phone, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    connection = await pool.getConnection();

    // Check if user already exists
    const [existingUsers] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      connection.release();
      return res.status(400).json({ 
        success: false, 
        message: 'Email already registered' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const [result] = await connection.query(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, hashedPassword, 'user']
    );

    const userId = result.insertId;

    // Generate JWT token
    const token = jwt.sign(
      { userId: userId, email: email, role: 'user' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    connection.release();

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: userId,
        name: name,
        email: email,
        phone: phone,
        role: 'user',
      },
    });
  } catch (error) {
    if (connection) connection.release();
    console.error('Signup error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during registration' 
    });
  }
});

// 2. LOGIN ROUTE - Enhanced with role verification
app.post('/api/auth/login', async (req, res) => {
  let connection;
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide email and password' 
      });
    }

    connection = await pool.getConnection();

    // Check if user exists and get role from database
    const [users] = await connection.query(
      'SELECT id, name, email, phone, password, role FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      connection.release();
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials. User not found.' 
      });
    }

    const user = users[0];

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      connection.release();
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid email or password' 
      });
    }

    // Generate JWT token with role from database
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    connection.release();

    // Return response with role from database
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role, // Role directly from MySQL database
      },
    });
  } catch (error) {
    if (connection) connection.release();
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
});

// 3. CREATE ADMIN ROUTE
app.post('/api/auth/create-admin', async (req, res) => {
  let connection;
  try {
    const { name, email, password, secretKey } = req.body;

    // Secret key to prevent unauthorized admin creation
    if (secretKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(403).json({ 
        success: false, 
        message: 'Unauthorized' 
      });
    }

    connection = await pool.getConnection();

    // Check if admin already exists
    const [existingAdmins] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existingAdmins.length > 0) {
      connection.release();
      return res.status(400).json({ 
        success: false, 
        message: 'Admin already exists' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert admin
    const [result] = await connection.query(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, null, hashedPassword, 'admin']
    );

    const adminId = result.insertId;

    connection.release();

    res.status(201).json({
      success: true,
      message: 'Admin created successfully',
      admin: {
        id: adminId,
        name: name,
        email: email,
        role: 'admin',
      },
    });
  } catch (error) {
    if (connection) connection.release();
    console.error('Create admin error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during admin creation' 
    });
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// ONE-TIME ADMIN SETUP - Run this once to create admin with hashed password
async function createInitialAdmin() {
  try {
    const connection = await pool.getConnection();
    
    // Check if admin already exists
    const [existingAdmin] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      ['admin@example.com']
    );
    
    if (existingAdmin.length === 0) {
      // Hash the password
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      // Insert admin
      await connection.query(
        'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
        ['Admin', 'admin@example.com', '03001234567', hashedPassword, 'admin']
      );
      
      console.log('✅ Initial admin created successfully!');
      console.log('   Email: admin@example.com');
      console.log('   Password: admin123');
    } else {
      console.log('ℹ️  Admin already exists');
    }
    
    connection.release();
  } catch (error) {
    console.error('❌ Error creating initial admin:', error.message);
  }
}

// Uncomment the line below to create admin on server start (comment it out after first run)
// createInitialAdmin();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});