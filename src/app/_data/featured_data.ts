export interface FeaturedItem {
  name: string;
  status: "Direncanakan" | "Terlaksana";
  href: string;
}

export const featuredData: FeaturedItem[] = [
  {
    name: "Bukber HIMTI 2026",
    status: "Terlaksana",
    href: "/proker",
  },
  {
    name: "IT FEST 6.0",
    status: "Terlaksana",
    href: "/proker",
  },
  {
    name: "Kobit (Koding Bareng Informatika)",
    status: "Terlaksana",
    href: "/proker",
  },
  {
    name: "Reformatics 2026",
    status: "Terlaksana",
    href: "/proker",
  },
  {
    name: "IP Routing (Malam Keakraban)",
    status: "Direncanakan",
    href: "/proker",
  },
];
