const validateRegistration = (req, res, next) => {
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

  // Check required fields
  if (!first_name || !second_name || !email || !phone_number || !gender || !location || !role_types || !motivation) {
    return res.status(400).json({
      status: 400,
      message: "All fields are required"
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      status: 400,
      message: "Invalid email format"
    });
  }

  // Phone validation (basic)
  const phoneRegex = /^\+?[0-9]{10,15}$/;
  if (!phoneRegex.test(phone_number.replace(/\s/g, ''))) {
    return res.status(400).json({
      status: 400,
      message: "Invalid phone number format"
    });
  }

  // Gender validation
  const validGenders = ['Male', 'Female', 'Other'];
  if (!validGenders.includes(gender)) {
    return res.status(400).json({
      status: 400,
      message: "Gender must be Male, Female, or Other"
    });
  }

  // Role validation
  const validRoles = ['collaborator', 'member', 'volunteer', 'partner'];
  if (!validRoles.includes(role_types)) {
    return res.status(400).json({
      status: 400,
      message: "Invalid role type"
    });
  }

  next();
};

module.exports = { validateRegistration };