const SECTION_HEADERS = [
  'SUMMARY',
  'SKILLS',
  'PROFESSIONAL EXPERIENCE',
  'EXPERIENCE',
  'EDUCATION',
  'CERTIFICATIONS',
];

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

const cleanLine = (line) => line.replace(/\s+/g, ' ').trim();

const normalizeLines = (text) =>
  text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.trim());

const chunkByBlankLine = (lines) => {
  const chunks = [];
  let current = [];

  lines.forEach((line) => {
    if (!line) {
      if (current.length) {
        chunks.push(current);
        current = [];
      }
    } else {
      current.push(line);
    }
  });

  if (current.length) {
    chunks.push(current);
  }

  return chunks;
};

const extractContactDetails = (text, lines) => {
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = text.match(/(\+?\d[\d()\s.-]{7,}\d)/);
  const linkedinMatch = text.match(/(https?:\/\/)?(www\.)?linkedin\.com\/[^\s]+/i);

  const topLines = lines.slice(0, 6);
  const contactLine =
    topLines.find((line) => line.includes('•') || line.toLowerCase().includes('linkedin')) || '';

  let location = '';
  if (contactLine) {
    const segments = contactLine.split(/•|\|/).map((segment) => segment.trim());
    location =
      segments.find(
        (segment) =>
          segment &&
          segment !== (emailMatch ? emailMatch[0] : '') &&
          segment !== (phoneMatch ? phoneMatch[0] : '') &&
          !segment.toLowerCase().includes('linkedin'),
      ) || '';
  }

  return {
    location,
    phone: phoneMatch ? cleanLine(phoneMatch[0]) : '',
    email: emailMatch ? cleanLine(emailMatch[0]) : '',
    linkedin: linkedinMatch
      ? linkedinMatch[0].startsWith('http')
        ? linkedinMatch[0]
        : `https://${linkedinMatch[0]}`
      : '',
  };
};

const bucketSections = (lines) => {
  const buckets = SECTION_HEADERS.reduce((acc, header) => {
    acc[header] = [];
    return acc;
  }, {});

  let current = 'SUMMARY';

  lines.forEach((line) => {
    if (!line) {
      buckets[current].push('');
      return;
    }
    const normalized = line.toUpperCase();
    if (SECTION_HEADERS.includes(normalized)) {
      current = normalized;
    } else {
      buckets[current].push(line);
    }
  });

  return buckets;
};

const parseSummary = (lines) => {
  if (!lines.length) {
    return [''];
  }

  const bullets = lines
    .map((line) => line.replace(/^[-•●]\s*/, '').trim())
    .filter(Boolean)
    .map((line) => cleanLine(line));

  return bullets.length ? bullets : [''];
};

const parseSkills = (lines) => {
  if (!lines.length) {
    return [{ category: 'Core Competencies', items: [''] }];
  }

  const result = lines
    .map((line) => line.replace(/^[-•●]\s*/, '').trim())
    .map((line) => {
      const [categoryPart, itemsPart] = line.split(':');
      if (!itemsPart) {
        return null;
      }
      const category = cleanLine(categoryPart || 'Skills');
      const items = itemsPart
        .split(/[,•]/)
        .map((item) => item.trim())
        .filter(Boolean);
      return { category, items: items.length ? items : [''] };
    })
    .filter(Boolean);

  return result.length ? result : [{ category: 'Core Competencies', items: [''] }];
};

const parseExperience = (lines) => {
  if (!lines.length) {
    return [{ title: '', company: '', dates: '', bullets: [''] }];
  }

  const blocks = chunkByBlankLine(lines);

  const experiences = blocks
    .map((block) => {
      const [firstLine, ...rest] = block;
      if (!firstLine) {
        return null;
      }

      const [headerPart, datesPart] = firstLine.split('|');
      let title = '';
      let company = '';

      if (headerPart) {
        const separators = [' at ', ' @ ', ' - ', ' – ', ', '];
        let matched = false;
        separators.forEach((separator) => {
          if (matched) return;
          if (headerPart.includes(separator)) {
            const [titlePart, companyPart] = headerPart.split(separator);
            title = cleanLine(titlePart);
            company = cleanLine(companyPart);
            matched = true;
          }
        });

        if (!matched) {
          title = cleanLine(headerPart);
        }
      }

      const bullets = rest
        .map((line) => line.replace(/^[-•●]\s*/, '').trim())
        .filter(Boolean)
        .map((line) => cleanLine(line));

      return {
        title,
        company,
        dates: datesPart ? cleanLine(datesPart) : '',
        bullets: bullets.length ? bullets : [''],
      };
    })
    .filter(Boolean);

  return experiences.length ? experiences : [{ title: '', company: '', dates: '', bullets: [''] }];
};

const parseSimpleList = (lines) => {
  if (!lines.length) {
    return [''];
  }

  const items = lines
    .map((line) => line.replace(/^[-•●]\s*/, '').trim())
    .filter(Boolean)
    .map((line) => cleanLine(line));

  return items.length ? items : [''];
};

const parseResumeContent = (text = '') => {
  if (!text || !text.trim()) {
    return { ...blankResume };
  }

  const normalizedLines = normalizeLines(text);
  const filteredLines = normalizedLines.filter(Boolean);
  const name = filteredLines[0] || '';
  const contacts = extractContactDetails(text, filteredLines);
  const buckets = bucketSections(normalizedLines);

  const summaryLines = parseSummary(buckets.SUMMARY);

  const skillsLines = parseSkills(buckets.SKILLS);

  const experienceLines = parseExperience(
    buckets['PROFESSIONAL EXPERIENCE'].length ? buckets['PROFESSIONAL EXPERIENCE'] : buckets.EXPERIENCE,
  );

  const educationList = parseSimpleList(buckets.EDUCATION);
  const certificationList = parseSimpleList(buckets.CERTIFICATIONS);

  return {
    name,
    location: contacts.location,
    phone: contacts.phone,
    email: contacts.email,
    linkedin: contacts.linkedin,
    summaryBullets: summaryLines,
    skills: skillsLines,
    experience: experienceLines,
    education: educationList,
    certifications: certificationList,
  };
};

module.exports = { parseResumeContent };

