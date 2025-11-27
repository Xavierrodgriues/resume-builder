const BulletList = ({ items, fontSize, lineHeight }) => (
  <ul className="space-y-1">
    {items.map((item, index) => (
      <li key={`summary-${index}`} className="flex gap-3 text-slate-800" style={{ fontSize: `${fontSize}px`, lineHeight }}>
        <span className="text-slate-700" style={{ fontSize: `${fontSize - 1}px`, lineHeight }}>●</span>
        <span className="flex-1">{item || 'Impact-driven accomplishment or responsibility summary.'}</span>
      </li>
    ))}
  </ul>
);

const TemplateA = ({ data = {}, settings = {} }) => {
  const {
    name,
    location,
    phone,
    email,
    linkedin,
    summaryBullets = [],
    skills = [],
    experience = [],
    education = [],
    certifications = [],
  } = data;

  // Default settings
  const {
    baseFontSize = 13,
    headerFontSize = 24,
    sectionSpacing = 20,
    topMargin = 0,
    bottomMargin = 0,
    lineHeight = 1.6,
    sectionTitleSpacing = 8,
  } = settings;

  const summaryList = (summaryBullets || []).filter((item) => item && item.trim());
  const educationList = (education || []).filter((item) => item && item.trim());
  const certificationList = (certifications || []).filter((item) => item && item.trim());

  const normalizedSkills = (skills.length ? skills : [{ category: 'Security Tools', items: ['Splunk', 'Wireshark'] }]).map(
    (skill) => ({
      category: skill.category || 'Category',
      items: (skill.items || []).filter((item) => item && item.trim()),
    }),
  );

  const normalizedExperience =
    experience.length
      ? experience
      : [
          {
            title: 'Cybersecurity Analyst',
            company: 'Company Name',
            dates: '2021 – Present',
            bullets: ['Led threat detection initiatives and reduced incidents by 30%.'],
          },
        ];

  const contactLine =
    [location, phone, email, linkedin].filter((item) => item && item.trim()).join(' • ') ||
    'City, ST • (555) 000-0000 • you@email.com • linkedin.com/in/you';

  return (
    <div
      className="bg-white px-2 text-slate-900"
      style={{
        paddingTop: `${topMargin}px`,
        paddingBottom: `${bottomMargin}px`,
        fontSize: `${baseFontSize}px`,
        lineHeight,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
        <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <h1
            className="font-bold tracking-tight text-slate-900"
            style={{ fontSize: `${headerFontSize}px`, lineHeight: 1.2, marginBottom: '2px' }}
          >
            {name || 'YOUR NAME'}
          </h1>
          <p
            className="font-medium uppercase text-slate-600"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.35em' }}
          >
            {contactLine}
          </p>
        </header>

        <section style={{ display: 'flex', flexDirection: 'column', gap: `${sectionTitleSpacing}px` }}>
          <h2
            className="font-bold uppercase text-slate-600 border-b border-gray-300 pb-1"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.4em' }}
          >
            Summary
          </h2>
          <BulletList
            items={summaryList.length ? summaryList : ['Strategic summary bullet point.']}
            fontSize={baseFontSize}
            lineHeight={lineHeight}
          />
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: `${sectionTitleSpacing}px` }}>
          <h2
            className="font-bold uppercase text-slate-600 border-b border-gray-300 pb-1"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.4em' }}
          >
            Skills
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {normalizedSkills.map((skill, index) => (
              <p key={`skill-${index}`} className="text-slate-800" style={{ fontSize: `${baseFontSize}px`, lineHeight }}>
                <span className="font-semibold uppercase tracking-wide">{skill.category}</span>:{' '}
                {(skill.items.length ? skill.items : ['Item']).join(', ')}
              </p>
            ))}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: `${sectionTitleSpacing}px` }}>
          <h2
            className="font-bold uppercase text-slate-600 border-b border-gray-300 pb-1"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.4em' }}
          >
            Professional Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing * 0.8}px` }}>
            {normalizedExperience.map((role, index) => (
              <article key={`experience-${index}`} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <p
                  className="font-semibold text-slate-900"
                  style={{ fontSize: `${baseFontSize}px`, lineHeight }}
                >
                  {role.title || 'Job Title'}
                </p>
                <p
                  className="font-medium text-slate-600"
                  style={{ fontSize: `${baseFontSize}px`, lineHeight }}
                >
                  {(role.company || 'Company Name') + (role.dates ? ` | ${role.dates}` : '')}
                </p>
                <BulletList
                  items={
                    role.bullets && role.bullets.filter((item) => item && item.trim()).length
                      ? role.bullets.filter((item) => item && item.trim())
                      : ['Achievement or responsibility.']
                  }
                  fontSize={baseFontSize}
                  lineHeight={lineHeight}
                />
              </article>
            ))}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: `${sectionTitleSpacing}px` }}>
          <h2
            className="font-bold uppercase text-slate-600 border-b border-gray-300 pb-1"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.4em' }}
          >
            Education
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {(educationList.length ? educationList : ['Degree • Institution • Year']).map((entry, index) => (
              <p key={`education-${index}`} className="text-slate-800" style={{ fontSize: `${baseFontSize}px`, lineHeight }}>
                {entry || 'Degree • Institution • Year'}
              </p>
            ))}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: `${sectionTitleSpacing}px` }}>
          <h2
            className="font-bold uppercase text-slate-600 border-b border-gray-300 pb-1"
            style={{ fontSize: `${baseFontSize - 1}px`, letterSpacing: '0.4em' }}
          >
            Certifications
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {(certificationList.length ? certificationList : ['Certification Name, Issuer, Year']).map((cert, index) => (
              <p key={`cert-${index}`} className="text-slate-800" style={{ fontSize: `${baseFontSize}px`, lineHeight }}>
                {cert || 'Certification Name, Issuer, Year'}
              </p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TemplateA;

