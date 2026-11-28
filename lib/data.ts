import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import { FaHtml5, FaReact, FaNodeJs, FaPython, FaJava, FaDocker, FaGitAlt, FaLinux, FaFigma } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import {
  TbBrandNextjs,
  TbBrandTypescript,
  TbBrandReactNative,
  TbApi,
  TbTerminal2,
  TbUserShield,
  TbNetwork,
  TbBug,
  TbFileText,
} from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiNestjs,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiSqlite,
  SiPrisma,
  SiSupabase,
  SiFlask,
  SiPytorch,
  SiTensorflow,
  SiKeras,
  SiScikitlearn,
  SiOpencv,
  SiFastapi,
  SiHuggingface,
  SiLangchain,
  SiApachespark,
  SiExpress,
  SiRedux,
  SiBootstrap,
  SiExpo,
  SiGo,
  SiGithubactions,
  SiLatex,
} from "react-icons/si";

import cover_drowsiness from "../public/assets/covers/drowsiness.jpg";
import cover_crop from "../public/assets/covers/crop-disease.jpg";
import cover_misinfo from "../public/assets/covers/misinformation.jpg";
import cover_pm from "../public/assets/covers/predictive-maintenance.jpg";
import cover_warm from "../public/assets/covers/warm-radio.jpg";
import cover_blizbi from "../public/assets/covers/blizbi.jpg";
import cover_raey from "../public/assets/covers/raey.jpg";
import cover_ecommerce from "../public/assets/covers/ecommerce.jpg";
import air_bnb_1 from "../public/assets/air-bnb-1.png";
import air_bnb_2 from "../public/assets/air-bnb-2.png";
import air_bnb_3 from "../public/assets/air-bnb-3.png";
import air_bnb_4 from "../public/assets/air-bnb-4.png";
import air_bnb_5 from "../public/assets/air-bnb-5.png";
import air_bnb_6 from "../public/assets/air-bnb-6.png";
import air_bnb_7 from "../public/assets/air-bnb-7.png";
import air_bnb_8 from "../public/assets/air-bnb-8.png";
import air_bnb_9 from "../public/assets/air-bnb-9.png";
import hs_mt_1 from "../public/assets/hs-mt-1.png";
import hs_mt_2 from "../public/assets/hs-mt-2.png";
import hs_mt_3 from "../public/assets/hs-mt-3.png";
import hs_mt_4 from "../public/assets/hs-mt-4.png";
import hs_mt_5 from "../public/assets/hs-mt-5.png";
import hs_mt_6 from "../public/assets/hs-mt-6.png";
import hs_mt_7 from "../public/assets/hs-mt-7.png";
import hs_mt_8 from "../public/assets/hs-mt-8.png";
import hs_mt_9 from "../public/assets/hs-mt-9.png";
import hs_mt_10 from "../public/assets/hs-mt-10.png";
import hs_mt_11 from "../public/assets/hs-mt-11.png";
import hs_mt_12 from "../public/assets/hs-mt-12.png";

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Anwar Gashaw",
  fullName: "Anwar Gashaw Yimam",
  role: "AI Engineer & Full-Stack Developer",
  location: "Addis Ababa, Ethiopia",
  email: "anathe2541@gmail.com",
  phone: "+251946214399",
  /**
   * Put a PDF at public/cv/Anwar_Gashaw_CV.pdf and the Download CV button appears
   * on the next build. Use a public version: no passport number or date of birth.
   */
  cvPath: "/cv/Anwar_Gashaw_CV.pdf",
  headline: "I build machine-learning systems and the products around them.",
  intro:
    "MSc student in Artificial Intelligence at Addis Ababa University and a full-stack engineer who ships. I train and evaluate models for vision and language, then build the APIs, web and mobile apps that put them in front of people.",
  about: [
    "I started as a full-stack developer and have built production platforms for clients in Ethiopia, Norway and the US: React and Next.js frontends, Node, NestJS and Flask backends, SQL and MongoDB data layers, all shipped with Docker.",
    "My focus now is applied AI: computer vision, NLP and LLM systems with RAG, and models that stay reliable when the data shifts. I graduated from Addis Ababa University with a BSc in Electrical & Computer Engineering, with Great Distinction (CGPA 3.74), and I'm now doing an MSc in AI there. My thesis is on open-set recognition under distribution shift, and I co-authored a PanAfriCon AI 2026 paper on fairness in pedestrian detection.",
  ],
  facts: [
    { label: "Based in", value: "Addis Ababa, Ethiopia" },
    { label: "BSc CGPA", value: "3.74 / 4.00" },
    { label: "Freelance", value: "Available · remote" },
    { label: "Languages", value: "English, Amharic, Arabic" },
  ],
  socials: {
    github: "https://github.com/reyan2541",
    linkedin: "https://www.linkedin.com/in/anwar-gashaw-yimam-518335260/",
    huggingface: "https://huggingface.co/anathe2541",
    upwork: "https://www.upwork.com/freelancers/~0172181230919ec94f?mp_source=share",
  },
};

