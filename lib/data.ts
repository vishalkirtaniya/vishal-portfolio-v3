export const projects = [
  {
    slug: "ai-interviewer",
    category: "AI Engineering",
    title: "AI Interviewer",
    tagline: "Multi-agent mock interviews with scoring and feedback you can act on",
    description:
      "A multi-agent platform for practising real interviews. Candidates choose a junior, mid or senior track, answer questions that adapt to them, and get a scored evaluation with specific advice on what to improve.",
    tags: ["Python", "LLM APIs", "Multi-Agent", "Structured Outputs", "LangGraph", "Prompt Engineering"],
    status: "In progress",
    year: "2026",
    role: "AI Engineer (solo build)",
    live: "",
    githubFrontend: "",
    githubBackend: "",
    featured: true,
    color: "#22d3ee",
    details: {
      challenge:
        "One prompt can't run a good interview. The system has to ask questions at the right difficulty, follow up on weak answers, stay consistent across a long conversation, and then judge the candidate fairly. Scoring is the harder half: free-text LLM judgement drifts unless it is anchored to a rubric.",
      solution:
        "I split the work across specialised agents: an interviewer that runs the conversation, an evaluator that scores answers against a level-specific rubric, and a feedback agent that turns scores into concrete advice. A supervisor coordinates them over a stateful graph, and scores come back as schema-validated structured output so results stay comparable between sessions.",
      outcomes: [
        "Level-based tracks for junior, mid and senior candidates, each with its own question depth and rubric",
        "Multi-agent design with separate interviewer, evaluator and feedback roles under a supervisor",
        "Rubric-based scoring returned as structured output, so scores are consistent and comparable",
        "Post-interview feedback that points to specific answers and what to improve",
        "Phase 1 is being built now; later phases will follow",
      ],
    },
  },
  {
    slug: "resume-agent",
    category: "AI Engineering",
    title: "Resume Agent",
    tagline: "An agent that tailors an ATS-friendly resume to each job description",
    description:
      "Reads a job description, works out what the role actually asks for, and rewrites a base resume into an ATS-friendly version for that role. It grew out of my earlier Resume Autobot (spaCy keyword extraction and PDF generation) and is being rebuilt around LLM agents.",
    tags: ["Python", "LLM APIs", "Agents", "Structured Outputs", "spaCy", "ReportLab"],
    status: "In progress",
    year: "2026",
    role: "AI Engineer (solo build)",
    live: "https://resume.vishalkirtaniya.in/",
    githubFrontend: "https://github.com/vishalkirtaniya/custom-resume-frontend",
    githubBackend: "https://github.com/vishalkirtaniya/custom-resume-backend",
    featured: true,
    color: "#fb923c",
    details: {
      challenge:
        "An ATS-friendly resume is more than keyword stuffing. It has to match what the job asks for, stay truthful to the candidate's real experience, and still parse cleanly in applicant tracking systems.",
      solution:
        "I'm rebuilding the keyword-based Resume Autobot as an agent workflow: structured extraction of requirements from the job description, a tailoring step that may only rewrite from facts in the base resume, and a verification pass before the PDF is generated. A human review step lets the user approve changes before anything is committed.",
      outcomes: [
        "Structured extraction of skills and requirements from job descriptions",
        "Tailoring limited to facts in the base resume, so nothing is invented",
        "Verifier pass and human approval before the final resume is produced",
        "Clean, single-column PDF output built to parse in ATS software",
        "The first version (Resume Autobot) already generates a tailored PDF in under 2 seconds",
      ],
    },
  },
  {
    slug: "algo-trading",
    category: "Data Science",
    title: "Algorithmic Trading System",
    tagline: "Statistical backtesting & parameter optimization on market data",
    description:
      "A Backtrader-based system for backtesting MACD and Bollinger Band strategies with parameter optimization via permutations, ranked by Sharpe ratio, max drawdown, win rate, and IRR.",
    tags: ["Python", "Pandas", "NumPy", "Backtrader", "PostgreSQL", "Multiprocessing"],
    role: "Quant Data Scientist",
    status: "Shipped",
    year: "2025",
    live: "",
    githubFrontend: "",
    githubBackend: "https://github.com/vishalkirtaniya/technical-analysis",
    featured: true,
    color: "#a78bfa",
    details: {
      challenge:
        "Parameter space for strategy optimization is exponentially large. Brute-force evaluation across all combinations was too slow for iterative development.",
      solution:
        "Parallelized parameter evaluation using ProcessPoolExecutor across CPU cores. Results are ranked by composite score and persisted for paper trading.",
      outcomes: [
        "10x faster optimization vs. single-threaded",
        "Live paper trading via Dhan SDK",
        "Exchange-accurate commission & tax models",
        "Automated best-parameter promotion to live",
      ],
    },
  },
  {
    slug: "cipher-chat",
    category: "Engineering",
    title: "CipherChat",
    tagline: "End-to-end encrypted messaging app with zero server storage",
    description:
      "A full-stack secure messaging application built from scratch using React Native (Expo) and a minimal Node.js WebSocket server. Messages are encrypted on-device using X25519 + XSalsa20 and never stored or readable on the server, ensuring true end-to-end privacy.",
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "WebSocket",
      "SQLite",
      "Cryptography",
      "Docker",
    ],
    status: "Shipped",
    year: "2026",
    role: "App Developer",
    live: "https://drive.google.com/file/d/1Rjmf2XIdt95SjxWswdvXqZL8CxVUTxWP/view?usp=drive_link",
    githubFrontend: "https://github.com/vishalkirtaniya/cipher-chat-app",
    githubBackend: "https://github.com/vishalkirtaniya/cipher-chat-backend",
    featured: true,
    color: "#60a5fa",
    details: {
      challenge:
        "Designing a messaging system where the server never has access to plaintext messages required building encryption, key exchange, and message delivery logic entirely on the client while keeping real-time communication reliable.",
      solution:
        "Implemented end-to-end encryption using X25519 key exchange and XSalsa20-Poly1305 via tweetnacl. Built a lightweight WebSocket signaling server that only routes ciphertext and maintains in-memory state for connections and offline queues, with no database or message storage.",
      outcomes: [
        "True end-to-end encryption with zero plaintext exposure on server",
        "Real-time messaging with delivery receipts and typing indicators",
        "Offline message queuing with automatic delivery on reconnect",
        "Secure local storage using SQLite with encrypted payloads",
        "Minimal backend (~200 lines) with no database and reduced attack surface",
      ],
    },
  },
  {
    slug: "ecom-data-analysis",
    category: "Data Science",
    title: "E-Commerce Sales & Revenue Analytics",
    tagline: "Uncovering retention gaps and regional revenue patterns in 120K+ transactions",
    description:
      "Analyzed 120K+ rows of Brazilian e-commerce data (Olist dataset) across multiple CSVs, migrated to SQLite for relational querying, and built an interactive Streamlit dashboard to surface actionable business insights.",
    tags: ["Python", "Pandas", "SQLite", "SQL", "Streamlit", "NumPy"],
    status: "Shipped",
    year: "2026",
    role: "Data Analyst",
    live: "",
    githubFrontend: "",
    githubBackend: "https://github.com/vishalkirtaniya/e-com-data-analysis",
    featured: false,
    color: "#f472b6",
    details: {
      challenge:
        "Raw data was spread across 8 separate CSVs with no relational structure, making cross-table analysis slow and error-prone with pure Pandas.",
      solution:
        "Migrated all CSVs into a normalized SQLite database, enabling efficient multi-table SQL joins and aggregations that would have been impractical in-memory.",
      outcomes: [
        "Found repeat buyers (3% of customers) generate 2× cumulative revenue — signaling a retention gap",
        "Identified repeat buyers spend 9% less per order, ruling out purchase-value as the growth lever",
        "Mapped revenue across 27 states; São Paulo led at $5.7M total revenue",
        "Surfaced Northeastern states yield 85% higher revenue-per-customer ($273 vs $147)",
        "Built Streamlit dashboard with 5+ interactive views — segmentation, delivery performance, order distribution, and geo-revenue concentration",
      ],
    },
  },
  {
    slug: "ecommerce-platform",
    category: "Engineering",
    title: "E-Commerce Platform",
    tagline: "Full-stack shopping experience with real-time inventory",
    description:
      "A production-grade e-commerce platform built with Next.js, Fastify, and Supabase. Features real-time cart sync, Razorpay payment gateway, optimistic UI updates, and a robust admin dashboard.",
    tags: ["Next.js", "Fastify", "TypeScript", "Supabase", "Redis", "Razorpay"],
    status: "Shipped",
    year: "2025",
    role: "Full Stack Developer",
    live: "",
    githubFrontend: "https://github.com/vishalkirtaniya/e-commerce-frontend",
    githubBackend: "https://github.com/vishalkirtaniya/e-commerce-backend",
    featured: false,
    color: "#22d3ee",
    details: {
      challenge:
        "Building a resilient checkout flow that handles partial failures gracefully—payment success but order creation failure—required careful state management and idempotent API design.",
      solution:
        "Implemented a saga-like pattern using Redis for distributed transaction state, with background jobs to reconcile inconsistencies. Used Promise.allSettled for parallel data fetching with per-section error states on the frontend.",
      outcomes: [
        "Sub-200ms API response times via Fastify",
        "99.9% payment success rate with retry logic",
        "Fully typed end-to-end with TypeScript",
        "RLS policies for row-level Supabase security",
      ],
    },
  },
  {
    slug: "portfolio-site",
    category: "Engineering",
    title: "Developer Portfolio",
    tagline: "Minimal, animated personal portfolio in Next.js",
    description:
      "Built with Next.js 16, Tailwind CSS v4, and Framer Motion. Smooth scroll animations, a custom hero section, and fully responsive dark-mode design.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    status: "Shipped",
    year: "2026",
    role: "Designer & Developer",
    live: "https://vishalkirtaniya.in",
    githubFrontend: "https://github.com/vishalkirtaniya/vishal-portfolio-v3",
    githubBackend: "",
    featured: false,
    color: "#34d399",
    details: {
      challenge:
        "Creating subtle, purposeful animations without sacrificing performance or accessibility.",
      solution:
        "Used Framer Motion's layout animations and viewport-triggered variants for scroll-based reveals with prefers-reduced-motion support.",
      outcomes: [
        "100 Lighthouse performance score",
        "Fully accessible with ARIA landmarks",
        "< 3s load on 3G with Next.js image optimization",
        "Zero layout shift (CLS = 0)",
      ],
    },
  },
];

