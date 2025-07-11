import jwt from 'jsonwebtoken'
import User from '../models/UserModel.js'

export const authenticateUser = async (req, res, next) => {
  try {
    console.log('=== AUTH MIDDLEWARE DEBUG ===');
    // console.log('Request method:', req.method);
    // console.log('Request URL:', req.url);
    // console.log('All headers:', req.headers);
    // console.log('Request body:', req.body);
    
    // Get token from headers (Bearer token format)
    let token = req.headers.authorization;
    
    console.log('Raw authorization header:', token);
    
    if (token && token.startsWith('Bearer ')) {
      token = token.slice(7); // Remove 'Bearer ' prefix
      console.log('Extracted token:', token ? token.substring(0, 20) + '...' : 'null');
    } else if(!token) {
      // Fallback to other token locations
      token = req.headers.token || req.body.token || req.query.token;
      console.log('Fallback token from other locations:', token ? token.substring(0, 20) + '...' : 'null');
    }
    
    if (!token) {
      console.log('ERROR: No token found anywhere');
      return res.status(401).json({ 
        success: false,
        message: 'Unauthorized: No token provided' 
      });
    }

    console.log('JWT_SECRET exists:', process.env.JWT_SECRET);
    
    // Verify and decode the token
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    
    console.log('Token decoded successfully:', { id: token_decode.id });
    
    // Add userId to request body for backward compatibility and req.user for new usage
    req.body = req.body || {}; // Ensure it's at least an empty object
    req.body.userId = token_decode.id;
    req.user = { id: token_decode.id }; // recommended way
    
    console.log('Auth successful, user ID:', token_decode.id);
    
    next();
  } catch (error) {
    console.error('=== AUTH MIDDLEWARE ERROR ===');
    console.error('Auth middleware error:', error.message);
    console.error('Error type:', error.name);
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
