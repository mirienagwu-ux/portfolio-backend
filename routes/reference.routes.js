// routes/reference.routes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/reference.controller');
const requireAuth = require('../middleware/auth.middleware');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', requireAuth, controller.create);
router.put('/:id', requireAuth, controller.update);
router.delete('/:id', requireAuth, controller.remove);

module.exports = router;
