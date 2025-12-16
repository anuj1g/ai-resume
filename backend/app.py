import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import docx
import re
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import WordNetLemmatizer
import string
import io
import magic

# Download required NLTK data
nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')

app = Flask(__name__)
CORS(app)

# Initialize NLTK components
stop_words = set(stopwords.words('english'))
lemmatizer = WordNetLemmatizer()

def extract_text_from_pdf(file):
    pdf_reader = PyPDF2.PdfReader(file)
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text()
    return text

def extract_text_from_docx(file):
    doc = docx.Document(file)
    return "\n".join([paragraph.text for paragraph in doc.paragraphs])

def preprocess_text(text):
    # Convert to lowercase
    text = text.lower()
    
    # Remove punctuation
    text = text.translate(str.maketrans('', '', string.punctuation))
    
    # Tokenize
    tokens = word_tokenize(text)
    
    # Remove stopwords and lemmatize
    tokens = [lemmatizer.lemmatize(token) for token in tokens if token not in stop_words and token.isalpha()]
    
    return tokens

def calculate_match(resume_text, job_description):
    # Preprocess both texts
    resume_tokens = preprocess_text(resume_text)
    job_tokens = preprocess_text(job_description)
    
    # Calculate match percentage (simple word overlap)
    if not job_tokens:
        return 0, [], []
    
    matched_keywords = set(resume_tokens) & set(job_tokens)
    missing_keywords = set(job_tokens) - set(resume_tokens)
    
    # Calculate match percentage (simple ratio)
    match_percentage = (len(matched_keywords) / len(set(job_tokens))) * 100
    
    return min(round(match_percentage, 2), 100), list(matched_keywords)[:20], list(missing_keywords)[:20]

@app.route('/api/analyze', methods=['POST'])
def analyze_resume():
    if 'resume' not in request.files or 'jobDescription' not in request.form:
        return jsonify({'error': 'Missing required fields'}), 400
    
    resume_file = request.files['resume']
    job_description = request.form['jobDescription']
    
    if resume_file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    try:
        # Read file content
        file_content = resume_file.read()
        
        # Detect file type
        file_type = magic.Magic(mime=True).from_buffer(file_content)
        
        # Extract text based on file type
        text = ""
        if file_type == 'application/pdf':
            text = extract_text_from_pdf(io.BytesIO(file_content))
        elif file_type in ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword']:
            text = extract_text_from_docx(io.BytesIO(file_content))
        else:
            # Try to decode as plain text
            try:
                text = file_content.decode('utf-8')
            except:
                return jsonify({'error': 'Unsupported file format'}), 400
        
        # Calculate match
        match_percentage, matched_keywords, missing_keywords = calculate_match(text, job_description)
        
        # Generate suggestions
        suggestions = []
        if match_percentage < 50:
            suggestions.append("Consider adding more relevant skills and keywords from the job description.")
        if len(missing_keywords) > 0:
            suggestions.append(f"Try to include terms like: {', '.join(missing_keywords[:5])}...")
        if not suggestions:
            suggestions.append("Your resume looks well-matched to the job description!")
        
        return jsonify({
            'matchPercentage': match_percentage,
            'matchedKeywords': matched_keywords,
            'missingKeywords': missing_keywords,
            'suggestions': suggestions
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
