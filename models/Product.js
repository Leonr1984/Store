const mongoose = require("mongoose");
const Joi = require("joi");

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: Number,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 255,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 1000,
    },
  },
  {
    collection: "products",
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

function validateProduct(product) {
  const schema = Joi.object({
    productId: Joi.number().required(),
    name: Joi.string().min(2).max(255).required(),
    price: Joi.number().min(0).required(),
    category: Joi.string().min(2).max(100).required(),
    description: Joi.string().min(10).max(1000).required(),
  });

  return schema.validate(product);
}

function validateProductUpdate(product) {
  const schema = Joi.object({
    productId: Joi.number(),
    name: Joi.string().min(2).max(255),
    price: Joi.number().min(0),
    category: Joi.string().min(2).max(100),
    description: Joi.string().min(10).max(1000),
  });

  return schema.validate(product);
}

module.exports = {
  Product,
  validateProduct,
  validateProductUpdate,
};
