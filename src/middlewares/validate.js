import { InvariantError } from "../exceptions/index.js";

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    const message = error.details.map((d) => d.message).join(", ");
    return next(new InvariantError(message)); // lempar ke error.js
  }

  return next();
};

export default validate;
