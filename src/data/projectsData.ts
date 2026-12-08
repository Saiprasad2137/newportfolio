import startupManagementPreview from '../assets/startup-management-preview.jpg';
import personalTrainingPreview from '../assets/personal-training-preview.png';
import loomifyPreview from '../assets/loomify-preview.jpg';
import aiInterviewPreview from '../assets/ai-interview-preview.png';

export type ProjectCategory = 'Full-Stack' | 'E-Commerce' | 'Systems / C++';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  challenges: string;
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl?: string;
  badge: string;
  mockupBg: string;
  previewGradient: string;
}

export const projectsData: Project[] = [
  {
    id: "startup-management",
    title: "Startup Project Management System",
    category: "Full-Stack",
    tagline: "Full-Stack Startup Platform with RBAC & Investor Analytics",
    problem: "Managing startup profiles, founder team details, multi-stage funding rounds, and investor access requires strict segregation between public listings and sensitive financial views.",
    solution: "Engineered a full-stack Startup Management Platform using Laravel, PHP, MySQL, and Tailwind CSS with Eloquent ORM relational schemas, custom RBAC middleware, and stage-wise funding round analytics (Seed, Series A).",
    techStack: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "Blade", "JavaScript", "Vite", "Eloquent ORM"],
    features: [
      "Multi-stage funding round tracking (Seed, Series A, Series B)",
      "Role-Based Access Control (RBAC) separating admin ops and investor views",
      "Dynamic stage-wise pipeline analytics charts and portfolio summaries",
      "Normalized relational schema mapping startup profiles, founders, and rounds"
    ],
    challenges: "Designing custom Laravel authorization middleware and normalized Eloquent ORM relationships so investor accounts cannot access admin mutations.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    screenshotUrl: startupManagementPreview,
    badge: "March 2026",
    mockupBg: "from-[#EDE4D5] to-[#DFD1BC]",
    previewGradient: "from-[#6E3B26] via-[#8F4A2C] to-[#4A382B]"
  },
  {
    id: "personal-training-management",
    title: "Personal Training Management System",
    category: "Full-Stack",
    tagline: "Centralized Client & Workout Schedule Management App",
    problem: "Fitness trainers lose time tracking client records, workout plans, and session logs across fragmented paper notes and spreadsheets.",
    solution: "Developed a MERN web application with React.js, Node.js, Express.js, and MongoDB to centralize client workout plans, scheduling, and progress logs through RESTful CRUD endpoints.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Axios", "Git"],
    features: [
      "Centralized client workout plans and training schedule dashboard",
      "RESTful API CRUD integration powered by Express & Axios",
      "MongoDB schemas for trainer-client progress synchronization",
      "Cut manual record-keeping overhead in half while improving tracking consistency"
    ],
    challenges: "Structuring flexible MongoDB document schemas for varying workout routines while keeping dashboard fetches fast and predictable.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    screenshotUrl: personalTrainingPreview,
    badge: "November 2025",
    mockupBg: "from-[#EDE4D5] to-[#DFD1BC]",
    previewGradient: "from-[#354E40] via-[#466352] to-[#2B3D32]"
  },
  {
    id: "loomify-handmade-marketplace",
    title: "Loomify – Marketplace for Handmade Goods",
    category: "E-Commerce",
    tagline: "Responsive Artisan E-Commerce Marketplace Platform",
    problem: "Local artisans lack a lightweight digital storefront to showcase handmade inventory, organize categories, and manage buyer orders online.",
    solution: "Built a responsive e-commerce marketplace using PHP, MySQL, Tailwind CSS, and JavaScript featuring dynamic product listings, category filtering, and order management workflows.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Tailwind CSS", "XAMPP"],
    features: [
      "Dynamic artisan product catalog with search and category filtering",
      "Complete CRUD workflows for user accounts, products, and buyer orders",
      "Indexed MySQL queries for responsive catalog browsing",
      "Mobile-first storefront layout across desktop and handheld viewports"
    ],
    challenges: "Optimizing MySQL filtering queries and designing a responsive multi-column storefront without layout shifts.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    screenshotUrl: loomifyPreview,
    badge: "April 2025",
    mockupBg: "from-[#EDE4D5] to-[#DFD1BC]",
    previewGradient: "from-[#6A4F2B] via-[#886638] to-[#463621]"
  },
  {
    id: "ai-interview-chatbot",
    title: "AI Interview Preparation Chatbot",
    category: "Systems / C++",
    tagline: "Adaptive DSA Technical Interview Simulator",
    problem: "Candidates preparing for technical interviews lack immediate structured feedback on Data Structures & Algorithms (DSA) problem solving.",
    solution: "Engineered an interactive interview simulator during Summer Training 2025 with C++ backend logic generating adaptive DSA question sets and evaluating candidate solutions in real time.",
    techStack: ["C++", "Data Structures & Algorithms (DSA)", "HTML", "CSS", "JavaScript"],
    features: [
      "Adaptive C++ backend generating DSA technical interview scenarios",
      "Real-time candidate solution evaluation and algorithmic feedback",
      "Practice tracks for arrays, trees, graphs, and dynamic programming",
      "Interactive interface tracking problem-solving speed and accuracy"
    ],
    challenges: "Structuring fast C++ algorithmic evaluation routines and surfacing clear complexity feedback in the practice UI.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    screenshotUrl: aiInterviewPreview,
    badge: "August 2025",
    mockupBg: "from-[#EDE4D5] to-[#DFD1BC]",
    previewGradient: "from-[#4A4038] via-[#5E5045] to-[#342C26]"
  }
];
