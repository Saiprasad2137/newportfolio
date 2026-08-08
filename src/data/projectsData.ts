export interface Project {
  id: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  challenges: string;
  githubUrl: string;
  liveUrl: string;
  badge: string;
  mockupBg: string;
  previewGradient: string;
}

export const projectsData: Project[] = [
  {
    id: "startup-management",
    title: "Startup Project Management System",
    tagline: "Full-Stack Startup Platform with RBAC & Investor Analytics",
    problem: "Managing startup profiles, founder team details, multi-stage funding rounds, and investor access requires secure segregation between public listings and sensitive financial views.",
    solution: "Engineered a robust full-stack Startup Management Platform using Laravel, PHP, MySQL, and Tailwind CSS. Implemented Eloquent ORM relational schemas, custom RBAC security middleware, and a stage-wise funding round dashboard (Seed, Series A).",
    techStack: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "Blade", "JavaScript", "Vite", "Eloquent ORM"],
    features: [
      "Multi-stage funding round tracking (Seed, Series A, Series B)",
      "Role-Based Access Control (RBAC) separating admin ops and investor views",
      "Dynamic stage-wise pipeline analytics charts and real-time portfolio summaries",
      "Clean relational schema mapping startup profiles, founders, and funding rounds"
    ],
    challenges: "Designing strict custom middleware and Eloquent ORM relational mappings to securely restrict investor views from admin operations.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    liveUrl: "https://saiprasad2137.github.io/Portfolio/",
    badge: "March 2026",
    mockupBg: "from-blue-600/20 to-indigo-900/30",
    previewGradient: "from-blue-600 via-indigo-600 to-purple-600"
  },
  {
    id: "personal-training-management",
    title: "Personal Training Management System",
    tagline: "Centralized Client & Workout Schedule Management App",
    problem: "Fitness trainers waste hours managing client records, workout plans, and schedule logs across fragmented paper sheets and spreadsheets.",
    solution: "Developed a full-stack MERN web application using React.js, Node.js, and Express.js to centralize client workouts, scheduling, and training plans with MongoDB RESTful API CRUD operations.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Axios", "Git"],
    features: [
      "Centralized client workout plans and training schedule dashboard",
      "Full RESTful API CRUD integration powered by Express & Axios",
      "MongoDB database schemas for trainer-client data synchronization",
      "Reduced manual record-keeping by 50% and enhanced tracking accuracy"
    ],
    challenges: "Structuring MongoDB schemas for flexible client workout logs and optimizing Axios API data flows for real-time dashboard responsiveness.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    liveUrl: "https://saiprasad2137.github.io/Portfolio/",
    badge: "November 2025",
    mockupBg: "from-purple-600/20 to-pink-900/30",
    previewGradient: "from-purple-600 via-pink-600 to-rose-600"
  },
  {
    id: "loomify-handmade-marketplace",
    title: "Loomify – Marketplace for Handmade Goods",
    tagline: "Responsive Artisan E-Commerce Marketplace Platform",
    problem: "Local artisans lack an intuitive digital platform to showcase handmade products, process orders, and connect directly with online buyers.",
    solution: "Built a responsive e-commerce marketplace using PHP, MySQL, Tailwind CSS, and JavaScript featuring dynamic product listings, search/filtering, and user product order workflows.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Tailwind CSS", "Xampp"],
    features: [
      "Dynamic artisan product listings with search, category, and filtering",
      "Complete CRUD workflows for user accounts, products, and buyer orders",
      "Optimized MySQL database queries for fast page loads",
      "Intuitive buying and selling responsive user interface"
    ],
    challenges: "Optimizing MySQL database query speeds and building responsive grid layouts across desktop and mobile browsers.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    liveUrl: "https://saiprasad2137.github.io/Portfolio/",
    badge: "April 2025",
    mockupBg: "from-emerald-600/20 to-teal-900/30",
    previewGradient: "from-emerald-500 via-teal-500 to-cyan-600"
  },
  {
    id: "ai-interview-chatbot",
    title: "AI Interview Preparation Chatbot",
    tagline: "Adaptive DSA Technical Interview Simulator",
    problem: "Candidates preparing for technical interviews lack real-time feedback on algorithmic Data Structures & Algorithms (DSA) problem solving.",
    solution: "Engineered an interactive interview simulator during Summer Training 2025. Created high-performance backend logic in C++ to generate adaptive DSA question sets, evaluate algorithmic solutions, and provide real-time candidate feedback.",
    techStack: ["C++", "Data Structures & Algorithms (DSA)", "HTML", "CSS", "JavaScript"],
    features: [
      "Adaptive C++ backend generating real-world DSA technical interview scenarios",
      "Real-time candidate solution evaluation and algorithmic feedback engine",
      "Guided practice sessions for arrays, trees, graphs, and dynamic programming",
      "Responsive practice interface evaluating speed and solution accuracy"
    ],
    challenges: "Implementing fast C++ algorithmic evaluation logic and translating candidate solutions into real-time UI performance scores.",
    githubUrl: "https://www.github.com/Saiprasad2137",
    liveUrl: "https://saiprasad2137.github.io/Portfolio/",
    badge: "August 2025",
    mockupBg: "from-amber-600/20 to-orange-900/30",
    previewGradient: "from-amber-500 via-orange-500 to-yellow-600"
  }
];
