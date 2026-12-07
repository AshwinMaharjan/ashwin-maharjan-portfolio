import { useEffect, useRef } from "react";
import Typed from "typed.js";
import {
  FaMapMarkerAlt,
  FaLaptopCode,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { btnPrimary, btnSecondary, focusRing, scrollToSection, useReveal } from "../../lib/ui";

const ROLES = ["Student", "Web Developer", "Graphic Designer"];

const infoCards = [
  { icon: FaMapMarkerAlt, title: "Location", text: "Kathmandu, Nepal" },
  { icon: FaLaptopCode, title: "Expertise", text: "Full Stack Developer" },
  { icon: FaEnvelope, title: "Email", text: "maharjan.ashwin098@gmail.com" },
];

const socials = [
  { icon: FaEnvelope, label: "Email", href: "mailto:maharjan.ashwin098@gmail.com" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/AshwinMaharjan/" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ashwin-maharjan-9940a5378",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/__ashwin07__/",
  },
  {
    icon: FaFacebookF,
    label: "Facebook",
    href: "https://www.facebook.com/mhrzn.ashwin/",
  },
];

export default function Home() {
  const typedEl = useRef(null);
  const contentRef = useRef(null);
  const imgRef = useRef(null);

  // Typed.js
  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: ROLES,
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1400,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  useReveal([contentRef, imgRef]);

  return (
    <section
      id="home"
      className="w-full bg-bg px-6 pb-16 pt-28 md:px-10 lg:pt-32 xl:px-[100px]"
    >
      <div className="mx-auto flex min-h-[calc(100svh-11rem)] w-full max-w-[1200px] flex-col-reverse items-center justify-center gap-12 lg:flex-row lg:justify-between lg:gap-16">
        {/* Left: text */}
        <div
          ref={contentRef}
          className="w-full min-w-0 max-w-[640px] flex-1 text-center lg:text-left"
        >
          <p className="font-mono text-sm text-primary">Hello, it&apos;s me</p>

          <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-heading md:text-6xl xl:text-7xl">
            Ashwin Maharjan
          </h1>

          <p className="mt-5 flex min-h-[2.75em] flex-wrap justify-center gap-x-2.5 text-xl font-medium leading-snug text-body sm:min-h-0 md:text-2xl lg:justify-start [&_.typed-cursor]:font-light [&_.typed-cursor]:text-primary">
            <span>And I&apos;m a</span>
            <span>
              <span ref={typedEl} className="text-heading" />
            </span>
          </p>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-body md:text-[1.05rem] lg:mx-0">
            Hi, I&apos;m Ashwin, a tech enthusiast and aspiring developer passionate
            about web development. I&apos;m currently learning full stack development
            and working on projects that blend creativity with functionality. Always
            open to new challenges and collaboration.
          </p>

          {/* Actions + socials */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:justify-start">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, "#projects")}
                className={btnPrimary}
              >
                View my work
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className={btnSecondary}
              >
                Contact me
              </a>
            </div>

            <ul className="flex flex-wrap items-center justify-center gap-1">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-[1.05rem] text-body transition-colors duration-200 hover:bg-surface-2 hover:text-heading ${focusRing}`}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick facts */}
          <dl className="mt-12 grid gap-x-10 gap-y-5 border-t border-line pt-6 text-center sm:grid-cols-[auto_auto_1fr] sm:text-left">
            {infoCards.map(({ icon: Icon, title, text }) => (
              <div key={title} className="min-w-0">
                <dt className="flex items-center justify-center gap-2 sm:justify-start font-mono text-xs uppercase tracking-wider text-muted">
                  <Icon className="text-[0.8rem]" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-heading [overflow-wrap:anywhere]">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: photo (the circle is part of the image) */}
        <div
          ref={imgRef}
          className="flex w-full max-w-[280px] shrink-0 items-center justify-center sm:max-w-[340px] lg:w-[420px] lg:max-w-[420px]"
        >
          <img
            src="/images/new_photo.png"
            alt="Ashwin Maharjan"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
