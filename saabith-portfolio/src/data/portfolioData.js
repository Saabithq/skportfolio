export const PROFILE = {
  name: "Saabith K",
  monogram: "SK",
  roleHeadline: "System Engineer · Aspiring DevOps & AI Engineer",
  valueProp:
    "I keep enterprise systems running by day — and build AI and cloud automation by night.",
  location: "Kochi, Kerala, India",
  relocationText: "Kochi, Kerala — open to relocate worldwide",
  availability: "Open to work · 30-day notice",
  noticePeriod: "30 days",
  shifts: "Rotational shifts acceptable",
  email: "saabithrr@gmail.com",
  linkedin: "https://linkedin.com/in/saabithk",
  linkedinLabel: "linkedin.com/in/saabithk",
  github: "https://github.com/Saabithq",
  githubLabel: "github.com/Saabithq",
  cvPath: `${process.env.PUBLIC_URL || ""}/Saabith_K_CV.pdf`,
  portrait: `${process.env.PUBLIC_URL || ""}/images/12.jpg`,
};

export const ROTATING_ROLES = [
  "System Engineer",
  "Aspiring DevOps Engineer",
  "Python & GenAI Developer",
  "Linux & Cloud Enthusiast",
];

export const HERO_STATS = [
  { value: 3, suffix: "+", label: "Years IT Experience" },
  { value: 50, suffix: "+", label: "Incidents / Week Resolved" },
  { value: 900, suffix: "+", label: "Students Taught" },
  { value: 1, suffix: "", label: "Research Paper Accepted" },
];

export const MARQUEE_ITEMS = [
  "Windows Server",
  "Linux Administration",
  "Active Directory",
  "Group Policy",
  "SCCM",
  "SentinelOne",
  "VMware",
  "Citrix",
  "Amazon WorkSpaces",
  "ServiceNow",
  "AWS",
  "Terraform",
  "Ansible",
  "Docker",
  "Kubernetes",
  "Jenkins",
  "GitLab CI/CD",
  "GitHub Actions",
  "Prometheus",
  "Grafana",
  "Python",
  "Bash",
  "Flask",
  "Streamlit",
  "RAG",
  "FAISS",
  "ChromaDB",
  "Gemini API",
  "LLaMA / Ollama",
];

export const WHOAMI_LINES = [
  { key: "user", value: "saabith_k" },
  { key: "role", value: "System Engineer @ Sutherland Global" },
  { key: "track", value: "Enterprise Systems -> DevOps / AI Engineering" },
  { key: "location", value: "Kochi, Kerala, IN (open to relocate worldwide)" },
  { key: "availability", value: "open_to_work | notice: 30_days" },
  { key: "shifts", value: "rotational_shifts: acceptable" },
  { key: "education", value: "BCA (2021) | MCA final semester (pursuing, IGNOU)" },
  { key: "research", value: "AIET 2026 Zagreb — paper accepted (not yet published)" },
  { key: "honesty_flag", value: "true // no fake claims, only real work" },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "IGNOU (Indira Gandhi National Open University)",
    period: "Final Semester — Pursuing",
    status: "In Progress",
    note: "Not yet completed; focused on applied computing, software engineering, and RAG-based research project.",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "University of Calicut",
    period: "2021",
    status: "Completed",
    note: "Foundations in programming, operating systems, databases, and computer networks.",
  },
];

