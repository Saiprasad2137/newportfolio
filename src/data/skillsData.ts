export interface Skill {
  name: string;
  iconName: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  description: string;
  color: string;
}

export const skillsData: Skill[] = [
  // Frontend
  { name: "ReactJS", iconName: "Atom", category: "Frontend", description: "Hooks, Context API, Axios, Component Lifecycle", color: "#B4532A" },
  { name: "JavaScript (ES6+)", iconName: "FileCode", category: "Frontend", description: "Async/Await, DOM manipulation, REST integration", color: "#9B6A2F" },
  { name: "Tailwind CSS", iconName: "Palette", category: "Frontend", description: "Responsive layouts, Design systems, UI components", color: "#3F624D" },
  { name: "HTML5 & CSS3", iconName: "Layout", category: "Frontend", description: "Semantic markup, Flexbox, CSS Grid, Responsive Design", color: "#A34E2E" },
  { name: "Blade Templating", iconName: "Globe", category: "Frontend", description: "Laravel Blade views, dynamic UI layouts, directives", color: "#8C4A32" },

  // Backend
  { name: "NodeJS & Express.js", iconName: "Server", category: "Backend", description: "RESTful API design, Middleware, CRUD routing", color: "#3F624D" },
  { name: "PHP & Laravel", iconName: "Cpu", category: "Backend", description: "Eloquent ORM, RBAC security, Middleware, MVC", color: "#6E5A4F" },
  { name: "Django", iconName: "Network", category: "Backend", description: "MTV architecture, Django ORM, REST APIs, Auth", color: "#3F624D" },
  { name: "C / C++", iconName: "Terminal", category: "Backend", description: "Data Structures & Algorithms (DSA), OOP, memory management", color: "#4D5D6D" },
  { name: "Python", iconName: "Terminal", category: "Backend", description: "Scripting, algorithmic logic, data processing", color: "#7C633A" },

  // Database
  { name: "MySQL", iconName: "Database", category: "Database", description: "Relational Schema Design, Foreign Keys, Complex Queries", color: "#4A616E" },
  { name: "MongoDB", iconName: "Table", category: "Database", description: "Document schemas, Mongoose, Aggregations, NoSQL CRUD", color: "#3F624D" },
  { name: "Eloquent ORM", iconName: "Zap", category: "Database", description: "Relational mappings, seeders, migrations, relationships", color: "#B4532A" },

  // Tools & Platforms
  { name: "Git & GitHub", iconName: "GitBranch", category: "Tools", description: "Version control, branching workflows, pull requests", color: "#9E4420" },
  { name: "Vite", iconName: "Sparkles", category: "Tools", description: "Fast frontend building, module bundling, HMR", color: "#8D6735" },
  { name: "XAMPP", iconName: "Box", category: "Tools", description: "Apache, MySQL local server environment", color: "#A85D32" },
];
