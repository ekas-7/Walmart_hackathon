import jwt from 'jsonwebtoken'
import User from '../models/UserModel.js'

export const authenticateUser = async (req, res, next) => {
  try {
    // Get token from headers (Bearer token format)
    let token = req.headers.authorization;
    
    if (token && token.startsWith('Bearer ')) {
      token = token.slice(7); // Remove 'Bearer ' prefix
    } else {
      // Fallback to other token locations
      token = req.headers.token || req.body.token || req.query.token;
    }
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Unauthorized: No token provided' 
      });
    }

    // Verify and decode the token
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add userId to request body for backward compatibility and req.user for new usage
    req.body.userId = token_decode.id;
    req.user = { id: token_decode.id };
    
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(401).json({ 
      success: false,
      message: 'Unauthorized: Invalid token',
      error: error.message 
    });
  }
};

// Admin authentication middleware
export const authenticateAdmin = async (req, res, next) => {
  try {
    // Get token from headers (Bearer token format)
    // console.log("Admin auth middleware triggered", req.body);
    
    let token = req.headers.authorization;

    if (token && token.startsWith('Bearer ')) {
      token = token.slice(7); // Remove 'Bearer ' prefix
    } else {
      // Fallback to other token locations
      token = req.headers.token || req.body.token || req.query.token;
    }
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Unauthorized: No token provided' 
      });
    }

    // Verify and decode the token
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from database to check role
    const user = await User.findById(token_decode.id);
    
    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: 'Unauthorized: User not found' 
      });
    }

    // console.log('User role:', user);
    
    
    if (user.role !== 'admin') {
      return res.status(403).json({ 
        success: false,
        message: 'Forbidden: Admin access required' 
      });
    }
    
    // Add userId to request body for backward compatibility and req.user for new usage
    req.body.userId = token_decode.id;
    req.user = { id: token_decode.id, role: user.role };
    
    next();
  } catch (error) {
    console.error('Admin auth middleware error:', error.message);
    res.status(401).json({ 
      success: false,
      message: 'Unauthorized: Invalid token',
      error: error.message 
    });
  }
};
