 const express = require('express');
const router = express.Router();
const { authenticate } = require('../controllers/authC');

router.post('/', authenticate);

module.exports = router;
