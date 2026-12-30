// Personal Information - Edit this file to update your portfolio content

export const personalInfo = {
  name: "Hiten Gupta",
  title: "Junior Software Engineer & CS Graduate",
  email: "hitengupta12345@gmail.com",
  phone: "+61 415 765 047",
  location: "Adelaide, SA",
  bio:
    "Computer Science graduate from the University of Adelaide and Junior Software Engineer at Ortomi, where I build embedded firmware for robot companions shipped to 66+ countries. Outside work I build full-stack TypeScript apps, and I enjoy embedded systems and competitive programming.",
  resumeUrl: "/resume.pdf",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/hiten011",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/hitengupta-/",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/hiten_011/",
    icon: "code",
  },
];

export const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "C/C++", icon: "SiCplusplus" },
      { name: "Java", icon: "DiJava" },
      { name: "Python", icon: "SiPython" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "JavaScript", icon: "SiJavascript" },
      { name: "Embedded C", icon: "SiC" },
      { name: "Bash", icon: "SiGnubash" },
      { name: "MATLAB", icon: "SiMathworks" },
    ],
  },
  {
    category: "Web",
    skills: [
      { name: "React", icon: "SiReact" },
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "Node.js", icon: "SiNodedotjs" },
      { name: "NestJS", icon: "SiNestjs" },
      { name: "Vue.js", icon: "SiVuedotjs" },
      { name: "Express", icon: "SiExpress" },
      { name: "Flask", icon: "SiFlask" },
      { name: "HTML/CSS", icon: "SiHtml5" },
      { name: "Tailwind", icon: "SiTailwindcss" },
      { name: "Bootstrap", icon: "SiBootstrap" },
    ],
  },
  {
    category: "Embedded",
    skills: [
      { name: "ESP32", icon: "SiEspressif" },
      { name: "STM32", icon: "SiStmicroelectronics" },
      { name: "Arduino", icon: "SiArduino" },
      { name: "FreeRTOS", icon: "SiEspressif" },
      { name: "PlatformIO", icon: "SiPlatformio" },
    ],
  },
  {
    category: "Databases & Tools",
    skills: [
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "MySQL", icon: "SiMysql" },
      { name: "MongoDB", icon: "SiMongodb" },
      { name: "Docker", icon: "SiDocker" },
      { name: "AWS", icon: "SiAmazonwebservices" },
      { name: "Linux", icon: "SiLinux" },
      { name: "OpenCV", icon: "SiOpencv" },
      { name: "Git", icon: "SiGit" },
    ],
  },
];

// Legacy format for backward compatibility
export const skills = {
  languages: ["C/C++", "Java", "Python", "TypeScript", "JavaScript", "Embedded C", "Bash", "MATLAB"],
  web: ["React", "Next.js", "Node.js", "NestJS", "Vue.js", "Express", "Flask", "HTML/CSS", "Tailwind", "Bootstrap"],
  embedded: ["ESP32", "STM32", "Arduino", "FreeRTOS", "PlatformIO"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "AWS", "Linux", "OpenCV", "Git"],
};

