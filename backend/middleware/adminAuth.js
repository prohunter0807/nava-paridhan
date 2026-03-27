const adminAuth = (req, res, next) => {
  try {
    console.log('🔍 ADMIN CHECK - req.user:', req.user);
    console.log('🔍 ADMIN CHECK - role:', req.user?.role);
    
    // Check if user is authenticated (authMiddleware should run first)
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'Please login first',
      });
    }

    // Check if user is admin
    if (req.user.role !== 'admin') {
      console.log('❌ ROLE MISMATCH! Expected: "admin", Got:', req.user.role);
      return res.status(403).json({
        error: 'Access denied',
        message: 'Admin privileges required',
      });
    }

    console.log('✅ ADMIN ACCESS GRANTED');
    next();
  } catch (error) {
    return res.status(500).json({
      error: 'Authorization failed',
      message: error.message,
    });
  }
};

module.exports = adminAuth;