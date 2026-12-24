"use client";

import { useEffect, useState } from "react";

type SectionNavProps = { label: string; links: { id: string; label: string }[] };

export const SectionNav = ({ label, links }: SectionNavProps) => {
  const [current, setCurrent] = useState(links[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setCurrent(visible.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label={label}>
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={link.id === current ? "true" : undefined}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
};
