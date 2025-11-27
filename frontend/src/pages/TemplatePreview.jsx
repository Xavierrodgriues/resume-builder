import { useState } from 'react';
import ResumeEditor from '../components/ResumeEditor';
import ResumePreview from '../components/ResumePreview';
import ResumeCustomizer from '../components/ResumeCustomizer';
import ResumeChecker from '../components/ResumeChecker';
import ContentSuggestions from '../components/ContentSuggestions';
import DownloadMenu from '../components/DownloadMenu';

const TemplatePreview = ({
  resumeData,
  selectedTemplate,
  editorHandlers,
  isDisabled,
  onSave,
  previewRef,
  settings,
  onSettingsChange,
}) => {
  const [activeTab, setActiveTab] = useState('editor');

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_400px_280px]">
      {/* Preview - Left Side */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Preview</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onSave}
              className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              Save
            </button>
            <DownloadMenu previewRef={previewRef} filename={resumeData.name || 'resume'} />
          </div>
        </div>
        <div className="max-h-[calc(100vh-200px)] overflow-y-auto rounded border border-gray-200 bg-white p-4">
          <ResumePreview ref={previewRef} templateKey={selectedTemplate} data={resumeData} settings={settings} />
        </div>
      </div>

      {/* Editor - Middle */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 bg-gray-50 p-2">
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('editor')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'editor'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Editor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('customize')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'customize'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Layout
            </button>
          </div>
        </div>
        <div className="max-h-[calc(100vh-200px)] overflow-y-auto p-4">
          {activeTab === 'editor' ? (
            <ResumeEditor data={resumeData} handlers={editorHandlers} isDisabled={isDisabled} />
          ) : (
            <ResumeCustomizer settings={settings} onSettingsChange={onSettingsChange} />
          )}
        </div>
      </div>

      {/* Sidebar - Right */}
      <div className="space-y-3">
        <ResumeChecker resumeData={resumeData} />
        <ContentSuggestions onApply={(suggestion) => console.log('Apply suggestion', suggestion)} />
      </div>
    </div>
  );
};

export default TemplatePreview;

