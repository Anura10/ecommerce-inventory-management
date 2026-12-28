const express = require("express");
const pool = require("../config/db");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is healthy"
  });
});

router.get("/db", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "PostgreSQL connection successful"
    });
  } catch (error) {
    error.statusCode = 503;
    next(error);
  }
});

module.exports = router;