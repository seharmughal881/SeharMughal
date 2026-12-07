import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import jj from "../assets/jj.jpg";
import medi from "../assets/medi.jpeg";
import bul from "../assets/bul.jpg";
import lms from "../assets/lms.jpg";
import last from "../assets/last.jpg";
import p from "../assets/p.jpg";
import visume from "../assets/visume.jpg";
// Data (JSX / plain JavaScript version of your TProject[])
// Shown in this order. `sourceCodeLink` is optional (omit it for private/client code);
// a `Link` of "#" means there is no live demo yet.
const projects = [
  {
    name: "Visumé",
    description:
      "Video-first hiring platform: candidates record short video intros, and employers search, shortlist and hire from them. I work across the full stack: Rails API and web dashboard, the iOS/Android app, and Stripe subscription plans.",
    tags: [
      { name: "rails", color: "pink-text-gradient" },
      { name: "react-native", color: "blue-text-gradient" },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "stripe", color: "blue-text-gradient" },
    ],
    image: visume,
    Link: "https://visumejobs.com/",
  },
  {
    name: "Medical Website",
    description: "A complete healthcare website built with Next.js, Tailwind CSS, and MongoDB. It lets users book appointments, manage data, and enjoy a smooth experience on any device.",
      tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "tailwind", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
    ],
    image: medi,
    sourceCodeLink: "https://github.com/seharmughal881",
    Link: "https://medicalproject-teal.vercel.app/"
  },
  {
    name: "LMS",
    description:
      // "Built a full-featured LMS with Admin, Teacher, Student, and Staff modules.Implemented course management, quizzes, and attendance tracking with a responsive UI designed in Tailwind CSS and secure role-based access using Node.js and MongoDB.",
   "Full-featured LMS with Admin, Teacher, Student, and Staff modules. Includes course management, quizzes, and attendance , with a responsive Tailwind CSS using Node.js & MongoDB.",
      tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "tailwind css", color: "green-text-gradient" },
      { name: "mongodb", color: "pink-text-gradient" },
    ],
    image: lms,
    sourceCodeLink: "https://github.com/seharmughal881",
    Link: "https://learning-management-system-one-ruby.vercel.app/"
  },
  {
    name: "Real Estate Platform",
    description:
"A modern and responsive platform to explore, buy, or rent properties. Built with Next.js and Tailwind CSS for a fast, smooth, and user-friendly experience.",    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      // { name: "supabase", color: "green-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
    ],
    image: bul,
    sourceCodeLink: "https://github.com/seharmughal881",
    Link: "https://bluepeakeng.com/"
  },
   {
    name: "E-commerce Website",
    description:
      "I built the J. Jamshad website from scratch using Next.js and Tailwind CSS. It’s fully responsive, smooth, and designed with a clean, modern look that reflects a personal brand.",
    tags: [
      { name: "React.js ", color: "blue-text-gradient" },
      // { name: "mongodb", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: jj,
        // imageSrc: '/images/jj.png',

    sourceCodeLink: "https://github.com/seharmughal881",
    Link: "https://j-jamshad-website.vercel.app/"
  },
  {
    name: "Portfolio Website",
    description:
"A sleek, modern, and fully responsive personal portfolio built with React, Vite, GSAP and Tailwind CSS. It showcases my projects, skills, and experience in a clean and interactive way.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      // { name: "supabase", color: "green-text-gradient" },
      { name: "tailwind css", color: "pink-text-gradient" },
    ],
    image: p,
    sourceCodeLink: "https://github.com/seharmughal881",
    Link: "#"
  },
  {
    name: "Soon",
    description:
"A modern, responsive shopping cart feature built with Next.js and Tailwind CSS. Smooth, fast, and user-friendly – stay tuned!",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      // { name: "supabase", color: "green-text-gradient" },
      { name: "tailwind css", color: "pink-text-gradient" },
    ],
    image: last,
    sourceCodeLink: "https://github.com/",
    Link: "#"
  },
];

// Small reusable ProjectCard component (JSX)

const githubIcon = `${import.meta.env.BASE_URL}images/github.png`;

// Tilt/glare follow the mouse; on touch screens they only add work while scrolling.
const canHover =
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function ProjectCard({ index, name, description, tags, image, sourceCodeLink, Link }) {
  const hasLiveLink = Boolean(Link) && Link !== "#";
  return (
    <motion.div
      variants={fadeIn("up", "spring", (index % 3) * 0.2, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <Tilt
        glareEnable={canHover}
        tiltEnable={canHover}
        tiltMaxAngleX={25}
        tiltMaxAngleY={25}
        glarePosition="all"
        glareMaxOpacity={0.45}
        scale={canHover ? 1.05 : 1}
        transitionSpeed={450}
        className="w-full rounded-2xl p-4 sm:p-5 sm:w-[300px] shadow-lg hover:shadow-xl transition bg-white shadow-violet-200/60 dark:bg-[#291F38] dark:shadow-black/40"
      >
        <div className="relative h-[200px] sm:h-[230px] w-full">
          {hasLiveLink ? (
            <a href={Link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} live demo`} className="block h-full w-full">
              <img src={image} alt={name} loading="lazy" className="h-full w-full rounded-2xl object-cover" />
            </a>
          ) : (
            <img src={image} alt={name} loading="lazy" className="h-full w-full rounded-2xl object-cover" />
          )}

          {/* Sibling (not nested) link so clicking it never also triggers the card link */}
          {sourceCodeLink && (
            <a
              href={sourceCodeLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} source code on GitHub`}
              className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 hover:bg-black transition-colors"
            >
              <img src={githubIcon} alt="" className="h-1/2 w-1/2 object-contain" />
            </a>
          )}
        </div>

        <div className="mt-5">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{name}</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag.name} className={`${tag.color} text-xs`}>
              #{tag.name}
            </span>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
}

// Main page component that renders everything in one place
export default function ProjectsPage() {
  return (
  
    <motion.section
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="px-4 py-6 sm:p-6 max-w-7xl mx-auto my-12 sm:my-20"
>
  <header className="mb-8">
    <motion.h2 variants={fadeIn("", "", 0.1, 1)} className="text-4xl sm:text-6xl font-bold">
      My Projects
    </motion.h2>
  <motion.p
  variants={fadeIn("", "", 0.1, 1)}
  className="mt-6 max-w-3xl text-[15px] sm:text-[16px] leading-[26px] sm:leading-[28px] text-gray-700 bg-white dark:text-gray-200 tracking-wide dark:bg-gradient-to-r dark:from-[#1a1a1a] dark:to-[#0f0f0f] p-5 rounded-xl  shadow-lg hover:shadow-xl transition duration-300"
>
  Following projects showcase my skills and experience through real-world examples of my work.
  Each project is briefly described with links to code repositories and live demos.
  It reflects my ability to solve complex problems, work with different technologies,
  and manage projects effectively.
</motion.p>


  </header>

  <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-6 sm:gap-7">
    {projects.map((project, index) => (
      <ProjectCard key={`project-${index}`} index={index} {...project} />
    ))}
  </div>
</motion.section>

  );
}
