import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const metadata = [
  { label: "TIMELINE", value: "01/2025 - 04/2025" },
  { label: "ROLE", value: "UX/UI Designer" },
  { label: "DUTIES", value: "User Research, Information Architecture, Wireframing, Prototyping" },
  { label: "TOOLS", value: "Figma Design, Figma Jam" },
  { label: "CATEGORY", value: "Academic" },
];

export default function JourneyPage() {
  return (
    <div className="bg-[#f2f2f2] min-h-screen">
      <Header />
      <main>
        {/* ── Project overview card ── */}
        <div className="mx-[84px] mt-6 bg-[#233b5e] rounded-[30px] relative">

          {/* Hero image with gradient overlay — overflow-hidden scoped to image only */}
          <div className="relative h-[576px] rounded-t-[30px] overflow-hidden">
            <Image
              src="/assets/journey-hero.png"
              alt="Journey project hero"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[rgba(35,59,94,0)] to-[#233b5e]" />
          </div>

          {/* Tag + Title + Quote — absolute relative to card, not clipped by image overflow */}
          <div className="absolute top-[408px] left-[32px] flex flex-col gap-2">
            <div className="bg-black inline-flex gap-[10px] items-center px-3 py-[10px] rounded-[20px] w-fit">
              <span className="font-body font-bold text-[22.5px] text-white leading-normal">
                Mobile App
              </span>
            </div>
            <p className="font-heading font-black text-[55px] text-white leading-normal">
              Journey
            </p>
            <p className="font-heading font-semibold text-[28.1px] text-white/75 leading-normal">
              &ldquo;Eat smart. Train hard. Transform daily.&rdquo;
            </p>
          </div>

          {/* Content row: Overview (left) + Metadata (right) */}
          <div className="flex justify-between px-[32px] pt-[88px] pb-[60px]">

            {/* Left — Overview + button */}
            <div className="flex flex-col gap-[40px] w-[564px]">
              <div className="flex flex-col gap-3">
                <p className="font-heading font-bold text-[36px] text-white leading-normal">
                  Overview
                </p>
                <p className="font-body font-medium text-[22.5px] text-white leading-normal">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                  incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                  exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                  pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
                  officia deserunt mollit anim id est laborum.
                </p>
              </div>
              <a
                href="#"
                className="bg-[#1e5098] inline-flex gap-[10px] items-center justify-center px-3 py-[10px] rounded-[12px] w-fit"
              >
                <span className="font-body font-bold text-[22.5px] text-white leading-normal whitespace-nowrap">
                  View Prototype
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/arrow-outward.svg" alt="" className="w-6 h-6 object-contain" />
              </a>
            </div>

            {/* Right — Project metadata */}
            <div className="flex flex-col gap-[33px] w-[536px]">
              {metadata.map(({ label, value }) => (
                <div key={label} className="flex items-start gap-6">
                  <p className="font-body font-bold text-[14px] text-white tracking-[3.92px] whitespace-nowrap w-[107px] shrink-0">
                    {label}
                  </p>
                  <p className="font-heading font-bold text-[18px] text-white tracking-[2.16px]">
                    {value}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* ── The Problem section ── */}
        <div className="mx-[84px] mt-[100px] bg-[#dae4f2] rounded-[30px] px-[120px] py-[60px] text-center text-black flex flex-col gap-2 items-center">
          <p className="font-body font-semibold text-[22.5px] tracking-[6.3px] w-full leading-normal">
            THE PROBLEM
          </p>
          <p className="font-heading font-bold text-[36px] w-full leading-normal">
            Headline Title Placeholder
          </p>
        </div>

        {/* ── Design Process section ── */}
        <div className="max-w-[1096px] mx-auto mt-[90px] mb-[90px] flex flex-col gap-3 px-[42px]">
          <p className="font-body font-bold text-[18px] text-[#233b5e] tracking-[5.04px] leading-normal whitespace-nowrap">
            DESIGN PROCESS PHASE
          </p>
          <p className="font-heading font-bold text-[28.1px] text-black leading-normal">
            Heading Title or Something
          </p>
          <p className="font-body font-normal text-[22.5px] text-black leading-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
            dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum.
          </p>
        </div>

      </main>
      <Footer />
    </div>
  );
}
