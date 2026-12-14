/** Groq API integration. API keys stay on the server and are never sent to the browser. */
import fs from 'node:fs';
import path from 'node:path';

// Load .env without requiring a runtime dependency. Existing process env wins.
try {
  const envText = fs.readFileSync(path.resolve(process.cwd(), '.env'), 'utf8');
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
    }
  }
} catch { /* .env is optional when variables are provided by the host */ }


export function getGrokConfig() {
  const apiKey = (process.env.GROQ_API_KEY || '').trim();
  const model = (process.env.GROQ_MODEL || 'llama-3.3-70b-versatile').trim();
  const baseUrl = (process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
  const configured = Boolean(apiKey && !apiKey.startsWith('your_'));
  return { apiKey, model, baseUrl, configured };
}

function extractJsonFromContent(rawText) {
  const trimmed = String(rawText || '').trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(candidate);
}

export async function callGrokJson({ systemPrompt, userPrompt, temperature = 0.35 }) {
  const { apiKey, model, baseUrl, configured } = getGrokConfig();
  if (!configured) {
    throw new Error('GROQ_API_KEY is not configured. Add your Groq key to the project .env file and restart the server.');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(`Grok API error (${response.status}): ${errorText.slice(0, 240)}`);
    }

    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error('Grok API returned an empty completion.');
    }
    return extractJsonFromContent(content);
  } finally {
    clearTimeout(timeout);
  }
}

export async function analyzeResumeWithGrok({
  fileName,
  fileSizeLabel,
  resumeText,
  jobDescription,
}) {
  const systemPrompt = `You are CareerAI, an expert technical recruiter, ATS optimizer, and career architect.
Analyze the candidate's resume (and optional target job description) and return ONLY valid JSON matching this exact schema:
{
  "resumeScore": number (0-100),
  "atsCompatibility": number (0-100),
  "summary": string (2-4 concise sentences covering strengths and top improvement; mention JD fit if JD provided),
  "technicalSkills": [{ "name": string, "proficiency": number (0-100) }],
  "softSkills": [{ "name": string, "strength": number (0-100) }],
  "missingSkills": [{ "name": string, "priority": "High" | "Medium" | "Low", "reason": string }],
  "recommendedCareerPaths": [
    {
      "title": string,
      "matchPercentage": number (0-100),
      "growthOutlook": string,
      "avgSalaryRange": string,
      "summary": string,
      "keySkills": [string]
    }
  ],
  "salaryEstimate": {
    "min": number,
    "median": number,
    "max": number,
    "currency": "USD",
    "percentileNote": string
  },
  "learningRoadmap": [
    {
      "id": string,
      "phase": string,
      "title": string,
      "duration": string,
      "provider": string,
      "status": "Completed" | "In Progress" | "Upcoming",
      "skills": [string]
    }
  ],
  "suggestedCertifications": [
    {
      "name": string,
      "issuer": string,
      "estimatedTime": string,
      "impactScore": string,
      "level": "Foundational" | "Intermediate" | "Advanced"
    }
  ]
}`;

  const userPrompt = `Resume File: ${fileName} (${fileSizeLabel})
Extracted Resume Text:
"""
${(resumeText || 'No resume text could be extracted. Do not invent candidate skills or experience; report extraction failure.').slice(0, 12000)}
"""

${
  jobDescription
    ? `Target Job Description to benchmark against:\n"""\n${jobDescription.slice(0, 6000)}\n"""`
    : 'No specific target job description provided; assess general resume quality only and do not assume a senior engineering role.'
}`;

  const parsed = await callGrokJson({ systemPrompt, userPrompt, temperature: 0.3 });

  return {
    id: `res-${Date.now()}`,
    fileName,
    fileSize: fileSizeLabel,
    analyzedAt: new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }),
    aiProvider: 'Groq',
    ...parsed,
  };
}

