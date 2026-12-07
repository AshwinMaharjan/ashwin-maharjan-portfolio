/*
  Section header used across the page: a small numbered label,
  the title, and an optional one-line intro that sits to the right
  on wide screens.
*/
export default function SectionHeading({ index, label, title, intro }) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div>
        <p className="font-mono text-sm text-primary">
          {index} <span className="text-muted">/</span> {label}
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight text-heading md:text-5xl">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="max-w-md text-base leading-relaxed text-body lg:pb-1.5 lg:text-right">
          {intro}
        </p>
      )}
    </div>
  );
}
