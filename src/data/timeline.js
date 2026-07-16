import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

export const education = [
  {
    title: "Bachelor of Science in Computer Science",
    place: "Cavite State University - Carmona Campus",
    year: "2016 - 2020",
    description:
      "Studied web development, database systems, and object-oriented programming.",
  },
];

export const experience = [
  {
    title: "Personal Projects",
    place: "",
    year: "2024 - Present",
    description:
      "Developing full-stack web applications using Laravel, React, MySQL, and Tailwind CSS.",
  },
  {
    title: "Driver",
    place: "Previous Employment",
    year: "2021 - 2024",
    description:
      "Developed discipline, communication skills, time management, and responsibility while transitioning into software development.",
  },
];

export const sections = [
  {
    title: "Education",
    icon: FaGraduationCap,
    items: education,
  },
  {
    title: "Experience",
    icon: FaBriefcase,
    items: experience,
  },
];
