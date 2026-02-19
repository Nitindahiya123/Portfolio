export const projects = [
  {
    id: "student-management-system",
    title: "Student Management System",
    subtitle: "Academic Dashboard for Student Records and Performance",
    type: "Resume Project",
    period: "Mar 2025",
    tech: ["HTML", "CSS", "JavaScript", "REST APIs"],
    metrics: ["40% faster data entry workflow", "Full CRUD student management"],
    highlights: [
      "Built a responsive student dashboard with search, filter, and enrollment workflows.",
      "Implemented complete CRUD operations with REST-style data handling patterns.",
      "Added transcript editing, CGPA calculation, and attendance tracking in one interface."
    ],
    links: {
      github: "",
      demo: "../student-management-system/project.html",
      caseStudy: "projects/student-management.html"
    },
    deck: {
      command: "INIT-SMS",
      short: "Student Sys",
      orbitIndex: 0,
      priority: "high"
    },
    featured: true,
    status: "Case Study"
  },
  {
    id: "offline-mcq-portal",
    title: "Offline MCQ Portal",
    subtitle: "Role-Based Exam System with Local Persistence",
    type: "Featured Extra",
    period: "2025",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    metrics: ["Timed auto-submit engine", "Role-based admin and student flows"],
    highlights: [
      "Created an admin panel for subject publishing and question bank management.",
      "Built timed exam flow with progress tracking, auto-submit, and score breakdown.",
      "Persisted users, subjects, and attempts with browser storage for offline use."
    ],
    links: {
      github: "",
      demo: "../OES-Firestore-App/exam_system_firestore.html",
      caseStudy: "projects/offline-mcq-portal.html"
    },
    deck: {
      command: "SYNC-MCQ",
      short: "MCQ Portal",
      orbitIndex: 1,
      priority: "high"
    },
    featured: true,
    status: "Live Demo"
  },
  {
    id: "ai-powered-chatbot",
    title: "AI-Powered Chatbot",
    subtitle: "NLP-Based Intent Recognition Assistant",
    type: "Resume Project",
    period: "Jan 2025",
    tech: ["Python", "NLP", "Data Structures"],
    metrics: ["85%+ intent accuracy", "Sub-500ms response handling"],
    highlights: [
      "Implemented intent recognition logic for real-time conversational understanding.",
      "Designed context-aware response flow to keep answers relevant and consistent.",
      "Optimized algorithm paths to reduce response latency below 500ms."
    ],
    links: {
      github: "",
      demo: "",
      caseStudy: ""
    },
    deck: {
      command: "NLP-BOT",
      short: "AI Bot",
      orbitIndex: 2,
      priority: "medium"
    },
    featured: false,
    status: "Summary"
  },
  {
    id: "netflix-homepage-clone",
    title: "Netflix Homepage Clone",
    subtitle: "Pixel-Perfect Streaming UI Recreation",
    type: "Resume Project",
    period: "May 2024",
    tech: ["HTML5", "CSS3", "JavaScript"],
    metrics: ["95+ Lighthouse performance", "Responsive multi-device layout"],
    highlights: [
      "Recreated Netflix-style homepage with immersive hero and content rail interactions.",
      "Used Grid, Flexbox, transitions, and hover states to improve visual quality.",
      "Optimized frontend rendering for smooth interaction and high performance score."
    ],
    links: {
      github: "",
      demo: "../Netflix/index.html",
      caseStudy: ""
    },
    deck: {
      command: "PIX-NFX",
      short: "Netflix UI",
      orbitIndex: 3,
      priority: "medium"
    },
    featured: false,
    status: "Live Demo"
  }
];
