import { useState } from 'react';

const ResumeCustomizer = ({ settings, onSettingsChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (key, value) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  const resetToDefaults = () => {
    onSettingsChange({
      baseFontSize: 13,
      headerFontSize: 24,
      sectionSpacing: 20,
      topMargin: 0,
      bottomMargin: 0,
      lineHeight: 1.6,
      sectionTitleSpacing: 8,
    });
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          <h3 className="text-sm font-semibold text-gray-900">Customize Layout</h3>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={resetToDefaults}
            className="text-xs text-gray-500 hover:text-gray-700"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="space-y-3">
          {/* Base Font Size */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Base Font Size</label>
              <span className="text-xs text-gray-500">{settings.baseFontSize}px</span>
            </div>
            <input
              type="range"
              min="10"
              max="16"
              value={settings.baseFontSize}
              onChange={(e) => handleChange('baseFontSize', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Header Font Size */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Name Font Size</label>
              <span className="text-xs text-gray-500">{settings.headerFontSize}px</span>
            </div>
            <input
              type="range"
              min="18"
              max="32"
              value={settings.headerFontSize}
              onChange={(e) => handleChange('headerFontSize', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Section Spacing */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Section Spacing</label>
              <span className="text-xs text-gray-500">{settings.sectionSpacing}px</span>
            </div>
            <input
              type="range"
              min="10"
              max="40"
              value={settings.sectionSpacing}
              onChange={(e) => handleChange('sectionSpacing', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Section Title Spacing */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Title to Content Spacing</label>
              <span className="text-xs text-gray-500">{settings.sectionTitleSpacing}px</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              value={settings.sectionTitleSpacing}
              onChange={(e) => handleChange('sectionTitleSpacing', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Top Margin */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Top Margin</label>
              <span className="text-xs text-gray-500">{settings.topMargin}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={settings.topMargin}
              onChange={(e) => handleChange('topMargin', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Bottom Margin */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Bottom Margin</label>
              <span className="text-xs text-gray-500">{settings.bottomMargin}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={settings.bottomMargin}
              onChange={(e) => handleChange('bottomMargin', parseInt(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>

          {/* Line Height */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium text-gray-700">Line Height</label>
              <span className="text-xs text-gray-500">{settings.lineHeight.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="1.2"
              max="2.0"
              step="0.1"
              value={settings.lineHeight}
              onChange={(e) => handleChange('lineHeight', parseFloat(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeCustomizer;

