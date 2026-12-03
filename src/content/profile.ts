// All portfolio content lives here. Edit this file to update the site.

export type Accent = "yellow" | "coral" | "mint" | "lilac";

export type Link = { label: string; href: string };

export const profile = {
  name: "John Anish G",
  firstName: "John",
  location: "Bengaluru, India",
  email: "john@innvosols.com",
  phone: "+91 6363717949",
  phoneHref: "tel:+916363717949",
  github: "https://github.com/johnanishg",
  linkedin: "https://linkedin.com/in/johnanishg",
  siteUrl: "https://johnanishg.innvosols.com",
  company: { name: "InnvoSols Technologies", short: "InnvoSols", url: "https://innvosols.com" },
  employer: { name: "IT Catalyst", role: "Junior Software Engineer", url: "https://itcatalystindia.com" },
  description:
    "Founder of InnvoSols Technologies and Junior Software Engineer at IT Catalyst, Bengaluru. Enterprise ERP & Tally integrations, React Native apps, and open-source GPU memory tooling for PyTorch.",
};

export const about = {
  paragraphs: [
    "I'm the founder of InnvoSols Technologies and a Junior Software Engineer at IT Catalyst, with hands-on experience building full-stack enterprise applications, high-performance hardware-accelerated memory offloading tools, and predictive ML models.",
    "Proven track record in developing enterprise ERP, Tally synchronization and stock management platforms at IT Catalyst (DataLynkr, TallyDEx & Stockist Connect), open-source deep learning optimization libraries, and computer vision / speech processing systems. Proficient in Python, C++/CUDA, PyTorch, React, React Native, Node.js, and microservices architecture.",
  ],
  competencies: [
    {
      title: "Software Engineering",
      text: "Full-Stack Web & Mobile Development, Enterprise Integrations (ERP/Tally), RESTful APIs, Microservices, C++/CUDA Acceleration.",
      accent: "yellow",
    },
    {
      title: "Machine Learning & Systems",
      text: "Predictive Modeling, Hardware Offloading, PyTorch, Deep Neural Networks.",
      accent: "mint",
    },
    {
      title: "Speech & Vision Processing",
      text: "ASR, TTS, Transformer Architectures, Edge ML Deployment.",
      accent: "lilac",
    },
  ] satisfies { title: string; text: string; accent: Accent }[],
};

export type Role = {
  role: string;
  org: string;
  orgUrl?: string;
  location?: string;
  period: string;
  note?: string;
  points: string[];
  accent: Accent;
};

export const experience: Role[] = [
  {
    role: "Founder",
    org: "InnvoSols Technologies",
    orgUrl: "https://innvosols.com",
    period: "Present",
    points: [
      "Founded a web, mobile & AI/ML development company with four practices: full-stack web, mobile apps, AI & machine learning, and GPU optimizers & systems.",
      "Published the company's open-source GPU tooling, trainstream and adambridge, on PyPI.",
    ],
    accent: "coral",
  },
  {
    role: "Junior Software Engineer",
    org: "IT Catalyst",
    location: "Bengaluru",
    period: "Apr 2026 – Present",
    note: "Software Engineer Intern: Oct 2025 – Apr 2026",
    points: [
      "Engineered DataLynkr, an enterprise ERP and Tally integration platform featuring web dashboards, React Native mobile apps, and local caching microservices for live sales and inventory management.",
      "Developed and deployed TallyDEx integration pipelines, connecting manufacturer Tally instances with a centralized distributor network to automate purchase orders, invoice generation, ledger reconciliations, and price-list updates.",
      "Architected Stockist Connect, a centralized Stock & MRP Label Management System for Tata Motors stockists, automating item master data synchronization and customer code mapping.",
      "Optimized backend RESTful APIs and data pipelines using Node.js, Next.js, Python, MySQL, and SQLite for high-concurrency enterprise workflows.",
    ],
    accent: "yellow",
  },
  {
    role: "Machine Learning Intern",
    org: "EvolveTech",
    location: "Bengaluru",
    period: "Jun 2025 – Oct 2025",
    points: [
      "Developed ASR systems using PyTorch for real-time speech transcription.",
      "Built transformer-based grammar correction models with attention mechanisms.",
      "Implemented neural Indian Accent TTS systems using XTTS_v2 architectures.",
      "Created production ML pipelines and FastAPIs for multi-model AI integration.",
    ],
    accent: "mint",
  },
  {
    role: "AI Intern",
    org: "Skillicon Technologies",
    location: "Bengaluru",
    period: "Nov 2024 – Jun 2025",
    points: [
      "Built automobile prognostic system using Raspberry Pi, CAN module, and ML models for failure prediction.",
      "Developed driver behavior analysis models using machine learning for automotive safety applications.",
      "Created real-time vehicle monitoring solution with predictive maintenance capabilities.",
    ],
    accent: "lilac",
  },
  {
    role: "Python, ML & DS Intern",
    org: "Teragon",
    location: "Hassan",
    period: "Nov 2023 – Dec 2023",
    points: [
      "Applied machine learning algorithms and statistical analysis in real-world scenarios.",
      "Developed data visualization solutions and gained hands-on ML project experience.",
    ],
    accent: "yellow",
  },
];

