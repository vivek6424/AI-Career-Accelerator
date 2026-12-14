(function() {
    if (window.__waypointLoaded) return; // safe even if linked twice
    window.__waypointLoaded = true;

    /* data.js — static data: skills dictionary, career roles & roadmaps, interview question bank, sample resume */
    /* ============================= DATA ============================= */

    const SKILLS = ["javascript", "typescript", "python", "java", "c++", "react", "node.js", "express", "django",
        "html", "css", "sql", "postgresql", "mongodb", "git", "docker", "kubernetes", "aws", "azure", "gcp",
        "rest api", "graphql", "machine learning", "deep learning", "data analysis", "tensorflow", "pytorch",
        "pandas", "numpy", "tableau", "power bi", "excel", "linux", "ci/cd", "agile", "scrum", "redux", "tailwind",
        "webpack", "jest", "figma", "system design", "data structures", "algorithms", "networking", "cybersecurity",
        "cryptography", "cloud architecture", "terraform", "communication", "leadership", "problem solving"
    ];

    const CAREERS = [{
            id: "frontend",
            name: "Frontend Developer",
            category: "Software Development",
            description: "Builds the interfaces people actually touch — turning designs into fast, accessible, responsive UI.",
            required: ["javascript", "typescript", "react", "html", "css", "redux", "tailwind", "git", "rest api"],
            roadmap: {
                beginner: ["html", "css", "javascript"],
                intermediate: ["react", "redux", "rest api"],
                advanced: ["typescript", "tailwind", "webpack", "jest"]
            },
            topics: ["React lifecycle & hooks", "CSS layout (flexbox/grid)", "Browser rendering & performance", "State management"]
        },
        {
            id: "backend",
            name: "Backend Developer",
            category: "Software Development",
            description: "Designs the APIs, services and data layer that power an application behind the scenes.",
            required: ["node.js", "express", "sql", "postgresql", "rest api", "git", "system design", "docker"],
            roadmap: {
                beginner: ["javascript", "sql", "git"],
                intermediate: ["node.js", "express", "rest api"],
                advanced: ["system design", "docker", "postgresql"]
            },
            topics: ["REST API design", "Database indexing", "Authentication & authorization", "System design basics"]
        },
        {
            id: "fullstack",
            name: "Full Stack Developer",
            category: "Software Development",
            description: "Comfortable across the stack — frontend UI, backend services, and the database that ties them together.",
            required: ["javascript", "react", "node.js", "express", "sql", "postgresql", "rest api", "git", "docker"],
            roadmap: {
                beginner: ["html", "css", "javascript"],
                intermediate: ["react", "node.js", "express", "rest api"],
                advanced: ["postgresql", "docker", "system design"]
            },
            topics: ["Full request lifecycle", "REST API design", "React state management", "Database schema design"]
        },
        {
            id: "swe",
            name: "Software Engineer",
            category: "Software Development",
            description: "General-purpose engineering role spanning design, implementation, testing, and maintenance of software systems.",
            required: ["python", "java", "data structures", "algorithms", "git", "system design", "agile", "rest api"],
            roadmap: {
                beginner: ["data structures", "algorithms", "git"],
                intermediate: ["system design", "rest api", "agile"],
                advanced: ["python", "java", "ci/cd"]
            },
            topics: ["Data structures & algorithms", "System design", "OOP principles", "Testing strategies"]
        },
        {
            id: "ai-engineer",
            name: "AI Engineer",
            category: "AI & Data",
            description: "Builds and deploys machine learning systems into real products, from data pipeline to inference.",
            required: ["python", "machine learning", "deep learning", "tensorflow", "pytorch", "numpy", "pandas", "rest api"],
            roadmap: {
                beginner: ["python", "numpy", "pandas"],
                intermediate: ["machine learning", "tensorflow", "pytorch"],
                advanced: ["deep learning", "system design", "docker"]
            },
            topics: ["Model evaluation metrics", "Neural network fundamentals", "MLOps basics", "Bias & fairness"]
        },
        {
            id: "ml-engineer",
            name: "Machine Learning Engineer",
            category: "AI & Data",
            description: "Bridges data science and production engineering — deploying, scaling and monitoring ML models.",
            required: ["python", "machine learning", "tensorflow", "pytorch", "docker", "kubernetes", "system design", "sql"],
            roadmap: {
                beginner: ["python", "sql", "pandas"],
                intermediate: ["machine learning", "tensorflow"],
                advanced: ["docker", "kubernetes", "system design"]
            },
            topics: ["Model serving", "Feature engineering", "Pipeline orchestration", "Monitoring model drift"]
        },
        {
            id: "data-scientist",
            name: "Data Scientist",
            category: "AI & Data",
            description: "Turns raw data into decisions — statistical modelling, experimentation, and communicating findings.",
            required: ["python", "data analysis", "pandas", "numpy", "sql", "machine learning", "tableau", "power bi"],
            roadmap: {
                beginner: ["python", "excel", "sql"],
                intermediate: ["pandas", "numpy", "data analysis"],
                advanced: ["machine learning", "tableau", "power bi"]
            },
            topics: ["Statistical inference", "A/B testing", "Feature engineering", "Data storytelling"]
        },
        {
            id: "data-analyst",
            name: "Data Analyst",
            category: "AI & Data",
            description: "Explores and visualises data to answer business questions and support decisions.",
            required: ["sql", "excel", "tableau", "power bi", "data analysis", "python", "communication"],
            roadmap: {
                beginner: ["excel", "sql"],
                intermediate: ["data analysis", "tableau"],
                advanced: ["power bi", "python"]
            },
            topics: ["SQL queries & joins", "Dashboard design", "Descriptive statistics", "Stakeholder communication"]
        },
        {
            id: "cloud-engineer",
            name: "Cloud Engineer",
            category: "Cloud & Infrastructure",
            description: "Designs and operates the cloud infrastructure applications run on — provisioning, networking, cost.",
            required: ["aws", "azure", "gcp", "docker", "kubernetes", "terraform", "networking", "linux", "ci/cd"],
            roadmap: {
                beginner: ["linux", "networking", "git"],
                intermediate: ["aws", "docker", "ci/cd"],
                advanced: ["kubernetes", "terraform", "cloud architecture"]
            },
            topics: ["Cloud networking", "IAM & security groups", "Container orchestration", "Infrastructure as code"]
        },
        {
            id: "devops",
            name: "DevOps Engineer",
            category: "Cloud & Infrastructure",
            description: "Automates the path from commit to production — CI/CD, infrastructure, reliability.",
            required: ["docker", "kubernetes", "ci/cd", "aws", "terraform", "linux", "git", "system design"],
            roadmap: {
                beginner: ["linux", "git", "ci/cd"],
                intermediate: ["docker", "aws"],
                advanced: ["kubernetes", "terraform", "system design"]
            },
            topics: ["CI/CD pipeline design", "Container orchestration", "Monitoring & alerting", "Infrastructure as code"]
        },
        {
            id: "security-analyst",
            name: "Cybersecurity Analyst",
            category: "Security",
            description: "Monitors, detects, and responds to security threats, and hardens systems against attack.",
            required: ["cybersecurity", "networking", "linux", "cryptography", "system design", "python"],
            roadmap: {
                beginner: ["networking", "linux"],
                intermediate: ["cybersecurity", "cryptography"],
                advanced: ["system design", "python"]
            },
            topics: ["Common attack vectors", "Network security fundamentals", "Incident response", "Cryptography basics"]
        },
        {
            id: "security-engineer",
            name: "Security Engineer",
            category: "Security",
            description: "Builds secure systems and tooling, and works to prevent vulnerabilities before they ship.",
            required: ["cybersecurity", "cryptography", "system design", "docker", "python", "networking", "git"],
            roadmap: {
                beginner: ["networking", "linux", "git"],
                intermediate: ["cybersecurity", "cryptography"],
                advanced: ["system design", "docker"]
            },
            topics: ["Secure coding practices", "Threat modelling", "Cryptography", "Vulnerability assessment"]
        }
    ];

    const QUESTION_BANK = [{
            q: "What is the difference between SQL and NoSQL databases, and when would you choose one over the other?",
            type: "technical",
            roles: ["backend", "fullstack", "swe", "data-analyst", "data-scientist"],
            difficulty: "beginner",
            keywords: ["relational", "schema", "scalability", "joins", "document", "flexible", "structured", "consistency"]
        },
        {
            q: "Explain how React's virtual DOM improves rendering performance.",
            type: "technical",
            roles: ["frontend", "fullstack"],
            difficulty: "intermediate",
            keywords: ["virtual dom", "diffing", "reconciliation", "re-render", "performance", "batching"]
        },
        {
            q: "Walk me through how you would design a REST API for a simple e-commerce cart.",
            type: "technical",
            roles: ["backend", "fullstack", "swe"],
            difficulty: "intermediate",
            keywords: ["endpoints", "resources", "get", "post", "put", "delete", "status codes", "authentication"]
        },
        {
            q: "What is the difference between authentication and authorization?",
            type: "technical",
            roles: ["backend", "fullstack", "security-analyst", "security-engineer", "swe"],
            difficulty: "beginner",
            keywords: ["identity", "permissions", "jwt", "token", "access control", "login"]
        },
        {
            q: "Describe how you would design a URL shortening service like bit.ly.",
            type: "technical",
            roles: ["swe", "backend", "fullstack", "cloud-engineer"],
            difficulty: "advanced",
            keywords: ["hashing", "database", "scalability", "caching", "load balancing", "unique id"]
        },
        {
            q: "What is overfitting in machine learning, and how would you prevent it?",
            type: "technical",
            roles: ["ai-engineer", "ml-engineer", "data-scientist"],
            difficulty: "intermediate",
            keywords: ["regularization", "cross-validation", "training data", "generalization", "dropout", "more data"]
        },
        {
            q: "Explain the bias-variance tradeoff.",
            type: "technical",
            roles: ["ai-engineer", "ml-engineer", "data-scientist"],
            difficulty: "advanced",
            keywords: ["bias", "variance", "underfitting", "overfitting", "complexity", "generalization"]
        },
        {
            q: "What is the difference between supervised and unsupervised learning?",
            type: "technical",
            roles: ["ai-engineer", "ml-engineer", "data-scientist"],
            difficulty: "beginner",
            keywords: ["labeled data", "clustering", "classification", "regression", "unlabeled"]
        },
        {
            q: "How does containerization with Docker differ from a traditional virtual machine?",
            type: "technical",
            roles: ["cloud-engineer", "devops", "backend"],
            difficulty: "intermediate",
            keywords: ["container", "kernel", "isolation", "lightweight", "image", "hypervisor"]
        },
        {
            q: "What would you check first if a production deployment pipeline suddenly starts failing?",
            type: "technical",
            roles: ["devops", "cloud-engineer"],
            difficulty: "intermediate",
            keywords: ["logs", "recent changes", "rollback", "configuration", "environment variables", "tests"]
        },
        {
            q: "What is the principle of least privilege, and why does it matter?",
            type: "technical",
            roles: ["security-analyst", "security-engineer"],
            difficulty: "beginner",
            keywords: ["access control", "minimal access", "permissions", "risk reduction", "attack surface"]
        },
        {
            q: "Describe a common SQL injection vulnerability and how to prevent it.",
            type: "technical",
            roles: ["security-analyst", "security-engineer", "backend"],
            difficulty: "intermediate",
            keywords: ["parameterized queries", "sanitize input", "prepared statements", "escaping", "validation"]
        },
        {
            q: "Explain the difference between a primary key and a foreign key.",
            type: "technical",
            roles: ["backend", "fullstack", "data-analyst"],
            difficulty: "beginner",
            keywords: ["unique identifier", "references", "relationship", "constraint", "table"]
        },
        {
            q: "How would you explain a confusion matrix to a non-technical stakeholder?",
            type: "technical",
            roles: ["data-scientist", "data-analyst", "ai-engineer"],
            difficulty: "intermediate",
            keywords: ["true positive", "false positive", "precision", "recall", "accuracy"]
        },
        {
            q: "What's the time complexity of binary search, and why?",
            type: "coding",
            roles: ["swe", "backend", "frontend", "fullstack"],
            difficulty: "beginner",
            keywords: ["log n", "sorted array", "divide", "half", "logarithmic"]
        },
        {
            q: "How would you detect if a linked list contains a cycle?",
            type: "coding",
            roles: ["swe", "backend"],
            difficulty: "intermediate",
            keywords: ["two pointers", "fast slow", "hash set", "floyd", "cycle"]
        },
        {
            q: "Explain the difference between an array and a hash map, including time complexity tradeoffs.",
            type: "coding",
            roles: ["swe", "frontend", "backend", "fullstack"],
            difficulty: "beginner",
            keywords: ["constant time", "lookup", "index", "key value", "o(1)", "o(n)"]
        },
        {
            q: "How would you approach optimizing a slow SQL query on a large table?",
            type: "coding",
            roles: ["backend", "data-analyst", "data-scientist"],
            difficulty: "advanced",
            keywords: ["index", "explain plan", "query plan", "denormalize", "avoid select star"]
        },
        {
            q: "Tell me about a time you disagreed with a teammate about a technical decision. How did you handle it?",
            type: "behavioral",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["listened", "compromise", "data", "discussed", "respectfully", "outcome"]
        },
        {
            q: "Describe a project you're proud of and what made it successful.",
            type: "behavioral",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["challenge", "result", "impact", "learned", "team", "outcome"]
        },
        {
            q: "Tell me about a time you had to learn a new technology quickly under a deadline.",
            type: "behavioral",
            roles: ["any"],
            difficulty: "intermediate",
            keywords: ["deadline", "learned", "resourceful", "documentation", "prioritized", "delivered"]
        },
        {
            q: "Describe a time you made a mistake at work or school. What did you do next?",
            type: "behavioral",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["owned", "fixed", "learned", "communicated", "accountability"]
        },
        {
            q: "How do you prioritize tasks when everything feels urgent?",
            type: "behavioral",
            roles: ["any"],
            difficulty: "intermediate",
            keywords: ["priorit", "deadline", "impact", "communicate", "plan", "urgent"]
        },
        {
            q: "Why do you want to work in this field, and what are you hoping to grow into?",
            type: "hr",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["passion", "growth", "curious", "goal", "impact", "learn"]
        },
        {
            q: "Where do you see yourself in three years?",
            type: "hr",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["growth", "skills", "goal", "learn", "team", "impact"]
        },
        {
            q: "What's a weakness you're actively working on?",
            type: "hr",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["improving", "practice", "feedback", "aware", "working on"]
        },
        {
            q: "Why should we hire you for this role?",
            type: "hr",
            roles: ["any"],
            difficulty: "intermediate",
            keywords: ["skills", "experience", "fit", "value", "contribute", "projects"]
        },
        {
            q: "How do you stay up to date with new technologies in your field?",
            type: "hr",
            roles: ["any"],
            difficulty: "beginner",
            keywords: ["read", "courses", "projects", "community", "practice", "documentation"]
        }
    ];

    const SAMPLE_RESUME = `Vivek Sharma
vivek.sharma@email.com | +91 98765 43210 | Nashik, India

EDUCATION
B.Tech in Computer Science, MET Institute, 2026, CGPA 8.2

SKILLS
JavaScript, React, Node.js, Express, SQL, PostgreSQL, Git, HTML, CSS

PROJECTS
Built a task management project using React and Node.js with a PostgreSQL backend, reducing manual tracking time by 40% for a 10-person student club.
Developed a personal portfolio project using HTML, CSS and JavaScript.

EXPERIENCE
Frontend Developer Intern, 3 months — built reusable React components and improved page load performance.

ACHIEVEMENTS
Improved application load time by 25% through code splitting.`;

    /* state.js — application state, UI state, notifications and small shared helpers */
    const state = {
        theme: "light",
        authed: false,
        view: "landing",
        navOpen: false,
        notifOpen: false,
        user: {
            name: "",
            email: "",
            phone: "",
            location: "",
            education: {
                degree: "",
                branch: "",
                college: "",
                gradYear: "",
                cgpa: ""
            },
            skills: [],
            interests: [],
            careerGoal: ""
        },
        resumeText: "",
        resumeFileName: "",
        resumeAnalysis: null,
        jdText: "",
        jdMatch: null,
        selectedCareerId: null,
        roadmapProgress: {},
        interview: {
            active: false,
            questions: [],
            index: 0,
            answers: [],
            config: null
        },
        interviews: [],
        notifications: []
    };

    function toast(msg) {
        const wrap = document.getElementById('toastWrap') || document.body.appendChild(Object.assign(document.createElement('div'), {
            id: 'toastWrap',
            className: 'toast-wrap'
        }));
        const el = document.createElement('div');
        el.className = 'toast';
        el.textContent = msg;
        wrap.appendChild(el);
        setTimeout(() => el.remove(), 3200);
    }

    function notify(msg) {
        state.notifications.unshift({
            msg,
            t: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            })
        });
        if (state.notifications.length > 20) state.notifications.pop();
    }

    function esc(s) {
        return (s + "").replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        } [c]));
    }

    function cap(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    function clamp(n, a, b) {
        return Math.max(a, Math.min(b, n));
    }

    function go(view, extra) {
        state.view = view;
        state.navOpen = false;
        if (extra) Object.assign(state, extra);
        render();
        window.scrollTo(0, 0);
    }

    /* ---- UI state (moved here so every file shares one declaration) ---- */
    let authTab = 'login';
    let explorerFilter = 'All',
        explorerModalId = null;
    let interviewReport = null;

    /* analysis.js — resume analysis, skill detection, ATS scoring, JD matching, career matching, readiness */
    /* Whole-term matching, so "java" is not found inside "javascript", or "git" inside "digital". */
    const SKILL_ALIASES = {
        "react": ["reactjs"],
        "node.js": ["nodejs"],
        "express": ["expressjs"],
        "html": ["html5"],
        "css": ["css3"],
        "git": ["github", "gitlab"],
        "tailwind": ["tailwindcss"],
        "rest api": ["rest apis", "restful api", "restful apis"]
    };

    function hasTerm(text, term) {
        const safe = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp('(?<![a-z0-9+#])' + safe + '(?![a-z0-9+#])').test(text);
    }

    function findSkillsInText(text) {
        const t = text.toLowerCase().replace(/\s+/g, " ");
        return SKILLS.filter(sk => [sk, ...(SKILL_ALIASES[sk] || [])].some(term => hasTerm(t, term)));
    }

    function allUserSkills() {
        const fromResume = state.resumeAnalysis ? state.resumeAnalysis.foundSkills : [];
        return Array.from(new Set([...state.user.skills.map(s => s.toLowerCase()), ...fromResume]));
    }

    function targetCareer() {
        if (state.selectedCareerId) return CAREERS.find(c => c.id === state.selectedCareerId);
        const byGoal = CAREERS.find(c => c.name === state.user.careerGoal);
        return byGoal || CAREERS[0];
    }

    function analyzeResume(text, career) {
        const foundSkills = findSkillsInText(text);
        const hasEmail = /[\w.-]+@[\w.-]+\.\w+/.test(text);
        const hasPhone = /(\+?\d[\d\-\s]{8,}\d)/.test(text);
        const sections = ["experience", "education", "skills", "project", "certificat", "achievement", "summary"];
        const sectionHits = sections.filter(s => new RegExp(s, "i").test(text)).length;
        const achievementMatches = (text.match(/\d+%|\bincreased\b|\breduced\b|\bimproved\b|\bboosted\b|\bgrew\b|\boptimi[sz]ed\b|\bled\b/gi) || []).length;
        const projectMentions = (text.match(/\bproject\b/gi) || []).length;
        const experienceMentions = (text.match(/\bexperience\b|\bintern(ship)?\b|\byears?\b/gi) || []).length;
        const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
        const eduMatch = /cgpa|gpa|percentage|b\.?tech|bachelor|b\.?e\.?\b|bsc|msc|m\.?tech|degree/i.test(text);

        const skillsScore = clamp(foundSkills.length * 10, 0, 100);
        const experienceScore = clamp(experienceMentions * 18, 0, 100);
        const projectsScore = clamp(projectMentions * 22, 0, 100);
        const educationScore = clamp((eduMatch ? 55 : 20) + (sectionHits >= 1 ? 25 : 0), 0, 100);
        const formattingScore = clamp(sectionHits * 16, 0, 100);
        const achievementsScore = clamp(achievementMatches * 18, 0, 100);
        const atsScore = clamp((hasEmail ? 38 : 0) + (hasPhone ? 27 : 0) + (wordCount > 120 ? 35 : Math.round(wordCount / 120 * 35)), 0, 100);
        const reqSkills = career.required;
        const matchedReq = reqSkills.filter(s => foundSkills.includes(s));
        const keywordsScore = clamp(Math.round(matchedReq.length / reqSkills.length * 100), 0, 100);

        const cats = {
            skillsScore,
            experienceScore,
            projectsScore,
            educationScore,
            formattingScore,
            achievementsScore,
            atsScore,
            keywordsScore
        };
        const overall = Math.round(Object.values(cats).reduce((a, b) => a + b, 0) / Object.keys(cats).length);

        const labels = {
            skillsScore: "Skills",
            experienceScore: "Experience",
            projectsScore: "Projects",
            educationScore: "Education",
            formattingScore: "Formatting",
            achievementsScore: "Achievements",
            atsScore: "ATS Compatibility",
            keywordsScore: "Keywords"
        };
        const strengths = [],
            weaknesses = [];
        Object.entries(cats).forEach(([k, v]) => {
            if (v >= 75) strengths.push(strengthText(k, v));
            if (v < 55) weaknesses.push(weaknessText(k, v));
        });
        const missing = reqSkills.filter(s => !foundSkills.includes(s));
        const suggestions = buildSuggestions(cats, missing, achievementMatches, hasEmail, hasPhone);

        return {
            foundSkills,
            cats,
            overall,
            strengths,
            weaknesses,
            missingSkills: missing,
            suggestions,
            hasEmail,
            hasPhone,
            wordCount,
            careerName: career.name
        };
    }

    function strengthText(k, v) {
        const map = {
            skillsScore: "Strong, clearly listed technical skill section",
            experienceScore: "Solid signal of hands-on experience",
            projectsScore: "Good project coverage",
            educationScore: "Education section is clear and complete",
            formattingScore: "Well-structured with clear sections",
            achievementsScore: "Uses measurable, outcome-driven language",
            atsScore: "Easy for ATS systems to parse — contact details are present",
            keywordsScore: "Strong keyword overlap with the target role"
        };
        return map[k];
    }

    function weaknessText(k, v) {
        const map = {
            skillsScore: "Skills section is thin — list more of the technologies you've actually used",
            experienceScore: "Limited signal of internship or hands-on experience",
            projectsScore: "Few projects mentioned — add 1–2 more with specifics",
            educationScore: "Education details are incomplete (degree, CGPA, institution)",
            formattingScore: "Missing clear section headers (Skills, Experience, Projects, Education)",
            achievementsScore: "Missing measurable outcomes — quantify impact where you can",
            atsScore: "Contact details or resume length may trip up ATS parsing",
            keywordsScore: "Low keyword overlap with the target role — tailor skills to the job"
        };
        return map[k];
    }

    function buildSuggestions(cats, missing, achievementMatches, hasEmail, hasPhone) {
        const s = [];
        if (cats.achievementsScore < 55) s.push("Add measurable outcomes to your project descriptions (e.g. \"reduced load time by 30%\").");
        if (cats.projectsScore < 55) s.push("Add 1–2 more projects with a short description of your role and the outcome.");
        if (!hasEmail || !hasPhone) s.push("Make sure your email and phone number are clearly visible near the top.");
        if (missing.length) s.push("Learn or highlight: " + missing.slice(0, 5).join(", ") + ".");
        if (cats.formattingScore < 60) s.push("Use clear section headers: Skills, Experience, Projects, Education.");
        if (!s.length) s.push("Your resume covers the fundamentals well — focus next on deepening project depth and interview practice.");
        return s;
    }

    function analyzeJD(resumeSkills, jdText) {
        const jdSkills = findSkillsInText(jdText);
        const matching = jdSkills.filter(s => resumeSkills.includes(s));
        const missing = jdSkills.filter(s => !resumeSkills.includes(s));
        const pct = jdSkills.length ? Math.round(matching.length / jdSkills.length * 100) : 0;
        return {
            jdSkills,
            matching,
            missing,
            pct
        };
    }

    function careerMatches() {
        const skills = allUserSkills();
        return CAREERS.map(c => {
            const matched = c.required.filter(s => skills.includes(s));
            const pct = Math.round(matched.length / c.required.length * 100);
            return {
                career: c,
                pct,
                matched,
                missing: c.required.filter(s => !skills.includes(s))
            };
        }).sort((a, b) => b.pct - a.pct);
    }

    function skillGapFor(career) {
        const skills = allUserSkills();
        const resumeOnly = state.resumeAnalysis ? state.resumeAnalysis.foundSkills : [];
        return career.required.map(s => {
            let level, pct;
            if (state.user.skills.map(x => x.toLowerCase()).includes(s)) {
                level = "Strong";
                pct = 88;
            } else if (resumeOnly.includes(s)) {
                level = "Developing";
                pct = 58;
            } else {
                level = "Missing";
                pct = 15;
            }
            return {
                skill: s,
                level,
                pct
            };
        });
    }

    function interviewAvg() {
        if (!state.interviews.length) return 0;
        return Math.round(state.interviews.reduce((a, i) => a + i.overall, 0) / state.interviews.length);
    }

    function profileCompleteness() {
        const u = state.user;
        const fields = [u.name, u.email, u.phone, u.location, u.education.degree, u.education.branch, u.education.college,
            u.education.gradYear, u.education.cgpa, u.skills.length ? 1 : "", u.interests.length ? 1 : "", u.careerGoal
        ];
        const filled = fields.filter(f => f && ("" + f).trim()).length;
        return Math.round(filled / fields.length * 100);
    }

    function placementReadiness() {
        const resumeScore = state.resumeAnalysis ? state.resumeAnalysis.overall : 0;
        const skillsScore = clamp(allUserSkills().length * 8, 0, 100);
        const projScore = state.resumeAnalysis ? state.resumeAnalysis.cats.projectsScore : 0;
        const interviewScore = interviewAvg();
        const profileScore = profileCompleteness();
        const overall = Math.round((resumeScore + skillsScore + projScore + interviewScore + profileScore) / 5);
        return {
            resumeScore,
            skillsScore,
            projScore,
            interviewScore,
            profileScore,
            overall
        };
    }

    /* interview.js — question selection, answer scoring, final interview report */
    const HEDGES = ["maybe", "i think", "not sure", "probably", "i guess", "kind of", "sort of", "um", "possibly"];
    /* Keywords must start a word; short ones must also end it ("get" must not match "together"). */
    function hasKeyword(text, kw) {
        const safe = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const end = kw.length <= 4 ? '(?:s|ed|ing|ned|ning)?(?![a-z0-9])' : '';
        return new RegExp('(?<![a-z0-9])' + safe + end).test(text);
    }

    function scoreAnswer(question, answer) {
        const text = answer.toLowerCase().trim();
        const words = text.split(/\s+/).filter(Boolean);
        const kws = question.keywords || [];
        const matched = kws.filter(k => hasKeyword(text, k));
        const missingKw = kws.filter(k => !hasKeyword(text, k));
        const techScore = kws.length ? Math.round(matched.length / kws.length * 100) : clamp(words.length * 3, 0, 100);
        let clarity;
        if (words.length < 4) clarity = 15;
        else if (words.length < 15) clarity = 55;
        else if (words.length < 45) clarity = 82;
        else if (words.length < 160) clarity = 92;
        else clarity = 68;
        const hedgeCount = HEDGES.filter(h => hasTerm(text, h)).length;
        const confidence = clamp(95 - hedgeCount * 16, 25, 100);
        const sentenceCount = (answer.match(/[.!?]+/g) || []).length + (words.length > 6 && !/[.!?]/.test(answer) ? 1 : 0);
        const completeness = clamp(sentenceCount >= 2 ? 85 : (words.length > 3 ? 55 : 15), 0, 100);
        const overall = Math.round(techScore * 0.5 + clarity * 0.2 + confidence * 0.15 + completeness * 0.15);
        return {
            overall,
            techScore,
            clarity,
            confidence,
            completeness,
            matched,
            missingKw,
            wordCount: words.length
        };
    }

    function pickQuestions(role, type, difficulty, count) {
        let pool = QUESTION_BANK.filter(q => {
            const roleOk = q.roles.includes("any") || q.roles.includes(role);
            const typeOk = type === "mixed" || q.type === type;
            return roleOk && typeOk;
        });
        if (difficulty !== "mixed") {
            const diffPool = pool.filter(q => q.difficulty === difficulty);
            if (diffPool.length >= count) pool = diffPool;
        }
        pool = pool.slice().sort(() => Math.random() - 0.5);
        const out = [];
        for (let i = 0; i < Math.min(count, pool.length); i++) {
            out.push(pool[i]);
        } // never repeat a question
        return out;
    }

    function buildFinalReport(iv) {
        const answers = iv.answers;
        const avg = (key) => Math.round(answers.reduce((a, x) => a + x.scored[key], 0) / answers.length);
        const cats = {
            tech: avg('techScore'),
            clarity: avg('clarity'),
            confidence: avg('confidence'),
            completeness: avg('completeness')
        };
        const overall = Math.round((cats.tech + cats.clarity + cats.confidence + cats.completeness) / 4);
        const strengths = [],
            weaknesses = [];
        const catLabel = {
            tech: "Technical knowledge",
            clarity: "Communication",
            confidence: "Confidence",
            completeness: "Completeness"
        };
        Object.entries(cats).forEach(([k, v]) => {
            if (v >= 75) strengths.push(catLabel[k] + " is a strong point.");
            if (v < 55) weaknesses.push(catLabel[k] + " needs more practice.");
        });
        const topicsToStudy = Array.from(new Set(answers.flatMap(a => a.scored.missingKw))).slice(0, 8);
        let readinessMsg;
        const career = CAREERS.find(c => c.id === iv.q0role) || CAREERS.find(c => c.id === iv_role_safe(iv));
        const roleName = (CAREERS.find(c => c.id === iv.config.role) || {}).name || "this role";
        if (overall >= 80) readinessMsg = `You're ready for ${roleName} interviews at this level. Keep refining depth on ${topicsToStudy.slice(0,2).join(", ")||'edge cases'}.`;
        else if (overall >= 60) readinessMsg = `You're close for ${roleName} — strengthen ${topicsToStudy.slice(0,3).join(", ")||'a few core topics'} before real interviews.`;
        else readinessMsg = `You're building the foundation for ${roleName}. Focus study time on ${topicsToStudy.slice(0,4).join(", ")||'core fundamentals'} and retake this mock interview.`;

        const report = {
            overall,
            cats,
            strengths,
            weaknesses,
            topicsToStudy,
            readinessMsg,
            roleName
        };
        const session = {
            date: new Date().toLocaleDateString(),
            roleName,
            type: iv.config.type,
            difficulty: iv.config.difficulty,
            overall,
            report
        };
        state.interviews.unshift(session);
        notify(`Mock interview completed — scored ${overall}%.`);
        return report;
    }

    function iv_role_safe(iv) {
        return iv && iv.config ? iv.config.role : null;
    }

    /* fileHandler.js — PDF / DOCX resume upload and text extraction (PDF.js + Mammoth.js, loaded in index.html) */
    /* Load the PDF and DOCX reader libraries from JavaScript, so the HTML needs no tags for them */
    const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/';

    function loadLibrary(src, onLoad) {
        const s = document.createElement('script');
        s.src = src;
        if (onLoad) s.onload = onLoad;
        document.head.appendChild(s);
    }
    loadLibrary(PDFJS + 'pdf.min.js', () => {
        pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
    });
    loadLibrary('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js');

    const MAX_RESUME_FILE_SIZE = 10 * 1024 * 1024;
    async function handleResumeFile(file) {
        const status = document.getElementById('uploadStatus');
        const label = document.getElementById('fileNameLabel');
        const nameLower = file.name.toLowerCase();
        const isPdf = nameLower.endsWith('.pdf');
        const isDocx = nameLower.endsWith('.docx');
        if (!isPdf && !isDocx) {
            status.innerHTML = '<span style="color:var(--danger)">Unsupported file type — please upload a .pdf or .docx file.</span>';
            return;
        }
        if (file.size > MAX_RESUME_FILE_SIZE) {
            status.innerHTML = '<span style="color:var(--danger)">File is larger than 10MB — please upload a smaller file.</span>';
            return;
        }
        state.resumeFileName = file.name;
        if (label) label.textContent = file.name;
        status.innerHTML = '<span class="spinner"></span>Reading file...';
        try {
            const buffer = await file.arrayBuffer();
            let text = "";
            if (isPdf) {
                if (!window.pdfjsLib) throw new Error('PDF reader failed to load — check your internet connection, or paste the text manually.');
                status.innerHTML = '<span class="spinner"></span>Extracting text from PDF...';
                const pdf = await pdfjsLib.getDocument({
                    data: buffer,
                    isEvalSupported: false
                }).promise;
                const pages = [];
                for (let p = 1; p <= pdf.numPages; p++) {
                    status.innerHTML = `<span class="spinner"></span>Extracting page ${p} of ${pdf.numPages}...`;
                    const page = await pdf.getPage(p);
                    const content = await page.getTextContent();
                    pages.push(content.items.map(it => it.str).join(' '));
                }
                text = pages.join('\n');
            } else {
                if (!window.mammoth) throw new Error('DOCX reader failed to load — check your internet connection, or paste the text manually.');
                status.innerHTML = '<span class="spinner"></span>Extracting text from DOCX...';
                const result = await mammoth.extractRawText({
                    arrayBuffer: buffer
                });
                text = result.value;
            }
            text = text.replace(/[ \t]+\n/g, '\n').trim();
            if (text.length < 40) {
                status.innerHTML = '<span style="color:var(--gold)">This file has little to no selectable text (likely a scanned or image-based file). Please paste the resume text manually below.</span>';
                return;
            }
            state.resumeText = text;
            const ta = document.getElementById('resumeTextArea');
            if (ta) ta.value = text;
            status.innerHTML = `<span style="color:var(--accent)">Extracted ${text.split(/\s+/).filter(Boolean).length} words from ${esc(file.name)}. Review below, then click Analyze.</span>`;
        } catch (err) {
            console.error(err);
            status.innerHTML = `<span style="color:var(--danger)">Couldn't read this file (${esc(err.message||'unknown error')}). Please paste your resume text manually.</span>`;
        }
    }

    /* components.js — HTML rendering functions for every screen (landing, shell, dashboard, explorer, resume, interview, profile...) */
    function renderLanding() {
        return `
  <div class="topbar">
    <div class="brand"><svg class="mark" viewBox="0 0 24 24" fill="none"><path d="M12 2 L20 20 L12 15 L4 20 Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>Waypoint</div>
    <div class="topbar-actions">
      <button class="icon-btn" id="themeToggleLanding" title="Toggle theme">${state.theme==='light'?'☾':'☀'}</button>
      <button class="btn secondary sm" id="gotoAuth">Get Started</button>
    </div>
  </div>
  <div class="landing-hero">
    <h1>Find the role you're actually ready for — and close the gap to the one you want.</h1>
    <p class="lede">Waypoint reads your resume, benchmarks your skills against real job roles, and runs you through mock interviews scored on what you actually said — not a generic template.</p>
    <div class="btn-row">
      <button class="btn accent" id="heroStart">Get Started</button>
      <button class="btn secondary" id="heroExplore">Explore Features</button>
    </div>
    <div class="trail">
      ${["Build your profile","Upload your resume","Find your skill gaps","Choose a target career","Practice interviews","Track placement readiness"]
        .map((t,i)=>`<div class="trail-step"><div class="trail-num">${i+1}</div><div>${t}</div></div>`).join("")}
    </div>
  </div>
  <div class="landing-section" id="features">
    <h2>What Waypoint does</h2>
    <div class="feature-list">
      ${[
        ["Resume Analysis","Paste your resume text and get a category-by-category score — skills, projects, ATS-readiness, keyword match — plus concrete fixes."],
        ["Skill Gap Mapping","See exactly which skills you have, which are developing, and which are missing for any of 12 real career tracks."],
        ["Mock Interviews","Answer real technical, behavioral and HR questions. Scoring is based on the substance of your actual answer."],
        ["Career Explorer","Browse 12 roles across software, AI & data, cloud, and security — each with a learning roadmap."],
        ["Placement Readiness","One composite score pulling together your resume, skills, projects and interview performance."],
        ["Job Description Match","Paste any job post and see your match percentage plus exactly what's missing."]
      ].map(([t,d])=>`<div class="panel"><h3 style="margin:0 0 8px;font-size:17px;">${t}</h3><p class="small muted" style="margin:0;">${d}</p></div>`).join("")}
    </div>
  </div>
  <div class="landing-section" id="authSection">
    <div class="auth-card panel">
      <div class="tabs">
        <button class="tab-btn ${authTab==='login'?'active':''}" data-tab="login">Log in</button>
        <button class="tab-btn ${authTab==='register'?'active':''}" data-tab="register">Register</button>
      </div>
      ${authTab==='login' ? `
        <div class="field"><label>Email</label><input type="email" id="loginEmail" placeholder="you@example.com"></div>
        <div class="field"><label>Password</label><input type="password" id="loginPassword" placeholder="••••••••"></div>
        <button class="btn accent" style="width:100%" id="submitLogin">Log in</button>
        <p class="small muted" style="margin-top:14px;">Register first, then log in with the same email and password.</p>
      ` : `
        <div class="field"><label>Full name</label><input type="text" id="regName" placeholder="Vivek Sharma"></div>
        <div class="field"><label>Email</label><input type="email" id="regEmail" placeholder="you@example.com"></div>
        <div class="field"><label>Password</label><input type="password" id="regPassword" placeholder="••••••••"></div>
        <div class="field"><label>Confirm password</label><input type="password" id="regConfirm" placeholder="••••••••"></div>
        <div class="grid cols-2">
          <div class="field"><label>Education</label><input type="text" id="regEducation" placeholder="B.Tech CSE"></div>
          <div class="field"><label>Graduation year</label><input type="text" id="regGradYear" placeholder="2026"></div>
        </div>
        <button class="btn accent" style="width:100%" id="submitRegister">Create account</button>
      `}
      <p class="small" style="color:var(--danger);margin-top:10px;" id="authError"></p>
    </div>
  </div>
  `;
    }

    /* ---------- App shell ---------- */
    const NAV = [
        ["dashboard", "Dashboard", "◆"],
        ["guidance", "Career Guidance", "↝"],
        ["explorer", "Career Explorer", "⌕"],
        ["resume", "Resume Analyzer", "▤"],
        ["jobmatch", "Job Match", "⇄"],
        ["skillgap", "Skill Gap", "▦"],
        ["roadmap", "Learning Roadmap", "⟿"],
        ["interview", "Mock Interview", "⁘"],
        ["history", "Interview History", "≡"],
        ["readiness", "Placement Readiness", "◍"],
        ["profile", "Profile", "◐"],
    ];

    function renderApp() {
        const navHtml = NAV.map(([id, label, glyph]) =>
            `<button type="button" data-nav="${id}" class="navlink ${state.view===id?'active':''}"><span class="glyph">${glyph}</span>${label}</button>`
        ).join("");
        return `
  <div class="topbar">
    <div style="display:flex;align-items:center;gap:12px;">
      <button class="hamburger" id="hamburgerBtn">☰</button>
      <div class="brand"><svg class="mark" viewBox="0 0 24 24" fill="none"><path d="M12 2 L20 20 L12 15 L4 20 Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>Waypoint</div>
    </div>
    <div class="topbar-actions" style="position:relative;">
      <button class="icon-btn" id="themeToggle" title="Toggle theme">${state.theme==='light'?'☾':'☀'}</button>
      <button class="icon-btn" id="notifBtn" title="Notifications">🔔${state.notifications.length?`<span class="badge-dot">${state.notifications.length}</span>`:''}</button>
      <div class="notif-dropdown ${state.notifOpen?'open':''}" id="notifDropdown">
        ${state.notifications.length? state.notifications.map(n=>`<div class="notif-item"><div>${esc(n.msg)}</div><div class="t">${n.t}</div></div>`).join("") : `<div class="notif-item muted">No notifications yet.</div>`}
      </div>
      <button class="btn secondary sm" id="logoutBtn">Logout</button>
    </div>
  </div>
  <div class="shell">
    <nav class="sidenav ${state.navOpen?'open':''}" id="sidenav">${navHtml}</nav>
    <main>${renderView()}</main>
  </div>
  `;
    }

    function renderView() {
        switch (state.view) {
            case 'dashboard':
                return viewDashboard();
            case 'guidance':
                return viewGuidance();
            case 'explorer':
                return viewExplorer();
            case 'resume':
                return viewResume();
            case 'jobmatch':
                return viewJobMatch();
            case 'skillgap':
                return viewSkillGap();
            case 'roadmap':
                return viewRoadmap();
            case 'interview':
                return viewInterview();
            case 'history':
                return viewHistory();
            case 'readiness':
                return viewReadiness();
            case 'profile':
                return viewProfile();
            default:
                return viewDashboard();
        }
    }

    /* ---------- Ring component ---------- */
    function ring(pct, size = 110, label) {
        const r = size / 2 - 9,
            c = 2 * Math.PI * r;
        const off = c - (pct / 100) * c;
        return `<div class="ring-wrap"><svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="var(--line)" stroke-width="9" fill="none"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" stroke="var(--accent)" stroke-width="9" fill="none"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" stroke-linecap="round"/>
  </svg><div><div class="ring-num">${pct}%</div>${label?`<div class="stat-label">${label}</div>`:''}</div></div>`;
    }

    function barRow(label, pct, cls) {
        return `<div class="bar-row"><div class="small">${esc(label)}</div><div class="bar-track"><div class="bar-fill ${cls||''}" style="width:${pct}%"></div></div><div class="small muted">${pct}%</div></div>`;
    }

    /* ---------- Dashboard ---------- */
    function viewDashboard() {
        const pr = placementReadiness();
        const matches = careerMatches();
        const career = targetCareer();
        const gap = skillGapFor(career);
        const missingCount = gap.filter(g => g.level === 'Missing').length;
        const steps = [];
        if (!state.resumeAnalysis) steps.push("Upload and analyze your resume.");
        else {
            if (state.resumeAnalysis.missingSkills.length) steps.push(`Learn ${state.resumeAnalysis.missingSkills[0]} — it's required for ${career.name}.`);
            if (state.resumeAnalysis.cats.projectsScore < 60) steps.push("Add 1–2 more projects to your resume.");
        }
        if (!state.interviews.length) steps.push("Take your first mock interview to establish a baseline.");
        if (profileCompleteness() < 80) steps.push("Finish filling out your profile.");
        if (!steps.length) steps.push("Keep practicing interviews to raise your placement readiness.");

        return `
  <h1 class="view-title">Welcome back, ${esc(state.user.name || 'there')}</h1>
  <p class="view-sub">Here's where your placement preparation stands today.</p>
  <div class="grid cols-2">
    <div class="panel">
      <h3 style="margin-top:0;">Career readiness</h3>
      ${ring(pr.overall, 120, "Overall readiness")}
    </div>
    <div class="panel">
      <h3 style="margin-top:0;">Quick actions</h3>
      <div class="btn-row">
        <button class="btn secondary sm" data-nav="resume">Analyze Resume</button>
        <button class="btn secondary sm" data-nav="guidance">Explore Careers</button>
        <button class="btn secondary sm" data-nav="skillgap">Find Skill Gaps</button>
        <button class="btn secondary sm" data-nav="interview">Start Mock Interview</button>
        <button class="btn secondary sm" data-nav="readiness">View Progress</button>
      </div>
    </div>
  </div>
  <div class="grid cols-4" style="margin-top:16px;">
    ${statCard("Resume Score", state.resumeAnalysis?state.resumeAnalysis.overall+"%":"—")}
    ${statCard("Skills Matched", allUserSkills().length)}
    ${statCard("Skill Gaps", missingCount)}
    ${statCard("Interview Score", state.interviews.length?interviewAvg()+"%":"—")}
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Recommended next steps</h3>
    <ul style="margin:0;padding-left:18px;">${steps.map(s=>`<li style="margin-bottom:6px;">${esc(s)}</li>`).join("")}</ul>
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Top career matches</h3>
    ${matches.slice(0,3).map(m=>`<div class="bar-row"><div class="small">${m.career.name}</div><div class="bar-track"><div class="bar-fill" style="width:${m.pct}%"></div></div><div class="small muted">${m.pct}%</div></div>`).join("")}
  </div>
  `;
    }

    function statCard(label, value) {
        return `<div class="panel"><div class="stat-num">${value}</div><div class="stat-label">${label}</div></div>`;
    }

    /* ---------- Career Guidance ---------- */
    function viewGuidance() {
        const matches = careerMatches();
        return `
  <h1 class="view-title">Career Guidance</h1>
  <p class="view-sub">Based on your profile skills, interests and resume, here's how you match against real career tracks.</p>
  ${matches.map((m,i)=>`
    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <h3 style="margin:0 0 4px;">${i+1}. ${m.career.name} <span class="muted small">— ${m.career.category}</span></h3>
          <p class="small muted" style="margin:0 0 8px;max-width:56ch;">${m.career.description}</p>
        </div>
        <div class="stat-num" style="font-size:24px;">${m.pct}%</div>
      </div>
      <div class="bar-row" style="grid-template-columns:1fr 42px;"><div class="bar-track"><div class="bar-fill" style="width:${m.pct}%"></div></div><div></div></div>
      <p class="small" style="margin:10px 0 4px;"><strong>Matched skills:</strong> ${m.matched.length? m.matched.join(", "): "None yet"}</p>
      <p class="small" style="margin:0 0 10px;"><strong>Missing:</strong> ${m.missing.length? m.missing.join(", "): "Nothing — great fit!"}</p>
      <div class="btn-row">
        <button class="btn secondary sm" data-set-target="${m.career.id}">Set as target career</button>
        <button class="btn secondary sm" data-explore="${m.career.id}">View roadmap</button>
      </div>
    </div>
  `).join("")}
  `;
    }

    /* ---------- Career Explorer ---------- */
    function viewExplorer() {
        const cats = ["All", ...Array.from(new Set(CAREERS.map(c => c.category)))];
        const list = CAREERS.filter(c => explorerFilter === 'All' || c.category === explorerFilter);
        return `
  <h1 class="view-title">Career Explorer</h1>
  <p class="view-sub">Browse roles across software, AI &amp; data, cloud infrastructure, and security.</p>
  <div class="btn-row" style="margin-bottom:18px;">
    ${cats.map(c=>`<button class="btn ${explorerFilter===c?'accent':'secondary'} sm" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
  </div>
  <div class="grid cols-3">
    ${list.map(c=>`
      <div class="panel career-card" data-open="${c.id}">
        <h3 style="margin:0 0 6px;font-size:16px;">${c.name}</h3>
        <p class="small muted" style="margin:0 0 8px;">${c.category}</p>
        <p class="small" style="margin:0;">${c.description}</p>
      </div>`).join("")}
  </div>
  ${explorerModalId? renderCareerModal(explorerModalId) : ""}
  `;
    }

    function renderCareerModal(id) {
        const c = CAREERS.find(x => x.id === id);
        const related = CAREERS.filter(x => x.category === c.category && x.id !== c.id).slice(0, 3).map(x => x.name);
        return `<div class="modal-backdrop" id="modalBackdrop">
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <h2 style="margin:0 0 4px;">${c.name}</h2>
        <button class="icon-btn" id="closeModal">✕</button>
      </div>
      <p class="muted small">${c.category}</p>
      <p>${c.description}</p>
      <p><strong>Required skills:</strong> ${c.required.join(", ")}</p>
      <div class="hr"></div>
      <p style="margin:0 0 6px;"><strong>Roadmap</strong></p>
      <p class="small" style="margin:0;">Beginner: ${c.roadmap.beginner.join(", ")}</p>
      <p class="small" style="margin:0;">Intermediate: ${c.roadmap.intermediate.join(", ")}</p>
      <p class="small" style="margin:0 0 10px;">Advanced: ${c.roadmap.advanced.join(", ")}</p>
      <p style="margin:0 0 6px;"><strong>Typical interview topics</strong></p>
      <p class="small" style="margin:0 0 10px;">${c.topics.join(" · ")}</p>
      ${related.length?`<p class="small muted" style="margin:0 0 14px;">Related roles: ${related.join(", ")}</p>`:""}
      <div class="btn-row">
        <button class="btn accent sm" data-set-target="${c.id}">Set as target career</button>
        <button class="btn secondary sm" id="closeModal2">Close</button>
      </div>
    </div>
  </div>`;
    }

    /* ---------- Resume Analyzer ---------- */
    function viewResume() {
        const a = state.resumeAnalysis;
        const career = targetCareer();
        return `
  <h1 class="view-title">Resume Analyzer</h1>
  <p class="view-sub">Paste your resume text below (copy from your PDF/Word file). Analysis is run against your target career: <strong>${career.name}</strong>.</p>
  <div class="panel">
    <div class="field">
      <label>Target career for this analysis</label>
      <select id="resumeTargetSelect">
        ${CAREERS.map(c=>`<option value="${c.id}" ${career.id===c.id?'selected':''}>${c.name}</option>`).join("")}
      </select>
    </div>
    <div class="field">
      <label>Upload resume file</label>
      <div class="upload-box" id="uploadDropzone">
        <input type="file" id="resumeFileInput" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="display:none;">
        <button class="btn secondary sm" id="chooseFileBtn" type="button">Choose PDF or DOCX file</button>
        <span class="small muted" id="fileNameLabel">${state.resumeFileName? esc(state.resumeFileName) : 'No file selected · PDF or DOCX · max 10MB'}</span>
      </div>
      <div id="uploadStatus" class="small" style="margin-top:8px;"></div>
    </div>
    <p class="small muted" style="margin:-6px 0 14px;">or paste the text directly below</p>
    <div class="field">
      <label>Resume text</label>
      <textarea id="resumeTextArea" rows="10" placeholder="Paste your resume content here, or upload a file above...">${esc(state.resumeText)}</textarea>
    </div>
    <div class="btn-row">
      <button class="btn accent" id="analyzeResumeBtn">Analyze Resume</button>
      <button class="btn secondary" id="loadSampleResume">Load sample resume</button>
    </div>
  </div>
  <div id="resumeResultWrap">${a ? renderResumeResult(a) : `<div class="empty-state" style="margin-top:16px;">No resume analyzed yet. Paste your resume above and click Analyze.</div>`}</div>
  `;
    }

    function renderResumeResult(a) {
        const catLabels = {
            skillsScore: "Skills",
            experienceScore: "Experience",
            projectsScore: "Projects",
            educationScore: "Education",
            formattingScore: "Formatting",
            achievementsScore: "Achievements",
            atsScore: "ATS Compatibility",
            keywordsScore: "Keywords"
        };
        return `
  <div class="panel" style="margin-top:16px;">
    <div class="grid cols-2">
      <div>${ring(a.overall,110,"Overall resume score")}</div>
      <div>
        ${Object.entries(a.cats).map(([k,v])=>barRow(catLabels[k], v, v<50?'bad':(v<75?'gold':''))).join("")}
      </div>
    </div>
  </div>
  <div class="grid cols-2" style="margin-top:16px;">
    <div class="panel">
      <h3 style="margin-top:0;">Strengths</h3>
      ${a.strengths.length? `<ul style="margin:0;padding-left:18px;">${a.strengths.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>` : `<p class="muted small">None yet — see weaknesses below.</p>`}
    </div>
    <div class="panel">
      <h3 style="margin-top:0;">Weaknesses</h3>
      ${a.weaknesses.length? `<ul style="margin:0;padding-left:18px;">${a.weaknesses.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>` : `<p class="muted small">No major weaknesses detected.</p>`}
    </div>
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Missing skills for ${esc(a.careerName)}</h3>
    ${a.missingSkills.length? a.missingSkills.map(s=>`<span class="tag">${s}</span>`).join("") : `<p class="muted small">No gaps found — great match!</p>`}
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Suggestions</h3>
    <ul style="margin:0;padding-left:18px;">${a.suggestions.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
  </div>
  `;
    }

    /* ---------- Job Match ---------- */
    function viewJobMatch() {
        const r = state.jdMatch;
        return `
  <h1 class="view-title">Job Description Match</h1>
  <p class="view-sub">Paste a job description to see how well your current skills line up.</p>
  <div class="panel">
    <div class="field"><label>Job description</label><textarea id="jdTextArea" rows="8" placeholder="Paste the job description here...">${esc(state.jdText)}</textarea></div>
    <button class="btn accent" id="matchJdBtn">Check Match</button>
  </div>
  ${r? `
  <div class="panel" style="margin-top:16px;">
    <div class="grid cols-2">
      <div>${ring(r.pct,110,"Job match")}</div>
      <div>
        <p style="margin:0 0 6px;"><strong>Matching skills</strong></p>
        <div style="margin-bottom:12px;">${r.matching.length? r.matching.map(s=>`<span class="tag solid">${s}</span>`).join(""):`<span class="muted small">None found</span>`}</div>
        <p style="margin:0 0 6px;"><strong>Missing skills</strong></p>
        <div>${r.missing.length? r.missing.map(s=>`<span class="tag">${s}</span>`).join(""):`<span class="muted small">Nothing missing!</span>`}</div>
      </div>
    </div>
    <div class="hr"></div>
    <p class="small">${r.pct>=70?`You're a strong match for this role — you cover most of the skills mentioned in the posting.`:
      r.pct>=40?`You're a partial match. Focus on closing the gap in ${r.missing.slice(0,3).join(", ")||'the missing skills above'} before applying.`:
      `This role currently asks for skills outside your listed experience. Consider it a stretch target and use the missing list as a study plan.`}</p>
  </div>` : `<div class="empty-state" style="margin-top:16px;">No job description checked yet.</div>`}
  `;
    }

    /* ---------- Skill Gap ---------- */
    function viewSkillGap() {
        const career = targetCareer();
        const gap = skillGapFor(career);
        const strong = gap.filter(g => g.level === 'Strong');
        const dev = gap.filter(g => g.level === 'Developing');
        const missing = gap.filter(g => g.level === 'Missing');
        return `
  <h1 class="view-title">Skill Gap Analysis</h1>
  <p class="view-sub">Comparing your current skills against <strong>${career.name}</strong>. <button type="button" class="linklike" id="changeTargetLink">Change target career</button></p>
  <div class="panel">
    ${gap.map(g=>barRow(g.skill, g.pct, g.level==='Missing'?'bad':(g.level==='Developing'?'gold':''))).join("")}
  </div>
  <div class="grid cols-3" style="margin-top:16px;">
    <div class="panel"><h3 style="margin-top:0;font-size:15px;">Strong <span class="pill ok">${strong.length}</span></h3>${strong.map(g=>`<div class="small" style="margin-bottom:4px;">${g.skill}</div>`).join("")||'<p class="small muted">None yet</p>'}</div>
    <div class="panel"><h3 style="margin-top:0;font-size:15px;">Developing <span class="pill warn">${dev.length}</span></h3>${dev.map(g=>`<div class="small" style="margin-bottom:4px;">${g.skill}</div>`).join("")||'<p class="small muted">None</p>'}</div>
    <div class="panel"><h3 style="margin-top:0;font-size:15px;">Missing <span class="pill bad">${missing.length}</span></h3>${missing.map(g=>`<div class="small" style="margin-bottom:4px;">${g.skill}</div>`).join("")||'<p class="small muted">None — full coverage!</p>'}</div>
  </div>
  <div class="btn-row" style="margin-top:16px;"><button class="btn accent sm" data-nav="roadmap">View learning roadmap</button></div>
  `;
    }

    /* ---------- Roadmap ---------- */
    function viewRoadmap() {
        const career = targetCareer();
        const phases = [
            ["Phase 1 — Fundamentals", career.roadmap.beginner],
            ["Phase 2 — Core Skills", career.roadmap.intermediate],
            ["Phase 3 — Advanced", career.roadmap.advanced]
        ];
        return `
  <h1 class="view-title">Personalized Learning Roadmap</h1>
  <p class="view-sub">Roadmap for <strong>${career.name}</strong>. Click a status pill to cycle through Not Started → In Progress → Completed.</p>
  ${phases.map(([title, items], pi)=>`
    <div class="panel">
      <h3 style="margin-top:0;">${title}</h3>
      ${items.map((item,ii)=>{
        const key = career.id+"-"+pi+"-"+ii;
        const status = state.roadmapProgress[key] || 'Not Started';
        const cls = status==='Completed'?'ok':(status==='In Progress'?'warn':'bad');
        return `<div class="bar-row" style="grid-template-columns:1fr 120px;">
          <div class="small">${item}</div>
          <button class="pill ${cls}" data-roadmap-toggle="${key}" style="border:none;cursor:pointer;">${status}</button>
        </div>`;
      }).join("")}
    </div>
  `).join("")}
  `;
    }

    /* ---------- Mock Interview ---------- */
    function viewInterview() {
        if (interviewReport) return renderInterviewReport(interviewReport);
        if (state.interview.active) return renderInterviewRunner();
        return `
  <h1 class="view-title">Mock Interview</h1>
  <p class="view-sub">Configure your session. Your answers are scored on keyword relevance, clarity, confidence and completeness.</p>
  <div class="panel">
    <div class="grid cols-2">
      <div class="field"><label>Job role</label>
        <select id="ivRole">${CAREERS.map(c=>`<option value="${c.id}">${c.name}</option>`).join("")}</select>
      </div>
      <div class="field"><label>Interview type</label>
        <select id="ivType">
          <option value="mixed">Mixed</option><option value="technical">Technical</option>
          <option value="hr">HR</option><option value="behavioral">Behavioral</option><option value="coding">Coding</option>
        </select>
      </div>
      <div class="field"><label>Difficulty</label>
        <select id="ivDifficulty">
          <option value="mixed">Mixed</option><option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
        </select>
      </div>
      <div class="field"><label>Number of questions</label>
        <select id="ivCount"><option value="5">5</option><option value="10">10</option><option value="15">15</option></select>
      </div>
    </div>
    <button class="btn accent" id="startInterviewBtn">Start Interview</button>
  </div>
  `;
    }

    function renderInterviewRunner() {
        const iv = state.interview;
        const q = iv.questions[iv.index];
        const progress = iv.questions.map((_, i) => i < iv.index ? 'done' : (i === iv.index ? 'current' : '')).map(c => `<span class="${c}"></span>`).join("");
        return `
  <h1 class="view-title">Question ${iv.index+1} of ${iv.questions.length}</h1>
  <div class="q-progress">${progress}</div>
  <div class="panel">
    <p class="small muted" style="margin:0 0 8px;text-transform:capitalize;">${q.type} · ${q.difficulty}</p>
    <h3 style="margin:0 0 16px;">${q.q}</h3>
    <textarea id="ivAnswer" rows="6" placeholder="Type your answer..."></textarea>
    <div class="btn-row" style="margin-top:14px;">
      <button class="btn accent" id="submitAnswerBtn">Submit Answer</button>
      <button class="btn secondary" id="skipAnswerBtn">Skip</button>
    </div>
  </div>
  <div id="answerFeedback"></div>
  `;
    }

    function renderInterviewReport(r) {
        return `
  <h1 class="view-title">Interview Report</h1>
  <div class="panel"><div class="grid cols-2">
    <div>${ring(r.overall,120,"Overall score")}</div>
    <div>
      ${barRow("Technical Knowledge", r.cats.tech)}
      ${barRow("Communication", r.cats.clarity)}
      ${barRow("Confidence", r.cats.confidence)}
      ${barRow("Completeness", r.cats.completeness)}
    </div>
  </div></div>
  <div class="grid cols-2" style="margin-top:16px;">
    <div class="panel"><h3 style="margin-top:0;">Strengths</h3><ul style="margin:0;padding-left:18px;">${r.strengths.map(s=>`<li>${s}</li>`).join("")||'<li class="muted">Keep practicing to build strengths.</li>'}</ul></div>
    <div class="panel"><h3 style="margin-top:0;">Weaknesses</h3><ul style="margin:0;padding-left:18px;">${r.weaknesses.map(s=>`<li>${s}</li>`).join("")||'<li class="muted">No major weaknesses detected.</li>'}</ul></div>
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Topics to study</h3>
    <p class="small">${r.topicsToStudy.length? r.topicsToStudy.join(", ") : "You covered the core topics well — keep practicing timing and delivery."}</p>
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Interview readiness</h3>
    <p>${r.readinessMsg}</p>
  </div>
  <div class="btn-row" style="margin-top:16px;">
    <button class="btn accent" id="retakeInterview">Start another interview</button>
    <button class="btn secondary" data-nav="history">View interview history</button>
  </div>
  `;
    }

    /* ---------- Interview History ---------- */
    function viewHistory() {
        return `
  <h1 class="view-title">Interview History</h1>
  ${state.interviews.length? `
  <div class="panel"><table class="simple">
    <thead><tr><th>Date</th><th>Role</th><th>Type</th><th>Score</th><th>Difficulty</th></tr></thead>
    <tbody>${state.interviews.map((s,i)=>`<tr data-history="${i}"><td>${s.date}</td><td>${s.roleName}</td><td style="text-transform:capitalize;">${s.type}</td><td>${s.overall}%</td><td style="text-transform:capitalize;">${s.difficulty}</td></tr>`).join("")}</tbody>
  </table></div>
  <div class="panel" style="margin-top:16px;"><h3 style="margin-top:0;">Score over time</h3>
    ${state.interviews.map((s,i)=>barRow("Session "+(i+1), s.overall)).join("")}
  </div>
  ` : `<div class="empty-state">No interviews completed yet. <div style="margin-top:12px;"><button class="btn accent sm" data-nav="interview">Start your first mock interview</button></div></div>`}
  `;
    }

    /* ---------- Placement Readiness ---------- */
    function viewReadiness() {
        const pr = placementReadiness();
        const recs = [];
        if (pr.resumeScore < 60) recs.push("Improve your resume — add measurable achievements and more technical detail.");
        if (pr.skillsScore < 60) recs.push("Broaden your skill set — add more technologies relevant to your target role.");
        if (pr.projScore < 60) recs.push("Add more projects with clear outcomes to your resume.");
        if (pr.interviewScore < 60) recs.push("Practice more mock interviews to build confidence and coverage.");
        if (pr.profileScore < 80) recs.push("Complete your profile — fill in education, interests and career goal.");
        if (!recs.length) recs.push("You're in strong shape across the board — keep your interview practice consistent.");
        return `
  <h1 class="view-title">Placement Readiness</h1>
  <div class="panel">${ring(pr.overall,130,"Placement readiness")}</div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Breakdown</h3>
    ${barRow("Resume", pr.resumeScore)}
    ${barRow("Skills", pr.skillsScore)}
    ${barRow("Projects", pr.projScore)}
    ${barRow("Interview", pr.interviewScore)}
    ${barRow("Profile", pr.profileScore)}
  </div>
  <div class="panel" style="margin-top:16px;">
    <h3 style="margin-top:0;">Recommendations</h3>
    <ul style="margin:0;padding-left:18px;">${recs.map(r=>`<li>${r}</li>`).join("")}</ul>
  </div>
  `;
    }

    /* ---------- Profile ---------- */
    function viewProfile() {
        const u = state.user;
        return `
  <h1 class="view-title">Profile</h1>
  <p class="view-sub">This information powers your career matches, skill gap analysis and dashboard.</p>
  <div class="panel">
    <h3 style="margin-top:0;">Personal information</h3>
    <div class="grid cols-2">
      <div class="field"><label>Full name</label><input type="text" id="pName" value="${esc(u.name)}"></div>
      <div class="field"><label>Email</label><input type="email" id="pEmail" value="${esc(u.email)}"></div>
      <div class="field"><label>Phone</label><input type="tel" id="pPhone" value="${esc(u.phone)}"></div>
      <div class="field"><label>Location</label><input type="text" id="pLocation" value="${esc(u.location)}"></div>
    </div>
  </div>
  <div class="panel">
    <h3 style="margin-top:0;">Education</h3>
    <div class="grid cols-2">
      <div class="field"><label>Degree</label><input type="text" id="pDegree" value="${esc(u.education.degree)}"></div>
      <div class="field"><label>Branch / Specialization</label><input type="text" id="pBranch" value="${esc(u.education.branch)}"></div>
      <div class="field"><label>College / University</label><input type="text" id="pCollege" value="${esc(u.education.college)}"></div>
      <div class="field"><label>Graduation year</label><input type="text" id="pGradYear" value="${esc(u.education.gradYear)}"></div>
      <div class="field"><label>CGPA / Percentage</label><input type="text" id="pCgpa" value="${esc(u.education.cgpa)}"></div>
    </div>
  </div>
  <div class="panel">
    <h3 style="margin-top:0;">Skills</h3>
    <div style="margin-bottom:10px;">${u.skills.map((s,i)=>`<span class="tag solid">${esc(s)}<button data-remove-skill="${i}">✕</button></span>`).join("")}</div>
    <div class="field" style="max-width:340px;"><label>Add a skill</label>
      <input type="text" id="newSkillInput" list="skillOptions" placeholder="e.g. React">
      <datalist id="skillOptions">${SKILLS.map(s=>`<option value="${s}">`).join("")}</datalist>
    </div>
    <button class="btn secondary sm" id="addSkillBtn">Add skill</button>
  </div>
  <div class="panel">
    <h3 style="margin-top:0;">Interests</h3>
    <div style="margin-bottom:10px;">${u.interests.map((s,i)=>`<span class="tag">${esc(s)}<button data-remove-interest="${i}">✕</button></span>`).join("")}</div>
    <div class="field" style="max-width:340px;"><label>Add an interest</label><input type="text" id="newInterestInput" placeholder="e.g. Cloud Computing"></div>
    <button class="btn secondary sm" id="addInterestBtn">Add interest</button>
  </div>
  <div class="panel">
    <h3 style="margin-top:0;">Career goal</h3>
    <div class="field"><select id="pCareerGoal">
      <option value="">— Select a career goal —</option>
      ${CAREERS.map(c=>`<option value="${c.name}" ${u.careerGoal===c.name?'selected':''}>${c.name}</option>`).join("")}
    </select></div>
  </div>
  <button class="btn accent" id="saveProfileBtn">Save profile</button>
  `;
    }

    function renderAnswerFeedback(scored, q) {
        return `
  <div class="panel" style="margin-top:16px;">
    <div class="grid cols-2">
      <div>${ring(scored.overall, 100, "Answer score")}</div>
      <div>
        ${barRow("Technical", scored.techScore)}
        ${barRow("Communication", scored.clarity)}
        ${barRow("Confidence", scored.confidence)}
        ${barRow("Completeness", scored.completeness)}
      </div>
    </div>
    <div class="hr"></div>
    <p style="margin:0 0 6px;"><strong>What you did well:</strong> ${scored.matched.length? "You covered "+scored.matched.join(", ")+"." : "You attempted the question — keep building on core concepts."}</p>
    <p style="margin:0 0 6px;"><strong>What could improve:</strong> ${scored.missingKw.length? "Consider mentioning "+scored.missingKw.slice(0,4).join(", ")+"." : "Good coverage of the key concepts."}</p>
    <p style="margin:0;"><strong>Suggested topics to study:</strong> ${scored.missingKw.length? scored.missingKw.slice(0,4).join(", ") : "None — solid answer."}</p>
  </div>`;
    }

    /* app.js — main render loop, navigation, event listeners, initialisation */
    let lastViewKey = '';

    function render() {
        // Keep what the user has typed when the same screen is redrawn (theme, notifications, add skill...)
        const key = [state.authed, state.view, state.interview.active, state.interview.index].join('|');
        const drafts = {};
        if (key === lastViewKey) {
            document.querySelectorAll('#appRoot input[id]:not([type=file]), #appRoot textarea[id], #appRoot select[id]')
                .forEach(el => drafts[el.id] = el.value);
        }
        lastViewKey = key;
        draw();
        Object.entries(drafts).forEach(([id, v]) => {
            const el = document.getElementById(id);
            if (el) el.value = v;
        });
    }

    function draw() {
        document.body.setAttribute('data-theme', state.theme);
        const root = document.getElementById('appRoot') || document.body.appendChild(Object.assign(document.createElement('div'), {
            id: 'appRoot'
        }));
        if (!state.authed) {
            root.innerHTML = renderLanding();
            attachLandingEvents();
            return;
        }
        root.innerHTML = renderApp();
        attachAppEvents();
    }

    function attachLandingEvents() {
        const t1 = document.getElementById('themeToggleLanding');
        if (t1) t1.onclick = () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            render();
        };
        const gotoA = document.getElementById('gotoAuth');
        if (gotoA) gotoA.onclick = () => document.getElementById('authSection').scrollIntoView({
            behavior: 'smooth'
        });
        const hs = document.getElementById('heroStart');
        if (hs) hs.onclick = () => document.getElementById('authSection').scrollIntoView({
            behavior: 'smooth'
        });
        const he = document.getElementById('heroExplore');
        if (he) he.onclick = () => document.getElementById('features').scrollIntoView({
            behavior: 'smooth'
        });
        document.querySelectorAll('.tab-btn').forEach(b => b.onclick = () => {
            authTab = b.dataset.tab;
            render();
        });
        const subLogin = document.getElementById('submitLogin');
        if (subLogin) subLogin.onclick = async () => {
            const email = document.getElementById('loginEmail').value.trim();
            const pass = document.getElementById('loginPassword').value;
            if (!email || !pass) {
                document.getElementById('authError').textContent = 'Enter an email and password.';
                return;
            }
            const key = email.toLowerCase();
            const account = accounts[key];
            if (!account || account.hash !== await hashPassword(key, pass)) {
                document.getElementById('authError').textContent = account ? 'Wrong password.' : 'No account with this email. Register first.';
                return;
            }
            switchUser(key, account);
            state.authed = true;
            notify('Welcome back! Logged in successfully.');
            go('dashboard');
        };
        const subReg = document.getElementById('submitRegister');
        if (subReg) subReg.onclick = async () => {
            const name = document.getElementById('regName').value.trim();
            const email = document.getElementById('regEmail').value.trim();
            const pass = document.getElementById('regPassword').value;
            const conf = document.getElementById('regConfirm').value;
            const edu = document.getElementById('regEducation').value.trim();
            const gy = document.getElementById('regGradYear').value.trim();
            const err = document.getElementById('authError');
            if (!name || !email || !pass) {
                err.textContent = 'Please fill in name, email and password.';
                return;
            }
            if (pass.length < 6) {
                err.textContent = 'Password should be at least 6 characters.';
                return;
            }
            if (pass !== conf) {
                err.textContent = 'Passwords do not match.';
                return;
            }
            const key = email.toLowerCase();
            if (accounts[key]) {
                err.textContent = 'This email is already registered. Log in instead.';
                return;
            }
            accounts[key] = { name, degree: edu, gradYear: gy, hash: await hashPassword(key, pass) };
            saveAccounts();
            state.user.email = ''; // start the new account with a clean profile
            switchUser(key, accounts[key]);
            state.authed = true;
            notify('Account created — welcome to Waypoint!');
            go('profile');
        };
    }

    /* Accounts are kept in this browser only; passwords are stored as hashes. */
    const freshState = JSON.stringify(state);
    let accounts = {};
    try { accounts = JSON.parse(localStorage.getItem('waypoint_accounts')) || {}; } catch (e) {}
    function saveAccounts() {
        try { localStorage.setItem('waypoint_accounts', JSON.stringify(accounts)); } catch (e) {}
    }
    async function hashPassword(email, pass) {
        const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email + ':' + pass));
        return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
    }
    function switchUser(email, account) {
        if (state.user.email === email) return;
        const theme = state.theme;
        Object.assign(state, JSON.parse(freshState)); // never show another user's data
        interviewReport = null;
        state.theme = theme;
        state.user.name = account.name;
        state.user.email = email;
        state.user.education.degree = account.degree;
        state.user.education.gradYear = account.gradYear;
    }

    function attachAppEvents() {
        document.getElementById('hamburgerBtn')?.addEventListener('click', () => {
            state.navOpen = !state.navOpen;
            render();
        });
        document.getElementById('themeToggle')?.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            render();
        });
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            state.authed = false;
            state.view = 'landing';
            render();
            toast('Logged out.');
        });
        document.getElementById('notifBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            state.notifOpen = !state.notifOpen;
            render();
        });
        if (!window.__notifCloseWired) {
            window.__notifCloseWired = true;
            document.addEventListener('click', (e) => {
                if (state.notifOpen && !e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown')) {
                    state.notifOpen = false;
                    render();
                }
                // close the mobile drawer when tapping outside it (it covers the menu button)
                if (state.navOpen && !e.target.closest('#sidenav') && !e.target.closest('#hamburgerBtn')) {
                    state.navOpen = false;
                    render();
                }
            });
        }
        document.querySelectorAll('[data-nav]').forEach(a => a.addEventListener('click', e => {
            e.preventDefault();
            go(a.dataset.nav);
        }));
        attachViewEvents();
    }

    /* ============================= EVENT WIRING ============================= */
    function attachViewEvents() {
        // dashboard quick nav buttons reuse data-nav already handled globally above; extra ones:
        // (nav buttons are wired once in attachAppEvents; no duplicate binding needed here)

        // guidance / explorer set target
        document.querySelectorAll('[data-set-target]').forEach(el => el.addEventListener('click', e => {
            state.selectedCareerId = el.dataset.setTarget;
            explorerModalId = null;
            toast('Target career updated.');
            go('skillgap');
        }));
        document.querySelectorAll('[data-explore]').forEach(el => el.addEventListener('click', e => {
            state.selectedCareerId = el.dataset.explore;
            go('roadmap');
        }));

        // explorer filter/modal
        document.querySelectorAll('[data-filter]').forEach(el => el.addEventListener('click', () => {
            explorerFilter = el.dataset.filter;
            render();
        }));
        document.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => {
            explorerModalId = el.dataset.open;
            render();
        }));
        document.getElementById('closeModal')?.addEventListener('click', () => {
            explorerModalId = null;
            render();
        });
        document.getElementById('closeModal2')?.addEventListener('click', () => {
            explorerModalId = null;
            render();
        });
        document.getElementById('modalBackdrop')?.addEventListener('click', (e) => {
            if (e.target.id === 'modalBackdrop') {
                explorerModalId = null;
                render();
            }
        });

        // resume
        document.getElementById('resumeTargetSelect')?.addEventListener('change', e => {
            state.selectedCareerId = e.target.value;
            render();
        });
        document.getElementById('resumeTextArea')?.addEventListener('input', e => {
            state.resumeText = e.target.value;
        });
        document.getElementById('jdTextArea')?.addEventListener('input', e => {
            state.jdText = e.target.value;
        });
        document.getElementById('loadSampleResume')?.addEventListener('click', () => {
            document.getElementById('resumeTextArea').value = state.resumeText = SAMPLE_RESUME;
        });
        document.getElementById('chooseFileBtn')?.addEventListener('click', () => document.getElementById('resumeFileInput')?.click());
        document.getElementById('resumeFileInput')?.addEventListener('change', e => {
            const f = e.target.files[0];
            if (f) handleResumeFile(f);
            e.target.value = '';
        }); {
            const dz = document.getElementById('uploadDropzone');
            if (dz) {
                dz.addEventListener('dragover', e => {
                    e.preventDefault();
                    dz.classList.add('dragover');
                });
                dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
                dz.addEventListener('drop', e => {
                    e.preventDefault();
                    dz.classList.remove('dragover');
                    const f = e.dataTransfer.files[0];
                    if (f) handleResumeFile(f);
                });
            }
        }
        document.getElementById('analyzeResumeBtn')?.addEventListener('click', () => {
            const text = document.getElementById('resumeTextArea').value.trim();
            if (!text) {
                toast('Paste your resume text first.');
                return;
            }
            state.resumeText = text;
            const career = CAREERS.find(c => c.id === document.getElementById('resumeTargetSelect').value) || targetCareer();
            state.selectedCareerId = career.id;
            state.resumeAnalysis = analyzeResume(text, career);
            notify('Resume analysis completed.');
            render();
        });

        // job match
        document.getElementById('matchJdBtn')?.addEventListener('click', () => {
            const text = document.getElementById('jdTextArea').value.trim();
            if (!text) {
                toast('Paste a job description first.');
                return;
            }
            state.jdText = text;
            state.jdMatch = analyzeJD(allUserSkills(), text);
            render();
        });

        // skill gap change target
        document.getElementById('changeTargetLink')?.addEventListener('click', e => {
            e.preventDefault();
            go('explorer');
        });

        // roadmap toggle
        document.querySelectorAll('[data-roadmap-toggle]').forEach(el => el.addEventListener('click', () => {
            const key = el.dataset.roadmapToggle;
            const cur = state.roadmapProgress[key] || 'Not Started';
            const next = cur === 'Not Started' ? 'In Progress' : (cur === 'In Progress' ? 'Completed' : 'Not Started');
            state.roadmapProgress[key] = next;
            render();
        }));

        // interview setup
        document.getElementById('startInterviewBtn')?.addEventListener('click', () => {
            const role = document.getElementById('ivRole').value;
            const type = document.getElementById('ivType').value;
            const difficulty = document.getElementById('ivDifficulty').value;
            const count = parseInt(document.getElementById('ivCount').value, 10);
            const questions = pickQuestions(role, type, difficulty, count);
            if (!questions.length) {
                toast('No questions of this type for this role. Choose another type or Mixed.');
                return;
            }
            if (questions.length < count) toast(`Only ${questions.length} unique questions match, so the session is shorter.`);
            state.interview = {
                active: true,
                questions,
                index: 0,
                answers: [],
                config: {
                    role,
                    type,
                    difficulty
                }
            };
            interviewReport = null;
            render();
        });
        document.getElementById('submitAnswerBtn')?.addEventListener('click', () => {
            const val = document.getElementById('ivAnswer').value.trim();
            const iv = state.interview;
            const q = iv.questions[iv.index];
            if (iv.answers[iv.index]) return;
            const scored = scoreAnswer(q, val || "");
            iv.answers.push({
                q,
                answer: val,
                scored
            });
            document.getElementById('answerFeedback').innerHTML = renderAnswerFeedback(scored, q);
            document.getElementById('submitAnswerBtn').disabled = true;
            document.getElementById('skipAnswerBtn').textContent = 'Next Question →';
        });
        document.getElementById('skipAnswerBtn')?.addEventListener('click', () => {
            const iv = state.interview;
            if (iv.answers.length <= iv.index) { // wasn't answered yet, treat as skip
                const q = iv.questions[iv.index];
                iv.answers.push({
                    q,
                    answer: "",
                    scored: scoreAnswer(q, "")
                });
            }
            iv.index++;
            iv.draft = '';
            if (iv.index >= iv.questions.length) {
                interviewReport = buildFinalReport(iv);
                iv.active = false;
            }
            render();
        });

        // restore the current question after a redraw or navigating back
        const box = document.getElementById('ivAnswer');
        if (box) {
            const iv = state.interview,
                done = iv.answers[iv.index];
            box.value = done ? done.answer : (iv.draft || '');
            box.addEventListener('input', () => {
                iv.draft = box.value;
            });
            if (done) {
                document.getElementById('answerFeedback').innerHTML = renderAnswerFeedback(done.scored, done.q);
                document.getElementById('submitAnswerBtn').disabled = true;
                document.getElementById('skipAnswerBtn').textContent = 'Next Question →';
            }
        }

        // interview report actions
        document.getElementById('retakeInterview')?.addEventListener('click', () => {
            interviewReport = null;
            state.interview = {
                active: false,
                questions: [],
                index: 0,
                answers: [],
                config: null
            };
            render();
        });

        // history
        document.querySelectorAll('[data-history]').forEach(row => row.addEventListener('click', () => {
            const s = state.interviews[parseInt(row.dataset.history, 10)];
            interviewReport = s.report;
            state.interview.active = false;
            go('interview');
        }));

        // profile
        document.getElementById('addSkillBtn')?.addEventListener('click', () => {
            const input = document.getElementById('newSkillInput');
            const v = input.value.trim();
            if (v && !state.user.skills.map(s => s.toLowerCase()).includes(v.toLowerCase())) {
                state.user.skills.push(v);
                input.value = '';
                render();
            }
        });
        document.getElementById('addInterestBtn')?.addEventListener('click', () => {
            const input = document.getElementById('newInterestInput');
            const v = input.value.trim();
            if (v && !state.user.interests.includes(v)) {
                state.user.interests.push(v);
                input.value = '';
                render();
            }
        });
        document.querySelectorAll('[data-remove-skill]').forEach(el => el.addEventListener('click', () => {
            state.user.skills.splice(parseInt(el.dataset.removeSkill, 10), 1);
            render();
        }));
        document.querySelectorAll('[data-remove-interest]').forEach(el => el.addEventListener('click', () => {
            state.user.interests.splice(parseInt(el.dataset.removeInterest, 10), 1);
            render();
        }));
        document.getElementById('saveProfileBtn')?.addEventListener('click', () => {
            const u = state.user;
            u.name = val('pName');
            u.email = val('pEmail');
            u.phone = val('pPhone');
            u.location = val('pLocation');
            u.education.degree = val('pDegree');
            u.education.branch = val('pBranch');
            u.education.college = val('pCollege');
            u.education.gradYear = val('pGradYear');
            u.education.cgpa = val('pCgpa');
            u.careerGoal = val('pCareerGoal');
            if (u.careerGoal) {
                const c = CAREERS.find(c => c.name === u.careerGoal);
                if (c) state.selectedCareerId = c.id;
            }
            if (profileCompleteness() >= 80) notify('Profile completed!');
            toast('Profile saved.');
            render();
        });
    }

    function val(id) {
        const el = document.getElementById(id);
        return el ? el.value.trim() : "";
    }

    /* ============================= INIT ============================= */
    // works whether the script is linked in <head> or at the end of <body>
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
    else render();

})();
