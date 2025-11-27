const CleanTemplate = ({ data }) => (
  <div className="space-y-6">
    <header className="border-b border-slate-200 pb-4">
      <h1 className="text-3xl font-semibold text-slate-900">{data.name || 'Your Name'}</h1>
      <p className="text-lg text-slate-500">{data.title || 'Professional Title'}</p>
    </header>

    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Summary</h2>
      <p className="text-sm leading-relaxed text-slate-700">
        {data.summary || 'Use this space to describe your strengths, impact, and goals.'}
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Experience</h2>
      <div className="space-y-4">
        {(data.experience?.length ? data.experience : ['']).map((entry, index) => (
          <article key={`experience-${index}`} className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {entry || 'Add your most recent role, the impact you led, and measurable results.'}
            </p>
          </article>
        ))}
      </div>
    </section>

    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Skills</h2>
      <div className="flex flex-wrap gap-2">
        {(data.skills?.length ? data.skills : ['Strategy']).map((skill, index) => (
          <span
            key={`skill-${skill}-${index}`}
            className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-700"
          >
            {skill || 'Skill'}
          </span>
        ))}
      </div>
    </section>

    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Education</h2>
      <p className="text-sm text-slate-700">
        {data.education || 'List your most recent degree, institution, and graduation year.'}
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Certifications</h2>
      <p className="text-sm text-slate-700">
        {data.certifications || 'Professional certificates, awards, or recognitions.'}
      </p>
    </section>
  </div>
);

export default CleanTemplate;

