import React from 'react';

const Message = ({ message, role }) => {
    const isUser = role === 'user';

    return (
        <div className={`message ${role}`}>
            <div className="message-avatar">
                {isUser ? '👤' : '🤖'}
            </div>
            <div className="message-content">
                {message}
            </div>
        </div>
    );
};

export default Message;
