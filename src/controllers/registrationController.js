const db = require('../config/database');

const registerUser = async (req, res) => {
  try {
    const {
      first_name,
      second_name,
      email,
      phone_number,
      gender,
      location,
      role_types,
      motivation
    } = req.body;

    // Check if email already exists
    const [existingUser] = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        status: 409,
        message: "Email already registered"
      });
    }

    // Insert new user
    const [result] = await db.query(
      `INSERT INTO users 
      (first_name, second_name, email, phone_number, gender, location, role_types, motivation) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [first_name, second_name, email, phone_number, gender, location, role_types, motivation]
    );

    res.status(200).json({
      status: 200,
      message: "Account successfully registered"
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      status: 500,
      message: "Internal server error"
    });
  }
};

// Get all users (optional - for testing)
const getAllUsers = async (req, res) => {
  try {
    const [users] = await db.query('SELECT * FROM users ORDER BY created_at DESC');
    res.status(200).json({
      status: 200,
      data: users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      status: 500,
      message: "Internal server error"
    });
  }
};

module.exports = { registerUser, getAllUsers };