export type Project = {
  title: string;
  kind: string;
  label: string;
  points: string[];
  tags: string[];
  accent: Accent;
  install?: string;
  links?: Link[];
};

export type ProjectGroup = {
  id: string;
  title: string;
  intro: string;
  projects: Project[];
};

export const projectGroups: ProjectGroup[] = [
  {
    id: "it-catalyst",
    title: "@ IT Catalyst",
    intro:
      "DataLynkr, TallyDEx and Stockist Connect are part of my work at IT Catalyst, built for manufacturers, distributors and Tata Motors stockists.",
    projects: [
      {
        title: "DataLynkr",
        kind: "Enterprise ERP & Tally Integration Platform",
        label: "ERP",
        points: [
          "Architected an end-to-end integration ecosystem bridging Tally accounting software with web dashboards and mobile applications.",
          "Implemented local database caching microservices using SQLite and Node.js to ensure zero-latency offline operation for multi-stockist operations.",
        ],
        tags: ["Node.js", "React Native", "SQLite", "Tally"],
        accent: "yellow",
        links: [{ label: "Website", href: "https://datalynkr.com/" }],
      },
      {
        title: "TallyDEx",
        kind: "Distributor Network Integration System",
        label: "Integration",
        points: [
          "Built a two-way synchronization middleware connecting manufacturer Tally environments with distributor networks across regions.",
          "Automated real-time order processing, master catalog price updates, and automated digital ledger reconciliations.",
        ],
        tags: ["Node.js", "MySQL", "Tally"],
        accent: "coral",
        links: [{ label: "Website", href: "https://itcatalystindia.com/products/tallydex/" }],
      },
      {
        title: "Stockist Connect",
        kind: "Stock & MRP Label Management System",
        label: "Inventory",
        points: [
          "Delivered for Tata Motors stockists in June 2026, with multi-tier, role-based access: Tata Motors maps vendors, stockist codes and customers to control stock visibility.",
          "Thermal barcode printing for MRP and dispatch labels, with stock reconciliation covering issued and discarded stickers.",
          "Bulk Excel item-master uploads, real-time stock depletion tracking, and live reports for stockists and Tata Motors admins.",
        ],
        tags: ["RBAC", "Barcode labels", "Excel import", "Reports"],
        accent: "lilac",
        links: [{ label: "Website", href: "https://datalynkr.com/StockistConnect/" }],
      },
    ],
  },
  {
    id: "open-source-ml",
    title: "Open source & ML",
    intro: "GPU tooling published on PyPI through InnvoSols, and the ML systems that got me here.",
    projects: [
      {
        title: "trainstream",
        kind: "Python Deep Learning Memory Library",
        label: "Open source",
        points: [
          "Developed a high-performance, zero-dependency Python open-source library designed for dynamic GPU/CPU memory offloading and efficient pipeline streaming during deep learning training.",
          "Optimized memory allocation and buffer management to reduce memory spikes during intensive model fine-tuning.",
        ],
        tags: ["Python", "PyTorch", "GPU offloading"],
        accent: "mint",
        install: "pip install trainstream",
        links: [
          { label: "PyPI", href: "https://pypi.org/project/trainstream/" },
          { label: "GitHub", href: "https://github.com/johnanishg/TrainStream" },
        ],
      },
      {
        title: "adambridge",
        kind: "C++/CUDA Acceleration Library",
        label: "Open source",
        points: [
          "Created a specialized C++/CUDA acceleration library providing hardware-accelerated memory streaming engines for PyTorch model training.",
          "Minimized GPU VRAM footprint and accelerated multi-threaded tensor computations on local hardware setups.",
        ],
        tags: ["C++", "CUDA", "SIMD"],
        accent: "lilac",
        install: "pip install adambridge",
        links: [{ label: "PyPI", href: "https://pypi.org/project/adambridge/" }],
      },
      {
        title: "Automobile Prognostic System",
        kind: "IoT Predictive Maintenance",
        label: "IoT & ML",
        points: [
          "Designed IoT-based predictive maintenance system with real-time monitoring dashboard.",
          "Integrated ensemble ML algorithms for vehicle diagnostics and behavior analysis.",
        ],
        tags: ["Raspberry Pi", "CAN", "Ensemble ML"],
        accent: "yellow",
      },
      {
        title: "Stock Market Prediction System",
        kind: "Forecasting & Backtesting",
        label: "ML",
        points: [
          "Developed forecasting system using LSTM, LDC, and Logistic Regression algorithms.",
          "Created backtesting framework with technical indicators and sentiment analysis.",
        ],
        tags: ["LSTM", "Logistic Regression", "Sentiment analysis"],
        accent: "coral",
      },
    ],
  },
];

