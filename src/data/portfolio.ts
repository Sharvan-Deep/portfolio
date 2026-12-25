export type SocialPlatform = "github" | "linkedin" | "leetcode" | "hackerrank";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle?: string;
  /**
   * Add your verified profile URL here.
   * When left empty (""), the UI renders a non-clickable placeholder badge
   * so no broken or fabricated links are ever shipped.
   */
  url: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type: "github" | "demo" | "paper" | "space";
}

export type ProjectTier = "flagship" | "featured" | "secondary" | "lab";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  organization?: string;
  tier: ProjectTier;
  status: "Finalist" | "Completed" | "Ongoing" | "Prototype" | "Hackathon Build";
  year: string;
  category: string;
  summary: string;
  problem: string;
  whatIBuilt: string;
  engineeringDecisions: string[];
  implementationHighlights: string[];
  techStack: string[];
  metricsLabel?: string;
  visualType:
    | "barabari-escalation"
    | "bhumi-tool-calling"
    | "rag-citations"
    | "roadguardian-voice"
    | "skill-tracking"
    | "career-assessment"
    | "openenv-routing"
    | "gesture-3d";
  /**
   * Only populate verified URLs. Missing URLs are intentionally left empty
   * so the portfolio never shows broken or fabricated repository links.
   */
  links: ProjectLink[];
  /**
   * Indicates the resume listed a GitHub link label whose URL was not embedded
   * in the plain-text export — fill it in under `links` above.
   */
  pendingGithubFromResume?: boolean;
}

export interface SkillGroup {
  index: string;
  category: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  badge: string;
  title: string;
  organization: string;
  year: string;
  featured?: boolean;
  summary: string;
  highlights: string[];
  pendingGithubFromResume?: boolean;
  githubUrl?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  scoreLabel?: string;
  scoreValue?: string;
  coursework?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  note?: string;
  /** Add verified credential URL if available; otherwise leave empty. */
  credentialUrl?: string;
}

export const RESUME_FILENAME = "SharvandeepCV.pdf";

function normalizeSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return "https://sharvandeep.dev";
  if (/^https?:\/\//i.test(value)) return value.replace(/\/+$/, "");
  return `https://${value.replace(/\/+$/, "")}`;
}

