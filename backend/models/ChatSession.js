const mongoose = require('mongoose');

const chatSessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  title: {
    type: String,
    default: 'New Chat',
  },
  messages: [
    {
      text: {
        type: String,
        required: true,
      },
      sender: {
        type: String,
        enum: ['user', 'bot'],
        required: true,
      },
      timestamp: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
chatSessionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Generate title from first user message if not set
chatSessionSchema.pre('save', function (next) {
  if (this.isNew && this.messages.length > 0 && this.title === 'New Chat') {
    const firstUserMessage = this.messages.find(msg => msg.sender === 'user');
    if (firstUserMessage) {
      // Use first 50 characters of first message as title
      this.title = firstUserMessage.text.substring(0, 50).trim();
      if (this.title.length < firstUserMessage.text.length) {
        this.title += '...';
      }
    }
  }
  next();
});

module.exports = mongoose.model('ChatSession', chatSessionSchema);