export const skills = [
  {
    category: "LLM Engineering",
    items: [
      "Prompt Engineering",
      "Few-Shot & Chain-of-Thought",
      "Tree-of-Thought",
      "Structured Outputs",
      "Context Engineering",
      "LLM API Integration",
      "Caching & Rate Limiting",
      "Cost Control",
    ],
  },
  {
    category: "Agents & Orchestration",
    items: [
      "Agent Loop",
      "Tool & Function Calling",
      "Tool Schema Design",
      "ReWOO / Plan-and-Execute",
      "Agent Memory",
      "State Machines & Checkpoints",
      "LangGraph",
      "Supervisor / Orchestrator-Worker",
      "Planner / Critic / Executor / Verifier",
      "Human-in-the-Loop",
    ],
  },
  {
    category: "RAG & Retrieval",
    items: [
      "Retrieval-Augmented Generation",
      "Embeddings",
      "Embedding Model Selection",
      "Chunking Strategies",
      "Information Retrieval",
      "Vector Search",
    ],
  },
  {
    category: "Reliability & Observability",
    items: [
      "Agent Failure Modes",
      "Langfuse",
      "Phoenix",
      "Opik",
      "Tracing",
      "Workflow Patterns",
    ],
  },
  {
    category: "Python, ML & Data",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "PyTorch", "spaCy", "SQL", "PostgreSQL", "Streamlit"],
  },
  {
    category: "Software Engineering",
    items: ["TypeScript", "Next.js", "React", "Node.js", "Fastify", "WebSockets", "Docker", "Git", "Linux"],
  },
];

/** Quick proof-points shown on the home page. Update as you add projects. */
export const stats = [
  { value: "2", label: "multi-agent AI projects in build" },
  { value: "~2 yrs", label: "shipping production software" },
  { value: "120K+", label: "transactions analysed with SQL" },
];
