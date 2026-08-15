const requireAuth = (req, res, next) => {
  if (!req.session || !req.session.user || !req.session.user.id) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please log in first.",
    });
  }

  req.user = {
    _id: req.session.user.id,
    name: req.session.user.name,
    email: req.session.user.email,
  };

  next();
};

export default requireAuth;
