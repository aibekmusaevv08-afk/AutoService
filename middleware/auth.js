// Аутентификация тексеру middleware
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }
  res.redirect('/auth/login');
};

// Админ тексеру middleware
const isAdmin = (req, res, next) => {
  if (req.session && req.session.role === 'admin') {
    return next();
  }
  res.status(403).redirect('/');
};

module.exports = { isAuthenticated, isAdmin };
