import React from 'react';
import ChatInterface from './components/ChatInterface';
import './index.css';

function App() {
    return (
        <div className="app">
            <header className="app-header">
                <h1>AI Chatbot Assistant</h1>
                <p>Your friendly AI companion powered by advanced language models</p>
            </header>
            <ChatInterface />
        </div>
    );
}

export default App;
