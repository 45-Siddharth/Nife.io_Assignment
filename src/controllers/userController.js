const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


const registerUser = async (req, res) => {
  try {
    const { username, email, password_hash} = req.body;

    // Check if all required fields are provided
    if (!username || !email || !password_hash) {
      return res.status(400).json({ 
        error: "All fields are required",
        details: {
          username: !username ? "Username is required" : null,
          email: !email ? "Email is required" : null,
          password: !password_hash ? "Password is required" : null
        }
      });
    }

    // Trim whitespace from inputs
    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password_hash.trim();

    // Validate username
    if (trimmedUsername.length < 3) {
      return res.status(400).json({ 
        error: "Username must be at least 3 characters long" 
      });
    }

    if (trimmedUsername.length > 30) {
      return res.status(400).json({ 
        error: "Username must not exceed 30 characters" 
      });
    }

    // Check for valid username format (alphanumeric, underscores, hyphens only)
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    if (!usernameRegex.test(trimmedUsername)) {
      return res.status(400).json({ 
        error: "Username can only contain letters, numbers, underscores, and hyphens" 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({ 
        error: "Invalid email format" 
      });
    }

    // Validate password strength
    if (trimmedPassword.length < 8) {
      return res.status(400).json({ 
        error: "Password must be at least 8 characters long" 
      });
    }

    if (trimmedPassword.length > 128) {
      return res.status(400).json({ 
        error: "Password must not exceed 128 characters" 
      });
    }

    // Check password complexity (at least one uppercase, one lowercase, one number)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
    if (!passwordRegex.test(trimmedPassword)) {
      return res.status(400).json({ 
        error: "Password must contain at least one uppercase letter, one lowercase letter, and one number" 
      });
    }
    
    // Check if email already exists
    const existingUserByEmail = await User.findUserByEmail(trimmedEmail);
    if (existingUserByEmail) {
      return res.status(409).json({ 
        error: "An account with this email already exists" 
      });
    }

    // Check if username already exists
    const existingUserByUsername = await User.findUserByUsername(trimmedUsername);
    if (existingUserByUsername) {
      return res.status(409).json({ 
        error: "This username is already taken" 
      });
    }
    
    const hashedPassword = await bcrypt.hash(trimmedPassword, 12);

    // Create user in database
    const result = await User.createUser({
      username: trimmedUsername,
      email: trimmedEmail,
      password_hash: hashedPassword,
    });
    
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: result.lastID,
        username: trimmedUsername,
        email: trimmedEmail
      }
    });

  } catch (err) {
    console.error("Registration error:", err);
    
    // Handle specific database errors
    if (err.code === 'SQLITE_CONSTRAINT' || err.code === '23505') {
      return res.status(409).json({ 
        error: "User with this email or username already exists" 
      });
    }

    // Generic error response (don't expose internal details)
    res.status(500).json({ 
      error: "An error occurred during registration. Please try again later." 
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { username, password_hash } = req.body;
    
    // Check if all required fields are provided
    if (!username || !password_hash) {
      return res.status(400).json({ 
        error: "All fields are required",
        details: {
          username: !username ? "Username is required" : null,
          password: !password_hash ? "Password is required" : null
        }
      });
    }
    
    // Trim inputs
    const trimmedUsername = username.trim();
    const trimmedPassword = password_hash.trim();
    
    // Validate username
    if (trimmedUsername.length < 3) {
      return res.status(400).json({ 
        error: "Username must be at least 3 characters long" 
      });
    }

    if (trimmedUsername.length > 30) {
      return res.status(400).json({ 
        error: "Username must not exceed 30 characters" 
      });
    }

    // Check for valid username format (alphanumeric, underscores, hyphens only)
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    if (!usernameRegex.test(trimmedUsername)) {
      return res.status(400).json({ 
        error: "Username can only contain letters, numbers, underscores, and hyphens" 
      });
    }
    
    // Basic password validation
    if (trimmedPassword.length < 1) {
      return res.status(400).json({ 
        error: "Password cannot be empty" 
      });
    }
    
    const user = await User.findUserByUsername(trimmedUsername);
    
    if (!user) {
      return res.status(401).json({ 
        error: "Invalid username or password" 
      });
    }
    
    const isPasswordValid = await bcrypt.compare(trimmedPassword, user.password_hash);
    
    if (!isPasswordValid) {
      return res.status(401).json({ 
        error: "Invalid username or password" 
      });
    }
    
    const secretKey = process.env.JWT_SECRET || "SECRET_KEY";
    
    if (!process.env.JWT_SECRET) {
      console.warn("WARNING: JWT_SECRET not set in environment variables. Using fallback.");
    }
    
    // Create token payload with user information
    const tokenPayload = {
      user_id: user.user_id,
      username: user.username
    };
    
    // Generate JWT token
    const token = jwt.sign(
      tokenPayload,
      secretKey,
      { 
        expiresIn: "1h"
      }
    );
    
    res.status(200).json({
      success: true,
      message: "Login successful",
      token: token,
      user: {
        id: user.user_id,
        username: user.username,
        email: user.email
      }
    });
    
  } catch (err) {
    console.error("Login error:", err);
    
    // Handle specific database errors
    if (err.code === 'SQLITE_ERROR' || err.code === 'ER_ACCESS_DENIED_ERROR') {
      return res.status(500).json({ 
        error: "Database connection error. Please try again later." 
      });
    }
    
    res.status(500).json({ 
      error: "An error occurred during login. Please try again later." 
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.user_id;
    
    const user = await User.findUserById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        error: "User not found" 
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user.user_id,
        username: user.username,
        email: user.email
      }
    });

  } catch (err) {
    console.error("Get profile error:", err);
    
    res.status(500).json({ 
      error: "An error occurred while fetching profile. Please try again later." 
    });
  }
};

module.exports = {registerUser,loginUser,getUserProfile}