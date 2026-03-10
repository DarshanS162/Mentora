const { ZodError } = require("zod");
const { BadRequestError } = require("../utils/errors");

function validateBody(schema) {
  return (req, _res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const message = err.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("; ");
        return next(new BadRequestError(message));
      }
      next(err);
    }
  };
}

module.exports = { validateBody };
