import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { DocumentTextIcon, BriefcaseIcon, LightBulbIcon, XCircleIcon } from '@heroicons/react/outline';
import Dropzone from './components/Dropzone';
import JobDescriptionInput from './components/JobDescriptionInput';
import AnalysisResult from './components/AnalysisResult';
import { AnalysisResult as AnalysisResultType } from './types';

const API_URL = 'http://localhost:5000/api/analyze';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResultType | null>(null);
  const [error, setError] = useState('');

  const handleFileSelected = useCallback((selectedFile: File | null) => {
    setFile(selectedFile);
    // Clear previous results when a new file is selected
    if (selectedFile === null) {
      setResult(null);
    }
  }, []);

  const handleJobDescriptionChange = useCallback((value: string) => {
    setJobDescription(value);
    // Clear previous results when job description changes
    if (value === '') {
      setResult(null);
    }
  }, []);

  const analyzeResume = async () => {
    if (!file || !jobDescription.trim()) return;

    setIsAnalyzing(true);
    setError('');
    
    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobDescription', jobDescription);

      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResult(response.data);
    } catch (err) {
      console.error('Error analyzing resume:', err);
      setError('Failed to analyze resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Resume Analyzer</h1>
          <p className="mt-1 text-sm text-gray-500">
            Understand ATS compatibility and improve your resume
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 rounded-md bg-red-50 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <XCircleIcon className="h-5 w-5 text-red-400" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

          {/* Features */}
          <div className="mb-10">
            <h2 className="text-lg font-medium text-gray-900 mb-4">How It Works</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="bg-white overflow-hidden shadow rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                    <DocumentTextIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="ml-3 text-sm font-medium text-gray-900">Upload Resume</h3>
                </div>
                <p className="text-sm text-gray-500">Upload your resume in PDF, DOC, or DOCX format.</p>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                    <BriefcaseIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="ml-3 text-sm font-medium text-gray-900">Add Job Description</h3>
                </div>
                <p className="text-sm text-gray-500">Paste the job description you're applying for.</p>
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                    <LightBulbIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="ml-3 text-sm font-medium text-gray-900">Get Insights</h3>
                </div>
                <p className="text-sm text-gray-500">Receive feedback on how well your resume matches the job.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Column - Inputs */}
            <div className="space-y-6">
              <div className="bg-white overflow-hidden shadow rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Your Resume</h2>
                <Dropzone 
                  onFileSelected={handleFileSelected} 
                  isUploading={isAnalyzing} 
                />
              </div>

              <div className="bg-white overflow-hidden shadow rounded-lg p-6">
                <JobDescriptionInput
                  value={jobDescription}
                  onChange={handleJobDescriptionChange}
                  onAnalyze={analyzeResume}
                  isAnalyzing={isAnalyzing}
                  isFileSelected={!!file}
                />
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="bg-white overflow-hidden shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Analysis Results</h2>
              <AnalysisResult 
                result={result} 
                isLoading={isAnalyzing} 
              />
            </div>
          </div>
        </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-6 px-4 overflow-hidden sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Resume Analyzer. For educational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
