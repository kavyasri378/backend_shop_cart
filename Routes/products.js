const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single product by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findOne({ product_id: id });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// POST a new product
router.post("/", async (req, res) => {
  try {
    const { product_id, name, original_price, selling_price, category, ratings, image_url } = req.body;

    const newProduct = await Product.create({
      product_id,
      name,
      original_price,
      selling_price,
      category,
      ratings,
      image_url
    });

    res.status(201).json({ message: "Product created successfully", product: newProduct });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
