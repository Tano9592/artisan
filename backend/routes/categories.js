
const express = require('express');
const router = express.Router();
const { Category } = require('../models');

router.get('/', async (req, res) => {
  const cats = await Category.findAll();
  res.json(cats);
});

module.exports = router;
