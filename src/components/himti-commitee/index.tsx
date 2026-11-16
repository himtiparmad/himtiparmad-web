"use client";

import React, { useState } from "react";
import Image from "next/image";
import ketum from "@/assets/images/raka.png";
import waketum from "@/assets/images/adel.png";
import admin from "@/assets/images/rafiq.png";
import finance from "@/assets/images/khalisa.png";
import creative from "@/assets/images/abda.png";
import ristek from "@/assets/images/ilham.png";
import humas from "@/assets/images/ayu.png";
import edu from "@/assets/images/mita.png";

export type Member = {
  id: string;
  name: string;
  role: string;
  image?: any;
  bio?: string;
  major?: string;
  socials?: { twitter?: string; instagram?: string; linkedin?: string };
};

type Props = { members: Member[] };

export default function HimtiCommitteeCards({ members }: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);

  return (
    <section className="section tile-parchment">
      <div className="container-page">
        <div className="max-w-[980px]">
          <p className="eyebrow">Kabinet Nexa</p>
          <h2 className="heading-lg mt-3">
            Pengurus <span className="text-brand-link">HIMTI</span>
          </h2>
          <p className="body-copy mt-4 max-w-2xl">
            Pengurus inti HIMTI terdiri dari ketua, wakil ketua, serta koordinator
            departemen yang memimpin berbagai bidang untuk memastikan keberjalanan
            organisasi secara profesional dan kolaboratif.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {members.map((m) => (
            <article
              key={m.id}
              className="card card-hover overflow-hidden"
              onMouseEnter={() => setHoverId(m.id)}
              onMouseLeave={() => setHoverId(null)}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-parchment">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className={`object-cover transition-transform duration-500 ease-apple ${
                    hoverId === m.id ? "scale-[1.03]" : "scale-100"
                  }`}
                />
              </div>
              <div className="p-4">
                <p className="truncate text-body-strong text-ink">{m.name}</p>
                <p className="mt-0.5 truncate text-caption text-brand-link">{m.role}</p>
                <p className="mt-0.5 truncate text-fine text-ink-fine">{m.major}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export const members: Member[] = [
  {
    id: "1",
    name: "Raka Adrian Hartono",
    role: "President",
    major: "Teknik Informatika",
    image: ketum,
  },
  {
    id: "2",
    name: "Salsabila Adelia Putrie",
    role: "Vice President",
    major: "Teknik Informatika",
    image: waketum,
  },
  {
    id: "3",
    name: "Muhammad Rafiq Mizan",
    role: "Department Administration",
    major: "Teknik Informatika",
    image: admin,
  },
  {
    id: "4",
    name: "Khalisa Azzahra",
    role: "Department Financial",
    major: "Teknik Informatika",
    image: finance,
  },
  {
    id: "5",
    name: "Ilham Saputra",
    role: "Department Research & Technology",
    major: "Teknik Informatika",
    image: ristek,
  },
  {
    id: "6",
    name: "Miftahul Jannah Y",
    role: "Department Human Capital & Education",
    major: "Teknik Informatika",
    image: edu,
  },
  {
    id: "7",
    name: "Abda Dhohir Ramadhan",
    role: "Department Creative & Design",
    major: "Teknik Informatika",
    image: creative,
  },
  {
    id: "8",
    name: "Ayu Agustyna Hoky",
    role: "Department Public Relations & Media",
    major: "Teknik Informatika",
    image: humas,
  },
];
