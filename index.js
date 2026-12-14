import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import crypto from 'node:crypto';
import { analyzeResumeWithGrok, evaluateInterviewWithGrok, generateInterviewQuestionsWithGrok } from './grokService.js';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';
import mammoth from 'mammoth';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password), salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    roleTitle: user.roleTitle,
    avatarInitials: user.avatarInitials,
    plan: user.plan,
  };
}

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function loadUsers() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to seeded demo user if file is unreadable
  }
  const seeded = [
    {
      id: 'usr-alex-01',
      name: 'Alex Rivera',
      email: 'alex.rivera@careerai.io',
      passwordHash: hashPassword('password123'),
      roleTitle: 'Senior Full-Stack & AI Engineer',
      avatarInitials: 'AR',
      plan: 'Pro',
    },
  ];
  saveUsers(seeded);
  return seeded;
}

function saveUsers(users) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

// Persistent user store + in-memory session state
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const store = {
  users: loadUsers(),
  appliedJobIds: new Set(),
  contactSubmissions: [],
  latestAnalysis: null,
  jobs: [
    {
      id: 'job-1',
      company: 'NovaScale AI',
      logoInitials: 'NS',
      brandColor: 'from-blue-600 to-cyan-500',
      role: 'Staff Full-Stack AI Engineer',
      location: 'San Francisco, CA',
      workType: 'Hybrid',
      salary: '$175K – $215K',
      matchScore: 95,
      postedAgo: '2d ago',
      requiredSkills: ['TypeScript', 'React', 'Node.js', 'LLM Orchestration', 'PostgreSQL'],
      description:
        'Lead end-to-end architecture for enterprise AI copilots, crafting ultra-responsive React interfaces and low-latency inference pipelines.',
    },
    {
      id: 'job-2',
      company: 'Aether Cloud',
      logoInitials: 'AC',
      brandColor: 'from-cyan-500 to-teal-400',
      role: 'Senior Frontend Architect',
      location: 'Remote (US / EU)',
      workType: 'Remote',
      salary: '$160K – $195K',
      matchScore: 92,
      postedAgo: '3d ago',
      requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Design Systems', 'GraphQL'],
      description:
        'Architect next-generation observability dashboards with real-time streaming telemetry and sub-50ms interaction performance.',
    },
    {
      id: 'job-3',
      company: 'QuantPulse Labs',
      logoInitials: 'QP',
      brandColor: 'from-indigo-500 to-blue-500',
      role: 'AI Product Engineer',
      location: 'New York, NY',
      workType: 'Hybrid',
      salary: '$155K – $190K',
      matchScore: 89,
      postedAgo: '5d ago',
      requiredSkills: ['Python', 'React', 'RAG Systems', 'Docker', 'AWS'],
      description:
        'Bridge applied machine learning and product engineering to ship predictive financial workflows and intelligent search experiences.',
    },
    {
      id: 'job-4',
      company: 'Veloce Robotics',
      logoInitials: 'VR',
      brandColor: 'from-sky-500 to-blue-600',
      role: 'Platform Software Engineer',
      location: 'Austin, TX',
      workType: 'On-site',
      salary: '$148K – $180K',
      matchScore: 86,
      postedAgo: '1w ago',
      requiredSkills: ['TypeScript', 'Kubernetes', 'Go', 'WebSockets', 'CI/CD'],
      description:
        'Build real-time fleet telemetry platforms and simulation tooling powering autonomous warehouse robotics.',
    },
    {
      id: 'job-5',
      company: 'Lumina Health',
      logoInitials: 'LH',
      brandColor: 'from-teal-500 to-cyan-500',
      role: 'Lead Full-Stack Developer',
      location: 'Remote',
      workType: 'Remote',
      salary: '$150K – $185K',
      matchScore: 84,
      postedAgo: '1w ago',
      requiredSkills: ['React', 'Node.js', 'HIPAA Security', 'AWS', 'PostgreSQL'],
      description:
        'Scale AI-assisted diagnostic portals used by over 400 clinical teams with rigorous accessibility and security standards.',
    },
    {
      id: 'job-6',
      company: 'Stratos Data',
      logoInitials: 'SD',
      brandColor: 'from-blue-500 to-indigo-600',
      role: 'Developer Experience Engineer',
      location: 'Seattle, WA',
      workType: 'Hybrid',
      salary: '$145K – $172K',
      matchScore: 81,
      postedAgo: '2w ago',
      requiredSkills: ['TypeScript', 'Vite', 'SDK Design', 'CLI Tooling', 'REST APIs'],
      description:
        'Design modern SDKs, interactive developer portals, and automated onboarding pipelines for cloud data teams.',
    },
  ],
};

