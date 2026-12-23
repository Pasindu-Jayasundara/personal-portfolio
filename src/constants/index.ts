export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Sessions", href: "#sessions" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export const PERSONAL_INFO = {
  name: "Pasindu Jayasundara",
  role: "Full-Stack Software Engineer",
  email: "pasindu.b.jayasundara@gmail.com",
  linkedin: "https://www.linkedin.com/in/pasindu-jayasundara",
  github: "https://github.com/Pasindu-Jayasundara",
  microsoftLearn: "https://learn.microsoft.com/en-us/users/pasindu-jayasundara/",
  phone: "+94704443997",
  web3form_key: "50139b4b-9721-42cb-b1b7-4c4054a3233b",
};

export const EXPERIENCE = [
  {
    role: "Software Engineer",
    company: "AIESEC Sri Lanka Pvt Ltd",
    duration: "January 2026 - Present",
    description: [
      "Developed oGX notifications and reminders to track external participants' job durations.",
      "Improved communication between internal teams and external participants, supporting consistent engagement.",
      "Optimized notification workflows and data tracking to improve system reliability and accuracy."
    ]
  }
];

export const EDUCATION = [
  {
    role: "B.Sc. Software Engineering",
    company: "Birmingham City University, UK",
    duration: "through Java Institute for Advanced Technology",
  },
  {
    role: "Bachelor of Information and Communication Technology",
    company: "University of Ruhuna, Sri Lanka",
    duration: "",
  },
  {
    role: "Diploma in English",
    company: "British Way English Academy",
    duration: "",
  }
];

export const PROJECTS = [
  {
    title: "First Aid & Emergency Response",
    role: "Project Lead | Software Engineer",
    duration: "May - June 2026",
    description: "Cross-platform emergency guidance app with step-by-step first aid, English, Sinhala, and Tamil localization, location-based alerts, emergency calling, and push notifications. Built with Flutter and Supabase.",
    tags: ["Flutter", "Supabase", "Localization", "Notifications"]
  },
  {
    title: "CrowdSchield",
    role: "Project Lead | Software Engineer",
    duration: "May 2026",
    description: "AI-driven spam detection and spread analysis for text and images, with community validation and location-based alerts. Built with React, Convex, Microsoft Azure, and Azure AI Foundry.",
    tags: ["React", "Convex", "Azure", "Azure AI Foundry"]
  },
  {
    title: "Vision Expert",
    role: "Project Lead | Software Engineer",
    duration: "March 2026",
    description: "ERP system for Vision Expert Pvt Ltd that digitized workflows across four branches, improving coordination, data access, and operational efficiency. Built with React, JavaScript, Tailwind CSS, Supabase, Supabase Auth, and GraphQL.",
    tags: ["React", "JavaScript", "Tailwind CSS", "Supabase", "GraphQL"]
  },
  {
    title: "Winlow Spices",
    role: "Mobile App Developer | Software Engineer",
    duration: "August 2025",
    description: "Led development of a native Android spice e-commerce app for orders, payments, customer engagement, and delivery tracking. Built the first backend with Express.js, JWT, Prisma, and SQL, then migrated to Supabase.",
    tags: ["Android", "Java", "Express.js", "Prisma", "Supabase"]
  }
];

export const SESSIONS = [
  {
    title: "Building with Microsoft Azure: Compute, Storage & Networking",
    mode: "Online",
    date: "Nov 15, 2026",
    desc: "Explore Azure compute, storage, and networking, and see how these services work together to power modern cloud solutions.",
    videos: ["https://www.youtube.com/embed/uKIXDrMNybE"]
  },
  {
    title: "Scaling Real-Time Web Applications: Azure Web PubSub",
    mode: "In person",
    date: "Oct 14, 2026",
    desc: "A practical look at building scalable, real-time web applications with Azure Web PubSub and modern cloud technologies.",
    images: Array.from({ length: 16 }, (_, index) => `/images/sessions/uor-pubsub-2026-10-14/uor-pubsub-${String(index + 1).padStart(2, "0")}.webp`)
  },
  {
    title: "MERN Stack Fundamentals",
    mode: "In person",
    location: "University of Ruhuna",
    date: "Oct 2, 2026",
    organizer: "University of Ruhuna",
    desc: "An introduction to MongoDB, Express.js, React, and Node.js with practical insights into full-stack web development.",
    details: "Introduced the core technologies behind modern web applications: MongoDB, Express.js, React, and Node.js. The in-person session connected frontend, backend, and database concepts with practical examples and insights into full-stack development.",
    images: Array.from({ length: 18 }, (_, index) => `/images/sessions/mern-2026-10-02/mern-session-${String(index + 1).padStart(2, "0")}.webp`)
  },
  {
    title: "Identity-Driven Security: Managing Access Control via Microsoft Entra ID",
    mode: "In person",
    date: "Sep 19, 2026",
    organizer: "Microsoft Student Ambassador",
    desc: "Covered SPA and MPA architecture, Microsoft Identity Platform, Entra ID, MSAL, authentication flows, tokens, and protected APIs, followed by a hands-on implementation.",
    images: Array.from({ length: 63 }, (_, index) => `/images/sessions/entra-2026-09-19/entra-session-${String(index + 1).padStart(2, '0')}.webp`)
  },
  {
    title: "Modern Database Management with Azure SQL",
    mode: "In person",
    date: "Jun 27, 2026",
    desc: "A deep dive into Azure SQL and practical database management, connecting early-stage ideas with technical implementation.",
    images: Array.from({ length: 55 }, (_, index) => `/images/sessions/azure-sql-2026-06-27/azure-sql-session-${String(index + 1).padStart(2, "0")}.webp`),
    videos: ["/videos/sessions/azure-sql-2026-06-27/azure-sql-session.mp4"]
  },
  {
    title: "Cloud Foundations & Data Management with Microsoft Azure",
    mode: "In person",
    date: "May 13, 2026",
    location: "University of Ruhuna",
    organizer: "University of Ruhuna",
    desc: "An engaging, hands-on introduction to cloud concepts and Azure SQL Database practices.",
    images: Array.from({ length: 9 }, (_, index) => `/images/sessions/uor-2026-05-13/uor-session-${String(index + 1).padStart(2, "0")}.webp`),
    videos: ["/videos/sessions/uor-2026-05-13/uor-session-01.mp4", "/videos/sessions/uor-2026-05-13/uor-session-02.mp4"]
  },
  {
    title: "Bringing AI to the Classroom",
    mode: "In person",
    location: "Pasgoda Maha Vidyalaya, Matara",
    organizer: "ICT Students' Circle, University of Ruhuna",
    desc: "An AI awareness session at Pasgoda Maha Vidyalaya, Matara, exploring AI in learning, future ICT trends, and practical ways students can use AI tools in their studies.",
    images: Array.from({ length: 9 }, (_, index) => `/images/sessions/ai-to-classroom/ai-classroom-${String(index + 1).padStart(2, "0")}.webp`)
  }
];

