## Resume Builder 2 · MERN Stack

Modern resume builder inspired by MyPerfectResume. Upload a PDF/DOCX, auto-parse its contents, map the data into editable inputs, preview in two professional templates, and download the result as HTML (ready for print-to-PDF).

### Tech Stack
- **Frontend:** React 19 + Vite + Tailwind CSS v4.1, React Query, Axios
- **Backend:** Node.js, Express 5, Multer, pdf-parse, Mammoth (DOCX parsing)

### Project Structure
```
resume-builder-2/
├─ frontend/   # Vite + Tailwind app (Upload → Template → Editor → Preview)
└─ backend/    # Express API with resume parsing endpoint
```

### Prerequisites
- Node.js 18+

### Setup
1. **Install dependencies**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   ```
2. **Environment variables**
   - Frontend (optional): create `frontend/.env` and set `VITE_API_URL=http://localhost:5000/api`
   - Backend: default port `5000`
3. **Run backend**
   ```bash
   cd backend
   npm run dev
   ```
4. **Run frontend**
   ```bash
   cd frontend
   npm run dev
   ```
5. Open the Vite dev server URL (shown in the console).

### API Overview
- `POST /api/resume/upload`: accepts `resume` file (PDF/DOCX), parses text via `pdf-parse`/`mammoth`, and returns structured JSON:
  ```json
  {
    "filename": "candidate.pdf",
    "parsed": {
      "name": "",
      "title": "",
      "summary": "",
      "experience": [],
      "skills": [],
      "education": "",
      "certifications": ""
    }
  }
  ```

### Frontend Flow
1. **UploadResume**: drag & drop or browse for PDF/DOCX.
2. **TemplateSelector**: choose Template A (Clean) or Template B (Formal ATS).
3. **ResumeEditor**: edit Name, Title, Summary, Experience, Skills, Education, Certifications.
4. **ResumePreview**: live preview in the chosen template.
5. **Download (HTML)**: exports the preview markup (includes Tailwind CDN for styling).

### Next Steps
- Persist resumes in MongoDB.
- Extend backend with GET/PUT endpoints and storage.
- Add real PDF export (e.g., Puppeteer) and authentication.

