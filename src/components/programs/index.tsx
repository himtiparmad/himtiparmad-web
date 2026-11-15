import { Icon } from "@iconify/react/dist/iconify.js";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProgramsProps {
  title: string;
  href: string;
  status?: "Direncanakan" | "Terlaksana" | string;
  backgroundColor?: "white" | "green";
}

const Programs: React.FC<ProgramsProps> = ({
  title,
  href,
  status,
  backgroundColor,
}) => {
  const isHighlight = backgroundColor === "green";

  return (
    <Link
      href={href}
      className={cn(
        "group flex w-full flex-row items-center justify-between gap-4 rounded-md border px-5 py-5 transition-colors duration-150 sm:px-6",
        isHighlight
          ? "border-transparent bg-brand-primary text-ink hover:bg-brand-secondary"
          : "border-hairline bg-surface-canvas text-ink hover:border-ink/25"
      )}
    >
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <p className="text-tagline">{title}</p>
        {status && (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-2.5 py-0.5 text-caption font-medium",
              status === "Direncanakan"
                ? "bg-brand-subtle text-brand-dark border border-brand-primary/40"
                : "bg-surface-parchment text-ink-muted border border-hairline"
            )}
          >
            {status}
          </span>
        )}
      </div>
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors",
          isHighlight
            ? "border-ink/20 text-ink"
            : "border-hairline text-brand-link group-hover:border-ink/25"
        )}
      >
        <Icon icon="material-symbols:arrow-right-alt" className="h-5 w-5 -rotate-45" />
      </span>
    </Link>
  );
};

export default Programs;
