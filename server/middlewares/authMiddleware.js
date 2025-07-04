import jwt from 'jsonwebtoken'

export const authenticateUser = async (req, res, next) => {
  try {
    const token = req.headers.token || req.body.token || req.query.token;
    // console.log("token : ",token);
    
    if (!token)
      return res.status(401).json({ message: 'Unauthorized: No token provided' });

    // You must have stored token in DB, for example in user record
    const token_decode = jwt.verify(token,process.env.JWT_SECRET)

    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
