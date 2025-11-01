const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (!token) {
      return res.status(401).json({ 
        error: "Please log in to access this resource" 
      });
    }
    
    // Verify token
    const secretKey = process.env.JWT_SECRET || "SECRET_KEY";
    
    jwt.verify(token, secretKey, (err, payload) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          return res.status(401).json({ 
            error: "Your session has expired. Please log in again" 
          });
        }
        
        return res.status(403).json({ 
          error: "Authentication failed. Please log in again" 
        });
      }
      
      // Attach user info to request object
      req.user = payload;
      next();
    });
    
  } catch (err) {
    console.error("Authentication error:", err);
    res.status(500).json({ 
      error: "Unable to verify your identity. Please try logging in again" 
    });
  }
};

module.exports = { authenticateToken };