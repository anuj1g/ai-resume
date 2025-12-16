import { DocumentTextIcon, SparklesIcon } from '@heroicons/react/outline';
import { JobDescriptionInputProps } from '../types';

export default function JobDescriptionInput({
  value,
  onChange,
  onAnalyze,
  isAnalyzing,
  isFileSelected,
}: JobDescriptionInputProps) {
  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="job-description" className="block text-sm font-medium text-gray-700 mb-1">
          Job Description
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <DocumentTextIcon className="h-5 w-5 text-gray-400" />
          </div>
          <textarea
            id="job-description"
            rows={8}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder="Paste the job description here..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={isAnalyzing}
          />
        </div>
      </div>
      
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={!isFileSelected || !value.trim() || isAnalyzing}
          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
            !isFileSelected || !value.trim() || isAnalyzing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500'
          }`}
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            <>
              <SparklesIcon className="-ml-1 mr-2 h-4 w-4" />
              Analyze Resume
            </>
          )}
        </button>
      </div>
    </div>
  );
}