export const stats = [
  { value: 3, suffix: "+", label: "Years of experience" },
  { value: 15, suffix: "+", label: "Projects completed" },
  { value: 3, suffix: "", label: "Countries of clients" },
  { value: 450, suffix: "+", label: "Code commits" },
];

/* ------------------------------------------------------------------ */
/* Experience & education (newest first)                               */
/* ------------------------------------------------------------------ */

export type TimelineItem = {
  id: string;
  date: string;
  title: string;
  org: string;
  place?: string;
  detail?: string;
};

export const experiences: TimelineItem[] = [
  {
    id: "amplitude",
    date: "Feb 2025 – Jul 2026",
    title: "Full Stack Developer & AI Engineer",
    org: "Amplitude Ventures",
    place: "Remote · Stavanger, Norway",
    detail:
      "Built AI-powered web apps and scalable backend services with React, React Native, Python/Flask, NestJS and Express, on PostgreSQL, MySQL and MongoDB, shipped with Docker.",
  },
  {
    id: "jclass",
    date: "Dec 2025 – Mar 2026",
    title: "Full Stack Developer & AI Engineer",
    org: "J-Class Solutions",
    place: "Remote · Danbury, USA",
    detail:
      "Developed AI applications that integrate LLMs and RAG pipelines behind scalable APIs. Ran containerised development and deployment, automation scripts and production support.",
  },
  {
    id: "mint",
    date: "Aug 2024 – Dec 2025",
    title: "Junior Full Stack Software & Network Engineer (Intern)",
    org: "Ministry of Innovation and Technology",
    place: "Addis Ababa",
    detail:
      "Contributed to enterprise applications, including the Store Management and TV Management systems, across frontend, backend, testing and integration (React, Node.js, Express, MongoDB).",
  },
  {
    id: "stem4kids",
    date: "Jul 2024 – Jan 2025",
    title: "Assistant Teacher, Web Development",
    org: "STEM 4 Kids",
    place: "Addis Ababa",
    detail: "Taught web development to students taking it as a subject.",
  },
  {
    id: "skyhub",
    date: "Jun 2024 – Nov 2024",
    title: "Full Stack & Front-end Developer",
    org: "SkyHub Technology Solutions",
  },
  {
    id: "mereb",
    date: "Jan 2024 – Jun 2024",
    title: "Full Stack Developer",
    org: "Mereb Technologies",
  },
  {
    id: "alx",
    date: "May 2023 – Aug 2023",
    title: "Front-end Developer",
    org: "ALX Ethiopia",
  },
];

export const education: TimelineItem[] = [
  {
    id: "msc-ai",
    date: "2025 – 2027",
    title: "MSc in Artificial Intelligence",
    org: "Addis Ababa University",
    detail: "Thesis: shift-aware distance calibration for open-set recognition.",
  },
  {
    id: "msc-e40",
    date: "Sep 2026 – Jun 2028",
    title: "MSc in Automation & Digital Manufacturing (Éthiopie 4.0)",
    org: "Addis Ababa University",
  },
  {
    id: "bsc",
    date: "Jul 2021 – Jun 2025",
    title: "BSc in Electrical & Computer Engineering (Computer)",
    org: "Addis Ababa University",
    detail: "Graduated with Great Distinction: CGPA 3.74 (major 3.66), national exit exam 80%.",
  },
];

