const Room = require('../models/room.model');
const { v4: uuidv4 } = require('uuid');

exports.createRoom = async (req, res) => {
    try {
        const { userId } = req.user; // From auth middleware
        
        // Generate unique room code
        const code = uuidv4().substring(0, 6).toUpperCase();
        
        const room = new Room({
            code,
            createdBy: userId,
            members: [userId]
        });

        await room.save();
        
        res.status(201).json({
            roomId: room._id,
            code: room.code
        });
    } catch (error) {
        res.status(500).json({ message: 'Error creating room', error: error.message });
    }
};

exports.joinRoom = async (req, res) => {
    try {
        const { code } = req.body;
        const { userId } = req.user; // From auth middleware

        const room = await Room.findOne({ code });
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        // Check if user is already a member
        if (!room.members.includes(userId)) {
            room.members.push(userId);
            await room.save();
        }

        res.json({
            roomId: room._id,
            code: room.code
        });
    } catch (error) {
        res.status(500).json({ message: 'Error joining room', error: error.message });
    }
};