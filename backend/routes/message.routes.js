const express = require('express');
const router = express.Router();
const messageController = require('../controllers/message.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.get('/:roomId', authMiddleware, messageController.getMessages);
router.post('/:roomId', authMiddleware, messageController.sendMessage);

module.exports = router;