export const certifications: TimelineItem[] = [
  {
    id: "frontier-tech",
    date: "Completed",
    title: "Frontier Tech Leaders: Ethiopia Machine Learning Bootcamp",
    org: "UNDP, UN Technology Bank & MInT",
  },
  {
    id: "insa",
    date: "Jan 2025",
    title: "3rd Cyber Talent Summer Camp",
    org: "INSA & Addis Ababa Science and Technology University",
  },
  {
    id: "ess",
    date: "Aug 2024",
    title: "Appreciation: second Agricultural Census preparation",
    org: "Ethiopian Statistical Service",
  },
  {
    id: "aalto-5g",
    date: "Apr – May 2024",
    title: "5G for Business and Entrepreneurs",
    org: "Aalto University & Addis Ababa Institute of Technology",
  },
  {
    id: "uee",
    date: "2021",
    title: "Top score in the national university entrance exam (623)",
    org: "Memhir Akalewold Secondary School, Dessie",
  },
  {
    id: "egsec",
    date: "2018",
    title: "Grade 10 national exam: 9 A's, Very Great Distinction",
    org: "NEAEA",
  },
  {
    id: "ibm-clean-code",
    date: "2023",
    title: "Clean Code and Software Architecture",
    org: "Coursera (IBM)",
  },
  {
    id: "fcc",
    date: "2022",
    title: "Full Stack Web Development",
    org: "freeCodeCamp",
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "ai" | "web" | "client";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory[];
  date?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  status?: string;
  metric?: { value: string; label: string };
  cover?: StaticImageData;
  photos?: StaticImageData[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "drowsiness",
    title: "Driver Drowsiness Detection",
    cover: cover_drowsiness,
    category: ["ai"],
    summary:
      "Real-time driver fatigue monitoring that fuses an EfficientNet-B0 classifier with an eye-aspect-ratio signal from MediaPipe face landmarks, and sounds an alarm before an accident happens.",
    highlights: [
      "Classifies Awake, Drowsy and Yawning from a live webcam feed",
      "Transfer learning on the MRL Eye dataset",
      "Gradio dashboard with HUD overlay, deployed on Hugging Face Spaces",
    ],
    tech: ["PyTorch", "EfficientNet-B0", "MediaPipe", "OpenCV", "Gradio"],
    metric: { value: "98.75%", label: "accuracy / macro-F1" },
    links: [
      { label: "Live demo", href: "https://huggingface.co/spaces/anathe2541/driver-drowsiness-detection" },
      { label: "Source", href: "https://github.com/reyan2541/driver-drowsiness-detection" },
    ],
  },
  {
    id: "crop-disease",
    title: "AI Crop Disease Detection",
    cover: cover_crop,
    category: ["ai"],
    date: "Jun 2024 – May 2025",
    summary:
      "A mobile-first computer vision system that lets farmers photograph a leaf and get a real-time disease diagnosis, built for low-resource agricultural settings.",
    highlights: [
      "MobileNetV3 trained on thousands of labelled crop images",
      "Preprocessing, augmentation and evaluation pipeline",
      "Flask prediction API, React Native app, MongoDB history",
    ],
    tech: ["TensorFlow", "MobileNetV3", "Flask", "React Native", "MongoDB"],
    metric: { value: "94%+", label: "test accuracy" },
  },
  {
    id: "misinformation",
    title: "Multilingual Misinformation & Hate Speech Detection",
    cover: cover_misinfo,
    category: ["ai"],
    date: "Jul 2025 – Mar 2026",
    summary:
      "An NLP system that flags misinformation, hate speech and harmful narratives across languages using transformer models and LLMs.",
    highlights: [
      "Transformer-based classifiers for multilingual text",
      "Automated preprocessing and inference pipelines",
      "Workflow orchestration for continuous analysis",
    ],
    tech: ["Transformers", "LLMs", "Python", "NLP"],
  },
  {
    id: "predictive-maintenance",
    title: "Predictive Maintenance & Failure-Risk System",
    cover: cover_pm,
    category: ["ai", "web"],
    summary:
      "A decision-support web app that estimates equipment failure risk from operating parameters, explains each estimate with SHAP, recommends a maintenance action and tracks the resulting request.",
    highlights: [
      "Three-tier design: React SPA, Express API, FastAPI model service",
      "scikit-learn model with SHAP explanations, trained on AI4I 2020",
      "Built in Scrum sprints with tests in pytest, Jest and Supertest",
    ],
    tech: ["scikit-learn", "SHAP", "FastAPI", "React", "Express", "MySQL"],
    status: "In progress",
  },
  {
    id: "warm-radio",
    title: "WARM Radio Station Platform",
    cover: cover_warm,
    links: [{ label: "Live site", href: "https://warmmusic.net/" }],
    category: ["web", "client"],
    date: "Apr 2025 – Jun 2026",
    summary:
      "The website and digital platform for WARM Radio, an international radio organisation, presenting its programmes, presenters, station information and digital content.",
    highlights: [
      "Landing page and core web interfaces",
      "Responsive experience for a real listening audience",
      "Content structure for programmes and presenters",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Node.js"],
  },
  {
    id: "blizbi",
    title: "Blizbi Website & Admin Dashboard",
    cover: cover_blizbi,
    links: [{ label: "Live site", href: "https://www.blizbi.no/" }],
    category: ["web", "client"],
    date: "Apr 2025 – Mar 2026",
    summary:
      "A production web platform and admin dashboard for an international client, shaped around the client's business operations.",
    highlights: [
      "Public website plus an admin dashboard",
      "Responsive UI and core business functionality",
      "Delivered to production for an international client",
    ],
    tech: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: "raey",
    title: "RAEY Digital Ethiopia Website",
    cover: cover_raey,
    links: [{ label: "Live site", href: "https://raeydigitalethiopia.com/" }],
    category: ["web", "client"],
    date: "Jul 2026 – Aug 2026",
    summary:
      "The corporate website for RAEY Digital Ethiopia Technology PLC, a company offering software, AI, cloud, cybersecurity and digital transformation services.",
    highlights: [
      "Presents the company's services and capabilities",
      "Animated, responsive marketing experience",
      "Built to win and inform prospective clients",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Motion"],
  },
  {
    id: "airbnb",
    title: "Airbnb Clone",
    category: ["web"],
    summary:
      "A full-stack rental marketplace built with Next.js, with complete user authentication, listings and image hosting on Supabase.",
    highlights: [
      "Auth, listings, favourites and bookings",
      "PostgreSQL with Prisma ORM",
      "Image storage on Supabase",
    ],
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Supabase", "PostgreSQL", "Prisma"],
    cover: air_bnb_1,
    photos: [air_bnb_1, air_bnb_2, air_bnb_3, air_bnb_4, air_bnb_5, air_bnb_6, air_bnb_7, air_bnb_8, air_bnb_9],
  },
  {
    id: "hospital",
    title: "Hospital Management System",
    category: ["web"],
    date: "2023 – 2024",
    summary:
      "A web platform for patient registration, appointment scheduling, staff management and medical records, bringing hospital workflows into one interface.",
    highlights: [
      "Role-based dashboards for admins, doctors and patients",
      "Appointment scheduling and medical records",
      "Media hosting on Cloudinary",
    ],
    tech: ["React", "Material UI", "Node.js", "Express", "MongoDB", "Cloudinary"],
    cover: hs_mt_1,
    photos: [hs_mt_1, hs_mt_2, hs_mt_3, hs_mt_4, hs_mt_5, hs_mt_6, hs_mt_7, hs_mt_8, hs_mt_9, hs_mt_10, hs_mt_11, hs_mt_12],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Web Application",
    cover: cover_ecommerce,
    category: ["web"],
    date: "Dec 2025 – Feb 2026",
    summary:
      "A full-stack marketplace where customers browse and buy products while vendors manage their inventory and orders.",
    highlights: [
      "Authentication and vendor product management",
      "Shopping cart and order flow",
      "Payment integration",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
];

/* ------------------------------------------------------------------ */
/* Research                                                            */
/* ------------------------------------------------------------------ */

export const research = [
  {
    id: "panafricon",
    venue: "PanAfriCon AI 2026 · Springer CCIS",
    status: "Accepted · camera-ready",
    title: "Beyond Detection Parity: Localization Parity in Pedestrian Detection",
    authors: "A. Adissu, A. G. Yimam, D. Kindea, B. Gizachew, E. Getachew",
    summary:
      "Fairness audits score pedestrian detection as a hit or a miss. We propose Localization Parity, which asks for equal box quality (IoU) across groups. Across 4 driving datasets and 3 detectors, female and child pedestrians get looser boxes in all 12 combinations, a gap that recall-based audits miss.",
  },
  {
    id: "thesis",
    venue: "MSc thesis · Addis Ababa University",
    status: "In progress",
    title: "Shift-Aware Distance Calibration for Open-Set Recognition under Feature-Covariance Shift",
    authors: "A. G. Yimam",
    summary:
      "Open-set recognisers reject unknown classes using feature distances, but those distances drift when the deployment data shifts. The thesis calibrates them for the shift, building on a PRISMA 2020 systematic review of 74 studies.",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = { name: string; icon: IconType };

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "Python", icon: FaPython },
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Keras", icon: SiKeras },
      { name: "scikit-learn", icon: SiScikitlearn },
      { name: "OpenCV", icon: SiOpencv },
      { name: "Transformers", icon: SiHuggingface },
      { name: "LLMs & RAG", icon: SiLangchain },
      { name: "PySpark", icon: SiApachespark },
      { name: "LaTeX", icon: SiLatex },
    ],
  },
  {
    title: "Frontend & Mobile",
    skills: [
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: TbBrandNextjs },
      { name: "React Native", icon: TbBrandReactNative },
      { name: "Expo", icon: SiExpo },
      { name: "TypeScript", icon: TbBrandTypescript },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "Redux", icon: SiRedux },
      { name: "Tailwind CSS", icon: RiTailwindCssFill },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "HTML5 & CSS3", icon: FaHtml5 },
      { name: "Figma", icon: FaFigma },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "Flask", icon: SiFlask },
      { name: "FastAPI", icon: SiFastapi },
      { name: "REST & JWT", icon: TbApi },
      { name: "Go", icon: SiGo },
      { name: "Java", icon: FaJava },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "SQLite", icon: SiSqlite },
      { name: "Prisma", icon: SiPrisma },
      { name: "Supabase", icon: SiSupabase },
    ],
  },
  {
    title: "Systems & support",
    skills: [
      { name: "Linux", icon: FaLinux },
      { name: "Bash scripting", icon: TbTerminal2 },
      { name: "Docker & Compose", icon: FaDocker },
      { name: "CI/CD", icon: SiGithubactions },
      { name: "Git & GitHub", icon: FaGitAlt },
      { name: "Users, roles & permissions", icon: TbUserShield },
      { name: "Networking & security", icon: TbNetwork },
      { name: "Debugging & troubleshooting", icon: TbBug },
      { name: "Technical documentation", icon: TbFileText },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Services (what I do)                                                */
/* ------------------------------------------------------------------ */

export const services = [
  {
    id: "software",
    title: "Software development",
    summary:
      "Web, mobile and backend systems built end to end, from database design to the interface people use.",
    points: [
      "React, Next.js and React Native frontends in TypeScript",
      "REST APIs with Node.js, Express, NestJS and Flask",
      "SQL and NoSQL data models: PostgreSQL, MySQL, MongoDB",
      "Git workflows, testing and debugging, documented handover",
    ],
  },
  {
    id: "support",
    title: "Application support & administration",
    summary:
      "Keeping production systems and admin portals healthy for the people who depend on them every day.",
    points: [
      "Admin portals and dashboards: user accounts, roles and permissions",
      "Monitoring, troubleshooting and resolving system issues",
      "Enterprise systems at the Ministry of Innovation and Technology",
      "Linux, Docker and CI/CD; networking and cybersecurity training (INSA)",
    ],
  },
  {
    id: "ai",
    title: "AI & data",
    summary:
      "Applied machine learning that ships: models trained, evaluated and put behind a usable product.",
    points: [
      "Computer vision: detection and classification (PyTorch, TensorFlow)",
      "NLP and LLM apps with transformers and RAG",
      "Explainable decision support with scikit-learn and SHAP",
      "Published research on fairness and reliability",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export const testimonials = [
  {
    id: "t-1",
    name: "Thomas Garben",
    role: "",
    quote:
      "Anwar was a skilled developer to work with! He delivered high-quality work on time, communicated effectively, and showed great problem-solving skills. Highly recommended, and I'd love to work together again.",
  },
  {
    id: "t-2",
    name: "Jakob Wredstroem",
    role: "CEO, Amplitude Ventures",
    quote: "Very competent developer.",
  },
  {
    id: "t-3",
    name: "Alice Johnson",
    role: "",
    quote: "I loved the way Anwar completed my project. Everything was clearly communicated and solved.",
  },
  {
    id: "t-4",
    name: "Michael Chen",
    role: "",
    quote: "Outstanding work quality and excellent communication throughout the project. Highly recommend!",
  },
];

export const availability = "Mon–Sat 11am–10pm · Sun 12pm–9pm (EAT)";
