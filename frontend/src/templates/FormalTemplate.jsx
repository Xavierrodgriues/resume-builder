const FormalTemplate = ({ data }) => (
  <div className="space-y-5 font-['Source_Serif_4',serif]">
    <header className="border-b border-slate-300 pb-3 text-center">
      <h1 className="text-3xl font-bold tracking-wide text-slate-900">{data.name || 'Your Name'}</h1>
      <p className="text-base font-medium uppercase tracking-[0.5em] text-slate-500">{data.title || 'Title'}</p>
    </header>

    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">Professional Summary</h2>
      <p className="text-sm leading-relaxed text-slate-700">
        {data.summary || 'Summarize your years of experience, core strengths, and differentiators.'}
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">Experience</h2>
      <div className="space-y-3">
        {(data.experience?.length ? data.experience : ['']).map((entry, index) => (
          <article key={`formal-exp-${index}`} className="border-l-2 border-slate-400 pl-4">
            <p className="text-sm leading-relaxed text-slate-700">
              {entry || 'Role • Company • Dates — Outline achievements with metrics.'}
            </p>
          </article>
        ))}
      </div>
    </section>

    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">Core Skills</h2>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-700">
        {(data.skills?.length ? data.skills : ['Skill A', 'Skill B']).map((skill, index) => (
          <li key={`formal-skill-${index}`} className="list-disc pl-3">
            {skill || 'Skill'}
          </li>
        ))}
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">Education</h2>
      <p className="text-sm text-slate-700">
        {data.education || 'Degree • Institution • Graduation year'}
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-500">Certifications</h2>
      <p className="text-sm text-slate-700">
        {data.certifications || 'Certification name • Issuing organization • Year'}
      </p>
    </section>
  </div>
);

export default FormalTemplate;

