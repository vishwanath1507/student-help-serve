const express = require("express");
const Review = require("../models/Review");
const Order = require("../models/Order");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");
const { reviewValidation } = require("../middleware/validation");

const router = express.Router();

// Create review
router.post("/", authMiddleware, reviewValidation, async (req, res) => {
  try {
    const { orderId, rating, comment } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ 
        message: "Order not found" 
      });
    }

    // Only student can review
    if (order.studentId.toString() !== req.userId) {
      return res.status(403).json({ 
        message: "Not authorized to review this order" 
      });
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({ orderId });
    if (existingReview) {
      return res.status(400).json({ 
        message: "Order already reviewed" 
      });
    }

    const review = await Review.create({
      orderId,
      studentId: req.userId,
      tutorId: order.tutorId,
      rating,
      comment
    });

    // Update tutor's rating
    const reviews = await Review.find({ tutorId: order.tutorId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await User.findByIdAndUpdate(
      order.tutorId,
      { 
        rating: avgRating,
        totalReviews: reviews.length 
      }
    );

    res.status(201).json({ 
      message: "Review created successfully",
      review 
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Error creating review",
      error: error.message 
    });
  }
});

// Get reviews for a tutor
router.get("/tutor/:tutorId", async (req, res) => {
  try {
    const reviews = await Review.find({ tutorId: req.params.tutorId })
      .populate("studentId", "name avatar")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching reviews",
      error: error.message 
    });
  }
});

// Get review for specific order
router.get("/order/:orderId", async (req, res) => {
  try {
    const review = await Review.findOne({ orderId: req.params.orderId })
      .populate("studentId", "name avatar")
      .populate("tutorId", "name avatar rating");

    if (!review) {
      return res.status(404).json({ 
        message: "Review not found" 
      });
    }

    res.json(review);
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching review",
      error: error.message 
    });
  }
});

module.exports = router;
