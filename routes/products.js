const express = require("express");
const router = express.Router();
const {
  Product,
  validateProduct,
  validateProductUpdate,
} = require("../models/Product");
const auth = require("../middleware/auth");

router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort("name");
    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error fetching products", details: error.message });
  }
});

router.get("/:productId", async (req, res) => {
  try {
    const product = await Product.findOne({ productId: req.params.productId });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error fetching product", details: error.message });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { error } = validateProduct(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const existingProduct = await Product.findOne({
      productId: req.body.productId,
    });
    if (existingProduct) {
      return res
        .status(400)
        .json({ error: "Product with this productId already exists" });
    }

    const product = new Product({
      productId: req.body.productId,
      name: req.body.name,
      price: req.body.price,
      category: req.body.category,
      description: req.body.description,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error creating product", details: error.message });
  }
});

router.put("/:productId", auth, async (req, res) => {
  try {
    const { error } = validateProductUpdate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const product = await Product.findOneAndUpdate(
      { productId: req.params.productId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error updating product", details: error.message });
  }
});

router.delete("/:productId", auth, async (req, res) => {
  try {
    const product = await Product.findOneAndRemove({
      productId: req.params.productId,
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted successfully", product });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error deleting product", details: error.message });
  }
});

module.exports = router;