export const skills: { category: string; items: string[]; accent: Accent }[] = [
  { category: "Programming Languages", items: ["Python", "C++", "C", "JavaScript", "Node.js", "SQL"], accent: "yellow" },
  { category: "Frameworks & Web/Mobile", items: ["React.js", "React Native", "Next.js", "FastAPI", "Express.js"], accent: "mint" },
  {
    category: "AI / ML & Acceleration",
    items: ["PyTorch", "TensorFlow", "CUDA", "Hugging Face Transformers", "Scikit-learn", "XGBoost", "SIMD/AVX-512"],
    accent: "lilac",
  },
  {
    category: "NLP & Speech",
    items: ["ASR Systems", "Text-to-Speech (XTTS_v2)", "NLTK", "spaCy", "Librosa", "Grammar Correction Models"],
    accent: "coral",
  },
  {
    category: "Databases & Tools",
    items: ["MySQL", "SQLite", "PostgreSQL", "MongoDB", "Git", "Docker", "AWS", "Tableau", "Raspberry Pi"],
    accent: "yellow",
  },
];

export const education = {
  degree: "Bachelor of Engineering in Artificial Intelligence and Machine Learning",
  school: "Global Academy of Technology, Bengaluru",
  period: "Nov 2022 – Jul 2026",
  grade: "CGPA: 7.63",
  coursework: "ML, Deep Learning, NLP, Computer Vision, Neural Networks, Systems & Database Design",
};

export const marquee = [
  "Python",
  "C++/CUDA",
  "PyTorch",
  "React Native",
  "Next.js",
  "Node.js",
  "FastAPI",
  "MySQL",
  "SQLite",
  "Docker",
  "AWS",
  "Hugging Face",
];
