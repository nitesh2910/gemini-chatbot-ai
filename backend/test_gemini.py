
import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv('GEMINI_API_KEY')
print(f"Testing with API Key: {api_key[:5]}...{api_key[-5:] if api_key else 'None'}")

if not api_key:
    print("Error: No API key found!")
    exit(1)






genai.configure(api_key=api_key)
model = genai.GenerativeModel('gemini-2.5-flash')

try:
    print("Sending request to Gemini model: gemini-2.5-flash")
    response = model.generate_content("Say hello!")
    print("Response received:")
    print(response.text)
    print("SUCCESS!")
except Exception as e:
    print(f"ERROR: {e}")






