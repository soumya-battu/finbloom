import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Plus, Trash2, Menu, Edit2 } from 'lucide-react';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: string | Date;
}

interface ChatSession {
  _id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
}

interface ChatInterfaceProps {
  user?: { name: string; picture?: string; id?: string } | null;
  isOpen?: boolean;
  onToggle?: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ user, isOpen: externalIsOpen, onToggle }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalIsOpen(!internalIsOpen);
    }
  };

  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingSessions, setIsLoadingSessions] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editingTitle, setEditingTitle] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Load chat sessions
  const loadSessions = async () => {
    if (!user) return;
    
    try {
      setIsLoadingSessions(true);
      const response = await fetch(`${API_URL}/api/chat/sessions`, {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setSessions(data.sessions || []);
        
        // If no current session and sessions exist, load the first one
        if (!currentSessionId && data.sessions && data.sessions.length > 0) {
          loadSession(data.sessions[0]._id);
        }
      }
    } catch (error) {
      console.error('Error loading sessions:', error);
    } finally {
      setIsLoadingSessions(false);
    }
  };

  // Load a specific session
  const loadSession = async (sessionId: string) => {
    try {
      const response = await fetch(`${API_URL}/api/chat/sessions/${sessionId}`, {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentSessionId(sessionId);
        setMessages(data.session.messages || []);
      }
    } catch (error) {
      console.error('Error loading session:', error);
    }
  };

  // Create new chat session
  const createNewSession = async () => {
    try {
      const response = await fetch(`${API_URL}/api/chat/sessions`, {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentSessionId(data.sessionId);
        setMessages([]);
        loadSessions();
      }
    } catch (error) {
      console.error('Error creating session:', error);
    }
  };

  // Delete chat session
  const deleteSession = async (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this chat?')) return;

    try {
      const response = await fetch(`${API_URL}/api/chat/sessions/${sessionId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        if (currentSessionId === sessionId) {
          setCurrentSessionId(null);
          setMessages([]);
        }
        loadSessions();
      }
    } catch (error) {
      console.error('Error deleting session:', error);
    }
  };

  // Update session title
  const updateSessionTitle = async (sessionId: string) => {
    if (!newTitle.trim()) {
      setEditingTitle(null);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/chat/sessions/${sessionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ title: newTitle.trim() }),
      });

      if (response.ok) {
        setEditingTitle(null);
        setNewTitle('');
        loadSessions();
      }
    } catch (error) {
      console.error('Error updating title:', error);
    }
  };

  // Send message
  const handleSend = async () => {
    if (!inputValue.trim() || isLoading || !user) return;

    const messageText = inputValue.trim();
    const userMessage: Message = {
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          message: messageText,
          sessionId: currentSessionId 
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage: Message = {
          text: data.response || 'I received your message, but got an empty response.',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        
        // Update session ID if it was a new session
        if (data.sessionId && data.sessionId !== currentSessionId) {
          setCurrentSessionId(data.sessionId);
          loadSessions();
        }
      } else if (response.status === 401) {
        const botMessage: Message = {
          text: 'Please login to use the chat feature.',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Failed to get response' }));
        const botMessage: Message = {
          text: `Error: ${errorData.error || errorData.message || 'Failed to get response'}`,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (error) {
      console.error('Chat API error:', error);
      const botMessage: Message = {
        text: 'Unable to connect to the server. Please check your connection.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, currentSessionId]);

  useEffect(() => {
    if (isOpen && user) {
      loadSessions();
    }
  }, [isOpen, user]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatDate = (dateString: string | Date) => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const currentSession = sessions.find(s => s._id === currentSessionId);

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <motion.button
          onClick={handleToggle}
          className="fixed bottom-6 right-6 w-16 h-16 glass-mint rounded-full flex items-center justify-center z-50 shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.button>
      )}

      {/* Chat Window - Full Screen ChatGPT-like */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-navy-900 z-[60] flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Sidebar */}
            <AnimatePresence>
              {sidebarOpen && (
                <motion.div
                  className="w-64 bg-navy-800 border-r border-white/10 flex flex-col"
                  initial={{ x: -256 }}
                  animate={{ x: 0 }}
                  exit={{ x: -256 }}
                  transition={{ type: 'spring', damping: 25 }}
                >
                  {/* New Chat Button */}
                  <div className="p-4 border-b border-white/10">
                    <motion.button
                      onClick={createNewSession}
                      className="w-full glass-mint text-white px-4 py-3 rounded-xl font-medium flex items-center gap-2 justify-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Plus className="w-5 h-5" />
                      New Chat
                    </motion.button>
                  </div>

                  {/* Chat Sessions List */}
                  <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {isLoadingSessions ? (
                      <div className="text-center text-navy-300 py-8">Loading...</div>
                    ) : sessions.length === 0 ? (
                      <div className="text-center text-navy-300 py-8 text-sm">
                        No chats yet. Create a new chat to get started!
                      </div>
                    ) : (
                      sessions.map((session) => (
                        <motion.div
                          key={session._id}
                          className={`group relative p-3 rounded-lg cursor-pointer transition-colors ${
                            currentSessionId === session._id
                              ? 'bg-mint-400/20 border border-mint-400/30'
                              : 'hover:bg-white/5'
                          }`}
                          onClick={() => loadSession(session._id)}
                          whileHover={{ scale: 1.01 }}
                        >
                          {editingTitle === session._id ? (
                            <input
                              type="text"
                              value={newTitle}
                              onChange={(e) => setNewTitle(e.target.value)}
                              onBlur={() => updateSessionTitle(session._id)}
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  updateSessionTitle(session._id);
                                }
                              }}
                              className="w-full bg-navy-700 text-white text-sm px-2 py-1 rounded"
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                            />
                          ) : (
                            <>
                              <p className="text-white text-sm truncate pr-8">{session.title}</p>
                              <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 flex gap-1">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditingTitle(session._id);
                                    setNewTitle(session.title);
                                  }}
                                  className="p-1 hover:bg-white/10 rounded"
                                >
                                  <Edit2 className="w-3 h-3 text-navy-300" />
                                </button>
                                <button
                                  onClick={(e) => deleteSession(session._id, e)}
                                  className="p-1 hover:bg-red-500/20 rounded"
                                >
                                  <Trash2 className="w-3 h-3 text-red-400" />
                                </button>
                              </div>
                            </>
                          )}
                        </motion.div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="glass border-b border-white/10 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="glass w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Menu className="w-5 h-5 text-white" />
                  </motion.button>
                  <div>
                    <h3 className="text-white font-semibold">
                      {currentSession?.title || 'FinBloom AI'}
                    </h3>
                    <p className="text-xs text-navy-300">Financial Assistant</p>
                  </div>
                </div>
                <motion.button
                  onClick={handleToggle}
                  className="glass w-10 h-10 rounded-lg flex items-center justify-center hover:bg-white/10"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-5 h-5 text-white" />
                </motion.button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Bot className="w-16 h-16 text-mint-400 mx-auto mb-4 opacity-50" />
                      <h2 className="text-2xl font-bold text-white mb-2">How can I help you today?</h2>
                      <p className="text-navy-300">Ask me anything about finance, markets, or investments.</p>
                    </div>
                  </div>
                ) : (
                  messages.map((message, index) => (
                    <motion.div
                      key={index}
                      className={`flex gap-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {message.sender === 'bot' && (
                        <div className="w-8 h-8 glass-mint rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-mint-400" />
                        </div>
                      )}
                      <div
                        className={`max-w-3xl rounded-2xl px-4 py-3 ${
                          message.sender === 'user'
                            ? 'glass-mint text-white'
                            : 'glass text-white'
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                        <p className="text-xs opacity-60 mt-2">{formatDate(message.timestamp)}</p>
                      </div>
                      {message.sender === 'user' && (
                        <div className="w-8 h-8 glass rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
                {isLoading && (
                  <motion.div
                    className="flex gap-4 justify-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="w-8 h-8 glass-mint rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-mint-400" />
                    </div>
                    <div className="glass rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-mint-400 rounded-full"
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="glass border-t border-white/10 p-4">
                <div className="max-w-4xl mx-auto flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Message FinBloom AI..."
                    className="flex-1 glass border border-white/10 focus:border-mint-400/50 rounded-xl px-4 py-3 text-white placeholder-navy-400 bg-transparent transition-all duration-300 focus:outline-none"
                    disabled={isLoading}
                  />
                  <motion.button
                    onClick={handleSend}
                    disabled={!inputValue.trim() || isLoading}
                    className="glass-mint text-white px-6 py-3 rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: inputValue.trim() && !isLoading ? 1.05 : 1 }}
                    whileTap={{ scale: inputValue.trim() && !isLoading ? 0.95 : 1 }}
                  >
                    <Send className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatInterface;
