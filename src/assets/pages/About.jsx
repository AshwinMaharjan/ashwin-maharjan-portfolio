import { useRef } from "react";
import { sectionPad, useReveal } from "../../lib/ui";

// Same skills as before, grouped by what they're used for
const skillGroups = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend & database",
    items: ["PHP", "Laravel", "MySQL", "PostgreSQL"],
  },
  {
    title: "Design & tools",
    items: ["UI/UX Design", "Git & GitHub"],
  },
];

export default function About() {
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  useReveal([imgRef, contentRef]);

  return (
    <section id="about" className={`w-full border-t border-line bg-bg ${sectionPad}`}>
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Left: photo (its circle is part of the image) */}
        <div ref={imgRef} className="flex justify-center">
          <img
            src="/images/new_photo2.png"
            alt="Ashwin Maharjan"
            loading="lazy"
            className="h-auto w-full max-w-[300px] object-contain md:max-w-[380px] xl:max-w-[440px]"
          />
        </div>

        {/* Right: text */}
        <div ref={contentRef}>
          <p className="font-mono text-sm text-primary">
            01 <span className="text-muted">/</span> About
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-heading md:text-5xl">
            About me
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-body md:text-[1.05rem]">
            Hey, I&apos;m Ashwin Maharjan, a curious mind driven by code,
            design, and innovation. Currently pursuing my Bachelor in
            Information Management, I&apos;m navigating the intersection of
            technology, business, and creativity. I enjoy building clean,
            responsive interfaces just as much as I enjoy scripting logic on the
            backend.
          </p>

          <h3 className="mt-12 text-lg font-semibold tracking-tight text-heading">
            Skills &amp; technologies
          </h3>

          {/* Grouped skills as a simple definition table */}
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {skillGroups.map(({ title, items }) => (
              <div
                key={title}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-muted sm:w-40">
                  {title}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-heading"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
