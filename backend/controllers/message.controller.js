const Message = require('../models/message.model');

exports.getMessages = async (req, res) => {
    try {
        const { roomId } = req.params;
        const messages = await Message.find({ roomId })
            .populate('senderId', 'name')
            .sort({ createdAt: 1 });
        
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching messages', error: error.message });
    }
};

exports.sendMessage = async (req, res) => {
    try {
        const { roomId } = req.params;
        const { text } = req.body;
        const { userId } = req.user; // From auth middleware

        const message = new Message({
            roomId,
            senderId: userId,
            text
        });

        await message.save();
        
        // Socket.IO emit will handle real-time delivery
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: 'Error sending message', error: error.message });
    }
};