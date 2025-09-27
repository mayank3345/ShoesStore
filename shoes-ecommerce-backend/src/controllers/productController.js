const productModel = require("../models/productModel");
const imageModel = require("../models/productImageModel");

async function createProduct(req, res, next) {
  try {
    const seller = req.user; // middleware attached user
    if (seller.role !== "seller" && seller.role !== "admin")
      return res.status(403).json({ message: "Only seller or admin" });
    const data = { ...req.body, seller_id: seller.id };
    const product = await productModel.createProduct(data);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

async function listProducts(req, res, next) {
  try {
    const products = await productModel.getProducts({
      q: req.query.q,
      category: req.query.category,
      size: req.query.size,
      brand: req.query.brand,
      limit: parseInt(req.query.limit) || 20,
      offset: parseInt(req.query.offset) || 0,
    });
    res.json(products);
  } catch (err) {
    next(err);
  }
}

async function getProduct(req, res, next) {
  try {
    const product = await productModel.getProductById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    const images = await imageModel.getImagesByProduct(product.product_id);
    res.json({ ...product, images });
  } catch (err) {
    next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const updated = await productModel.updateProduct(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    await productModel.deleteProduct(req.params.id);
    res.json({ message: "deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
