import { useState } from 'react';

const suggestions = [
  { type: 'summary', text: 'Results-driven professional with X years of experience...' },
  { type: 'bullet', text: 'Increased efficiency by 30% through process optimization' },
  { type: 'bullet', text: 'Led cross-functional team of 10 to deliver project on time' },
];

const ContentSuggestions = ({ onApply }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <h3 className="text-sm font-semibold text-gray-900">Content Suggestions</h3>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          {isOpen ? 'Hide' : 'Show'}
        </button>
      </div>
      {isOpen && (
        <div className="mt-3 space-y-1.5">
          {suggestions.map((suggestion, index) => (
            <div key={index} className="rounded-md border border-gray-200 bg-gray-50 p-3">
              <p className="text-sm text-gray-700">{suggestion.text}</p>
              <button
                type="button"
                onClick={() => onApply && onApply(suggestion)}
                className="mt-2 text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                Use this suggestion →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContentSuggestions;

