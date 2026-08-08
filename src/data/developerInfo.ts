export interface DeveloperInfo {
  name: string;
  fullName: string;
  title: string;
  role: string;
  bio: string;
  tagline: string;
  status: string;
  location: string;
  email: string;
  mobile: string;
  github: string;
  linkedin: string;
  twitter: string;
  portfolio: string;
  education: {
    degree: string;
    institution: string;
    score: string;
    period: string;
  }[];
  codeSnippet: string;
}

export const developerInfo: DeveloperInfo = {
  name: "Sai Prasad Reddy",
  fullName: "Poola Sai Prasad Reddy",
  title: "Full Stack Developer | B.Tech CSE Student",
  role: "Full Stack Developer",
  tagline: "Building full-stack web applications, RESTful APIs, and AI prep platforms with React, Node, Laravel, and C++.",
  bio: "Computer Science & Engineering undergraduate at Lovely Professional University (CGPA: 7.62). Experienced in building full-stack web platforms using React.js, Node.js, Express, MongoDB, PHP, Laravel, and MySQL with a strong foundation in C++ and Data Structures & Algorithms.",
  status: "Available for Software Engineering Roles & Projects",
  location: "Punjab / Andhra Pradesh, India",
  email: "saiprasadreddy2137@gmail.com",
  mobile: "+91-7013085590",
  github: "https://www.github.com/Saiprasad2137",
  linkedin: "https://www.linkedin.com/in/saiprasad-reddy-poola-a1817a2a2/",
  twitter: "https://twitter.com/saiprasadreddy",
  portfolio: "https://saiprasad2137.github.io/Portfolio/",
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Lovely Professional University (Punjab, India)",
      score: "CGPA: 7.62",
      period: "August 2023 - Present"
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Alva's P.U. College (Mangalore, Karnataka)",
      score: "Percentage: 95.17%",
      period: "August 2020 - March 2022"
    },
    {
      degree: "Matriculation (CISCE)",
      institution: "Vasishta School (Madanapalle, Andhra Pradesh)",
      score: "Percentage: 91.67%",
      period: "March 2019 - March 2020"
    }
  ],
  codeSnippet: `const developer = {
  name: "Poola Sai Prasad Reddy",
  education: "B.Tech CSE @ LPU",
  stack: ["React.js", "Node.js", "MongoDB", "PHP/Laravel", "C++"],
  status: "Available for Hire",
  contact: "saiprasadreddy2137@gmail.com"
};`,
};
