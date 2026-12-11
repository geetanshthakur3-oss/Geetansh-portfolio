export const PROFILE = {
  name: "Geetansh Thakur",
  role: "Software Development Intern",
  location: "Solan, Himachal Pradesh",
  email: "geetanshthakur3@gmail.com",
  github: "geetanshthakur3-oss",
  githubUrl: "https://github.com/geetanshthakur3-oss",
  leetcode: "geetanshthakur3",
  leetcodeUrl: "https://leetcode.com/u/geetanshthakur3/",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: "2024–2027", label: "BCA" },
  { value: "79.14%", label: "Class XII" },
  { value: "₹10K", label: "Scholarship" },
  { value: "DSA", label: "Active Problem Solver" },
];

export const SKILL_GROUPS = [
  {
    title: "Programming",
    icon: "code" as const,
    skills: [
      { name: "C++", note: "Core language for OOP and DSA practice." },
      { name: "Python", note: "Scripting and problem solving basics." },
    ],
  },
  {
    title: "Core Computer Science",
    icon: "cpu" as const,
    skills: [
      { name: "Data Structures & Algorithms", note: "Regular practice on LeetCode." },
      { name: "Object-Oriented Programming", note: "Classes, objects, abstraction." },
      { name: "DBMS", note: "Relational concepts and queries." },
      { name: "File Handling", note: "Persistent storage in C++ projects." },
    ],
  },
  {
    title: "Developer Tools",
    icon: "terminal" as const,
    skills: [
      { name: "Git", note: "Version control fundamentals." },
      { name: "GitHub", note: "Hosting and sharing code." },
      { name: "VS Code", note: "Primary development environment." },
    ],
  },
];

export const PROJECTS = [
  {
    title: "Library Management System",
    tech: "C++",
    highlight: "OOP + File Handling",
    githubUrl: "",
    description:
      "A console-based library management application built with Object-Oriented Programming and File Handling. It streamlines day-to-day library operations such as managing the book catalogue, issuing and returning books, and tracking member records — all persisted to file storage so no data is lost between sessions.",
    features: [
      "Book catalogue management",
      "Issue and return books",
      "Member record management",
      "Search books and members",
      "Persistent file storage",
      "Menu-driven interface",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications",
    institution: "CGC University, Mohali",
    period: "2024 – 2027",
    detail: "Currently pursuing",
  },
  {
    degree: "Class XII",
    institution: "Govt. Sr. Sec. School, Kuthar",
    period: "HP Board",
    detail: "79.14%",
  },
];

export const HOBBIES = [
  { name: "Coding", note: "Building small projects and practising DSA." },
  { name: "Debates", note: "Structured thinking and clear communication." },
  { name: "Kabaddi", note: "Teamwork, focus and discipline." },
];
