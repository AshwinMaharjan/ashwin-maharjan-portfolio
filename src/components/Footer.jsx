import { FaArrowUp } from "react-icons/fa";
import { focusRing } from "../lib/ui";

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.pushState(null, "", "#home");
  };

  return (
    <footer className="w-full border-t border-line bg-bg px-6 py-8 md:px-10 xl:px-[100px]">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-body">
          &copy; {new Date().getFullYear()}{" "}
          <span className="font-medium text-heading">Ashwin Maharjan</span>. All
          rights reserved.
        </p>

        <a
          href="#home"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-sm text-body transition-colors duration-200 hover:border-muted hover:text-heading ${focusRing}`}
        >
          <FaArrowUp />
        </a>
      </div>
    </footer>
  );
}
