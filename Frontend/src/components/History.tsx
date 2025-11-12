import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Trash2, ArrowLeft, Loader2, MessageSquare, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ChatSession {
  _id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Array<{
    text: string;
    sender: 'user' | 'bot';
    timestamp: string;
  }>;
}

const History: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/history`, {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setSessions(data.sessions || []);
      } else if (response.status === 401) {
        setError('Please login to view your chat history');
      } else {
        setError('Failed to load chat history');
      }
    } catch (err) {
      console.error('Error fetching history:', err);
      setError('Unable to connect to server');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    if (!confirm('Are you sure you want to delete this chat?')) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/chat/sessions/${sessionId}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      if (response.ok) {
        setSessions(sessions.filter(s => s._id !== sessionId));
      } else {
        alert('Failed to delete chat');
      }
    } catch (err) {
      console.error('Error deleting chat:', err);
      alert('Unable to delete chat');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <div className="min-h-screen bg-navy-900 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <motion.button
                onClick={() => navigate('/')}
                className="glass w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </motion.button>
              <h1 className="text-4xl font-bold text-gradient-mint">Chat History</h1>
            </div>
          </div>
          <p className="text-navy-300 text-lg">
            View all your past conversations with FinBloom AI
          </p>
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <motion.div
            className="flex items-center justify-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Loader2 className="w-8 h-8 text-mint-400 animate-spin" />
            <span className="ml-3 text-navy-300">Loading history...</span>
          </motion.div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <motion.div
            className="glass border border-red-400/30 rounded-xl p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-red-400 mb-4">{error}</p>
            <motion.button
              onClick={() => navigate('/')}
              className="glass-mint text-white px-6 py-2 rounded-xl font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Go to Home
            </motion.button>
          </motion.div>
        )}

        {/* Empty State */}
        {!isLoading && !error && sessions.length === 0 && (
          <motion.div
            className="glass rounded-3xl p-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Bot className="w-16 h-16 text-mint-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Chat History</h2>
            <p className="text-navy-300 mb-6">
              Start a conversation to see your chat history here
            </p>
            <motion.button
              onClick={() => navigate('/')}
              className="glass-mint text-white px-6 py-2 rounded-xl font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Chatting
            </motion.button>
          </motion.div>
        )}

        {/* Chat Sessions List */}
        {!isLoading && !error && sessions.length > 0 && (
          <motion.div
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {sessions.map((session) => (
              <motion.div
                key={session._id}
                className="glass rounded-xl p-6 hover:bg-white/5 transition-colors cursor-pointer group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate('/')}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 glass-mint rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-mint-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold truncate">{session.title}</h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-navy-300">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(session.updatedAt)}</span>
                      </div>
                    </div>
                  </div>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteSession(session._id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 rounded-lg transition-opacity"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </motion.button>
                </div>
                <div className="text-sm text-navy-300">
                  <p className="line-clamp-2">
                    {session.messages.length > 0 
                      ? session.messages[0].text.substring(0, 100) + (session.messages[0].text.length > 100 ? '...' : '')
                      : 'No messages yet'}
                  </p>
                  <p className="text-xs mt-2 text-navy-400">
                    {session.messages.length} message{session.messages.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default History;

