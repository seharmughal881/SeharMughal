import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import heapware from "../assets/heapware-logo.webp";
import codlinx from "../assets/codlinx-icon.png";
import ideoversity from "../assets/ideoversity-logo.png";
import musasoft from "../assets/musasoft-icon.jpg";
import { useTheme } from "../theme/ThemeContext";

// ========== Experience Data ==========
// Newest first (by start date). Source: LinkedIn profile.
// `icon` is optional: companies without a logo show their initials.
// `iconClass` overrides how the logo sits inside the timeline circle.
const experiences = [
  {
    title: "Full Stack Software Engineer",
    companyName: "Codlinx",
    meta: "Full-time · On-site · Lahore",
    icon: codlinx,
    iconClass: "h-full w-full rounded-full object-cover",
    iconBg: "#5BC4B4",
    date: "May 2026 - Present",
    points: [
      "Building full-stack web applications with React.js and Next.js.",
    ],
  },
  {
    title: "Full Stack Developer",
    companyName: "Musa Soft Services",
    meta: "Full-time · On-site · Arfa Tower, Lahore",
    icon: musasoft,
    iconClass: "h-[70%] w-[70%] object-contain",
    iconBg: "#FFFFFF",
    date: "Dec 2025 - Feb 2026",
    points: [
      "Architected and developed full-stack applications using React.js/Next.js (frontend), Node.js/Express (backend), and MongoDB (database).",
    ],
  },
  {
    title: "MERN & Full Stack Development Instructor",
    companyName: "Ideoversity Training Institute",
    meta: "Part-time · On-site · Wapda Town, Lahore",
    icon: ideoversity,
    iconClass: "w-[88%] object-contain",
    iconBg: "#FFFFFF",
    date: "Nov 2024 - Present",
    points: [
      "MERN Instructor since Nov 2024; also Full Stack Development Instructor since Sep 2025.",
      "Deliver comprehensive training in MongoDB, Express.js, React.js, and Node.js.",
      "Cover RESTful APIs, authentication (JWT), database design, and deployment.",
    ],
  },
  {
    title: "Full Stack Developer",
    companyName: "Heapware Technologies",
    meta: "Full-time · On-site · Lahore",
    icon: heapware,
    iconBg: "#383E56",
    date: "Jul 2024 - Nov 2025",
    points: [
      "Designed and implemented RESTful APIs and endpoints with Express.js enabling efficient data communication between services.",
      "Error handling, authentication (JWT), and role-based access control (RBAC) in Node.js backend, enhancing app security.",
      "Built dynamic, mobile-responsive UIs using React.js, Context API, TailwindCSS, and Material UI.",
      "Integrated API responses into frontend with Axios and React Query, optimizing for performance with caching and lazy loading.",
      "Mentored junior developers on full-stack best practices, code structure.",
    ],
  },
];

const initials = (name) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

// ========== Experience Card Component ==========
const ExperienceCard = ({
  title,
  companyName,
  meta,
  icon,
  iconClass,
  iconBg,
  date,
  points,
  isDark,
}) => {
  return (
    <VerticalTimelineElement
      contentStyle={
        isDark
          ? { background: "#1d1836", color: "#fff" }
          : { background: "#ffffff", color: "#111827", boxShadow: "0 4px 20px rgba(124, 58, 237, 0.12)" }
      }
      contentArrowStyle={{ borderRight: `7px solid ${isDark ? "#232631" : "#ffffff"}` }}
      date={date}
      iconStyle={{ background: iconBg }}
      icon={
        <div className="flex h-full w-full items-center justify-center">
          {icon ? (
            <img
              src={icon}
              alt={companyName}
              className={iconClass || "h-[60%] w-[60%] object-contain"}
            />
          ) : (
            <span className="text-white font-bold text-lg" aria-label={companyName}>
              {initials(companyName)}
            </span>
          )}
        </div>
      }
    >
      <div>
        <h3 className="text-[20px] font-bold text-gray-900 dark:text-white">{title}</h3>
        <p className="text-violet-700 dark:text-purple-200 text-[14px] font-semibold m-0">
          {companyName}
        </p>
        {meta && <div className="text-gray-500 dark:text-gray-400 text-[13px] mt-1">{meta}</div>}
      </div>

      <ul className="ml-5 mt-5 list-disc space-y-2">
        {points.map((point, index) => (
          <li
            key={index}
            className="text-gray-600 dark:text-gray-300 text-[13px] tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

// ========== Main Experience Component ==========
export default function Experience() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className="text-gray-900 dark:text-white px-4 py-6 sm:p-10 mt-10 sm:mt-20">
      <h1 className="text-4xl sm:text-6xl font-bold text-left mb-6 sm:mb-10">
        Work Experience
      </h1>

      <VerticalTimeline lineColor={isDark ? "#ffffff" : "#c4b5fd"}>
        {experiences.map((experience, index) => (
          <ExperienceCard key={index} {...experience} isDark={isDark} />
        ))}
      </VerticalTimeline>
    </div>
  );
}
