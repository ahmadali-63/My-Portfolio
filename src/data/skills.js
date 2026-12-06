import {
  FaReact,
  FaCode,
  FaJs,
  FaNodeJs,
  FaGithub,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaPython,
  FaAndroid,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiFramer,
  SiPostman,
  SiSocketdotio,
  SiDart,
  SiFlutter,
} from "react-icons/si";

import { MdApi } from "react-icons/md";

const skills = [
  {
    id: 1,
    name: "React.js",
    icon: FaReact,
    color: "#61DAFB",
    bgColor: "rgba(97, 218, 251, 0.15)",
    category: "Frontend"
  },
  {
    id: 2,
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
    bgColor: "rgba(247, 223, 30, 0.15)",
    category: "Frontend"
  },
  {
    id: 3,
    name: "Node.js",
    icon: FaNodeJs,
    color: "#339933",
    bgColor: "rgba(51, 153, 51, 0.15)",
    category: "Backend"
  },
  {
    id: 4,
    name: "Express.js",
    icon: SiExpress,
    color: "#ffffff",
    bgColor: "rgba(255, 255, 255, 0.10)",
    category: "Backend"
  },
  {
    id: 5,
    name: "MongoDB",
    icon: SiMongodb,
    color: "#47A248",
    bgColor: "rgba(71, 162, 72, 0.15)",
    category: "Database"
  },
  {
    id: 6,
    name: "HTML5",
    icon: FaHtml5,
    color: "#E34F26",
    bgColor: "rgba(227, 79, 38, 0.15)",
    category: "Frontend"
  },
  {
    id: 7,
    name: "CSS3",
    icon: FaCss3Alt,
    color: "#1572B6",
    bgColor: "rgba(21, 114, 182, 0.15)",
    category: "Frontend"
  },
  {
    id: 8,
    name: "Java",
    icon: FaJava,
    color: "#007396",
    bgColor: "rgba(26, 167, 218, 0.15)",
    category: "Language"
  },
  {
    id: 9,
    name: "Python",
    icon: FaPython,
    color: "#3776AB",
    bgColor: "rgba(55, 118, 171, 0.15)",
    category: "Language"
  },
  {
    id: 10,
    name: "SQL",
    icon: SiMysql,
    color: "#4479A1",
    bgColor: "rgba(68, 121, 161, 0.15)",
    category: "Database"
  },
  {
    id: 11,
    name: "REST APIs",
    icon: MdApi,
    color: "#FF6C37",
    bgColor: "rgba(255, 108, 55, 0.15)",
    category: "Backend"
  },

  {
    id: 12,
    name: "GitHub",
    icon: FaGithub,
    color: "#F05032",
    bgColor: "rgba(240, 80, 50, 0.15)",
    category: "Version Control"
  },

  {
    id: 13,
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#38B2AC",
    bgColor: "rgba(56, 178, 172, 0.15)",
    category: "Frontend"
  },

  {
    id: 14,
    name: "Framer Motion",
    icon: SiFramer,
    color: "#0055FF",
    bgColor: "rgba(0, 85, 255, 0.15)",
    category: "Frontend"
  },

  {
    id: 15,
    name: "postman",
    icon: SiPostman,
    color: "#FF6C37",
    bgColor: "rgba(255, 108, 55, 0.15)",
    category: "API Testing"
  },

  {
    id: 16,
    name: "Socket.IO",
    icon: SiSocketdotio,
    color: "#010101",
    bgColor: "rgba(1, 1, 1, 0.15)",
    category: "Backend"
  },

  {
    id: 17,
    name: "API Development",
    icon: MdApi,
    color: "#FF6C37",
    bgColor: "rgba(255, 108, 55, 0.15)",
    category: "Backend"
  },

  {
    id: 18,
    name: "android studio",
    icon: FaAndroid,
    color: "#3DDC84",
    bgColor: "rgba(61, 220, 132, 0.15)",
    category: "Mobile Development"
  },

  {
    id: 19,
    name: "dart",
    icon: SiDart,
    color: "#0175C2",
    bgColor: "rgba(1, 117, 194, 0.15)",
    category: "Language"
  },

  {
    id: 20,
    name: "C++",
    icon: FaCode,
    color: "#00599C",
    bgColor: "rgba(0, 89, 156, 0.15)",
    category: "Language"
  },

  {
    id: 21,
    name: "git",
    icon: FaGitAlt,
    color: "#F05032",
    bgColor: "rgba(240, 80, 50, 0.15)",
    category: "Version Control"
  },

  {
    id: 22,
    name: "flutter",
    icon: SiFlutter,
    color: "#02569B",
    bgColor: "rgba(2, 86, 155, 0.15)",
    category: "Mobile Development"
  }
];

export default skills;