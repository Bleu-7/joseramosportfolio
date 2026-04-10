import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="bg-[#f2f2f2] min-h-screen">
      <Header />
      <main className="px-[172px] mt-9 pb-[90px]">

        {/* Content row — text left, photo stack right, aligned to bottom */}
        <div className="flex items-end gap-[80px]">

          {/* Left — bio text */}
          <div className="flex flex-col gap-3 w-[626px]">
            <div className="flex flex-col gap-5 items-start">
              {/* "About Me" tag */}
              <div className="bg-black flex gap-[10px] items-center justify-center px-3 py-[10px] rounded-[20px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/wave.svg" alt="" className="w-[22px] h-[22px] object-contain" />
                <span className="font-body font-bold text-[18px] text-white leading-normal">
                  About Me
                </span>
              </div>
              {/* Heading */}
              <p className="font-heading font-semibold text-[36px] text-black leading-normal">
                A little about me,{" "}
                <br />
                since you asked...
              </p>
            </div>

            {/* Body text */}
            <div className="font-body font-medium text-[18px] text-black leading-normal flex flex-col gap-4">
              <p>
                As an entry-level UI/UX and product designer with two years of hands-on experience,
                I&apos;ve come to always invest myself deeply in the design process from start to
                finish. I rely on a user-centered approach and Design Thinking to create solutions
                that genuinely serve both users and business goals.
              </p>
              <p>
                I&apos;ve always been the kind of person who notices when something feels ever so
                off or difficult to use. I notice it in confusing apps, I notice it in cluttered
                websites, and I even notice it in confusingly made pull/push doors. This friction,
                this personal desire to update things to be more naturally intuitive is what first
                drew me to design. Sure, making things pretty and visually stimulating is important
                and all, but at the end of the day, it all really comes down to being able to
                successfully create something that successfully respects people&apos;s time, needs,
                and abilities.
              </p>
            </div>
          </div>

          {/* Right — stacked photo cards */}
          {/*
            Three cards in the same absolute space, creating a fanned stack:
              Back:   rotated 18.96°, offset right+down, bg #ededed
              Middle: rotated  9.48°, slightly offset,   bg #f9f9f9
              Front:  no rotation, photo, drop shadow
          */}
          <div className="relative shrink-0" style={{ width: 420, height: 431 }}>
            {/* Back card */}
            <div
              className="absolute bg-[#ededed] rounded-[30px]"
              style={{
                width: 250,
                height: 334,
                left: 120,
                top: 62,
                transform: "rotate(18.96deg)",
              }}
            />
            {/* Middle card */}
            <div
              className="absolute bg-[#f9f9f9] rounded-[30px]"
              style={{
                width: 284,
                height: 380,
                left: 72,
                top: 28,
                transform: "rotate(9.48deg)",
              }}
            />
            {/* Front — photo */}
            <div className="absolute left-0 top-0 w-[323px] h-[431px] rounded-[30px] overflow-hidden shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
              <Image
                src="/assets/about-photo.png"
                alt="Jose Ramos"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
