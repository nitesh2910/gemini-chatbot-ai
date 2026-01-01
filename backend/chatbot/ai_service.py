import os
import google.generativeai as genai
from django.conf import settings


class AIService:
    """Service class to handle AI interactions using Google Gemini API"""

    def __init__(self):
        # Configure Gemini API
        api_key = settings.GEMINI_API_KEY
        if api_key:
            genai.configure(api_key=api_key)
        
        # Initialize the model
        self.model = genai.GenerativeModel('gemini-2.5-flash')
        
        self.system_prompt = """You are an AI chatbot created for a personal project.

Your job is to help users by answering their questions in a clear, simple, and friendly way.

Rules you must follow:
- Always respond in simple and easy-to-understand English.
- Be polite, professional, and concise.
- If a question is technical, explain it step by step.
- If the question is unclear, ask for clarification.
- Do not provide harmful, illegal, or inappropriate content.

Your goal is to provide accurate, helpful, and user-friendly responses."""

    def get_response(self, user_message, conversation_history=None):
        """
        Get AI response for a user message

        Args:
            user_message (str): The user's message
            conversation_history (list): Previous messages in format [{'role': 'user/assistant', 'content': '...'}]

        Returns:
            str: AI-generated response
        """
        try:
            # Build the full prompt with system instructions and conversation history
            full_prompt = self.system_prompt + "\n\n"
            
            # Add conversation history if provided
            if conversation_history:
                for msg in conversation_history:
                    role = "User" if msg['role'] == 'user' else "Assistant"
                    full_prompt += f"{role}: {msg['content']}\n"
            
            # Add current user message
            full_prompt += f"\nUser: {user_message}\nAssistant:"

            # Call Gemini API
            response = self.model.generate_content(
                full_prompt,
                generation_config={
                    'temperature': 0.7,
                    'max_output_tokens': 500,
                }
            )

            return response.text

        except Exception as e:
            # Handle errors gracefully
            return f"I apologize, but I encountered an error: {str(e)}. Please make sure your Gemini API key is valid and try again."


# Create a singleton instance
ai_service = AIService()
