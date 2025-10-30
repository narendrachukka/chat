const express = require('express');
const router = express.Router();
const roomController = require('../controllers/room.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, roomController.createRoom);
router.post('/join', authMiddleware, roomController.joinRoom);

module.exports = router;