const reviewModel = require("../models/reviewModel");

async function addReview(req, res, next) {
  try {
    const { product_id, rating, comment } = req.body;
    const review = await reviewModel.addReview({
      product_id,
      user_id: req.user.id,
      rating,
      comment,
    });
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
}

async function listReviews(req, res, next) {
  try {
    const product_id = req.params.productId;
    const reviews = await reviewModel.getReviewsByProduct(product_id);
    res.json(reviews);
  } catch (err) {
    next(err);
  }
}

module.exports = { addReview, listReviews };