export const BLOG_POSTS: {
  title: string;
  source: string;
  cover: string;
  image: string;
  excerpt: string;
  link: string;
  date?: string;
}[] = [
  {
    title: "How to Use GraphQL with Supabase",
    source: "LinkedIn Newsletter",
    cover: "GraphQL + Supabase",
    image: "/images/blog/supabase-graphql.webp",
    excerpt: "Using Supabase GraphQL with Apollo Client, with notes on queries, mutations, authentication, and offline support.",
    link: "https://www.linkedin.com/pulse/how-use-graphql-supabase-pasindu-jayasundara-jxu0c"
  },
  {
    title: "Why Semantic Kernel Is the Essential Middleware for Your Stack",
    source: "LinkedIn Newsletter",
    cover: "Semantic Kernel",
    image: "/images/blog/semantic-kernel-architecture.webp",
    excerpt: "How Microsoft's open-source Semantic Kernel connects C#, Python, and Java codebases to LLMs through plugins and function calling, with telemetry, filters, and modular model integrations for enterprise AI workflows.",
    link: "https://www.linkedin.com/pulse/why-semantic-kernel-essential-middleware-your-stack-jayasundara-ygefc"
  },
  {
    title: "The Future of Agentic AI and Beyond",
    source: "LinkedIn Newsletter",
    cover: "Agentic AI",
    image: "/images/blog/future-agentic-ai.webp",
    excerpt: "A look at the Microsoft Tech Community, Agent 365, AI skilling, security, and platform updates shaping the growth of agentic AI and the future of work.",
    link: "https://www.linkedin.com/pulse/future-agentic-ai-beyond-pasindu-jayasundara-zvqsc"
  },
  {
    title: "A Focus on Power BI",
    source: "LinkedIn Newsletter",
    cover: "Power BI",
    image: "/images/blog/power-bi.webp",
    excerpt: "A guide to learning Power BI, from the beginner module and report-building foundations to Copilot, DAX, semantic models, and integrations across Microsoft services.",
    link: "https://www.linkedin.com/pulse/focus-power-bi-pasindu-jayasundara-ojnnc"
  }
];

export const BLOG_PROFILES = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/pasindu-jayasundara/", icon: "/images/social/linkedin.webp" },
  { name: "Medium", href: "https://medium.com/@pasindu-jayasundara", icon: "/images/social/medium.webp" },
  { name: "Blogger", href: "https://www.blogger.com/profile/05945026534974774745", icon: "/images/social/blogger.webp" },
];

export const VOLUNTEERING = [
  { title: "Microsoft Student Ambassador", desc: "Technical Lead & Community Builder" },
  { title: "Team Lead – Bhawa App Development Project", desc: "Mobile Application Development" },
  { title: "BSides Sri Lanka", desc: "Event Organizer & Technical Coordinator" },
  { title: "AIESEC Dev Team", desc: "Full-Stack Contributor" },
];

export const SKILLS = [
  "Azure", "Spring Boot", "Java", "Java EE", "Android", "Python", "C", "PHP", "HTML", "JavaScript", "TypeScript", "React", "React Native", "Flutter", "Expo", "Node.js", "Express.js", "MySQL", "MongoDB", "Firebase", "Supabase", "SQLite", "GitHub", "Postman", "JasperReports", "Arduino", "MVC", "Google Apps Script", "Serverless Development", "n8n", "GraphQL"
];
