const Label = ({ children }) => (
  <label className="block text-xs font-semibold uppercase tracking-wide text-gray-700">{children}</label>
);

const TextInput = ({ value, onChange, placeholder, disabled }) => (
  <input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    disabled={disabled}
    className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
  />
);

const ResumeEditor = ({ data, handlers, isDisabled }) => {
  const {
    onFieldChange,
    onStringArrayChange,
    addStringItem,
    removeStringItem,
    onSkillCategoryChange,
    onSkillItemChange,
    addSkillCategory,
    removeSkillCategory,
    addSkillItem,
    removeSkillItem,
    onExperienceFieldChange,
    onExperienceBulletChange,
    addExperience,
    removeExperience,
    addExperienceBullet,
    removeExperienceBullet,
  } = handlers;

  return (
    <section>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Contact</Label>
          <TextInput
            value={data.name}
            onChange={(event) => onFieldChange('name', event.target.value)}
            placeholder="Full name"
            disabled={isDisabled}
          />
          <div className="grid gap-3 md:grid-cols-2">
            <TextInput
              value={data.location}
              onChange={(event) => onFieldChange('location', event.target.value)}
              placeholder="City, ST"
              disabled={isDisabled}
            />
            <TextInput
              value={data.phone}
              onChange={(event) => onFieldChange('phone', event.target.value)}
              placeholder="(000) 000-0000"
              disabled={isDisabled}
            />
            <TextInput
              value={data.email}
              onChange={(event) => onFieldChange('email', event.target.value)}
              placeholder="you@email.com"
              disabled={isDisabled}
            />
            <TextInput
              value={data.linkedin}
              onChange={(event) => onFieldChange('linkedin', event.target.value)}
              placeholder="linkedin.com/in/you"
              disabled={isDisabled}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Summary Bullets</Label>
          {data.summaryBullets.map((bullet, index) => (
            <div key={`summary-${index}`} className="flex gap-2">
              <TextInput
                value={bullet}
                onChange={(event) => onStringArrayChange('summaryBullets', index, event.target.value)}
                placeholder="Highlight an outcome or strength"
                disabled={isDisabled}
              />
              {data.summaryBullets.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeStringItem('summaryBullets', index)}
                  className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed"
                  disabled={isDisabled}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addStringItem('summaryBullets')}
            disabled={isDisabled}
            className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add bullet
          </button>
        </div>

        <div className="space-y-2">
          <Label>Skills Matrix</Label>
          {data.skills.map((skillGroup, index) => (
            <div key={`skill-group-${index}`} className="space-y-2 rounded-md border border-gray-200 bg-gray-50 p-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-gray-600">
                  Category {index + 1}
                </p>
                {data.skills.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSkillCategory(index)}
                    className="text-xs font-semibold text-gray-500 hover:text-red-600"
                    disabled={isDisabled}
                  >
                    Remove
                  </button>
                )}
              </div>
              <TextInput
                value={skillGroup.category}
                onChange={(event) => onSkillCategoryChange(index, event.target.value)}
                placeholder="Category e.g. Security Tools"
                disabled={isDisabled}
              />

              <div className="space-y-2">
                {skillGroup.items.map((item, itemIndex) => (
                  <div key={`skill-${index}-${itemIndex}`} className="flex gap-2">
                    <TextInput
                      value={item}
                      onChange={(event) => onSkillItemChange(index, itemIndex, event.target.value)}
                      placeholder="Skill item"
                      disabled={isDisabled}
                    />
                    {skillGroup.items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSkillItem(index, itemIndex)}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-red-300 hover:bg-red-50"
                        disabled={isDisabled}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addSkillItem(index)}
                  disabled={isDisabled}
                  className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  + Add item
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addSkillCategory}
            disabled={isDisabled}
            className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add category
          </button>
        </div>

        <div className="space-y-2">
          <Label>Professional Experience</Label>
          {data.experience.map((role, index) => (
            <div key={`experience-${index}`} className="space-y-2 rounded-md border border-gray-200 bg-gray-50 p-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-gray-600">
                  Role {index + 1}
                </p>
                {data.experience.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExperience(index)}
                    className="text-xs font-semibold text-gray-500 hover:text-red-600"
                    disabled={isDisabled}
                  >
                    Remove
                  </button>
                )}
              </div>
              <TextInput
                value={role.title}
                onChange={(event) => onExperienceFieldChange(index, 'title', event.target.value)}
                placeholder="Job title"
                disabled={isDisabled}
              />
              <TextInput
                value={role.company}
                onChange={(event) => onExperienceFieldChange(index, 'company', event.target.value)}
                placeholder="Company"
                disabled={isDisabled}
              />
              <TextInput
                value={role.dates}
                onChange={(event) => onExperienceFieldChange(index, 'dates', event.target.value)}
                placeholder="Dates (e.g., 2021 – Present)"
                disabled={isDisabled}
              />

              <div className="space-y-2">
                {role.bullets.map((bullet, bulletIndex) => (
                  <div key={`experience-${index}-bullet-${bulletIndex}`} className="flex gap-2">
                    <TextInput
                      value={bullet}
                      onChange={(event) => onExperienceBulletChange(index, bulletIndex, event.target.value)}
                      placeholder="Achievement bullet"
                      disabled={isDisabled}
                    />
                    {role.bullets.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeExperienceBullet(index, bulletIndex)}
                        className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:border-red-300 hover:bg-red-50"
                        disabled={isDisabled}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addExperienceBullet(index)}
                  disabled={isDisabled}
                  className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  + Add bullet
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={addExperience}
            disabled={isDisabled}
            className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add role
          </button>
        </div>

        <div className="space-y-2">
          <Label>Education</Label>
          {data.education.map((entry, index) => (
            <div key={`education-${index}`} className="flex gap-2">
              <TextInput
                value={entry}
                onChange={(event) => onStringArrayChange('education', index, event.target.value)}
                placeholder="Degree • Institution • Year"
                disabled={isDisabled}
              />
              {data.education.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeStringItem('education', index)}
                  className="rounded-2xl border border-slate-800 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400 hover:border-rose-400 hover:text-rose-200"
                  disabled={isDisabled}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addStringItem('education')}
            disabled={isDisabled}
            className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add education
          </button>
        </div>

        <div className="space-y-2">
          <Label>Certifications</Label>
          {data.certifications.map((cert, index) => (
            <div key={`cert-${index}`} className="flex gap-2">
              <TextInput
                value={cert}
                onChange={(event) => onStringArrayChange('certifications', index, event.target.value)}
                placeholder="Certification • Issuer • Year"
                disabled={isDisabled}
              />
              {data.certifications.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeStringItem('certifications', index)}
                  className="rounded-2xl border border-slate-800 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400 hover:border-rose-400 hover:text-rose-200"
                  disabled={isDisabled}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => addStringItem('certifications')}
            disabled={isDisabled}
            className="w-full rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-blue-400 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            + Add certification
          </button>
        </div>
      </div>
    </section>
  );
};

export default ResumeEditor;

