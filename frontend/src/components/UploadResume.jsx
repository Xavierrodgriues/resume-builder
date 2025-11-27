import { useRef, useState } from 'react';

const UploadResume = ({ onUpload, isUploading, lastUploaded }) => {
  const inputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFiles = (files) => {
    const file = files?.[0];
    if (!file) return;
    onUpload(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragActive(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragActive(false);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
      <div
        className={`rounded-lg border-2 border-dashed px-6 py-12 transition-all ${
          isDragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 bg-gray-50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
            <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Upload Your Resume</h3>
          <p className="mt-2 text-sm text-gray-600">
            Drag and drop your resume file here, or click to browse
          </p>
          <p className="mt-1 text-xs text-gray-500">Supports PDF and DOCX files up to 10 MB</p>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={isUploading}
              className="rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isUploading ? 'Uploading...' : 'Choose File'}
            </button>
          </div>

          {lastUploaded && (
            <p className="mt-4 text-sm text-gray-600">
              Last uploaded: <span className="font-medium text-gray-900">{lastUploaded}</span>
            </p>
          )}
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={(event) => handleFiles(event.target.files)}
          disabled={isUploading}
        />
      </div>
    </div>
  );
};

export default UploadResume;

