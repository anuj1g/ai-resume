import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadIcon, DocumentTextIcon, XIcon } from '@heroicons/react/outline';
import { DropzoneProps } from '../types';

export default function Dropzone({ onFileSelected, isUploading }: DropzoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError('');
    const file = acceptedFiles[0];
    
    // Check file type
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid file type (PDF, DOC, DOCX, or TXT)');
      return;
    }
    
    // Check file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setError('File size must be less than 5MB');
      return;
    }
    
    setFile(file);
    onFileSelected(file);
  }, [onFileSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    },
    multiple: false,
    disabled: isUploading
  });

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    onFileSelected(null as any);
    setError('');
  };

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400'
        } ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <input {...getInputProps()} />
        
        {file ? (
          <div className="flex flex-col items-center space-y-2">
            <DocumentTextIcon className="h-12 w-12 text-primary-500" />
            <div className="flex items-center">
              <span className="text-sm font-medium text-gray-700 truncate max-w-xs">
                {file.name}
              </span>
              <button
                type="button"
                onClick={removeFile}
                className="ml-2 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                disabled={isUploading}
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500">
              {Math.round(file.size / 1024)} KB
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-100">
              <UploadIcon className="h-6 w-6 text-primary-600" />
            </div>
            <p className="text-sm text-gray-600">
              <span className="font-medium text-primary-600 hover:text-primary-500">
                Click to upload
              </span>{' '}
              or drag and drop
            </p>
            <p className="text-xs text-gray-500">
              PDF, DOC, DOCX, or TXT (max 5MB)
            </p>
          </div>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