export const projects = [
  {
    id: 1,
    title: "Mr Nuts & Bolts",
    description: "An inventory app for a fastener business, bringing stock, van stock, driver sales and reporting into one place. Pack jobs convert between pieces, weight and length, and the app warns before reserved stock is used. In active development.",
    technologies: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Drizzle"],
    features: [
      "Pack jobs that reserve and convert stock",
      "Printable labels for inventory items and pack jobs",
      "Playwright end-to-end tests run in CI",
    ],
    liveUrl: "",
    githubUrl: "",
    date: "Nov 2026 - Present",
  },
  {
    id: 2,
    title: "SketchVR",
    description: "A web platform that turns IFC/BIM building models into interactive 3D and VR scenes. Upload a model once, share it by link or QR code, and open it on a phone, desktop or VR headset. Built by a team of 5 for Sketsch Design Engineering and Drafting as a university capstone.",
    technologies: ["React", "Three.js", "Express", "Supabase"],
    features: [
      "Converts IFC/BIM models to browser-ready 3D",
      "Sharing by unique link or QR code",
      "Backend route tests run in GitHub Actions",
    ],
    liveUrl: "",
    githubUrl: "",
    date: "Apr 2026 - Jun 2026",
  },
  {
    id: 3,
    title: "Autonomous Delivery Robot",
    description: "C firmware for an STM32 NUCLEO-G474RE that drives a Kobuki robot. It works out the test-area layout, finds the open route past walls and ledges, and lines up with an ultrasonic sensor to deliver a parcel. Built in a team of 3.",
    technologies: ["C", "STM32", "CMake"],
    features: [
      "State machine covering search, pathfinding, delivery and faults",
      "Median-filtered ultrasonic scans for alignment",
      "PC simulator that runs the firmware without the robot",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/hiten011/MicroControllingProject",
    date: "Oct 2026 - Nov 2026",
  },
  {
    id: 4,
    title: "ETL: FreeRTOS Fix for ESP32",
    description: "A merged contribution to the Embedded Template Library, an open-source C++ library. Its FreeRTOS mutex failed to compile on ESP-IDF and Arduino-ESP32 because the headers live in a different folder there; the fix detects the right path at compile time.",
    technologies: ["C++", "FreeRTOS", "ESP-IDF"],
    features: [
      "Merged into the upstream library",
      "Works with both standard and ESP-IDF header layouts",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/ETLCPP/etl/pull/1570",
    date: "Aug 2026",
  },
  {
    id: 5,
    title: "CatWiz",
    description: "A 13-level AI prompt injection challenge built for the AIML Club, where players try to trick an AI into revealing a hidden password. Each level introduces tougher guardrails, making it progressively harder to jailbreak the model. Ran the event live with 40+ participants.",
    technologies: ["React", "Express", "MySQL", "Google OAuth"],
    features: [
      "13 progressively harder prompt injection levels",
      "Google OAuth for player authentication",
      "Deployed on Render for the live event",
    ],
    liveUrl: "https://catwiz.aimlclub.org/",
    githubUrl: "",
    date: "Dec 2025 - Feb 2026",
  },
  {
    id: 6,
    title: "Cinematch",
    description: "A Tinder-style movie recommendation app that adapts suggestions based on how you swipe. Uses a custom scoring algorithm that weighs movie metadata to figure out what you actually like, not just what’s popular. Built with a team of 4.",
    technologies: ["Express.js", "MySQL", "Vue.js"],
    features: [
      "Custom scoring algorithm for personalized recommendations",
      "Responsive swipe-based UI with smooth animations",
      "Collaborative development with GitHub code reviews",
    ],
    liveUrl: "https://www.youtube.com/watch?v=R5sl3WtY2os",
    githubUrl: "https://github.com/hiten011/cinematch",
    date: "Apr 2025 - Dec 2025",
  },
  {
    id: 7,
    title: "SmartCourse Advisor",
    description: "A hackathon app that helps University of Adelaide students choose courses. It combines peer ratings and reviews with an AI advisor that suggests courses based on your degree path, interests and workload.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    features: [
      "Peer ratings and reviews for courses",
      "AI chatbot for course suggestions",
      "Saved plans for comparing courses",
    ],
    liveUrl: "https://smart-course-advisor.vercel.app",
    githubUrl: "https://github.com/hiten011/smart-course-advisor",
    date: "Sep 2025",
  },
  {
    id: 8,
    title: "LinkedIn Queens Solver",
    description: "A C++ solver for LinkedIn's Queens puzzle. It reads a screenshot of the board with OpenCV, works out the grid and its regions, and solves it with a constraint-based backtracking algorithm.",
    technologies: ["C++", "OpenCV", "Make"],
    features: [
      "Detects the grid from a screenshot",
      "Constraint-based backtracking solver",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/hiten011/linkedIn-queens",
    date: "Sep 2025",
  },
  {
    id: 9,
    title: "Minesweeper 2.0",
    description: "A from-scratch rebuild of Minesweeper in C++ with a focus on clean object-oriented design. Built as a university project to explore how encapsulation and modular architecture can make even a simple game easier to extend and maintain.",
    technologies: ["C++", "OOP", "SFML"],
    features: [
      "Object-oriented architecture with encapsulation and inheritance",
      "Modular game design for easy extensibility",
      "Custom graphics rendering with SFML",
    ],
    liveUrl: "",
    githubUrl: "https://github.com/hiten011/minesweeper2.0",
    date: "Sep 2024 - Oct 2024",
  },
  {
    id: 10,
    title: "Tic-Tac-Toe with Computer",
    description: "A MATLAB-based Tic-Tac-Toe game with an AI opponent that plays at three difficulty levels. The computer uses a decision-tree algorithm to make strategic moves, from beginner-friendly to nearly unbeatable.",
    technologies: ["MATLAB"],
    features: [
      "Three AI difficulty levels using decision trees",
      "Two-player and single-player modes",
      "Interactive GUI with a clean game interface",
    ],
    liveUrl: "https://youtu.be/lXfXcoInFVs",
    githubUrl: "https://github.com/hiten011/TIC-TAC-TOE-Computer",
    date: "May 2024",
  },
  {
    id: 11,
    title: "Investment Tracker",
    description: "A full-stack web app built as my CS50 final project to track personal investments across stocks, crypto, mutual funds, real estate, and more. Features a real-time net worth calculator and visual analytics to help you see where your money actually is.",
    technologies: ["Python", "Flask", "SQL", "HTML", "CSS", "JavaScript"],
    features: [
      "Tracks multiple asset classes in one dashboard",
      "Real-time net worth calculator",
      "Visual analytics and portfolio breakdown",
    ],
    liveUrl: "https://www.youtube.com/watch?v=RoQRuSm7XMQ",
    githubUrl: "https://github.com/hiten011/Investment-Tracker",
    date: "Nov 2023 - Dec 2023",
  },
];

export const experience = [
  {
    id: 1,
    role: "Junior Software Engineer",
    company: "Ortomi",
    location: "Adelaide, SA",
    period: "Mar 2026 - Present",
    responsibilities: [
      "Developing embedded firmware in C/C++ for ESP32-based robot companions, a consumer product shipped to 66+ countries with 5,000+ units sold",
      "Optimized ESP32 Non-Volatile Storage (NVS) data storage logic, achieving a 66x read/write speed improvement",
      "Reduced LittleFS overhead by 500ms through a file caching strategy for frequently accessed files",
      "Diagnosed and resolved firmware issues reported by customers",
      "Added automated firmware tests with GoogleTest, run in CI alongside firmware builds",
      "Worked on a serverless AWS backend (SAM, DynamoDB) and its integration tests",
    ],
  },
  {
    id: 2,
    role: "Software Engineer Intern",
    company: "Ortomi",
    location: "Adelaide, SA",
    period: "Dec 2025 - Mar 2026",
    responsibilities: [
      "Worked on embedded firmware in C/C++ for ESP32-based robot companions",
      "Built a QR-code-based diagnostic tool to retrieve and analyze ESP32 core dump backtraces, reducing firmware debugging turnaround time",
    ],
  },
  {
    id: 3,
    role: "Software Development Intern",
    company: "James Anthony Consulting",
    location: "Adelaide, SA",
    period: "Jul 2025 - Oct 2025",
    responsibilities: [
      "Delivered features for two client-facing applications (Slow Tours, TestInvest) using React and Express.js",
      "Identified and resolved responsive UI bugs, improving layout consistency across screen sizes",
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Science (Advanced)",
  school: "University of Adelaide",
  location: "Adelaide, SA",
  period: "Graduated: Dec, 2026",
  gpa: "6.5/7.0",
  scholarship: "30% Global Citizens Scholarship",
  coursework: [
    "Web & Database Computing",
    "System Programming",
    "Software Engineering",
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Computer System",
    "Mathematics IA & IB",
  ],
};

export const additionalInfo = {
  activities: [
    "Volunteer at YouX",
    "Active in AUCPL",
    "LeetCode Contests participant",
    "AI/ML Club Finance Treasurer & Web Developer",
  ],
  hobbies: ["Investing in stock market", "Playing badminton"],
  certifications: [
    "Data Structures & Algorithms in Java – Apna College",
    "CS50: Introduction to Computer Science – Harvard (edX)",
  ],
};
