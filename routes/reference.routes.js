// routes/reference.routes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/reference.controller');

router.get('/', controller.getAll);        // GET all
router.get('/:id', controller.getById);    // GET one by id
router.post('/', controller.create);       // CREATE
router.put('/:id', controller.update);     // UPDATE by id
router.delete('/:id', controller.remove);  // DELETE by id

module.exports = router;
