import { useRef } from "react";
import { FaCode, FaLaptopCode, FaPaintBrush } from "react-icons/fa";
import SectionHeading from "../../components/SectionHeading";
import { card, iconTile, sectionPad, useReveal } from "../../lib/ui";

const skills = [
  {
    icon: FaCode,
    title: "Frontend Development",
    text: "I build responsive and user-friendly web interfaces using HTML, CSS, JavaScript, and React. I focus on clean code, performance, and creating smooth, engaging user experiences across different devices and browsers.",
  },
  {
    icon: FaLaptopCode,
    title: "System-Based Web Applications",
    text: "I develop full-stack web applications by combining frontend and backend technologies. I have experience building projects that handle user interaction, data management, and system logic to create practical and efficient solutions.",
  },
  {
    icon: FaPaintBrush,
    title: "UI / UX Design (Basic)",
    text: "I create simple and visually appealing interfaces with a focus on usability and clarity. Using tools like Adobe Photoshop, I design layouts and visuals that enhance user experience and maintain design consistency.",
  },
];

export default function Skills() {
  const headingRef = useRef(null);
  const containerRef = useRef(null);

  useReveal([headingRef, containerRef]);

  return (
    <section id="skills" className={`w-full border-t border-line bg-bg ${sectionPad}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        <div ref={headingRef}>
          <SectionHeading
            index="02"
            label="Skills"
            title="My skills"
            intro="What I can build and design, from interface to database."
          />
        </div>

        <div
          ref={containerRef}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {skills.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className={`${card} flex flex-col p-7 transition-colors duration-200 hover:border-muted md:p-8`}
            >
              <div className="flex items-start justify-between">
                <span className={`${iconTile} h-12 w-12 text-xl`}>
                  <Icon />
                </span>
                <span className="font-mono text-sm text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-heading">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-body">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
