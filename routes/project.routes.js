// routes/project.routes.js

const express = require('express');
const router = express.Router();
const controller = require('../controllers/project.controller');
const requireAuth = require('../middleware/auth.middleware');

router.get('/', controller.getAll);              // GET all - public
router.get('/:id', controller.getById);          // GET one - public
router.post('/', requireAuth, controller.create);       // CREATE - protected
router.put('/:id', requireAuth, controller.update);      // UPDATE - protected
router.delete('/:id', requireAuth, controller.remove);    // DELETE - protected

module.exports = router;