export const SKILL_GROUPS = [
  {
    id: "systems",
    title: "Systems & Support",
    badge: "Production",
    badgeTone: "teal",
    description:
      "Daily hands-on enterprise administration, endpoint security, virtualization, networking, and ITSM incident resolution.",
    iconKey: "server",
    items: [
      { name: "Windows / Linux Administration", level: 92 },
      { name: "Active Directory & Group Policy", level: 90 },
      { name: "SCCM & Patching", level: 88 },
      { name: "ServiceNow / ITSM", level: 90 },
      { name: "Networking (TCP/IP, DNS, DHCP, VPN, VLAN)", level: 85 },
      { name: "VMware, Citrix & Amazon WorkSpaces", level: 82 },
    ],
    pills: ["SentinelOne", "Backup & DR", "Endpoint Security", "SLA Resolution"],
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    badge: "Internship / Projects",
    badgeTone: "violet",
    description:
      "Infrastructure as Code, containerization, CI/CD pipelines, and observability built through internship, training, and self-driven labs.",
    iconKey: "cloud",
    items: [
      { name: "AWS (EC2, S3, IAM, VPC, Lambda, CloudWatch)", level: 74 },
      { name: "Docker & Kubernetes", level: 72 },
      { name: "Terraform & Ansible", level: 70 },
      { name: "GitHub Actions, Jenkins & GitLab CI/CD", level: 72 },
      { name: "Prometheus & Grafana", level: 68 },
    ],
    pills: ["IaC", "CI/CD Pipelines", "Monitoring", "Containerization"],
  },
  {
    id: "programming",
    title: "Programming",
    badge: "Core & Applied",
    badgeTone: "sky",
    description:
      "Scripting, automation, backend APIs, and rapid web interfaces for system utilities and AI prototypes.",
    iconKey: "code",
    items: [
      { name: "Python", level: 86 },
      { name: "Bash / Shell Scripting", level: 82 },
      { name: "Flask, Streamlit & REST APIs", level: 82 },
      { name: "SQL / MySQL", level: 78 },
      { name: "C / C++ & JavaScript", level: 74 },
    ],
    pills: ["Automation", "Unit Testing", "Error Handling", "Git"],
  },
  {
    id: "genai",
    title: "GenAI & RAG",
    badge: "Projects / Coursework",
    badgeTone: "fuchsia",
    description:
      "Practical retrieval-augmented generation workflows focused on grounding, citations, vector search, and deterministic refusal.",
    iconKey: "sparkles",
    items: [
      { name: "RAG Architecture & Prompt Engineering", level: 80 },
      { name: "Embeddings, FAISS & ChromaDB", level: 78 },
      { name: "Gemini API & LLaMA / Ollama", level: 78 },
      { name: "OpenAI API & IBM Watson API", level: 74 },
    ],
    pills: ["Zero-Hallucination Design", "Citations", "Vector Search", "Local LLMs"],
  },
];

