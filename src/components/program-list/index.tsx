import React from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

interface ProgramListItem {
  name: string;
  status: "Direncanakan" | "Terlaksana";
}

const programs: ProgramListItem[] = [
  { name: "Bukber HIMTI 2026", status: "Terlaksana" },
  { name: "IT FEST 6.0", status: "Terlaksana" },
  { name: "Kobit (Koding Bareng Informatika)", status: "Terlaksana" },
  { name: "Reformatics 2026", status: "Terlaksana" },
  { name: "IP Routing (Malam Keakraban)", status: "Direncanakan" },
];

const ProgramsList = () => {
  return (
    <div className="mt-10 flex flex-col">
      {programs.map((program) => (
        <div
          key={program.name}
          className="flex cursor-pointer items-center justify-between gap-4 border-b border-hairline py-4 transition-colors hover:text-brand-link"
        >
          <div className="flex items-center gap-3">
            <p className="text-body">{program.name}</p>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-caption font-medium ${
                program.status === "Direncanakan"
                  ? "border border-brand-primary/40 bg-brand-subtle text-brand-dark"
                  : "border border-hairline bg-surface-parchment text-ink-muted"
              }`}
            >
              {program.status}
            </span>
          </div>
          <Icon
            icon="material-symbols:arrow-right-alt"
            className="h-5 w-5 -rotate-45 text-brand-link"
          />
        </div>
      ))}
    </div>
  );
};

export default ProgramsList;
