const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const ChatSession = require("../models/ChatSession");
require("dotenv").config();

const router = express.Router();

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Middleware to check authentication
const requireAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Authentication required" });
  }
  next();
};

// Create a new chat session
router.post("/sessions", requireAuth, async (req, res) => {
  try {
    const session = await ChatSession.create({
      userId: req.user._id,
      title: 'New Chat',
      messages: []
    });
    
    res.json({ sessionId: session._id, title: session.title });
  } catch (error) {
    console.error("Error creating chat session:", error);
    res.status(500).json({ error: "Failed to create chat session" });
  }
});

// Get all chat sessions for the user
router.get("/sessions", requireAuth, async (req, res) => {
  try {
    const sessions = await ChatSession.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .select('_id title createdAt updatedAt messages')
      .lean();
    
    // Return sessions with message count
    const sessionsWithCount = sessions.map(session => ({
      _id: session._id,
      title: session.title,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      messageCount: session.messages.length
    }));
    
    res.json({ sessions: sessionsWithCount });
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    res.status(500).json({ error: "Failed to fetch chat sessions" });
  }
});

// Get a specific chat session
router.get("/sessions/:sessionId", requireAuth, async (req, res) => {
  try {
    const session = await ChatSession.findOne({
      _id: req.params.sessionId,
      userId: req.user._id
    });
    
    if (!session) {
      return res.status(404).json({ error: "Chat session not found" });
    }
    
    res.json({ session });
  } catch (error) {
    console.error("Error fetching chat session:", error);
    res.status(500).json({ error: "Failed to fetch chat session" });
  }
});

// Delete a chat session
router.delete("/sessions/:sessionId", requireAuth, async (req, res) => {
  try {
    const session = await ChatSession.findOneAndDelete({
      _id: req.params.sessionId,
      userId: req.user._id
    });
    
    if (!session) {
      return res.status(404).json({ error: "Chat session not found" });
    }
    
    res.json({ message: "Chat session deleted successfully" });
  } catch (error) {
    console.error("Error deleting chat session:", error);
    res.status(500).json({ error: "Failed to delete chat session" });
  }
});

// Update chat session title
router.patch("/sessions/:sessionId", requireAuth, async (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title || title.trim().length === 0) {
      return res.status(400).json({ error: "Title is required" });
    }
    
    const session = await ChatSession.findOneAndUpdate(
      { _id: req.params.sessionId, userId: req.user._id },
      { title: title.trim() },
      { new: true }
    );
    
    if (!session) {
      return res.status(404).json({ error: "Chat session not found" });
    }
    
    res.json({ session });
  } catch (error) {
    console.error("Error updating chat session:", error);
    res.status(500).json({ error: "Failed to update chat session" });
  }
});

// Chat endpoint with Gemini integration
router.post("/", requireAuth, async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "Gemini API key not configured. Please add GEMINI_API_KEY to your .env file." 
      });
    }

    // Get the model (default to gemini-pro)
    const model = genAI.getGenerativeModel({ 
      model: process.env.GEMINI_MODEL || "gemini-pro" 
    });

    // Build the prompt with system prompt if provided
    const systemPrompt = process.env.GEMINI_PROMPT || "";
    
    // If system prompt exists, use it as instructions, otherwise just send the message
    let fullPrompt;
    if (systemPrompt) {
      // Use the system prompt as context/instructions
      fullPrompt = `${systemPrompt}\n\nUser question: ${message}\n\nPlease provide a helpful response:`;
    } else {
      fullPrompt = message;
    }

    // Generate response
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    // Save to chat session
    let chatSession;
    if (sessionId) {
      // Use existing session
      chatSession = await ChatSession.findOne({
        _id: sessionId,
        userId: req.user._id
      });
      
      if (!chatSession) {
        return res.status(404).json({ error: "Chat session not found" });
      }
    } else {
      // Create new session
      chatSession = await ChatSession.create({
        userId: req.user._id,
        title: 'New Chat',
        messages: []
      });
    }
    
    // Add user message and bot response
    chatSession.messages.push({
      text: message,
      sender: 'user',
      timestamp: new Date()
    });
    
    chatSession.messages.push({
      text: text,
      sender: 'bot',
      timestamp: new Date()
    });
    
    // Update title from first user message if it's still "New Chat"
    if (chatSession.title === 'New Chat' && chatSession.messages.length === 2) {
      const firstUserMessage = chatSession.messages.find(msg => msg.sender === 'user');
      if (firstUserMessage) {
        chatSession.title = firstUserMessage.text.substring(0, 50).trim();
        if (chatSession.title.length < firstUserMessage.text.length) {
          chatSession.title += '...';
        }
      }
    }
    
    await chatSession.save();

    res.json({ 
      response: text,
      sessionId: chatSession._id,
      title: chatSession.title
    });
  } catch (error) {
    console.error("Chat error:", error);
    
    // Handle specific Gemini API errors
    if (error.message?.includes("API_KEY")) {
      return res.status(401).json({ 
        error: "Invalid Gemini API key. Please check your GEMINI_API_KEY in .env file." 
      });
    }
    
    res.status(500).json({ 
      error: "Internal server error",
      details: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

module.exports = router;

