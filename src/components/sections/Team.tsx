"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "@/lib/hooks/useInView";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.waglogy.com";

interface TeamMember {
  _id: string;
  name: string;
  role: string;
  image: string;
  linkedin?: string;
}

const fallbackTeam: TeamMember[] = [
  { _id: "1", name: "Bhupesh Sharma", role: "Founder & Lead Developer", image: "/images/team/bhupesh.jpg", linkedin: "https://www.linkedin.com/in/bhupesh-sharma" },
  { _id: "2", name: "Team Member", role: "Full Stack Developer", image: "" },
  { _id: "3", name: "Team Member", role: "UI/UX Designer", image: "" },
  { _id: "4", name: "Team Member", role: "Project Manager", image: "" },
];

export default function Team() {
  const [team, setTeam] = useState<TeamMember[]>(fallbackTeam);
  const { ref: headerRef, isInView: headerVisible } = useInView({ threshold: 0.3 });
  const { ref: gridRef, isInView: gridVisible } = useInView({ threshold: 0.1 });

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/v1/team?sort=priority&fields=name,role,image,linkedin`);
        const data = await res.json();
        if (data.data?.length > 0) setTeam(data.data);
      } catch { /* fallback */ }
    }
    load();
  }, []);

  return (
    <section id="team" className="w-full bg-white dark:bg-[#0a0a0a] py-20 md:py-28 relative">
      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="max-w-[1400px] mx-auto h-full relative">
          <div className="absolute left-[33.33%] top-0 bottom-0 w-px bg-neutral-50 dark:bg-white/5" />
          <div className="absolute left-[66.66%] top-0 bottom-0 w-px bg-neutral-50 dark:bg-white/5" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative z-10">
        <div ref={headerRef} className={`mb-14 reveal ${headerVisible ? "in-view" : ""}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-200 mb-3">
            Our Team
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-neutral-600 dark:text-white tracking-tight mb-4">
            The people behind the code
          </h2>
          <p className="text-neutral-300 dark:text-white/50 text-base md:text-lg max-w-lg leading-relaxed">
            A focused team of engineers and designers building reliable software from Gangtok, Sikkim.
          </p>
        </div>

        <div ref={gridRef} className={`grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 stagger-parent ${gridVisible ? "in-view" : ""}`}>
          {team.map((member, i) => (
            <div key={member._id} className="stagger-item group" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-50 dark:bg-neutral-500 mb-4">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-14 h-14 text-neutral-100 dark:text-neutral-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-white/90 dark:bg-neutral-600/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <svg className="w-3.5 h-3.5 text-neutral-500 dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                )}
              </div>
              <h3 className="text-[15px] font-bold text-neutral-600 dark:text-white">{member.name}</h3>
              <p className="text-sm text-neutral-300 dark:text-white/40 mt-0.5">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
