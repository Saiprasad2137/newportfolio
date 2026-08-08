export interface Skill {
  name: string;
  level: number;
  iconName: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  description: string;
  color: string;
}

export const skillsData: Skill[] = [
  // Frontend
  { name: "ReactJS", level: 92, iconName: "Atom", category: "Frontend", description: "Hooks, Context API, Axios, Component Lifecycle", color: "#3B82F6" },
  { name: "JavaScript (ES6+)", level: 90, iconName: "FileCode", category: "Frontend", description: "Async/Await, DOM manipulation, REST integration", color: "#F7DF1E" },
  { name: "Tailwind CSS", level: 95, iconName: "Palette", category: "Frontend", description: "Responsive layouts, Glassmorphism, UI components", color: "#06B6D4" },
  { name: "HTML5 & CSS3", level: 96, iconName: "Layout", category: "Frontend", description: "Semantic markup, Flexbox, CSS Grid, Responsive Design", color: "#E34F26" },
  { name: "Blade Templating", level: 85, iconName: "Globe", category: "Frontend", description: "Laravel Blade views, dynamic UI layouts, directives", color: "#F05340" },

  // Backend
  { name: "NodeJS & Express.js", level: 90, iconName: "Server", category: "Backend", description: "RESTful API design, Middleware, CRUD routing", color: "#22C55E" },
  { name: "PHP & Laravel", level: 88, iconName: "Cpu", category: "Backend", description: "Eloquent ORM, RBAC security, Middleware, MVC", color: "#777BB4" },
  { name: "C / C++", level: 85, iconName: "Terminal", category: "Backend", description: "Data Structures & Algorithms (DSA), OOP, memory management", color: "#00599C" },
  { name: "Python", level: 80, iconName: "Terminal", category: "Backend", description: "Scripting, algorithmic logic, data processing", color: "#3776AB" },

  // Database
  { name: "MySQL", level: 90, iconName: "Database", category: "Database", description: "Relational Schema Design, Foreign Keys, Complex Queries", color: "#4479A1" },
  { name: "MongoDB", level: 88, iconName: "Table", category: "Database", description: "Document schemas, Mongoose, Aggregations, NoSQL CRUD", color: "#10B981" },
  { name: "Eloquent ORM", level: 86, iconName: "Zap", category: "Database", description: "Relational mappings, seeders, migrations, relationships", color: "#FF2D20" },

  // Tools & Platforms
  { name: "Git & GitHub", level: 92, iconName: "GitBranch", category: "Tools", description: "Version control, branching workflows, pull requests", color: "#F05032" },
  { name: "Vite", level: 90, iconName: "Sparkles", category: "Tools", description: "Fast frontend building, module bundling, HMR", color: "#646CFF" },
  { name: "Xampp", level: 88, iconName: "Box", category: "Tools", description: "Apache, MySQL local server environment", color: "#FB7A24" },
];
