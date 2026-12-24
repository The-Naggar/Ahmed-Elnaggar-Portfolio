export type DestinationId =
  | "overview"
  | "projects"
  | "skills"
  | "experience"
  | "tower";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  windowTitle: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  badge?: string;
  description: string;
  tools: string[];
  highlight: string;
  metrics?: ProjectMetric[];
  githubUrl: string;
  /** Desktop 3D ProjectsScene coordinates (3x3 symmetrical facade grid) */
  position: [number, number, number];
}

export interface SkillPillar {
  id: string;
  windowTitle: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  position: [number, number, number];
}

export interface ExperienceItem {
  id: string;
  windowTitle: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  focusLabel: string;
  focusText: string;
  position: [number, number, number];
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

export interface DestinationMeta {
  id: DestinationId;
  num: string;
  shortLabel: string;
  dockTitle: string;
  category: string;
  subtitle: string;
}

export const DESTINATIONS: DestinationMeta[] = [
  {
    id: "overview",
    num: "01",
    shortLabel: "Overview",
    dockTitle: "01 · The Overview",
    category: "About & Introduction",
    subtitle: "Identity, Cairo University & Contact",
  },
  {
    id: "projects",
    num: "02",
    shortLabel: "Projects",
    dockTitle: "02 · The Projects",
    category: "Featured Works",
    subtitle: "Sky130A Silicon, Full-Stack & Embedded",
  },
  {
    id: "skills",
    num: "03",
    shortLabel: "Skills",
    dockTitle: "03 · The Skills",
    category: "Tech Stack & Proficiencies",
    subtitle: "Four Core Engineering Pillars",
  },
  {
    id: "experience",
    num: "04",
    shortLabel: "Experience",
    dockTitle: "04 · The Experience",
    category: "Career & Roles",
    subtitle: "Industry, Robotics & Technical Programs",
  },
  {
    id: "tower",
    num: "05",
    shortLabel: "Resume",
    dockTitle: "05 · The Resume",
    category: "CV & Credentials",
    subtitle: "Cairo Tower Beacon & Full CV",
  },
];

export const OVERVIEW_DATA = {
  name: "Ahmed Elnaggar",
  location: "Cairo, Egypt",
  tagline: "Computer Engineering · Silicon, Systems & Full-Stack",
  bio: "Computer Engineering student blending full-stack web architecture with RTL-to-GDSII silicon design, low-level systems, and autonomous robotics.",
  education: {
    institution: "Cairo University",
    degree: "B.S. Computer Engineering",
    period: "Sept 2023 – May 2028",
    honorTitle: "Dean's Recognition List",
    honorDetail: "Ranked Top 60 among 2,000 students",
  },
  contacts: [
    {
      label: "Email",
      value: "naggar.ahm@gmail.com",
      href: "mailto:naggar.ahm@gmail.com",
    },
    {
      label: "Phone",
      value: "+20 111 904 1533",
      href: "tel:+201119041533",
    },
    {
      label: "GitHub",
      value: "The-Naggar ↗",
      href: "https://github.com/The-Naggar",
      external: true,
    },
    {
      label: "LinkedIn",
      value: "ahmed-elnagar01 ↗",
      href: "https://linkedin.com/in/ahmed-elnagar01",
      external: true,
    },
  ] as ContactItem[],
};

export const PROJECTS_DATA: ProjectItem[] = [
  // Row 1 (y = 47) — Flagship #1 at Top-Left
  {
    id: "systolic-asic",
    windowTitle: "SYSTOLIC ASIC",
    title: "Systolic 2D Convolution Accelerator",
    subtitle: "Sky130A 130nm · 64-PE Signed-Off Silicon",
    featured: true,
    badge: "TAPE-OUT VERIFIED · SKY130A",
    description:
      "64-PE (8×8) weight-stationary systolic array ASIC taped out end-to-end from Verilog RTL to GDSII on Sky130A with 4-SRAM OpenRAM ping-pong buffering.",
    tools: [
      "Verilog RTL",
      "Sky130A (130nm)",
      "LibreLane",
      "OpenRAM",
      "OpenROAD",
      "Icarus Verilog",
    ],
    highlight:
      "118.8 MHz (T_eff 8.41 ns), 0.115 ms (6.9× faster), 1.24 µJ (9.7× less energy), 10.7 mW (-76.8% power), zero-stall shadow weights, 0 DRC/LVS/Antenna & 100% GLS.",
    metrics: [
      { label: "Clock", value: "118.8 MHz" },
      { label: "Energy", value: "1.24 µJ" },
      { label: "Power", value: "10.7 mW" },
      { label: "Signoff", value: "0 Errors" },
    ],
    githubUrl: "https://github.com/The-Naggar/Systolic-2D-Convolution-Accelerator",
    position: [0, 46.2, 15],
  },
  {
    id: "nurserylink",
    windowTitle: "NURSERYLINK",
    title: "NurseryLink",
    subtitle: "Multi-Portal SaaS Platform",
    description:
      "High-performance SaaS platform engineered to streamline nursery administration and family engagement.",
    tools: ["React", "Vite", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    highlight:
      "Architected a strict RBAC routing system with three isolated, secure portals and zero-latency Optimistic UI.",
    githubUrl: "https://github.com/The-Naggar/NurseryLink",
    position: [-12.6, 46.2, 15],
  },
  {
    id: "3d-portfolio",
    windowTitle: "3D PORTFOLIO",
    title: "Immersive Portfolio",
    subtitle: "Real-Time WebGL Cairo Experience",
    description:
      "An interactive, physics-driven 3D web experience mapping professional engineering history to an authentic Cairo night scene.",
    tools: ["React Three Fiber", "WebGL", "Drei", "React Spring", "TypeScript"],
    highlight:
      "Engineered custom 3D mechanical Shish shutters, interactive boat physics, and an adaptive nocturnal mobile edition.",
    githubUrl: "https://github.com/The-Naggar/Ahmed-Elnaggar-Portfolio",
    position: [12.6, 46.2, 15],
  },

  // Row 2 (y = 38.6)
  {
    id: "peerspace",
    windowTitle: "PEERSPACE",
    title: "PeerSpace",
    subtitle: "Full-Stack Academic Collaboration",
    description:
      "Full-stack academic collaboration platform connecting students and instructors with real-time communication.",
    tools: ["TypeScript", "React", "Next.js", "Node.js", "REST APIs"],
    highlight:
      "Implemented intelligent engagement analytics and dynamic dashboards for course management.",
    githubUrl: "https://github.com/The-Naggar/PeerSpace",
    position: [-12.6, 38.6, 15],
  },
  {
    id: "bitboy",
    windowTitle: "BITBOY",
    title: "Bitboy",
    subtitle: "STM32 Handheld Console in ARM Assembly",
    description:
      "Custom handheld gaming console powered by the STM32 microcontroller with retro game emulation.",
    tools: ["ARM Assembly", "C", "STM32", "Embedded Systems"],
    highlight:
      "Implemented TFT display config and a Dino game in ARM assembly, meticulously optimizing embedded memory.",
    githubUrl: "https://github.com/The-Naggar/Bitboy",
    position: [0, 38.6, 15],
  },
  {
    id: "tri-track",
    windowTitle: "TRI-TRACK",
    title: "TRI-TRACK",
    subtitle: "Edge ML Tracking & ESP32 Gimbal",
    description:
      "Mobile application for real-time subject tracking, automated audio transcription, and PDF summarization.",
    tools: ["Flutter", "YOLOv8 (TFLite)", "FFmpeg", "ESP32"],
    highlight:
      "Engineered an auto-framing Pan/Tilt physical gimbal steered via UDP based on edge ML inference.",
    githubUrl: "https://github.com/The-Naggar/app-Tri-track",
    position: [12.6, 38.6, 15],
  },

  // Row 3 (y = 31.0)
  {
    id: "os-scheduler",
    windowTitle: "OS SCHEDULER",
    title: "OS Scheduler",
    subtitle: "Process Scheduling & Context Switching",
    description:
      "Custom operating system process scheduler handling process states, context switching, and resource allocation.",
    tools: ["C/C++", "Systems Programming"],
    highlight:
      "Architected robust FSM logic for prioritization and seamless process life-cycle management.",
    githubUrl: "https://github.com/The-Naggar/os-process-scheduler",
    position: [-12.6, 31.0, 15],
  },
  {
    id: "elevator",
    windowTitle: "ELEVATOR",
    title: "10-Floor Elevator",
    subtitle: "VHDL Digital Controller on FPGA",
    description:
      "Hardware controller logic with intelligent request prioritization and safety interlocks for a 10-floor system.",
    tools: ["VHDL", "FPGA (DE1-CV)", "Digital Logic", "ModelSim"],
    highlight:
      "Designed FSM-based logic, developed self-checking testbenches, and completed full hardware integration.",
    githubUrl: "https://github.com/The-Naggar/Elevator",
    position: [0, 31.0, 15],
  },
  {
    id: "monopoly",
    windowTitle: "MONOPOLY",
    title: "Snake & Ladders Monopoly",
    subtitle: "OOP Software Architecture in C++",
    description:
      "A console-based implementation of a board game designed to master core software architecture.",
    tools: ["C++", "OOP", "Design Patterns"],
    highlight:
      "Heavily utilized inheritance, polymorphism, and encapsulation for highly modular game mechanics.",
    githubUrl: "https://github.com/The-Naggar/Monopoly-Ladder-and-Snake",
    position: [12.6, 31.0, 15],
  },
];

export const SKILLS_DATA: SkillPillar[] = [
  {
    id: "full-stack",
    windowTitle: "FULL STACK",
    title: "Full Stack & System Architecture",
    subtitle: "Distributed APIs, React & Design Systems",
    description:
      "Architecting scalable end-to-end web platforms — uniting distributed system design & robust APIs with intuitive UI/UX design systems, Figma prototyping, and modern frontend engineering.",
    skills: [
      "System Design",
      "UI/UX & Figma",
      "React / Next.js",
      "TypeScript",
      "Node.js / Express",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "REST & WebSockets",
    ],
    position: [-11.5, 43.5, 15],
  },
  {
    id: "data-ml",
    windowTitle: "DATA & ML",
    title: "Data Science & ML",
    subtitle: "End-to-End Pipelines & Modeling",
    description:
      "End-to-end machine learning pipelines, feature engineering, and predictive modeling algorithms.",
    skills: [
      "Python",
      "Pandas / NumPy",
      "scikit-learn",
      "Deep Learning",
      "Data Visualization",
      "Model Deployment",
    ],
    position: [11.5, 43.5, 15],
  },
  {
    id: "low-level",
    windowTitle: "LOW LEVEL",
    title: "Silicon, Systems & Hardware",
    subtitle: "RTL-to-GDSII ASIC, FPGA & Bare-Metal",
    description:
      "RTL-to-GDSII ASIC physical design, bare-metal firmware, digital logic architecture, and embedded hardware systems.",
    skills: [
      "Verilog RTL",
      "Sky130A (130nm) ASIC",
      "LibreLane / OpenROAD",
      "OpenRAM",
      "C / C++",
      "ARM Assembly",
      "VHDL",
      "STM32",
      "FPGA (DE1-CV)",
    ],
    position: [-11.5, 33.0, 15],
  },
  {
    id: "robotics",
    windowTitle: "ROBOTICS",
    title: "Autonomous Robotics",
    subtitle: "ROS2, Motion Control & Path Planning",
    description:
      "Robot Operating System architectures, dynamic motion control, and algorithmic path planning.",
    skills: [
      "ROS2",
      "A* & Dijkstra",
      "RRT / RRT*",
      "MPC / DWA",
      "PID Tuning",
      "Kinematics",
      "SLAM",
    ],
    position: [11.5, 33.0, 15],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "ogtech",
    windowTitle: "OGTECH",
    role: "Software Engineer Intern",
    org: "OGTECH",
    period: "Aug 2026",
    summary:
      'Architected and developed "NurseryLink," a high-performance SaaS platform for nursery administration and family engagement.',
    focusLabel: "Key",
    focusText:
      "Implemented strict RBAC routing with three isolated portals and zero-latency Optimistic UI.",
    position: [-10.2, 43.8, 15],
  },
  {
    id: "curt-robotics",
    windowTitle: "ROBOTICS",
    role: "Autonomous Systems Member",
    org: "CURT Autonomous",
    period: "Present",
    summary:
      "Engineering advanced navigation and control software for autonomous robotic platforms.",
    focusLabel: "Focus",
    focusText:
      "Specializing in path planning algorithms (A*, RRT), motion control techniques, and ROS2 architecture.",
    position: [10.2, 43.8, 15],
  },
  {
    id: "gci-data",
    windowTitle: "GCI DATA",
    role: "Data Science & ML Program",
    org: "GCI",
    period: "Technical Program",
    summary:
      "Mastered end-to-end Machine Learning pipelines and data-driven analysis techniques.",
    focusLabel: "Focus",
    focusText:
      "Feature Engineering, scikit-learn predictive modeling, and Deep Learning integration.",
    position: [-10.2, 35.0, 15],
  },
  {
    id: "depi-web",
    windowTitle: "DEPI WEB",
    role: "Full Stack Web Development",
    org: "DEPI",
    period: "6-Month Intensive",
    summary:
      "Comprehensive enterprise web architecture training program focused on scalable applications.",
    focusLabel: "Focus",
    focusText:
      "Enterprise React architecture, scalable backend APIs, and performance optimization.",
    position: [10.2, 35.0, 15],
  },
];

export const RESUME_DATA = {
  previewPath: "/cv-preview.webp",
  driveUrl:
    "https://drive.google.com/file/d/1QLuEtpfc5XeKGP5PGzfAQewtHLzApMrc/view?usp=sharing",
};