export const EXPERIENCES = [
  {
    role: "System Engineer",
    company: "Sutherland Global",
    location: "Kochi, Kerala",
    period: "Sep 2025 — Present",
    type: "Full-Time · Production",
    tone: "teal",
    summary:
      "Supporting Windows and Linux enterprise systems for 5,000+ users with a focus on uptime, security, and disciplined ITSM resolution.",
    bullets: [
      "Support enterprise Windows and Linux environments serving 5,000+ users, resolving 50+ incidents per week within ServiceNow/ITSM workflows.",
      "Administer Active Directory, Group Policy, SCCM software deployment, patching cycles, and SentinelOne endpoint security compliance.",
      "Troubleshoot virtual desktop and remote access issues across VMware, Citrix, and Amazon WorkSpaces alongside TCP/IP, DNS, DHCP, VPN, and VLAN networking.",
      "Assist with backup/DR hygiene, incident root-cause notes, and repeatable troubleshooting documentation to keep shift handoffs smooth.",
    ],
    tags: ["Windows/Linux", "Active Directory", "SCCM", "SentinelOne", "ServiceNow", "Citrix"],
  },
  {
    role: "Computer Science Lab Instructor",
    company: "MEA Engineering College",
    location: "Kerala, India",
    period: "Feb 2023 — Sep 2025",
    type: "Full-Time · Education & Systems",
    tone: "sky",
    summary:
      "Managed campus Linux lab infrastructure and mentored ~900 B.Tech students across programming, OS, and networking coursework.",
    bullets: [
      "Administered multi-system Linux computer science labs — handling OS setup, user permissions, software tooling, updates, and local network readiness.",
      "Guided and taught approximately 900 B.Tech students through practical sessions in C, C++, Python, SQL, Linux shell basics, and networking.",
      "Diagnosed hardware, OS, and connectivity issues rapidly during live lab exams to maintain uninterrupted academic schedules.",
      "Standardized lab environments and troubleshooting guides to streamline recurring semester setup and student onboarding.",
    ],
    tags: ["Linux Labs", "Networking", "C / C++", "Python", "SQL", "Mentoring"],
  },
  {
    role: "DevOps Intern",
    company: "Techmindz",
    location: "Part-Time · Remote",
    period: "Jan 2024 — Jun 2024",
    type: "Internship · Cloud & DevOps",
    tone: "violet",
    summary:
      "Completed hands-on DevOps and cloud computing training projects covering AWS fundamentals, IaC, containers, and CI/CD pipelines.",
    bullets: [
      "Practiced AWS infrastructure provisioning and configuration across EC2, S3, IAM, VPC, Lambda, and CloudWatch using Terraform and Ansible.",
      "Built and tested CI/CD workflows with Jenkins, GitLab CI/CD, and GitHub Actions for automated builds and containerized deployments.",
      "Containerized sample web applications with Docker and explored Kubernetes workload deployment and scaling concepts.",
      "Configured Prometheus and Grafana dashboards in lab environments to monitor container health, CPU/memory, and service uptime.",
    ],
    tags: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD", "Prometheus & Grafana"],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "genai", label: "GenAI & RAG" },
  { id: "python", label: "Python & Flask" },
  { id: "devops", label: "Cloud & DevOps" },
];

export const PROJECTS = [
  {
    id: "learn-with-ai",
    title: "Learn With AI",
    subtitle: "Strict RAG Syllabus-Aligned Tutor",
    category: "genai",
    visual: "rag",
    featured: true,
    badge: "Paper Accepted · AIET 2026, Zagreb (Not Published)",
    description:
      "A zero-hallucination-focused academic tutor built on strict Retrieval-Augmented Generation. Grounds every answer exclusively in uploaded syllabus material with source citations and deterministic refusal when evidence is missing.",
    tech: ["Python", "Flask / Streamlit", "LLaMA-3 / Gemini", "FAISS / ChromaDB", "RAG"],
    github: "https://github.com/Saabithq",
    demo: null,
    highlights: [
      "Zero-hallucination design with strict grounding",
      "Chunk-level citations & deterministic refusal",
      "Supports local Ollama / LLaMA-3 & Gemini API",
    ],
  },
  {
    id: "watson-emotion",
    title: "IBM Watson Emotion Detection App",
    subtitle: "Flask REST API & Automated Testing",
    category: "python",
    visual: "emotion",
    featured: false,
    badge: "IBM Coursework Project",
    description:
      "Web application and REST API wrapper integrating IBM Watson NLP to analyze sentiment and emotion scores from user text, engineered with structured error handling for blank/invalid inputs and unit tests.",
    tech: ["Python", "Flask", "REST API", "IBM Watson API", "Unit Testing"],
    github: "https://github.com/Saabithq",
    demo: null,
    highlights: [
      "Clean Flask REST API with input validation",
      "Graceful 400/500 error handling",
      "Verified with Python unit test suite",
    ],
  },
  {
    id: "ai-finance-tracker",
    title: "AI Finance Tracker",
    subtitle: "Vector Search & Spending Insights",
    category: "genai",
    visual: "finance",
    featured: false,
    badge: "GenAI + Flask",
    description:
      "Personal expense and spending analysis app powered by Python/Flask and vector search. Enables semantic querying over transaction records and category-level insights to surface spending patterns clearly.",
    tech: ["Python", "Flask", "Vector Search", "Embeddings", "Spending Analysis"],
    github: "https://github.com/Saabithq",
    demo: null,
    highlights: [
      "Semantic transaction lookup via vector search",
      "Automated spending summaries & breakdowns",
      "Lightweight Python/Flask backend",
    ],
  },
  {
    id: "student-mgmt",
    title: "Student Management System",
    subtitle: "Academic Portal with AI PDF Q&A",
    category: "python",
    visual: "student",
    featured: false,
    badge: "Full-Stack + AI",
    description:
      "Academic management platform combining Flask/Streamlit workflows with Gemini API-powered PDF Q&A, allowing students and instructors to organize schedules and query study documents interactively.",
    tech: ["Python", "Flask", "Streamlit", "Gemini API", "PDF Q&A"],
    github: "https://github.com/Saabithq/studentManagment",
    demo: null,
    highlights: [
      "Interactive PDF Q&A powered by Gemini API",
      "Schedule & academic record management",
      "Clean Flask / Streamlit interface",
    ],
  },
  {
    id: "cloud-devops-suite",
    title: "Cloud & DevOps Automation Suite",
    subtitle: "IaC, CI/CD, Containers & Observability",
    category: "devops",
    visual: "devops",
    featured: false,
    badge: "Internship & Lab Projects",
    description:
      "Collection of practical DevOps engineering labs: Terraform AWS provisioning (VPC, EC2, IAM, S3), automated CI/CD deployment pipelines, Dockerized services, and Prometheus + Grafana monitoring stacks.",
    tech: ["AWS", "Terraform", "Docker", "Kubernetes", "GitHub Actions / Jenkins", "Prometheus", "Grafana"],
    github: "https://github.com/Saabithq",
    demo: null,
    highlights: [
      "Repeatable Terraform AWS infrastructure",
      "Containerized build-and-deploy CI/CD pipeline",
      "Prometheus & Grafana metrics dashboards",
    ],
  },
];

export const RESEARCH_PAPER = {
  title:
    "A Strict RAG-Based Syllabus-Aligned Tutor for Zero-Hallucination University Learning",
  venue: "AIET 2026 — Zagreb",
  status: "Accepted · Not Yet Published",
  description:
    "Presents a retrieval-constrained tutoring architecture designed for university curricula. By enforcing similarity thresholds, chunk-level citations, and deterministic refusal for out-of-syllabus queries, the system prioritizes factual reliability over speculative generation.",
  tags: ["RAG", "Zero-Hallucination", "Citations", "Deterministic Refusal", "University Learning"],
};

export const CERTIFICATIONS = [
  {
    title: "IBM Generative AI Engineering Professional Certificate",
    issuer: "IBM (Coursera)",
    status: "In Progress",
    statusTone: "amber",
    detail: "Currently completing coursework covering GenAI applications, embeddings, RAG, and production LLM workflows.",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "Preparing",
    statusTone: "violet",
    detail: "Actively studying core AWS services, cloud architecture principles, security/IAM, billing, and operations.",
  },
  {
    title: "DevOps & Cloud Computing Training",
    issuer: "Techmindz",
    status: "Completed",
    statusTone: "teal",
    detail: "Completed structured hands-on training in AWS, Terraform, Ansible, Docker, Kubernetes, Jenkins, GitLab CI/CD, and monitoring.",
  },
];

export const SERVICES = [
  {
    title: "Enterprise IT Support & SysAdmin",
    description:
      "Reliable Windows & Linux administration, Active Directory, Group Policy, SCCM patching, SentinelOne endpoint hygiene, VDI (VMware/Citrix/WorkSpaces), and ServiceNow incident resolution.",
    iconKey: "shield",
    tag: "Production Ready",
    accent: "teal",
  },
  {
    title: "Linux Lab & Server Management",
    description:
      "Multi-machine Linux provisioning, user & permission management, TCP/IP/DNS/DHCP/VPN networking, Bash automation, and fast diagnostics for high-availability lab or server setups.",
    iconKey: "terminal",
    tag: "Production Ready",
    accent: "sky",
  },
  {
    title: "Cloud & DevOps Projects",
    description:
      "Entry-level cloud and DevOps implementations — AWS setup with Terraform, Docker containerization, CI/CD pipelines (GitHub Actions/Jenkins/GitLab), and Prometheus/Grafana dashboards.",
    iconKey: "cloud",
    tag: "Internship / Labs",
    accent: "violet",
  },
  {
    title: "Python Automation & GenAI/RAG",
    description:
      "Practical Python/Flask/Streamlit tools, REST APIs, automation scripts, and grounded RAG prototypes with vector search (FAISS/ChromaDB), citations, and structured error handling.",
    iconKey: "cpu",
    tag: "Projects / Prototypes",
    accent: "fuchsia",
  },
];
