const express = require('express');
const router = express.Router();
const campusController = require('../controller/controller');

router.get('/', campusController.fetchCampuses);
router.get('/:id', campusController.fetchCampusById);

module.exports = router;
