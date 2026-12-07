import { useEffect, useRef, useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFilePdf,
  FaAward,
} from "react-icons/fa";
import SectionHeading from "../../components/SectionHeading";
import { btnPrimary, card, chip, iconTile, sectionPad, useReveal } from "../../lib/ui";

// The PDF lives in src/assets and is bundled into the page (?inline), so the
// browser never makes a network request for a .pdf file that a download
// manager could intercept.
import cvPdf from "../../../public/Ashwin_Maharjan_CV.pdf";

const experience = [
  "Developed a responsive e-commerce platform with eSewa test environment payment integration",
  "Built task management system with team collaboration features",
];

const keySkills = [
  "HTML",
  "CSS",
  "PHP",
  "JavaScript",
  "MySQL",
  "PostgreSQL",
  "React",
  "Tailwind CSS",
  "UI/UX",
];

const achievements = [
  "Completed multiple full-stack web projects",
  "Proficient in modern web technologies and frameworks",
  "Strong foundation in UI/UX design principles",
];

function BulletList({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-body">
          <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight text-heading">
      <span className={`${iconTile} h-9 w-9 text-sm`}>
        <Icon />
      </span>
      {children}
    </h3>
  );
}

export default function CV() {
  const headingRef = useRef(null);
  const contentRef = useRef(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfError, setPdfError] = useState(false);

  // Turn the bundled PDF into a blob URL for the viewer and the button.
  useEffect(() => {
    let cancelled = false;
    let objectUrl = null;

    fetch(cvPdf)
      .then((res) => res.arrayBuffer())
      .then((buf) => {
        objectUrl = URL.createObjectURL(
          new Blob([buf], { type: "application/pdf" })
        );
        if (cancelled) {
          URL.revokeObjectURL(objectUrl);
        } else {
          setPdfUrl(objectUrl);
        }
      })
      .catch(() => {
        if (!cancelled) setPdfError(true);
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useReveal([headingRef, contentRef]);

  return (
    <section id="cv" className={`w-full border-t border-line bg-bg ${sectionPad}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        <div ref={headingRef}>
          <SectionHeading
            index="04"
            label="CV"
            title="My CV"
            intro="A quick summary here, and the full PDF just below."
          />
        </div>

        <div ref={contentRef} className="mt-12 space-y-6">
          {/* Resume summary */}
          <div className={`${card} overflow-hidden`}>
            {/* Identity */}
            <div className="flex flex-col gap-4 border-b border-line p-6 md:flex-row md:items-end md:justify-between md:p-8">
              <div>
                <h3 className="text-3xl font-semibold tracking-tight text-heading md:text-4xl">
                  Ashwin Maharjan
                </h3>
                <p className="mt-1.5 text-base font-medium text-primary md:text-lg">
                  Web Developer &amp; Graphic Designer
                </p>
              </div>
              <div className="space-y-1.5 text-sm text-body md:text-right">
                <p className="flex items-center gap-2 md:justify-end">
                  <FaMapMarkerAlt className="text-muted" /> Kathmandu, Nepal
                </p>
                <p className="flex items-center gap-2 break-all md:justify-end">
                  <FaEnvelope className="text-muted" /> maharjan.ashwin098@gmail.com
                </p>
              </div>
            </div>

            {/* Two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Left */}
              <div className="space-y-10 p-6 md:p-8">
                <div>
                  <SectionTitle icon={FaBriefcase}>Projects &amp; experience</SectionTitle>
                  <BulletList items={experience} />
                </div>

                <div>
                  <SectionTitle icon={FaCode}>Key skills</SectionTitle>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {keySkills.map((skill) => (
                      <li key={skill} className={chip}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right */}
              <div className="space-y-10 border-t border-line p-6 md:border-l md:border-t-0 md:p-8">
                <div>
                  <SectionTitle icon={FaGraduationCap}>Education</SectionTitle>
                  <h4 className="mt-4 text-base font-semibold text-heading">
                    Bachelor of Information Management (BIM)
                  </h4>
                  <p className="mt-1 text-[0.95rem] text-body">
                    Prime College <span className="font-mono text-sm text-muted">(2022 – Pursuing)</span>
                  </p>
                </div>

                <div>
                  <SectionTitle icon={FaAward}>Achievements</SectionTitle>
                  <BulletList items={achievements} />
                </div>
              </div>
            </div>
          </div>

          {/* PDF viewer with a small toolbar */}
          <div className={`${card} overflow-hidden`}>
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 md:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`${iconTile} h-9 w-9 text-sm`}>
                  <FaFilePdf />
                </span>
                <span className="truncate text-sm font-medium text-heading">
                  Ashwin Maharjan CV
                </span>
              </div>

              <a
                href={pdfUrl ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!pdfUrl}
                className={`${btnPrimary} ${pdfUrl ? "" : "pointer-events-none opacity-50"}`}
              >
                View CV
              </a>
            </div>

            {pdfUrl ? (
              <iframe
                src={`${pdfUrl}#view=FitH`}
                title="Ashwin Maharjan CV"
                className="h-[480px] w-full bg-surface-2 md:h-[640px]"
              />
            ) : (
              <div className="flex h-[240px] w-full items-center justify-center px-6 text-center text-sm text-body md:h-[320px]">
                {pdfError ? "Couldn't load the CV preview." : "Loading CV..."}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
