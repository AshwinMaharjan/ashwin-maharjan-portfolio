import { useEffect, useRef, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaArrowRight,
} from "react-icons/fa";
import SectionHeading from "../../components/SectionHeading";
import { btnPrimary, card, iconTile, sectionPad, useReveal } from "../../lib/ui";

const FORMSPREE_URL = "https://formspree.io/f/xlgrdgzp";

// `value` is the readable handle shown under each title (taken from your links)
const socials = [
  {
    icon: FaEnvelope,
    title: "Email",
    value: "maharjan.ashwin098@gmail.com",
    href: "mailto:maharjan.ashwin098@gmail.com",
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    value: "ashwin-maharjan",
    href: "https://www.linkedin.com/in/ashwin-maharjan-9940a5378",
  },
  {
    icon: FaGithub,
    title: "GitHub",
    value: "AshwinMaharjan",
    href: "https://github.com/AshwinMaharjan/",
  },
  {
    icon: FaInstagram,
    title: "Instagram",
    value: "@__ashwin07__",
    href: "https://www.instagram.com/__ashwin07__/",
  },
  {
    icon: FaFacebookF,
    title: "Facebook",
    value: "mhrzn.ashwin",
    href: "https://www.facebook.com/mhrzn.ashwin/",
  },
];

const inputClass =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-base text-heading placeholder:text-muted outline-none transition-colors duration-200 hover:border-muted focus:border-primary";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-heading">{label}</span>
      {children}
    </label>
  );
}

export default function Contact() {
  const headingRef = useRef(null);
  const contentRef = useRef(null);
  const formRef = useRef(null);
  const toastTimer = useRef(null);

  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "success", visible: false });

  useReveal([headingRef, contentRef]);

  // Clear the toast timer when leaving the page
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // Toast notification (shows for 5 seconds)
  const showToast = (message, type = "success") => {
    clearTimeout(toastTimer.current);
    setToast({ message, type, visible: true });
    toastTimer.current = setTimeout(() => {
      setToast((t) => ({ ...t, visible: false }));
    }, 5000);
  };

  // Contact form handler (same Formspree request as before)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    const data = Object.fromEntries(new FormData(form));

    setSending(true);
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          subject: data.subject,
          message: data.message,
          _replyto: data.email,
          _subject: `Portfolio Contact: ${data.subject}`,
        }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      showToast("Message sent successfully! I'll get back to you soon.", "success");
      form.reset();
    } catch {
      showToast(
        "Failed to send message. Please try again or email me directly at maharjan.ashwin098@gmail.com",
        "error"
      );
    } finally {
      setSending(false);
    }
  };

  const ok = toast.type === "success";

  return (
    <section id="contact" className={`w-full border-t border-line bg-bg ${sectionPad}`}>
      <div className="mx-auto w-full max-w-[1200px]">
        <div ref={headingRef}>
          <SectionHeading
            index="05"
            label="Contact"
            title="Contact me"
            intro="Have a project in mind or just want to say hi? Send a message or reach me on any of these."
          />
        </div>

        <div ref={contentRef} className="mt-12 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-10">
          {/* Left: ways to reach me, as one list */}
          <ul className={`${card} divide-y divide-line self-start overflow-hidden`}>
            {socials.map(({ icon: Icon, title, value, href }) => (
              <li key={title}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-4 p-4 transition-colors duration-200 hover:bg-surface-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary`}
                >
                  <span className={`${iconTile} h-10 w-10 text-base`}>
                    <Icon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-heading">{title}</span>
                    <span className="block truncate text-sm text-body">{value}</span>
                  </span>
                  <FaArrowRight className="shrink-0 text-sm text-muted transition-[color,translate] duration-200 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right: form */}
          <form ref={formRef} onSubmit={handleSubmit} className={`${card} p-6 md:p-8`}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Full name">
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Email address">
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Mobile number">
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+977 98XXXXXXXX"
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Subject">
                <input
                  type="text"
                  name="subject"
                  placeholder="What is this about?"
                  required
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Message">
                <textarea
                  name="message"
                  rows={7}
                  placeholder="Tell me a bit about your idea or question"
                  required
                  className={`${inputClass} resize-none`}
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={sending}
              className={`${btnPrimary} mt-6 w-full px-8 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto`}
            >
              {sending ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </div>

      {/* Toast notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed right-4 top-20 z-[100] flex max-w-[360px] items-start gap-3 rounded-lg border border-line border-l-4 bg-surface-2 px-5 py-4 text-sm text-heading shadow-lg shadow-black/30 transition-[opacity,translate] duration-300 sm:right-6 md:top-24 ${
          ok ? "border-l-success" : "border-l-danger"
        } ${toast.visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-4 opacity-0"}`}
      >
        <span className={`text-lg font-bold ${ok ? "text-success" : "text-danger"}`}>
          {ok ? "✓" : "✗"}
        </span>
        <span>{toast.message}</span>
      </div>
    </section>
  );
}
