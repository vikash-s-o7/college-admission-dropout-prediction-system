import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, HelpCircle } from 'lucide-react';
import { api } from '../api';

const ChatbotWidget = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI Counseling assistant. How can I support you today? Feel free to ask me anything or click one of the suggested topics below!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const suggestions = [
    'Career Guidance',
    'Stress Management',
    'Time Management',
    'Exam Tips',
    'Mental Health Support',
    'Get a Motivational Quote'
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await api.sendMessageToChatbot(text);
      setMessages(prev => [...prev, { sender: 'bot', text: response.data.reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I am experiencing network issues. Please try again later.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.chatContainer} className="card">
      <div style={styles.header}>
        <span style={styles.botIcon}>🤖</span>
        <div>
          <h3 style={styles.title}>AI Counseling Assistant</h3>
          <p style={styles.status}>Online | Powered by AI</p>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div style={styles.suggestionsContainer}>
        <p style={styles.suggestionTitle}>
          <HelpCircle size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Select a topic or type below:
        </p>
        <div style={styles.chipsGrid}>
          {suggestions.map((s, idx) => (
            <button key={idx} onClick={() => handleSendMessage(s)} style={styles.chipBtn}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Message Area */}
      <div style={styles.messageArea}>
        {messages.map((m, idx) => (
          <div key={idx} style={{
            ...styles.messageWrapper,
            justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start'
          }}>
            {m.sender === 'bot' && <div style={styles.botAvatar}><Bot size={18} /></div>}
            <div style={{
              ...styles.bubble,
              backgroundColor: m.sender === 'user' ? 'var(--primary)' : 'var(--bg-main)',
              color: m.sender === 'user' ? 'white' : 'var(--text-main)',
              borderBottomRightRadius: m.sender === 'user' ? '0' : '12px',
              borderBottomLeftRadius: m.sender === 'bot' ? '0' : '12px'
            }}>
              {/* Parse Markdown-like lists or bolding from reply */}
              <div style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
            </div>
            {m.sender === 'user' && <div style={styles.userAvatar}><User size={18} /></div>}
          </div>
        ))}
        {loading && (
          <div style={styles.messageWrapper}>
            <div style={styles.botAvatar}><Bot size={18} /></div>
            <div style={{ ...styles.bubble, backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)' }}>
              Thinking...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} style={styles.inputForm}>
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Ask a question..." 
          style={styles.chatInput}
        />
        <button type="submit" style={styles.sendBtn} className="btn btn-primary">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

const styles = {
  chatContainer: {
    height: '600px',
    display: 'flex',
    flexDirection: 'column',
    padding: 0,
    overflow: 'hidden',
  },
  header: {
    padding: '1rem 1.5rem',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  botIcon: {
    fontSize: '2rem',
  },
  title: {
    fontSize: '1.1rem',
    color: 'white',
    margin: 0,
  },
  status: {
    fontSize: '0.8rem',
    opacity: 0.9,
    margin: 0,
  },
  suggestionsContainer: {
    padding: '1rem 1.5rem',
    borderBottom: '1px solid var(--border)',
    background: 'var(--primary-light)',
  },
  suggestionTitle: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-muted)',
    marginBottom: '0.5rem',
  },
  chipsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  chipBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--primary)',
    padding: '0.35rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  messageArea: {
    flex: 1,
    padding: '1.5rem',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  messageWrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '0.5rem',
    maxWidth: '85%',
  },
  botAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: 'var(--border)',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    padding: '0.75rem 1rem',
    borderRadius: '12px',
    fontSize: '0.92rem',
    lineHeight: '1.4',
    boxShadow: 'var(--shadow-sm)',
  },
  inputForm: {
    padding: '1rem',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: '0.5rem',
  },
  chatInput: {
    flex: 1,
    padding: '0.75rem 1rem',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    background: 'var(--input-bg)',
    color: 'var(--text-main)',
    fontFamily: 'var(--font-sans)',
  },
  sendBtn: {
    padding: '0.75rem 1.25rem',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

export default ChatbotWidget;
