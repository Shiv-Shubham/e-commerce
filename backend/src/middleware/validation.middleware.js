import Joi from "joi";

// Validation schemas
export const schemas = {
  register: Joi.object({
    name: Joi.string().trim().min(2).max(100).required()
      .messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 2 characters",
        "string.max": "Name must not exceed 100 characters",
      }),
    email: Joi.string().email().trim().lowercase().max(255).required()
      .messages({
        "string.email": "Please provide a valid email address",
        "string.empty": "Email is required",
      }),
    password: Joi.string().min(6).max(100).required()
      .messages({
        "string.min": "Password must be at least 6 characters",
        "string.max": "Password must not exceed 100 characters",
        "string.empty": "Password is required",
      }),
  }),

  login: Joi.object({
    email: Joi.string().email().trim().lowercase().required()
      .messages({
        "string.email": "Please provide a valid email address",
        "string.empty": "Email is required",
      }),
    password: Joi.string().required()
      .messages({
        "string.empty": "Password is required",
      }),
  }),

  product: Joi.object({
    name: Joi.string().trim().min(1).max(200).required()
      .messages({
        "string.empty": "Product name is required",
        "string.max": "Product name must not exceed 200 characters",
      }),
    description: Joi.string().trim().max(5000).allow("", null)
      .messages({
        "string.max": "Description must not exceed 5000 characters",
      }),
    price: Joi.number().positive().max(10000000).required()
      .messages({
        "number.positive": "Price must be a positive number",
        "number.max": "Price must not exceed 10,000,000",
        "any.required": "Price is required",
      }),
    stock: Joi.number().integer().min(0).max(1000000).default(0)
      .messages({
        "number.integer": "Stock must be an integer",
        "number.min": "Stock cannot be negative",
        "number.max": "Stock must not exceed 1,000,000",
      }),
    categoryId: Joi.number().integer().positive().required()
      .messages({
        "number.positive": "Category ID must be a positive number",
        "any.required": "Category ID is required",
      }),
  }),

  productUpdate: Joi.object({
    name: Joi.string().trim().min(1).max(200)
      .messages({
        "string.empty": "Product name cannot be empty",
        "string.max": "Product name must not exceed 200 characters",
      }),
    description: Joi.string().trim().max(5000).allow("", null)
      .messages({
        "string.max": "Description must not exceed 5000 characters",
      }),
    price: Joi.number().positive().max(10000000)
      .messages({
        "number.positive": "Price must be a positive number",
        "number.max": "Price must not exceed 10,000,000",
      }),
    stock: Joi.number().integer().min(0).max(1000000)
      .messages({
        "number.integer": "Stock must be an integer",
        "number.min": "Stock cannot be negative",
        "number.max": "Stock must not exceed 1,000,000",
      }),
    categoryId: Joi.number().integer().positive()
      .messages({
        "number.positive": "Category ID must be a positive number",
      }),
  }),

  category: Joi.object({
    name: Joi.string().trim().min(1).max(100).required()
      .messages({
        "string.empty": "Category name is required",
        "string.min": "Category name must be at least 1 character",
        "string.max": "Category name must not exceed 100 characters",
      }),
  }),

  user: Joi.object({
    name: Joi.string().trim().min(2).max(100).required()
      .messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 2 characters",
        "string.max": "Name must not exceed 100 characters",
      }),
    email: Joi.string().email().trim().lowercase().max(255).required()
      .messages({
        "string.email": "Please provide a valid email address",
        "string.empty": "Email is required",
      }),
    password: Joi.string().min(6).max(100)
      .messages({
        "string.min": "Password must be at least 6 characters",
        "string.max": "Password must not exceed 100 characters",
      }),
    role: Joi.string().valid("user", "admin").default("user")
      .messages({
        "any.only": "Role must be either 'user' or 'admin'",
      }),
  }),

  userUpdate: Joi.object({
    name: Joi.string().trim().min(2).max(100)
      .messages({
        "string.min": "Name must be at least 2 characters",
        "string.max": "Name must not exceed 100 characters",
      }),
    email: Joi.string().email().trim().lowercase().max(255)
      .messages({
        "string.email": "Please provide a valid email address",
      }),
    password: Joi.string().min(6).max(100)
      .messages({
        "string.min": "Password must be at least 6 characters",
        "string.max": "Password must not exceed 100 characters",
      }),
    role: Joi.string().valid("user", "admin")
      .messages({
        "any.only": "Role must be either 'user' or 'admin'",
      }),
  }),

  cart: Joi.object({
    productId: Joi.number().integer().positive().required()
      .messages({
        "number.positive": "Product ID must be a positive number",
        "any.required": "Product ID is required",
      }),
    quantity: Joi.number().integer().min(1).max(100).default(1)
      .messages({
        "number.integer": "Quantity must be an integer",
        "number.min": "Quantity must be at least 1",
        "number.max": "Quantity must not exceed 100",
      }),
  }),

  idParam: Joi.object({
    id: Joi.number().integer().positive().required()
      .messages({
        "number.positive": "ID must be a positive number",
        "any.required": "ID is required",
      }),
  }),
};

// Validation middleware factory
export const validate = (schema, source = "body") => {
  return (req, res, next) => {
    const data = source === "params" ? req.params : req.body;
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true, // Remove unknown fields
    });

    if (error) {
      const errors = error.details.map((detail) => detail.message);
      return res.status(400).json({
        error: "Validation failed",
        details: errors,
      });
    }

    // Replace req.body/req.params with validated and sanitized data
    if (source === "params") {
      req.params = value;
    } else {
      req.body = value;
    }

    next();
  };
};

