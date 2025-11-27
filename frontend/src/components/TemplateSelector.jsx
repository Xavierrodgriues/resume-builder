const templates = [
  {
    id: 'templateA',
    title: 'Professional',
    description: 'Clean, modern layout perfect for all industries. ATS-friendly formatting.',
    category: 'Most Popular',
    ready: true,
    preview: 'Professional',
  },
  {
    id: 'templateB',
    title: 'Executive',
    description: 'Classic format with elegant typography. Ideal for senior-level positions.',
    category: 'Premium',
    ready: true,
    preview: 'Executive',
  },
  {
    id: 'templateC',
    title: 'Creative',
    description: 'Bold design for creative professionals. Stand out from the crowd.',
    category: 'Creative',
    ready: false,
    preview: 'Creative',
  },
  {
    id: 'templateD',
    title: 'Modern',
    description: 'Contemporary layout with smart use of color and spacing.',
    category: 'Modern',
    ready: false,
    preview: 'Modern',
  },
];

const TemplateSelector = ({ selected, onSelect }) => (
  <section className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900">Choose a Resume Template</h2>
      <p className="mt-2 text-sm text-gray-600">
        Select a professional template that matches your style. You can customize it later.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {templates.map((template) => {
        const isSelected = selected === template.id;
        return (
          <button
            key={template.id}
            type="button"
            onClick={() => template.ready && onSelect(template.id)}
            disabled={!template.ready}
            className={`group relative overflow-hidden rounded-lg border-2 bg-white text-left transition-all ${
              isSelected
                ? 'border-blue-600 shadow-lg ring-2 ring-blue-600 ring-offset-2'
                : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
            } ${template.ready ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'}`}
          >
            {/* Template Preview */}
            <div className="aspect-[8.5/11] bg-gradient-to-br from-gray-50 to-gray-100 p-4">
              <div className="h-full rounded border border-gray-200 bg-white p-3 shadow-sm">
                <div className="space-y-2">
                  <div className="h-2 w-3/4 rounded bg-gray-300"></div>
                  <div className="h-1.5 w-1/2 rounded bg-gray-200"></div>
                  <div className="mt-3 space-y-1">
                    <div className="h-1 w-full rounded bg-gray-200"></div>
                    <div className="h-1 w-5/6 rounded bg-gray-200"></div>
                    <div className="h-1 w-4/6 rounded bg-gray-200"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Template Info */}
            <div className="p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {template.category}
                </span>
                {isSelected && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                    Selected
                  </span>
                )}
              </div>
              <h3 className="text-base font-semibold text-gray-900">{template.title}</h3>
              <p className="mt-1 text-xs text-gray-600">{template.description}</p>
            </div>

            {/* Overlay for locked templates */}
            {!template.ready && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50">
                <span className="rounded-md bg-gray-800 px-3 py-1 text-xs font-semibold text-white">
                  Coming Soon
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  </section>
);

export default TemplateSelector;

