"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  function handleWorksClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  }
  return (
    <footer className="bg-[#d9d9d9] rounded-t-[20px] flex items-center justify-center gap-[103px] min-h-[388px] px-[242px] py-[40px]">
        {/* Left side — Contact Details */}
        <div className="flex flex-col gap-[30px] items-start w-[308px] shrink-0">
          <div className="flex flex-col gap-2 w-full">
            <p className="font-heading font-semibold text-[#1c1c1c] text-[28.1px] leading-normal">
              Jose Ramos
            </p>
            <p className="font-heading font-medium text-[22.5px] text-[rgba(28,28,28,0.5)] leading-normal">
              {`Product Designer (UX & UI)`}
            </p>
          </div>
          <div className="flex gap-[33px] items-center">
            <button
              aria-label="Email"
              className="bg-black flex items-center justify-center rounded-full w-[50px] h-[50px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/mail.svg" alt="" className="w-5 object-contain" />
            </button>
            <button
              aria-label="LinkedIn"
              className="bg-black flex items-center justify-center rounded-full w-[50px] h-[50px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/globe.svg" alt="" className="w-5 object-contain" />
            </button>
            <button
              aria-label="Contact"
              className="bg-black flex items-center justify-center rounded-full w-[50px] h-[50px] shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/wave.svg" alt="" className="w-[22px] object-contain" />
            </button>
          </div>
          <p className="font-heading font-light text-[16px] text-[rgba(28,28,28,0.5)] leading-normal whitespace-nowrap">
            © 2026 - All rights reserved
          </p>
        </div>

        {/* Vertical Divider */}
        <div className="flex items-center justify-center h-[308px] w-0 shrink-0">
          <div className="rotate-90 w-[308px] h-px bg-black/20" />
        </div>

        {/* Right side — Site Links */}
        <div className="flex gap-[89px] items-start w-[443px] shrink-0">
          {/* Navigation column */}
          <div className="flex flex-col gap-5 items-start w-[127px]">
            <p className="font-heading font-semibold text-[22.5px] text-black leading-normal">
              Navigation
            </p>
            {[
              { label: "Home", href: "/" },
              { label: "Works", href: "/#projects", onClick: handleWorksClick },
              { label: "About", href: "/about" },
              { label: "Resume", href: "/resume" },
            ].map(({ label, href, onClick }) => (
              <a
                key={label}
                href={href}
                onClick={onClick}
                className="font-body font-light text-[#1c1c1c] text-[18px] leading-normal whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </div>
          {/* Case Studies column */}
          <div className="flex flex-col gap-5 items-start">
            <p className="font-heading font-semibold text-[22.5px] text-black leading-normal">
              Case Studies
            </p>
            {[
              { label: "eBay - Compare Listings", href: "/work/under-construction" },
              { label: "Journey", href: "/work/journey" },
              { label: "Arco", href: "/work/under-construction" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-body font-light text-[#1c1c1c] text-[18px] leading-normal whitespace-nowrap"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
  );
}
