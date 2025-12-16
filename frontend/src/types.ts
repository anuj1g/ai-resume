export interface AnalysisResult {
  matchPercentage: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
}

export interface DropzoneProps {
  onFileSelected: (file: File) => void;
  isUploading: boolean;
}

export interface AnalysisResultProps {
  result: AnalysisResult | null;
  isLoading: boolean;
}

export interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  isFileSelected: boolean;
}
