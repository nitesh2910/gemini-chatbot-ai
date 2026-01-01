import axios from 'axios';

const API_BASE_URL = 'http://localhost:9000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const chatAPI = {
    /**
     * Send a message to the chatbot
     * @param {string} message - User message
     * @param {number|null} conversationId - Optional conversation ID
     * @returns {Promise} API response
     */
    sendMessage: async (message, conversationId = null) => {
        const response = await api.post('/chat/', {
            message,
            conversation_id: conversationId,
        });
        return response.data;
    },

    /**
     * Get all conversations
     * @returns {Promise} List of conversations
     */
    getConversations: async () => {
        const response = await api.get('/conversations/');
        return response.data;
    },

    /**
     * Get a specific conversation with messages
     * @param {number} conversationId - Conversation ID
     * @returns {Promise} Conversation details
     */
    getConversation: async (conversationId) => {
        const response = await api.get(`/conversations/${conversationId}/`);
        return response.data;
    },

    /**
     * Delete a conversation
     * @param {number} conversationId - Conversation ID
     * @returns {Promise} API response
     */
    deleteConversation: async (conversationId) => {
        const response = await api.delete(`/conversations/${conversationId}/delete/`);
        return response.data;
    },
};

export default api;
