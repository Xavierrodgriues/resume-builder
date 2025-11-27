import { useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UploadResume from './components/UploadResume';
import TemplateSelector from './components/TemplateSelector';
import TemplatePreview from './pages/TemplatePreview';
import ContentSuggestions from './components/ContentSuggestions';
import ResumeChecker from './components/ResumeChecker';
import { uploadResume } from './services/resumeService';
import { downloadResumeAsHtml } from './utils/download';

const ensureArray = (value, fallback) => {
  if (!value || !Array.isArray(value) || !value.length) {
    return fallback;
  }
  return value;
};

const blankResume = {
  name: '',
  location: '',
  phone: '',
  email: '',
  linkedin: '',
  summaryBullets: [''],
  skills: [{ category: 'Core Competencies', items: [''] }],
  experience: [{ title: '', company: '', dates: '', bullets: [''] }],
  education: [''],
  certifications: [''],
};

const normalizeParsed = (parsed = {}) => {
  const normalizedSkills = parsed.skills?.length
    ? parsed.skills.map((skill) => ({
        category: skill.category || '',
        items: ensureArray(skill.items, ['']),
      }))
    : blankResume.skills;

  const normalizedExperience = parsed.experience?.length
    ? parsed.experience.map((role) => ({
        title: role.title || '',
        company: role.company || '',
        dates: role.dates || '',
        bullets: ensureArray(role.bullets, ['']),
      }))
    : blankResume.experience;

  return {
    ...blankResume,
    ...parsed,
    summaryBullets: ensureArray(parsed.summaryBullets, ['']),
    skills: normalizedSkills,
    experience: normalizedExperience,
    education: ensureArray(parsed.education, ['']),
    certifications: ensureArray(parsed.certifications, ['']),
  };
};

const defaultSettings = {
  baseFontSize: 13,
  headerFontSize: 24,
  sectionSpacing: 20,
  topMargin: 0,
  bottomMargin: 0,
  lineHeight: 1.6,
  sectionTitleSpacing: 8,
};

function App() {
  const [resumeData, setResumeData] = useState(blankResume);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [filename, setFilename] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [hasParsed, setHasParsed] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const [settings, setSettings] = useState(defaultSettings);
  const previewRef = useRef(null);

  const { mutateAsync: uploadMutation, isPending } = useMutation({ mutationFn: uploadResume });

  const handleUpload = async (file) => {
    try {
      setErrorMessage('');
      setStatusMessage('Parsing resume...');
      const response = await uploadMutation(file);
      const formatted = normalizeParsed(response.parsed || {});
      setResumeData(formatted);
      setFilename(response.filename);
      setSelectedTemplate(null);
      setHasParsed(true);
      setShowHero(false);
      setStatusMessage('Resume parsed successfully! Choose a template to continue.');
    } catch (error) {
      const message = error?.response?.data?.message || 'Failed to parse resume. Please try again.';
      setErrorMessage(message);
      setStatusMessage('');
    }
  };

  const handleBasicFieldChange = (field, value) => {
    setResumeData((prev) => ({ ...prev, [field]: value }));
  };

  const handleStringArrayChange = (field, index, value) => {
    setResumeData((prev) => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const addStringItem = (field) => {
    setResumeData((prev) => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const removeStringItem = (field, index) => {
    setResumeData((prev) => {
      const updated = prev[field].filter((_, idx) => idx !== index);
      return { ...prev, [field]: updated.length ? updated : [''] };
    });
  };

  const handleSkillCategoryChange = (index, value) => {
    setResumeData((prev) => {
      const updated = prev.skills.map((skill, idx) =>
        idx === index ? { ...skill, category: value } : skill,
      );
      return { ...prev, skills: updated };
    });
  };

  const handleSkillItemChange = (skillIndex, itemIndex, value) => {
    setResumeData((prev) => {
      const updated = prev.skills.map((skill, idx) => {
        if (idx !== skillIndex) return skill;
        const items = [...skill.items];
        items[itemIndex] = value;
        return { ...skill, items };
      });
      return { ...prev, skills: updated };
    });
  };

  const addSkillCategory = () => {
    setResumeData((prev) => ({
      ...prev,
      skills: [...prev.skills, { category: '', items: [''] }],
    }));
  };

  const removeSkillCategory = (index) => {
    setResumeData((prev) => {
      const updated = prev.skills.filter((_, idx) => idx !== index);
      return { ...prev, skills: updated.length ? updated : [{ category: '', items: [''] }] };
    });
  };

  const addSkillItem = (skillIndex) => {
    setResumeData((prev) => {
      const updated = prev.skills.map((skill, idx) => {
        if (idx !== skillIndex) return skill;
        return { ...skill, items: [...skill.items, ''] };
      });
      return { ...prev, skills: updated };
    });
  };

  const removeSkillItem = (skillIndex, itemIndex) => {
    setResumeData((prev) => {
      const updated = prev.skills.map((skill, idx) => {
        if (idx !== skillIndex) return skill;
        const items = skill.items.filter((_, innerIdx) => innerIdx !== itemIndex);
        return { ...skill, items: items.length ? items : [''] };
      });
      return { ...prev, skills: updated };
    });
  };

  const handleExperienceFieldChange = (index, field, value) => {
    setResumeData((prev) => {
      const updated = prev.experience.map((role, idx) =>
        idx === index ? { ...role, [field]: value } : role,
      );
      return { ...prev, experience: updated };
    });
  };

  const handleExperienceBulletChange = (index, bulletIndex, value) => {
    setResumeData((prev) => {
      const updated = prev.experience.map((role, idx) => {
        if (idx !== index) return role;
        const bullets = [...role.bullets];
        bullets[bulletIndex] = value;
        return { ...role, bullets };
      });
      return { ...prev, experience: updated };
    });
  };

  const addExperience = () => {
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, { title: '', company: '', dates: '', bullets: [''] }],
    }));
  };

  const removeExperience = (index) => {
    setResumeData((prev) => {
      const updated = prev.experience.filter((_, idx) => idx !== index);
      return {
        ...prev,
        experience: updated.length ? updated : [{ title: '', company: '', dates: '', bullets: [''] }],
      };
    });
  };

  const addExperienceBullet = (index) => {
    setResumeData((prev) => {
      const updated = prev.experience.map((role, idx) => {
        if (idx !== index) return role;
        return { ...role, bullets: [...role.bullets, ''] };
      });
      return { ...prev, experience: updated };
    });
  };

  const removeExperienceBullet = (index, bulletIndex) => {
    setResumeData((prev) => {
      const updated = prev.experience.map((role, idx) => {
        if (idx !== index) return role;
        const bullets = role.bullets.filter((_, innerIdx) => innerIdx !== bulletIndex);
        return { ...role, bullets: bullets.length ? bullets : [''] };
      });
      return { ...prev, experience: updated };
    });
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setStatusMessage('Template selected! Start editing your resume below.');
    setShowHero(false);
  };

  const handleSave = () => {
    setStatusMessage('Changes saved locally. Connect MongoDB to persist data.');
  };

  const handleDownload = () => {
    if (!previewRef.current) return;
    downloadResumeAsHtml(previewRef.current.innerHTML, resumeData.name || 'resume');
    setStatusMessage('Resume downloaded! Open the HTML file and print to PDF.');
  };

  const editorHandlers = {
    onFieldChange: handleBasicFieldChange,
    onStringArrayChange: handleStringArrayChange,
    addStringItem,
    removeStringItem,
    onSkillCategoryChange: handleSkillCategoryChange,
    onSkillItemChange: handleSkillItemChange,
    addSkillCategory,
    removeSkillCategory,
    addSkillItem,
    removeSkillItem,
    onExperienceFieldChange: handleExperienceFieldChange,
    onExperienceBulletChange: handleExperienceBulletChange,
    addExperience,
    removeExperience,
    addExperienceBullet,
    removeExperienceBullet,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {showHero && !hasParsed && <HeroSection />}

      <main className="mx-auto max-w-[1800px] px-4 py-4 sm:px-6 lg:px-8">
        {statusMessage && (
          <div className="mb-3 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs text-blue-800">
            {statusMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
            {errorMessage}
          </div>
        )}

        {!hasParsed && (
          <div className="mx-auto max-w-2xl">
            <UploadResume onUpload={handleUpload} isUploading={isPending} lastUploaded={filename} />
          </div>
        )}

        {hasParsed && !selectedTemplate && (
          <div className="mx-auto max-w-4xl">
            <TemplateSelector selected={selectedTemplate} onSelect={handleTemplateSelect} />
          </div>
        )}

        {selectedTemplate && (
          <TemplatePreview
            resumeData={resumeData}
            selectedTemplate={selectedTemplate}
            editorHandlers={editorHandlers}
            isDisabled={isPending}
            onSave={handleSave}
            onDownload={handleDownload}
            previewRef={previewRef}
            settings={settings}
            onSettingsChange={setSettings}
          />
        )}
      </main>

      <footer className="mt-16 border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <p>© 2024 ResumeBuilder. All rights reserved.</p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#privacy" className="hover:text-gray-900">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-gray-900">
                Terms of Service
              </a>
              <a href="#contact" className="hover:text-gray-900">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
