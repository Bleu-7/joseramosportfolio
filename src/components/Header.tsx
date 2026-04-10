"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  function handleWorkClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setVisible(currentY < lastScrollY.current || currentY < 10);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-5 z-50 px-[42px] transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-[calc(100%+24px)]"
      }`}
    >
      <header className="bg-[#f5f4f4] flex items-center justify-between px-[42px] h-[103px] rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-6">
          <div className="w-[50px] h-[50px] bg-[#d9d9d9]" />
          <span className="font-heading font-bold text-[22.5px] text-black leading-normal whitespace-nowrap">
            Jose Ramos
          </span>
        </div>
        <nav className="font-nav font-normal text-[18px] text-black flex items-center gap-9">
          <a href="/" className="leading-normal">Home</a>
          <a href="/#projects" onClick={handleWorkClick} className="leading-normal">Work</a>
          <a href="/about" className="leading-normal">About</a>
          <a href="/resume" className="leading-normal">Resume</a>
        </nav>
      </header>
    </div>
  );
}