export const portfolio = {
  /**
   * Update SITE_URL (or set NEXT_PUBLIC_SITE_URL in Vercel) after deploying.
   */
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),

  identity: {
    name: "Sharvandeep Bhardwaj Kancharana",
    firstName: "Sharvandeep",
    monogram: "SBK",
    role: "Full-Stack Developer | AI Engineer | Computer Science Undergraduate",
    headline: "Engineering intelligent products, from backend systems to AI experiences.",
    supportingStatement:
      "I'm Sharvandeep — a computer science undergraduate building full-stack applications, AI-powered workflows, and practical developer-focused systems.",
    positioningStatement:
      "I build full-stack products and integrate practical AI systems into them — from tool-calling assistants and RAG pipelines to voice-enabled applications.",
    availability: "Seeking software engineering & AI/ML internships",
    location: "Srikakulam, Andhra Pradesh, India",
    university: "KL University, Vijayawada",
    degreeShort: "B.Tech CSE · Class of 2028",
    cgpa: "9.5 / 10",
  },

  contact: {
    email: "2400032427csehte@gmail.com",
    /**
     * Phone number is intentionally hidden publicly by default for privacy.
     * Set `showPhone: true` if you want it rendered on the contact section.
     */
    phone: "+91 8179461298",
    showPhone: false,
    headline: "Have an interesting problem to solve?",
    supporting:
      "I'm always interested in building useful software, exploring engineering challenges, and connecting with people working on meaningful technology.",
  },

  /**
   * TODO: Replace empty `url` strings below with your exact verified profile URLs.
   * The attached resumes displayed platform labels (LinkedIn, GitHub, LeetCode, HackerRank)
   * without embedded URLs, so none were fabricated.
   */
  socials: [
    { id: "github", label: "GitHub", url: "" },
    { id: "linkedin", label: "LinkedIn", url: "" },
    { id: "leetcode", label: "LeetCode", url: "" },
    { id: "hackerrank", label: "HackerRank", url: "" },
  ] as SocialLink[],

  resume: {
    filename: RESUME_FILENAME,
    publicPath: `/${RESUME_FILENAME}`,
    viewPath: "/resume",
  },

  about: {
    eyebrow: "01 / Profile",
    heading: "Full-stack engineering grounded in systems, paired with practical AI.",
    paragraphs: [
      "I am a Computer Science undergraduate at KL University (expected 2028, CGPA 9.5/10) who builds complete web platforms and integrates useful AI systems directly into their workflows — across MERN, Django REST Framework, Spring Boot, and FastAPI.",
      "Rather than stopping at isolated API demos, I focus on how intelligent behavior fits inside real software: direct answer retrieval before invoking a model, tool registries that let an LLM execute multi-step platform actions, citation-grounded RAG pipelines, and on-device speech recognition with deterministic fallback.",
      "As a JPMC Code for Good 2026 Finalist, I built an AI student-support assistant with automated mentor escalation for The Barabari Collective. Outside hackathons, I explore backend architecture, reinforcement-learning evaluation environments, and computer vision prototypes.",
    ],
    principles: [
      {
        index: "01",
        title: "Full-Stack Architecture",
        detail:
          "Layered REST APIs, relational SQL and MongoDB schemas, JWT auth, role-based workflows, and responsive React interfaces.",
      },
      {
        index: "02",
        title: "Practical AI Integration",
        detail:
          "Tool-calling registries, retrieval-first caching, page-aware RAG with citations, and local LLM execution via Ollama.",
      },
      {
        index: "03",
        title: "Systems Reliability",
        detail:
          "Deterministic grading, weighted offline triggers, fallback pipelines (Whisper to Vosk), and containerized deployment.",
      },
    ],
  },

  /**
   * Projects merged strictly from both attached resumes (SWE & AI/ML versions).
   * Zero fabricated metrics, users, or URLs.
   */
  projects: [
    {
      id: "ai-student-support-assistant",
      index: "01",
      title: "AI Student Support Assistant",
      shortTitle: "Barabari Support Assistant",
      subtitle: "Mentor-digitization AI workflow with retrieval & automated escalation",
      organization: "The Barabari Collective · JPMC Code for Good 2026",
      tier: "flagship",
      status: "Finalist",
      year: "2026",
      category: "AI Workflow · Full-Stack",
      summary:
        "Built an AI student-support assistant for The Barabari Collective's mentor-digitization platform to reduce repeated student dependence on mentors — designed around real project progression rather than a plain chatbot.",
      problem:
        "Mentors on the NGO's platform repeatedly answered the same foundational questions while students waited for help to move their projects forward. A generic chatbot risked giving ungrounded answers without connecting students cleanly back to a human mentor when needed.",
      whatIBuilt:
        "An AI-powered support workflow that first retrieves stored answers for repeated queries to keep responses fast, and automatically orchestrates mentor escalation whenever a question requires human intervention.",
      engineeringDecisions: [
        "Placed direct retrieval of stored answers ahead of generative responses so repeated questions return fast and consistent guidance without unnecessary friction.",
        "Designed escalation as a structured handoff: instead of asking the student to restate everything, the assistant synthesizes the student–bot conversation into a ready-to-send mentor draft.",
        "Framed the experience specifically around helping students progress on their projects rather than acting as an open-ended general chatbot.",
      ],
      implementationHighlights: [
        "Direct retrieval pipeline for stored answers on recurring student queries.",
        "Automated escalation trigger when a query exceeds automated resolution and requires a mentor.",
        "Context-aware message drafting built directly from the student–bot conversation history.",
        "Structured summary capturing what the student has already attempted and covered before escalation.",
      ],
      techStack: [
        "AI Assistant Workflow",
        "Answer Retrieval",
        "Automated Escalation",
        "Conversation Summarization",
      ],
      metricsLabel: "JPMC Code for Good 2026 Finalist",
      visualType: "barabari-escalation",
      links: [],
    },
    {
      id: "bhumi-ngo-platform",
      index: "02",
      title: "Bhumi NGO: Fundraising & Volunteer Platform",
      shortTitle: "Bhumi NGO Platform",
      subtitle: "MERN platform with a multi-tool AI assistant that executes platform actions",
      organization: "Code for Good Practice Project",
      tier: "featured",
      status: "Completed",
      year: "2026",
      category: "MERN · Tool-Calling Agents",
      summary:
        "A full-stack fundraising, fund-utilization, events, and volunteer-management platform paired with a Gemini/Gemma chat assistant that executes real platform operations through a Node.js tool registry.",
      problem:
        "NGO operations span disconnected workflows — donations, fund-utilization tracking, event scheduling, volunteer onboarding, and student progress updates — creating heavy administrative overhead across multiple dashboards.",
      whatIBuilt:
        "A complete MERN web platform with JWT authentication, admin APIs, invitation emails via Nodemailer, and an integrated AI assistant capable of selecting and combining multiple platform tools inside a single request.",
      engineeringDecisions: [
        "Separated tool definitions from model prompting via a dedicated Node.js tool registry and executor, keeping LLM outputs strictly bounded to explicit backend operations.",
        "Enabled multi-tool composition so the model can pick and combine several tools in a single user turn when a task spans multiple records.",
        "Deployed the frontend on Vercel and validated the tool-calling workflows thoroughly against mock student data.",
      ],
      implementationHighlights: [
        "Donations, fundraising campaigns, and fund-utilization tracking with events and public feedback.",
        "Volunteer management workflow with automated invitation emails via Nodemailer.",
        "JWT authentication protecting admin APIs and the administrative dashboard.",
        "Tool-calling assistant powered by Gemini/Gemma (@google/genai) executing event creation, student profile, attendance, progress, and goal updates.",
      ],
      techStack: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "JWT",
        "Nodemailer",
        "Gemini / Gemma",
        "@google/genai",
        "Vercel",
      ],
      metricsLabel: "Node.js Tool Registry & Executor",
      visualType: "bhumi-tool-calling",
      links: [],
    },
    {
      id: "ai-research-paper-assistant",
      index: "03",
      title: "AI Research Paper Assistant (RAG)",
      shortTitle: "Research Paper RAG",
      subtitle: "Citation-grounded multi-PDF Q&A with local LLM inference",
      tier: "secondary",
      status: "Prototype",
      year: "2026",
      category: "RAG · Local LLM",
      summary:
        "A document-grounded research assistant that indexes multiple PDFs with page-aware chunking, MiniLM embeddings, and FAISS, answering via a local Ollama model with paper and page citations.",
      problem:
        "Reading across multiple dense research PDFs makes it slow to cross-reference claims, and ungrounded LLM answers risk hallucinating citations or mixing up findings between papers.",
      whatIBuilt:
        "A local-first RAG prototype in Streamlit that parses PDFs with page metadata preserved, retrieves top-k relevant chunks via FAISS, generates cited answers using Qwen2 0.5B on Ollama, and includes summarization plus a concept knowledge map.",
      engineeringDecisions: [
        "Used page-aware chunking so every vector in FAISS retains its source paper and page number for verifiable citations.",
        "Ran inference locally with Ollama and Qwen2 0.5B paired with lightweight MiniLM Sentence-Transformers embeddings to keep the prototype self-contained.",
        "Added summarization and a concept knowledge map to help users navigate themes across multiple papers beyond one-off Q&A.",
      ],
      implementationHighlights: [
        "Page-aware document chunking preserving paper title and page metadata.",
        "MiniLM embeddings (Sentence-Transformers) indexed with FAISS across multiple papers.",
        "Top-k retrieval feeding a local LLM (Ollama, Qwen2 0.5B) that cites source paper and page.",
        "Interactive Streamlit interface with paper summarization and a concept knowledge map.",
      ],
      techStack: [
        "Python",
        "LangChain",
        "FAISS",
        "Sentence-Transformers",
        "Ollama",
        "Qwen2 0.5B",
        "Streamlit",
      ],
      metricsLabel: "Paper + Page Citations · Local LLM",
      visualType: "rag-citations",
      pendingGithubFromResume: true,
      links: [],
    },
    {
      id: "roadguardian-ai",
      index: "04",
      title: "RoadGuardian AI: Voice-Activated Emergency Assistant",
      shortTitle: "RoadGuardian AI",
      subtitle: "Android always-on offline speech detection & SOS escalation",
      tier: "secondary",
      status: "Ongoing",
      year: "2026",
      category: "Android · Offline Speech",
      summary:
        "An ongoing Android safety application exploring always-on offline speech recognition (whisper.cpp with Vosk fallback) and a weighted emergency-phrase detector triggering an SOS countdown, SMS, and live-location link.",
      problem:
        "Emergency assistance cannot depend solely on active cellular data or unlocking a screen to tap buttons — especially during roadside or high-stress incidents.",
      whatIBuilt:
        "An in-progress Kotlin Android prototype pairing on-device C++ (whisper.cpp) speech recognition with a Vosk fallback engine, weighted phrase severity detection (LOW / MEDIUM / HIGH), and an optional FastAPI + Ollama backend.",
      engineeringDecisions: [
        "Prioritized offline on-device recognition with whisper.cpp and a Vosk fallback path so core phrase monitoring does not depend on cloud connectivity.",
        "Modeled phrase scoring with weighted LOW / MEDIUM / HIGH severity levels to separate benign speech from urgent SOS triggers before starting the countdown.",
        "Kept the FastAPI + Ollama backend optional and Docker-packaged so core alerting remains decoupled from server availability.",
      ],
      implementationHighlights: [
        "Ongoing development: Kotlin Android app with always-on monitoring architecture.",
        "Dual offline speech-recognition pipeline: C++ (whisper.cpp) with Vosk fallback.",
        "Weighted emergency-phrase detector classifying LOW, MEDIUM, and HIGH severity.",
        "SOS countdown flow designed to dispatch SMS alerts with a live-location link.",
        "Optional FastAPI and Ollama backend containerized with Docker.",
      ],
      techStack: [
        "Kotlin",
        "Android",
        "C++ (whisper.cpp)",
        "Vosk",
        "FastAPI",
        "Ollama",
        "Docker",
      ],
      metricsLabel: "Ongoing Build · Offline Fallback",
      visualType: "roadguardian-voice",
      pendingGithubFromResume: true,
      links: [],
    },
    {
      id: "skill-tracking-platform",
      index: "05",
      title: "Skill Tracking Platform",
      shortTitle: "Skill Tracking Platform",
      subtitle: "Role-based certification verification & expiry-alert system",
      tier: "secondary",
      status: "Completed",
      year: "2025",
      category: "Django · React · SQL",
      summary:
        "A role-based certification management platform serving students, faculty, and administrators with a React dashboard and relational SQL schema covering 100+ user records.",
      problem:
        "Tracking student certifications across departments manually leads to scattered files, unverified submissions, inconsistent scoring, and missed renewal deadlines.",
      whatIBuilt:
        "A Django REST Framework backend with a normalized relational SQL schema connected to a React dashboard supporting uploads, verification queues, scoring, and expiry alerts for students, faculty, and administrators.",
      engineeringDecisions: [
        "Enforced strict role-based separation across students, faculty, and administrators so verification and scoring remain controlled workflows.",
        "Designed a relational SQL schema to keep certification metadata, verification state, scores, and expiry dates queryable across 100+ user records.",
      ],
      implementationHighlights: [
        "Role-based workflows for students, faculty, and administrators.",
        "Certification upload, verification, scoring, and expiry alert lifecycle.",
        "React.js dashboard backed by Django REST Framework APIs.",
        "Relational SQL schema covering 100+ user records.",
      ],
      techStack: ["Django REST Framework", "React.js", "SQL", "REST APIs"],
      metricsLabel: "100+ User Records",
      visualType: "skill-tracking",
      links: [],
    },
    {
      id: "career-assessment-platform",
      index: "06",
      title: "Career Assessment Platform",
      shortTitle: "Career Assessment API",
      subtitle: "Layered Spring Boot REST APIs for assessments & analysis",
      tier: "secondary",
      status: "Completed",
      year: "2025",
      category: "Java · Spring Boot",
      summary:
        "Structured Spring Boot REST APIs powering career assessments, certification tracking, and performance analysis using clean controller–service–repository architecture and role-based workflows.",
      problem:
        "Career readiness tracking requires reliable backend separation between assessment rules, user roles, certification records, and performance reporting so features can evolve without tangling business logic.",
      whatIBuilt:
        "A Java and Spring Boot backend organized cleanly into controller, service, and repository layers to handle career assessments, certification records, and role-based performance analysis.",
      engineeringDecisions: [
        "Applied classic controller–service–repository layering to isolate HTTP contracts, domain logic, and persistence cleanly.",
        "Built role-based workflows directly into the API design to support different access patterns across assessments and tracking.",
      ],
      implementationHighlights: [
        "REST API endpoints for career assessments and certification tracking.",
        "Performance analysis endpoints structured around role-based workflows.",
        "Clean controller–service–repository backend layering in Spring Boot.",
      ],
      techStack: ["Java", "Spring Boot", "REST APIs"],
      metricsLabel: "Controller–Service–Repository",
      visualType: "career-assessment",
      pendingGithubFromResume: true,
      links: [],
    },
  ] as ProjectItem[],

  /**
   * Additional engineering builds highlighted on the resumes (OpenEnv Meta Hackathon
   * and Gesture-Controlled 3D Interaction System).
   */
  additionalWork: [
    {
      id: "openenv-ticket-routing",
      index: "LAB 01",
      title: "OpenEnv Meta Hackathon: Ticket Routing Environment",
      shortTitle: "OpenEnv Ticket Router",
      subtitle: "Agent evaluation environment with deterministic grader",
      organization: "OpenEnv Meta Hackathon 2026",
      tier: "lab",
      status: "Hackathon Build",
      year: "2026",
      category: "Agent Evals · FastAPI",
      summary:
        "Built an OpenEnv environment where an agent routes support tickets (department, priority, escalation) across three difficulty levels, served via FastAPI reset/step/state endpoints with Pydantic models and a deterministic grader.",
      problem:
        "Evaluating AI ticket-routing agents requires reproducible state transitions and unambiguous scoring rather than subjective manual checks.",
      whatIBuilt:
        "A containerized OpenEnv environment with typed Pydantic schemas, FastAPI reset/step/state lifecycle endpoints, a baseline agent, and a weighted deterministic grader deployed on Hugging Face Spaces.",
      engineeringDecisions: [
        "Structured scoring deterministically (0.4 department, 0.3 priority, 0.3 escalation) to make agent comparisons exact and reproducible.",
        "Separated scenarios into three difficulty levels and included a baseline agent to benchmark environment behavior end to end.",
      ],
      implementationHighlights: [
        "FastAPI reset/step/state endpoints validated with Pydantic models.",
        "Three difficulty levels covering department, priority, and escalation decisions.",
        "Deterministic grader weights: 0.4 department, 0.3 priority, 0.3 escalation.",
        "Dockerized deployment hosted on Hugging Face Spaces.",
      ],
      techStack: ["FastAPI", "Pydantic", "Python", "Docker", "Hugging Face Spaces"],
      metricsLabel: "Grader: 0.4 / 0.3 / 0.3",
      visualType: "openenv-routing",
      pendingGithubFromResume: true,
      links: [],
    },
    {
      id: "gesture-controlled-3d",
      index: "LAB 02",
      title: "Gesture-Controlled 3D Interaction System",
      shortTitle: "Gesture 3D System",
      subtitle: "Real-time hand tracking driving four OpenGL modes",
      tier: "lab",
      status: "Prototype",
      year: "2025",
      category: "Computer Vision · 3D",
      summary:
        "Computer vision prototype using MediaPipe hand tracking and gesture classification to control four real-time 3D modes — draw, particles, objects, and camera — rendered with PyOpenGL.",
      problem:
        "Exploring touchless interaction requires translating noisy webcam landmark streams into discrete, predictable controls across distinct 3D manipulation states.",
      whatIBuilt:
        "A Python desktop prototype pairing OpenCV capture and MediaPipe hand landmarks with a gesture classifier that switches smoothly between four PyOpenGL rendering modes.",
      engineeringDecisions: [
        "Grouped interactions into four explicit modes (draw, particles, objects, camera) so identical hand poses map predictably within context.",
      ],
      implementationHighlights: [
        "Real-time hand tracking pipeline with OpenCV and MediaPipe.",
        "Gesture classification controlling four 3D modes: draw, particles, objects, and camera.",
        "Interactive 3D rendering powered by PyOpenGL.",
      ],
      techStack: ["Python", "OpenCV", "MediaPipe", "PyOpenGL"],
      metricsLabel: "4 Real-Time 3D Modes",
      visualType: "gesture-3d",
      pendingGithubFromResume: true,
      links: [],
    },
  ] as ProjectItem[],

  skillGroups: [
    {
      index: "01",
      category: "Programming Languages",
      description: "Core languages across backend services, scripting, Android, and querying.",
      items: ["Java", "Python", "JavaScript", "Kotlin", "C", "SQL"],
    },
    {
      index: "02",
      category: "Full-Stack & Backend",
      description: "Web interfaces, layered REST APIs, authentication, and data persistence.",
      items: [
        "React.js",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "Django REST Framework",
        "REST APIs",
        "JWT",
        "MongoDB",
      ],
    },
    {
      index: "03",
      category: "AI / LLM Systems",
      description: "Applied GenAI, retrieval pipelines, on-device speech, and computer vision.",
      items: [
        "Tool-calling agents",
        "RAG",
        "FAISS",
        "LangChain",
        "Ollama",
        "AWS Bedrock",
        "Whisper",
        "OpenCV",
        "MediaPipe",
      ],
    },
    {
      index: "04",
      category: "Tools & Platforms",
      description: "Shipping, containerization, typed API tooling, and model hosting.",
      items: ["Git", "Docker", "Vercel", "Hugging Face Spaces"],
    },
  ] as SkillGroup[],

  achievements: [
    {
      id: "jpmc-cfg-2026",
      badge: "National Hackathon · Finalist",
      title: "JPMC Code for Good 2026 — Finalist",
      organization: "The Barabari Collective · JPMorgan Chase & Co.",
      year: "2026",
      featured: true,
      summary:
        "Selected as a Finalist at JPMC Code for Good 2026 for building an AI student-support assistant with automated mentor escalation for The Barabari Collective's mentor-digitization platform.",
      highlights: [
        "Direct retrieval of stored answers for repeated student questions to keep responses fast.",
        "Automated escalation drafting a mentor-ready message summarizing what the student already covered.",
      ],
    },
    {
      id: "openenv-meta-2026",
      badge: "Hackathon Build",
      title: "OpenEnv Meta Hackathon — Ticket Routing Environment",
      organization: "OpenEnv Meta Hackathon",
      year: "2026",
      featured: false,
      summary:
        "Built a ticket-routing environment for evaluating agents across three difficulty levels (department, priority, escalation) with FastAPI reset/step/state endpoints, Pydantic models, and a deterministic grader.",
      highlights: [
        "Deterministic grader weights: 0.4 department, 0.3 priority, 0.3 escalation, paired with a baseline agent.",
        "Packaged with Docker and deployed on Hugging Face Spaces.",
      ],
      pendingGithubFromResume: true,
    },
  ] as AchievementItem[],

  openSource: {
    summary: "Contributed pull requests to open-source repositories:",
    repositories: [
      {
        name: "web-platform-tests",
        note: "Pull request contribution",
        url: "https://github.com/web-platform-tests/wpt",
      },
      {
        name: "first-contributions",
        note: "Pull request contribution",
        url: "https://github.com/firstcontributions/first-contributions",
      },
    ],
  },

  education: [
    {
      institution: "KL University",
      location: "Vijayawada, India",
      degree: "B.Tech in Computer Science and Engineering",
      period: "Expected 2028",
      scoreLabel: "CGPA",
      scoreValue: "9.5 / 10",
      coursework: [
        "Data Structures",
        "Algorithms",
        "DBMS",
        "Operating Systems",
        "OOP",
        "AI",
        "Machine Learning",
      ],
    },
    {
      institution: "Sri Chaitanya Junior College",
      location: "Visakhapatnam, India",
      degree: "Intermediate Education (MPC)",
      period: "2022 – 2024",
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
    },
    {
      title: "Machine Learning",
      issuer: "NPTEL · IIT Madras",
    },
    {
      title: "GitHub Copilot",
      issuer: "Microsoft",
    },
  ] as CertificationItem[],

  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],
};