function formatBytes(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function extractResumeText(file) {
  if (!file?.buffer) throw new Error('Please upload a resume file.');
  const ext = path.extname(file.originalname || '').toLowerCase();
  if (ext === '.pdf') {
    const parsed = await pdfParse(file.buffer);
    return String(parsed.text || '').trim();
  }
  if (ext === '.docx') {
    const parsed = await mammoth.extractRawText({ buffer: file.buffer });
    return String(parsed.value || '').trim();
  }
  if (ext === '.txt' || ext === '.md') return file.buffer.toString('utf8').trim();
  throw new Error('Unsupported resume format. Upload PDF, DOCX, or TXT.');
}


// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'CareerAI API', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');

  if (!cleanEmail || !cleanPassword) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const existing = store.users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!existing) {
    return res.status(401).json({
      error: 'No account found with this email. Please create an account first.',
    });
  }

  if (!verifyPassword(cleanPassword, existing.passwordHash)) {
    return res.status(401).json({
      error: 'Incorrect password. Please check your password and try again.',
    });
  }

  return res.json({
    token: `careerai-jwt-${Date.now()}`,
    user: toPublicUser(existing),
  });
});

app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, roleTitle } = req.body || {};
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPassword = String(password || '');

  if (!cleanName || !cleanEmail) {
    return res.status(400).json({ error: 'Name and email are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (cleanPassword.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  const duplicate = store.users.find((u) => u.email.toLowerCase() === cleanEmail);
  if (duplicate) {
    return res.status(409).json({
      error: 'An account with this email already exists. Please sign in instead.',
    });
  }

  const initials = cleanName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const newUser = {
    id: `usr-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash: hashPassword(cleanPassword),
    roleTitle: String(roleTitle || '').trim() || 'AI & Software Professional',
    avatarInitials: initials || 'CA',
    plan: 'Pro',
  };

  store.users.push(newUser);
  saveUsers(store.users);

  return res.status(201).json({
    token: `careerai-jwt-${Date.now()}`,
    user: toPublicUser(newUser),
  });
});

app.post('/api/auth/forgot-password', (req, res) => {
  const cleanEmail = String(req.body?.email || '').trim().toLowerCase();
  if (!cleanEmail) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  return res.json({
    ok: true,
    message: `If an account exists for ${cleanEmail}, password reset instructions have been dispatched.`,
  });
});

// Resume upload & analysis — always calls Groq; no sample-score fallback.
app.post('/api/resume/analyze', upload.single('resume'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: 'Choose a resume file first.' });
    const resumeText = await extractResumeText(file);
    if (resumeText.length < 80) {
      return res.status(422).json({ error: 'Could not extract enough text from this resume. Try a text-based PDF, DOCX, or TXT file.' });
    }
    const jobDescription = String(req.body?.jobDescription || '').trim();
    const analysis = await analyzeResumeWithGrok({
      fileName: file.originalname,
      fileSizeLabel: formatBytes(file.size),
      resumeText,
      jobDescription,
    });
    store.latestAnalysis = analysis;
    return res.json({ analysis });
  } catch (error) {
    console.error('Resume analysis failed:', error.message);
    return res.status(502).json({ error: error.message || 'Groq resume analysis failed.' });
  }
});

app.get('/api/results', (_req, res) => {
  if (!store.latestAnalysis) return res.status(404).json({ error: 'No resume has been analyzed yet.' });
  return res.json({ analysis: store.latestAnalysis });
});

// Jobs endpoints
app.get('/api/jobs', (_req, res) => {
  const jobs = store.jobs.map((job) => ({
    ...job,
    applied: store.appliedJobIds.has(job.id),
  }));
  return res.json({ jobs });
});

app.post('/api/jobs/:id/apply', (req, res) => {
  const { id } = req.params;
  const found = store.jobs.find((j) => j.id === id);
  if (!found) {
    return res.status(404).json({ error: 'Job not found' });
  }
  store.appliedJobIds.add(id);
  return res.json({ ok: true, jobId: id, company: found.company, role: found.role });
});

// Generate a fresh interview set with Groq.
app.post('/api/interview/questions', async (req, res) => {
  try {
    const { role, difficulty, focusArea, count, resumeSummary } = req.body || {};
    const result = await generateInterviewQuestionsWithGrok({ role, difficulty, focusArea, count, resumeSummary });
    if (!result.questions.length) throw new Error('Groq returned no interview questions.');
    return res.json(result);
  } catch (error) {
    console.error('Question generation failed:', error.message);
    return res.status(502).json({ error: error.message || 'Groq question generation failed.' });
  }
});

// Strict AI evaluation. No word-count scoring or positive mock fallback.
app.post('/api/interview/evaluate', async (req, res) => {
  try {
    const { answers = [], targetRole } = req.body || {};
    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: 'At least one interview response is required.' });
    }
    const evaluated = await evaluateInterviewWithGrok({ answers, targetRole });
    const records = Array.isArray(evaluated.records) ? evaluated.records : [];
    if (records.length !== answers.length) throw new Error('Groq returned an incomplete evaluation. Please retry.');
    // Enforce zero for blank answers even if the model returns an inconsistent score.
    const normalized = records.map((record, index) => ({
      ...record,
      questionId: answers[index].questionId,
      question: answers[index].question,
      answer: answers[index].answer,
      timeSpentSeconds: answers[index].timeSpentSeconds || 0,
      score: String(answers[index].answer || '').trim() ? Math.max(0, Math.min(100, Number(record.score) || 0)) : 0,
      feedback: String(answers[index].answer || '').trim() ? record.feedback : 'No answer was provided. This response receives 0 points.',
    }));
    const overallScore = Math.round(normalized.reduce((sum, r) => sum + r.score, 0) / normalized.length);
    return res.json({ summary: { ...evaluated, records: normalized, overallScore } });
  } catch (error) {
    console.error('Interview evaluation failed:', error.message);
    return res.status(502).json({ error: error.message || 'Groq interview evaluation failed.' });
  }
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }
  const entry = {
    id: `msg-${Date.now()}`,
    name,
    email,
    subject: subject || 'General Inquiry',
    message,
    createdAt: new Date().toISOString(),
  };
  store.contactSubmissions.push(entry);
  return res.status(201).json({ ok: true, submission: entry });
});

// Serve production Vite build when running `npm start`
const distPath = path.resolve(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(
    '/assets',
    express.static(path.join(distPath, 'assets'), {
      maxAge: '1y',
      immutable: true,
      fallthrough: false,
    })
  );
  app.use(
    express.static(distPath, {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('index.html')) {
          res.setHeader('Cache-Control', 'no-store');
        }
      },
    })
  );
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }
    res.setHeader('Cache-Control', 'no-store');
    return res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  if (err && err.status === 404) {
    return res.status(404).json({ error: 'Not found' });
  }
  return res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CareerAI API server listening on http://localhost:${PORT}`);
});
