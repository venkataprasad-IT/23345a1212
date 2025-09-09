 const express = require('express');
const router = express.Router();
const { register } = require('../controllers/registerC');

router.post('/', register);

module.exports = router;
