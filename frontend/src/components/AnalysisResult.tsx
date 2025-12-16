import { CheckCircleIcon, XCircleIcon, ExclamationIcon, InformationCircleIcon } from '@heroicons/react/outline';
import { AnalysisResult as AnalysisResultType } from '../types';

interface AnalysisResultProps {
  result: AnalysisResultType | null;
  isLoading: boolean;
}

export default function AnalysisResult({ result, isLoading }: AnalysisResultProps) {
  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <InformationCircleIcon className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">No analysis yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Upload your resume and a job description to get started.
        </p>
      </div>
    );
  }

  const { matchPercentage, matchedKeywords, missingKeywords, suggestions } = result;
  
  const getMatchColor = (percentage: number) => {
    if (percentage >= 70) return 'text-green-600';
    if (percentage >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getMatchIcon = (percentage: number) => {
    if (percentage >= 70) 
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    if (percentage >= 40) 
      return <ExclamationIcon className="h-5 w-5 text-yellow-500" />;
    return <XCircleIcon className="h-5 w-5 text-red-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Match Score */}
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">ATS Match Score</h3>
              <p className="mt-1 text-sm text-gray-500">
                How well your resume matches the job description
              </p>
            </div>
            <div className={`text-4xl font-bold ${getMatchColor(matchPercentage)}`}>
              {Math.round(matchPercentage)}%
            </div>
          </div>
          
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  matchPercentage >= 70 ? 'bg-green-500' : 
                  matchPercentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                }`} 
                style={{ width: `${Math.min(100, Math.max(5, matchPercentage))}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Keywords */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Matched Keywords */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
              <h3 className="text-sm font-medium text-gray-900">Matched Keywords</h3>
            </div>
            {matchedKeywords.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {matchedKeywords.map((keyword, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">No keywords matched.</p>
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
              <h3 className="text-sm font-medium text-gray-900">Missing Keywords</h3>
            </div>
            {missingKeywords.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {missingKeywords.map((keyword, index) => (
                  <span 
                    key={index}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">Great! No important keywords are missing.</p>
            )}
          </div>
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <div className="flex">
            <div className="flex-shrink-0">
              <InformationCircleIcon className="h-5 w-5 text-blue-400" aria-hidden="true" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">Suggestions for improvement</h3>
              <div className="mt-2 text-sm text-blue-700">
                <ul className="list-disc pl-5 space-y-1">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
