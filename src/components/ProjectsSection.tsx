import ProjectCard from "./ProjectCard";

const projects = [
  {
    image: "/assets/journey.png",
    title: "Journey",
    description: "A fitness, dieting & social combo",
    tag: "Mobile App",
    href: "/work/journey",
  },
  {
    image: "/assets/ebay.png",
    title: "eBay - Comparisons",
    description: "Compare multiple listings at once",
    tag: "Add-a-Feature",
    href: "/work/under-construction",
  },
  {
    image: "/assets/arco.png",
    title: "Arco",
    description: "Intuitive music education for K-5",
    tag: "Website",
    href: "/work/under-construction",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="flex flex-col items-center gap-[52px] mt-[90px] px-[84px]">
      <div className="flex flex-col gap-5 items-center">
        <div className="bg-black flex gap-[10px] items-center justify-center px-3 py-[10px] rounded-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/cases.svg" alt="" className="w-[22px] h-[21px] object-contain" />
          <span className="font-body font-bold text-[18px] text-white whitespace-nowrap">
            Key Projects
          </span>
        </div>
        <p className="font-heading font-semibold text-[36px] text-black text-center leading-normal">
          What I&apos;ve been up to lately
        </p>
      </div>
      <div className="flex gap-[73px] items-start">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
