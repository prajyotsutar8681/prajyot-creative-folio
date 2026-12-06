export const links = {
  github: "https://github.com/prajyotsutar8681",
  linkedin: "https://www.linkedin.com/in/prajyot-sutar-010027334/",
  email: "mailto:prajyotsutar8681@gmail.com?subject=Let%27s%20Connect",
  emailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=prajyotsutar8681@gmail.com&su=Let%27s%20Connect",
  phone: "tel:+918275502257",
  interviewVerse: "https://interview-verse-ai-taupe.vercel.app/",
  reachFoundry: "https://founder-scout-india.vercel.app/",
  portfolio: "https://prajyot-portfolio-five.vercel.app/",
} as const;

export const projects = [
  {
    number: "01",
    slug: "interviewverse",
    title: "InterviewVerse AI",
    category: "AI PRODUCT / FULL-STACK DEVELOPMENT",
    description:
      "An AI-powered preparation platform for HR and technical interviews, coding challenges, resume analysis, and personalized career roadmaps.",
    role: "Full-stack product engineering, AI integration & interface design",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "Gemini AI", "Supabase"],
    features: ["AI-generated interviews", "Coding challenges", "Resume analysis", "AI code review"],
    live: links.interviewVerse,
    github: links.github,
  },
  {
    number: "02",
    slug: "reachfoundry",
    title: "ReachFoundry",
    category: "AI OUTREACH / CLIENT-SIDE ML",
    description:
      "A zero-API-key, client-side AI outreach platform that parses candidate resumes and semantically ranks 40+ Indian startup founders with a fact-grounded cold email composer and CRM tracker.",
    role: "Client-side ML ranking, email composer, verification & CRM workflow",
    stack: ["React", "TypeScript", "Vite", "TanStack Router", "Transformers.js", "PDF.js"],
    features: [
      "In-browser MiniLM-L6-v2 & TF-IDF ranking",
      "Fact-grounded cold email composer",
      "Email pattern & DNS MX verification insights",
      "localStorage CRM pipeline & JSON/CSV export",
    ],
    live: links.reachFoundry,
    github: links.github,
  },
  {
    number: "03",
    slug: "brain-tumor",
    title: "Brain Tumor MRI Analysis",
    category: "AI / COMPUTER VISION / MACHINE LEARNING",
    description:
      "A research-oriented MRI classification system using CNN and hybrid ML models, with explainability and a documented prediction API.",
    role: "Model development, API engineering & explainability workflow",
    stack: ["Python", "FastAPI", "CNN", "Computer Vision", "Grad-CAM", "Scikit-learn"],
    features: ["Four-class inference", "Grad-CAM views", "Prediction history", "Swagger / OpenAPI"],
    live: undefined,
    github: links.github,
  },
  {
    number: "04",
    slug: "aadhaar",
    title: "Aadhaar Adoption & Usage Monitor",
    category: "UIDAI HACKATHON / DATA ANALYTICS",
    description:
      "An analytics platform for exploring large-scale enrollment and demographic datasets through trends, growth metrics, and decision-support dashboards.",
    role: "Data analysis, ETL & dashboard development",
    stack: ["Python", "SQL", "Power BI", "Data Analysis", "ETL", "Statistics"],
    features: ["Demographic analysis", "Growth metrics", "Trend analysis", "Interactive dashboards"],
    live: undefined,
    github: links.github,
  },
] as const;

export const skills = [
  { label: "Languages", items: ["Python", "C", "C++", "JavaScript", "SQL"] },
  { label: "Frameworks & Libraries", items: ["React", "Node.js", "Express.js", "Pandas", "NumPy", "PyTorch", "FastAPI"] },
  { label: "Tools & Platforms", items: ["Git", "GitHub", "VS Code", "Power BI", "Linux", "Vercel", "Supabase"] },
  { label: "Concepts", items: ["Machine Learning", "Deep Learning", "REST APIs", "Data Structures & Algorithms"] },
] as const;

export const experience = [
  {
    number: "01",
    role: "AI Software Developer Intern",
    company: "TechSpot Infotech LLP, Sangli",
    date: "Aug 2026 — Sep 2026",
    summary:
      "Developed a four-class Brain Tumor MRI Classification System and FastAPI workflows for image upload, authentication, prediction, history, and inference.",
    facts: ["88% CNN accuracy", "93% hybrid model performance", "~30% faster API testing & debugging"],
  },
  {
    number: "02",
    role: "Web Development Intern",
    company: "Vinayak IT Solutions, Kolhapur",
    date: "Jul 2024 — Aug 2024",
    summary:
      "Built responsive pages and reusable interfaces with a four-person development team, delivering two client projects on schedule.",
    facts: ["5+ responsive pages", "2 client projects", "20% load-speed improvement"],
  },
] as const;