export async function analyzeJobDescriptionWithGrok({ jobDescription, resumeAnalysis }) {
  const systemPrompt = `You are CareerAI's Job Match Engine. Compare a target job description against the candidate's current profile and return ONLY valid JSON:
{
  "roleTitle": string,
  "companyHint": string,
  "matchScore": number (0-100),
  "summary": string,
  "matchingSkills": [string],
  "missingSkills": [string],
  "tailoredPitch": string (2-3 crisp sentences the candidate can use in an application or cover note),
  "interviewFocus": [string] (3 high-priority topics to prepare)
}`;

  const skillsList = (resumeAnalysis?.technicalSkills || []).map((s) => s.name).join(', ');
  const userPrompt = `Candidate Summary: ${resumeAnalysis?.summary || 'Full-stack software & AI engineer'}
Candidate Technical Skills: ${skillsList || 'TypeScript, React, Node.js, Python, AWS'}

Target Job Description:
"""
${String(jobDescription || '').slice(0, 8000)}
"""`;

  const parsed = await callGrokJson({ systemPrompt, userPrompt, temperature: 0.3 });
  return {
    ...parsed,
    aiProvider: 'Groq',
  };
}

export async function generateInterviewQuestionsWithGrok({
  role,
  difficulty = 'Mixed',
  focusArea = 'Full-Stack & AI Systems',
  count = 4,
  resumeSummary = '',
}) {
  const systemPrompt = `You are a Principal Engineering Interviewer at a top AI SaaS company.
Generate ${count} realistic, high-signal interview questions and return ONLY valid JSON:
{
  "questions": [
    {
      "id": string,
      "category": "Technical" | "Behavioral" | "System Design",
      "difficulty": "Core" | "Medium" | "Hard",
      "question": string,
      "tips": [string, string, string],
      "idealKeywords": [string, string, string, string, string]
    }
  ]
}`;

  const userPrompt = `Target Role: ${role || 'Senior Full-Stack AI Engineer'}
Difficulty Level: ${difficulty}
Focus Area: ${focusArea}
Candidate Context: ${resumeSummary || 'Experienced full-stack engineer building modern React, Node.js, and AI applications.'}
Include a balanced mix of Technical, System Design, and Behavioral questions.`;

  const parsed = await callGrokJson({ systemPrompt, userPrompt, temperature: 0.5 });
  const questions = Array.isArray(parsed?.questions) ? parsed.questions : [];
  return {
    questions: questions.map((q, idx) => ({
      id: q.id || `grok-iq-${Date.now()}-${idx + 1}`,
      category: ['Technical', 'Behavioral', 'System Design'].includes(q.category)
        ? q.category
        : 'Technical',
      difficulty: ['Core', 'Medium', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Medium',
      question: q.question,
      tips: Array.isArray(q.tips) ? q.tips : [],
      idealKeywords: Array.isArray(q.idealKeywords) ? q.idealKeywords : [],
    })),
    aiProvider: 'Groq',
  };
}

export async function evaluateInterviewWithGrok({ answers, targetRole }) {
  const systemPrompt = `You are an executive interview coach evaluating a candidate's mock interview responses.
Grade strictly and evidence-first against the question. Use a weighted score: technical correctness 40%, relevance 25%, clarity 20%, and concrete examples 15%. An empty answer scores 0. A fundamentally incorrect, irrelevant, or factually false answer must score low even if long. Never reward word count by itself. Do not assume skills not stated. Score each response independently. For technical questions, verify concepts and trade-offs. For behavioral questions, assess a concrete situation, action, and result. Explain factual errors.
Return ONLY valid JSON matching this schema:
{
  "overallScore": number (0-100),
  "confidenceScore": number (0-100),
  "clarityScore": number (0-100),
  "technicalDepthScore": number (0-100),
  "strengths": [string, string, string],
  "improvements": [string, string],
  "records": [
    {
      "questionId": string,
      "question": string,
      "answer": string,
      "timeSpentSeconds": number,
      "score": number (0-100),
      "technicalCorrectness": number (0-100),
      "relevance": number (0-100),
      "clarity": number (0-100),
      "examples": number (0-100),
      "feedback": string (2-3 actionable sentences specific to the candidate's answer),
      "keyGaps": [string],
      "strongPoints": [string]
    }
  ]
}`;

  const userPrompt = `Target Role: ${targetRole || 'Senior Full-Stack AI Engineer'}
Interview Responses:
${JSON.stringify(answers, null, 2)}`;

  const parsed = await callGrokJson({ systemPrompt, userPrompt, temperature: 0.3 });
  return {
    ...parsed,
    aiProvider: 'Groq',
  };
}
