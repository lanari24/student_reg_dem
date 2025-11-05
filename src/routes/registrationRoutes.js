const express = require('express');
const router = express.Router();
const { registerUser, getAllUsers } = require('../controllers/registrationController');
const { validateRegistration } = require('../middleware/validation');

// Registration endpoint
router.post('/register', validateRegistration, registerUser);

// Get all users (optional)
router.get('/users', getAllUsers);

module.exports = router;