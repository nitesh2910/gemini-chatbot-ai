# ✨ GeminiChat AI


> A stunning, full-stack AI chatbot powered by Google's **Gemini 2.5 Flash** API. Built with Django REST Framework and React + Vite.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8%2B-blue)
![React](https://img.shields.io/badge/react-18-blue)
![Gemini](https://img.shields.io/badge/AI-Gemini-orange)

## Features

- 🤖 **AI-Powered Conversations** - Integrates with Google Gemini API for intelligent responses
- 💬 **Real-time Chat Interface** - Smooth, responsive chat experience
- 🎨 **Premium Dark Theme** - Modern design with gradients and glassmorphism
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 💾 **Conversation History** - Saves and manages chat conversations
- ⚡ **Fast & Efficient** - Built with Django REST Framework and React

## Tech Stack

### Backend
- Django 4.2+
- Django REST Framework
- Google Gemini API
- SQLite Database
- CORS Headers

### Frontend
- React 18
- Vite
- Axios
- Modern CSS with animations

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey)) - **FREE TIER AVAILABLE**

## Installation & Setup

### 1. Clone or Navigate to Project
```bash
cd ai-chatbot-app
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment (recommended):
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

Create a `.env` file (copy from `.env.example`):
```bash
copy .env.example .env  # Windows
# or
cp .env.example .env    # macOS/Linux
```

Edit `.env` and add your Google Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

**How to get a FREE Gemini API key:**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

Run database migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

Create a superuser (optional, for admin access):
```bash
python manage.py createsuperuser
```

Start the Django development server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install Node.js dependencies:
```bash
npm install
```

Start the React development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. Make sure both backend (Django) and frontend (React) servers are running
2. Open your browser and go to `http://localhost:5173`
3. Start chatting with the AI assistant!

## API Endpoints

### Chat
- `POST /api/chat/` - Send a message and get AI response
  ```json
  {
    "message": "Your message here",
    "conversation_id": 1  // optional
  }
  ```

### Conversations
- `GET /api/conversations/` - List all conversations
- `GET /api/conversations/{id}/` - Get specific conversation with messages
- `DELETE /api/conversations/{id}/delete/` - Delete a conversation

## Project Structure

```
ai-chatbot-app/
├── backend/
│   ├── chatbot/                 # Main app
│   │   ├── models.py           # Database models
│   │   ├── views.py            # API views
│   │   ├── serializers.py      # DRF serializers
│   │   ├── ai_service.py       # OpenAI integration
│   │   └── urls.py             # App URLs
│   ├── chatbot_project/        # Project settings
│   │   ├── settings.py         # Django settings
│   │   └── urls.py             # Main URLs
│   ├── manage.py               # Django management
│   ├── requirements.txt        # Python dependencies
│   └── .env                    # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/         # React components
    │   │   ├── ChatInterface.jsx
    │   │   └── Message.jsx
    │   ├── services/           # API services
    │   │   └── api.js
    │   ├── App.jsx             # Main app component
    │   ├── main.jsx            # Entry point
    │   └── index.css           # Global styles
    ├── index.html              # HTML template
    ├── package.json            # Node dependencies
    └── vite.config.js          # Vite configuration
```

## Configuration

### Changing the AI Model

Edit `backend/chatbot/ai_service.py` and change the model:
```python
self.model = genai.GenerativeModel('gemini-pro')  # or 'gemini-1.5-pro' for more advanced features
```

### Customizing the System Prompt

Edit the `system_prompt` in `backend/chatbot/ai_service.py` to customize the chatbot's behavior.

### Styling

All styles are in `frontend/src/index.css`. You can customize colors, fonts, and animations by modifying the CSS variables at the top of the file.

## Troubleshooting

### Backend Issues

**Port already in use:**
```bash
# Use a different port
python manage.py runserver 8001
```

**Database errors:**
```bash
# Delete db.sqlite3 and run migrations again
python manage.py migrate --run-syncdb
```

### Frontend Issues

**Port already in use:**
- Edit `vite.config.js` and change the port number

**API connection errors:**
- Make sure the backend server is running
- Check that the API URL in `src/services/api.js` matches your backend URL

### Google Gemini API Issues

**Invalid API key:**
- Verify your API key in `.env`
- Make sure there are no extra spaces
- Get a free key at [Google AI Studio](https://makersuite.google.com/app/apikey)

**Rate limit errors:**
- You may have exceeded your free tier quota
- Check your usage at [Google AI Studio](https://makersuite.google.com/)

## Development

### Running in Production

For production deployment:
1. Set `DEBUG=False` in `.env`
2. Add your domain to `ALLOWED_HOSTS`
3. Use a production database (PostgreSQL recommended)
4. Build the frontend: `npm run build`
5. Serve with a production server (gunicorn, nginx, etc.)

## License

This is a personal project created for learning purposes.

## Support

For issues or questions, please check:
- Django documentation: https://docs.djangoproject.com/
- React documentation: https://react.dev/
- Google Gemini API documentation: https://ai.google.dev/docs

---

**Enjoy chatting with your AI assistant! 🤖✨**
