from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

from .models import Conversation, Message
from .serializers import (
    ConversationSerializer,
    ConversationListSerializer,
    MessageSerializer,
    ChatMessageSerializer
)
from .ai_service import ai_service


@api_view(['POST'])
def chat(request):
    """
    Handle chat messages and return AI responses
    
    POST /api/chat/
    Body: {
        "message": "user message",
        "conversation_id": 1 (optional)
    }
    """
    serializer = ChatMessageSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    user_message = serializer.validated_data['message']
    conversation_id = serializer.validated_data.get('conversation_id')

    # Get or create conversation
    if conversation_id:
        conversation = get_object_or_404(Conversation, id=conversation_id)
    else:
        conversation = Conversation.objects.create(
            title=user_message[:50] + ('...' if len(user_message) > 50 else '')
        )

    # Save user message
    user_msg = Message.objects.create(
        conversation=conversation,
        role='user',
        content=user_message
    )

    # Get conversation history for context
    previous_messages = conversation.messages.order_by('created_at')
    history = [
        {"role": msg.role, "content": msg.content}
        for msg in previous_messages.exclude(id=user_msg.id)
    ]

    # Get AI response
    ai_response = ai_service.get_response(user_message, history)

    # Save assistant message
    assistant_msg = Message.objects.create(
        conversation=conversation,
        role='assistant',
        content=ai_response
    )

    # Return response
    return Response({
        'conversation_id': conversation.id,
        'user_message': MessageSerializer(user_msg).data,
        'assistant_message': MessageSerializer(assistant_msg).data,
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
def list_conversations(request):
    """
    List all conversations
    
    GET /api/conversations/
    """
    conversations = Conversation.objects.all()
    serializer = ConversationListSerializer(conversations, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_conversation(request, conversation_id):
    """
    Get a specific conversation with all messages
    
    GET /api/conversations/{id}/
    """
    conversation = get_object_or_404(Conversation, id=conversation_id)
    serializer = ConversationSerializer(conversation)
    return Response(serializer.data)


@api_view(['DELETE'])
def delete_conversation(request, conversation_id):
    """
    Delete a conversation
    
    DELETE /api/conversations/{id}/
    """
    conversation = get_object_or_404(Conversation, id=conversation_id)
    conversation.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
