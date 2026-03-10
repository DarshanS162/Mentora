const { ForbiddenError, UnauthorizedError } = require("../utils/errors");

function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError(`This action requires one of: ${roles.join(", ")}`));
    }

    next();
  };
}

module.exports = { requireRole };
