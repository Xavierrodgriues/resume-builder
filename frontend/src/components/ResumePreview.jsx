import { forwardRef } from 'react';
import TemplateA from '../templates/TemplateA';

const PlaceholderTemplate = () => (
  <div className="flex min-h-[600px] items-center justify-center bg-white text-center text-sm uppercase tracking-wide text-gray-400">
    Template preview coming soon
  </div>
);

const templateMap = {
  templateA: TemplateA,
  templateB: PlaceholderTemplate,
};

const ResumePreview = forwardRef(({ templateKey = 'templateA', data, settings }, ref) => {
  const TemplateComponent = templateMap[templateKey] || TemplateA;

  return (
    <div ref={ref} id="resume-preview" className="bg-white text-slate-900">
      <TemplateComponent data={data} settings={settings} />
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';

export default ResumePreview;

