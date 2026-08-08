export interface Achievement {
  title: string;
  category: string;
  description: string;
  date: string;
  iconName: string;
  badge: string;
  metric?: string;
  color: string;
}

export const achievementsData: Achievement[] = [
  {
    title: "Oracle Cloud Infrastructure Certified AI Foundation Associate",
    category: "Professional Certification",
    description: "Certified by Oracle in Cloud Infrastructure AI concepts, Machine Learning fundamentals, and cloud AI architecture.",
    date: "March 2026",
    iconName: "Award",
    badge: "Oracle Certified",
    metric: "Oracle AI",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Oracle Data Platform Certified Foundation Associate",
    category: "Professional Certification",
    description: "Certified in Oracle Data Platform fundamentals, relational databases, data warehousing, and cloud data management.",
    date: "March 2026",
    iconName: "Award",
    badge: "Oracle Certified",
    metric: "Oracle Data",
    color: "from-indigo-500 to-blue-500"
  },
  {
    title: "Human Computer Interaction",
    category: "NPTEL Certification",
    description: "Completed comprehensive certification course on HCI principles, user-centered design, and accessibility from Swayam NPTEL.",
    date: "April 2026",
    iconName: "CheckCircle2",
    badge: "Swayam NPTEL",
    metric: "HCI Merit",
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "ILT: Distributed Systems and Transactions",
    category: "MongoDB Badge",
    description: "Awarded MongoDB Credly badge for expertise in distributed database systems, transactional isolation, and cluster management.",
    date: "August 2025",
    iconName: "Zap",
    badge: "Credly Badge",
    metric: "MongoDB",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "MongoDB Tech Savvy Engagement Manager",
    category: "MongoDB Badge",
    description: "Issued official Credly badge by MongoDB recognizing technical leadership and engagement management skills.",
    date: "July 2025",
    iconName: "Zap",
    badge: "Credly Badge",
    metric: "MongoDB",
    color: "from-purple-500 to-violet-500"
  },
  {
    title: "Basics of DSA using C++",
    category: "Technical Certification",
    description: "Certified by Centre for Professional Enhancement for mastering core Data Structures & Algorithms in C++.",
    date: "July 2025",
    iconName: "Award",
    badge: "CPE Certified",
    metric: "DSA C++",
    color: "from-amber-500 to-yellow-500"
  },
  {
    title: "Computer Communications - University of Colorado",
    category: "Academic Certification",
    description: "Certified in computer networking principles, TCP/IP protocol stacks, and network communications.",
    date: "November 2024",
    iconName: "Award",
    badge: "Uni of Colorado",
    metric: "Networking",
    color: "from-rose-500 to-pink-500"
  },
  {
    title: "Legacy Responsive Web Design V8",
    category: "Web Development",
    description: "Certified by freeCodeCamp in modern HTML5, CSS3, Flexbox, CSS Grid, and responsive web accessibility.",
    date: "November 2023",
    iconName: "CheckCircle2",
    badge: "freeCodeCamp",
    metric: "Web Design",
    color: "from-cyan-500 to-blue-500"
  }
];
