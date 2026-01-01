import React, { useState, useRef, useEffect } from 'react';
import Message from './Message';
import { chatAPI } from '../services/api';

const ChatInterface = () => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [conversationId, setConversationId] = useState(null);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!inputValue.trim() || isLoading) return;

        const userMessage = inputValue.trim();
        setInputValue('');

        // Add user message to UI immediately
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            // Send message to backend
            const response = await chatAPI.sendMessage(userMessage, conversationId);

            // Update conversation ID if new conversation
            if (!conversationId && response.conversation_id) {
                setConversationId(response.conversation_id);
            }

            // Add assistant response to UI
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: response.assistant_message.content }
            ]);
        } catch (error) {
            console.error('Error sending message:', error);

            // Show error message to user
            setMessages(prev => [
                ...prev,
                {
                    role: 'assistant',
                    content: 'Sorry, I encountered an error. Please make sure the backend server is running and try again.'
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <div className="chat-container">
            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">💬</div>
                        <h2>Welcome to AI Chatbot</h2>
                        <p>Start a conversation by typing a message below. I'm here to help!</p>
                    </div>
                ) : (
                    <>
                        {messages.map((msg, index) => (
                            <Message
                                key={index}
                                message={msg.content}
                                role={msg.role}
                            />
                        ))}
                        {isLoading && (
                            <div className="message assistant">
                                <div className="message-avatar">🤖</div>
                                <div className="message-content">
                                    <div className="loading">
                                        <div className="loading-dot"></div>
                                        <div className="loading-dot"></div>
                                        <div className="loading-dot"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>

            <div className="input-container">
                <form className="input-form" onSubmit={handleSubmit}>
                    <div className="input-wrapper">
                        <textarea
                            className="message-input"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type your message..."
                            rows="1"
                            disabled={isLoading}
                        />
                    </div>
                    <button
                        type="submit"
                        className="send-button"
                        disabled={isLoading || !inputValue.trim()}
                    >
                        {isLoading ? 'Sending...' : 'Send'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatInterface;
