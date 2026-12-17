import { useRef, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "../../components/SectionHeading";
import { btnPrimary, btnSecondary, card, chip, focusRing, sectionPad, useReveal } from "../../lib/ui";

// category: "fullstack" or "frontend" (used by the filter buttons)
const projects = [
  {
    title: "MyCampus Hub",
    category: "fullstack",
    image: "/images/mycampus-hub-screenshot2.png",
    description:
      "MyCampus Hub is a web-based College Management System developed as an academic project to digitize and streamline core campus operations. The system provides role-based access for administrators, staff, and students, enabling efficient management of users, courses, subjects, notifications, and internal academic records.",
    tech: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
    github: "https://github.com/AshwinMaharjan/MyCampus_Hub",
    demo: "https://mycampushub-gawv.onrender.com/",
  },
  {
    title: "JerseyFlow Ecommerce",
    category: "fullstack",
    image: "/images/jerseyflow-screenshot-image.png",
    description:
      "JerseyFlow is a web based jersey e-commerce website built using PHP, HTML, CSS, and JavaScript, with MySQL as the backend database. It allows users to browse sports jerseys, view product details, and manage purchases through a smooth and interactive interface. The system is designed with a focus on performance, user experience, and clean UI for a seamless online shopping experience.",
    tech: ["HTML", "CSS", "PHP", "JavaScript", "MySQL", "API"],
    github: "https://github.com/AshwinMaharjan/jerseyflow-ecommerce",
    demo: "https://jerseyflow.onrender.com/",
  },
  {
    title: "Vertex: Modern Admin Dashboard",
    category: "frontend",
    image: "/images/vertex-image.png",
    description:
      "A responsive, multi-page admin dashboard built with React, Tailwind CSS, and React Router, featuring interactive charts, dark mode, collapsible navigation, and reusable data components for analytics, orders, and reports.",
    tech: [
      "React",
      "React Router DOM",
      "Tailwind CSS",
      "Responsive Design",
      "Recharts",
      "Lucide React",
      "Vite",
    ],
    github: "https://github.com/AshwinMaharjan/vertex-admin-dashboard",
    demo: "https://vertex-admin-dashboard-five.vercel.app/",
  },
  {
    title: "CineXpress",
    category: "fullstack",
    image: "/images/cinexpress-ss.png",
    description:
      "A full-stack web application that allows users to browse movies, select seats and book tickets online. The system includes user authentication, seat availability validation and an admin panel for managing movies and shows. Built as an academic project to understand backend development and database-driven systems.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/AshwinMaharjan/cineXpress-management-system",
    demo: "https://cinexpress-696f.onrender.com/",
  },
  {
    title: "CineSearch",
    category: "frontend",
    image: "/images/movie-app2.png",
    description:
      "A React movie discovery app powered by the TMDB API. Features real-time search, a favorites system with localStorage persistence, and a fully custom cinematic dark UI built from scratch with modular CSS.",
    tech: [
      "React",
      "React Router",
      "CSS",
      "Context API",
      "TMDB API",
      "localStorage",
    ],
    github: "https://github.com/AshwinMaharjan/movie-search-react",
    demo: "https://movie-search-react-rust-nine.vercel.app/",
  },
  {
    title: "HireFlow",
    category: "fullstack",
    image: "/images/hireflow-ss.png",
    description:
      "HireFlow is a full-stack MERN job portal that connects candidates with recruiters. Candidates can search jobs, save them, apply with a resume and track their applications, while recruiters post and manage jobs and review applicants. It includes JWT authentication with email verification, real-time notifications with Socket.io and file uploads to Cloudinary.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS", "Socket.io", "JWT", "Cloudinary"],
    github: "https://github.com/AshwinMaharjan/hireflow-job-platform",
    demo: "https://hireflow-wxwf.onrender.com/",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Frontend", value: "frontend" },
];

const categoryLabel = { fullstack: "Full Stack", frontend: "Frontend" };

export default function Projects() {
  const headingRef = useRef(null);
  const contentRef = useRef(null);
  const [filter, setFilter] = useState("all");

  useReveal([headingRef, contentRef]);

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className={`w-full border-t border-line bg-bg ${sectionPad}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        <div ref={headingRef}>
          <SectionHeading
            index="03"
            label="Projects"
            title="Latest projects"
          />
        </div>

        <div ref={contentRef}>
          {/* Filter: segmented control */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter projects"
              className="inline-flex rounded-lg border border-line bg-surface p-1"
            >
              {filters.map(({ label, value }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  aria-pressed={filter === value}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 md:px-5 ${focusRing} ${
                    filter === value
                      ? "bg-surface-2 text-heading shadow-[inset_0_0_0_1px_var(--color-line)]"
                      : "text-body hover:text-heading"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-muted" aria-live="polite">
              Showing {visibleProjects.length} of {projects.length}
            </p>
          </div>

          {/* Project cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project.title}
                className={`${card} group flex flex-col overflow-hidden transition-[border-color,opacity] duration-300 hover:border-muted starting:opacity-0 motion-reduce:transition-none`}
              >
                {/* Screenshot */}
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface-2">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-primary">
                    {categoryLabel[project.category]}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-heading">
                    {project.title}
                  </h3>

                  <p className="mt-3 line-clamp-4 text-[0.95rem] leading-relaxed text-body">
                    {project.description}
                  </p>

                  {/* Tech tags */}
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {project.tech.map((tag) => (
                      <li key={tag} className={chip}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="mt-6 flex gap-3 border-t border-line pt-5">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnPrimary} flex-1`}
                    >
                      <FaExternalLinkAlt className="text-xs" /> Live demo
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnSecondary} flex-1`}
                    >
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
