# Resume Analyzer

A simple web-based Resume Analysis Tool that helps you understand ATS (Applicant Tracking System) compatibility by comparing your resume with a job description.

## Features

- Upload your resume (PDF, DOCX, or plain text)
- Paste a job description
- Get instant feedback on:
  - Match percentage
  - Matched keywords
  - Missing keywords
  - Improvement suggestions

## Tech Stack

- **Frontend**: React with Tailwind CSS
- **Backend**: Python Flask
- **NLP**: NLTK for basic text processing

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: .\venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the backend server:
   ```bash
   python app.py
   ```
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## Usage

1. Open the application in your browser
2. Upload your resume file
3. Paste the job description
4. Click "Analyze" to see the results

## How It Works

The application uses basic NLP techniques to:
1. Extract and preprocess text from your resume
2. Analyze the job description for important keywords
3. Compare the resume with the job description
4. Provide a match percentage and improvement suggestions

## Note

This is a learning project focused on frontend development. The analysis is based on simple keyword matching and should not be considered as professional career advice.
