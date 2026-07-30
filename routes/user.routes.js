// routes/user.routes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/user.controller');
const requireAuth = require('../middleware/auth.middleware');

router.get('/', controller.getAll);              // public
router.get('/:id', controller.getById);          // public
router.post('/', controller.create);              // public - this IS sign up
router.put('/:id', requireAuth, controller.update);   // protected
router.delete('/:id', requireAuth, controller.remove); // protected

module.exports = router;
