import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-[#f2f2f2] min-h-screen">
      <Header />
      <main className="pb-0">
        <Hero />
        <ProjectsSection />
        <SkillsSection />
        {/* CTA — home page only */}
        <div className="flex flex-col items-center gap-6 text-black text-center mt-[90px] mb-[90px] max-w-[899px] mx-auto px-[42px]">
          <p className="font-heading font-semibold text-[36px] leading-normal w-full">
            It was nice meeting you.
          </p>
          <p className="font-heading font-extrabold text-[44px] leading-normal w-full">
            Let&apos;s get in touch again sometime, ok!
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
