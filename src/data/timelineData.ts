export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  badge: string;
  icon: string;
  highlights: string[];
}

export const timelineData: TimelineItem[] = [
  {
    year: "2019 - 2022",
    title: "Matriculation & Intermediate Excellence",
    description: "Completed Matriculation at Vasishta School (91.67%) and Intermediate MPC at Alva's P.U. College (95.17%). Developed strong mathematical and analytical problem-solving skills.",
    badge: "Academics",
    icon: "Code2",
    highlights: ["95.17% Intermediate Score", "91.67% CISCE Matriculation", "Strong Math & Physics Foundation"]
  },
  {
    year: "2023 - 2024",
    title: "B.Tech CSE @ Lovely Professional University & Web Foundations",
    description: "Enrolled in B.Tech Computer Science and Engineering at LPU (CGPA: 7.62). Mastered C, C++, Python, HTML/CSS, freeCodeCamp Web Design, and University of Colorado Networking.",
    badge: "LPU Degree",
    icon: "Code2",
    highlights: ["B.Tech CSE CGPA: 7.62", "Mastered C & C++ Fundamentals", "freeCodeCamp Responsive Web Design"]
  },
  {
    year: "2025",
    title: "MERN Stack, Loomify & AI Interview Simulator",
    description: "Developed MERN Personal Training Management System, Loomify Artisan E-Commerce Marketplace in PHP/MySQL, and AI Interview Preparation Chatbot in C++ during Summer Training.",
    badge: "Full Stack + AI",
    icon: "Layers",
    highlights: ["Personal Training System (MERN)", "Loomify E-Commerce Marketplace", "AI Interview Simulator (C++ DSA)"]
  },
  {
    year: "2026",
    title: "Startup Management System & Oracle AI Certifications",
    description: "Engineered full-stack Startup Management System using Laravel, PHP, Eloquent ORM, and MySQL. Earned Oracle Cloud AI Foundation and Oracle Data Platform Certifications.",
    badge: "Laravel & Oracle AI",
    icon: "Sparkles",
    highlights: ["Startup Project Management System", "Oracle Cloud AI Foundation Certified", "Oracle Data Platform Associate"]
  }
];
