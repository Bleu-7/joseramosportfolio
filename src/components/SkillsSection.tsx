import SkillCard from "./SkillCard";

const skills = [
  {
    icon: "/assets/design-services.svg",
    title: "Design Devotee",
    description:
      "Passionate about crafting beautiful, intentional experiences that delight users.",
  },
  {
    icon: "/assets/heart-smile.svg",
    title: "People-First Mentality",
    description:
      "I place user needs at the center of every design decision, ensuring empathy drives every solution.",
  },
  {
    icon: "/assets/frame-inspect.svg",
    title: "Overly Analytical",
    description:
      "I dig deep into research and data to understand user problems thoroughly.",
  },
  {
    icon: "/assets/handshake.svg",
    title: "Strong Collaborator",
    description:
      "Communication and diverse perspectives from teamwork makes for better outcomes.",
  },
];

export default function SkillsSection() {
  return (
    <section className="flex flex-col items-center gap-[52px] mt-[90px] max-w-[856px] mx-auto">
      <div className="flex flex-col gap-5 items-center">
        <div className="bg-black flex gap-[10px] items-center justify-center px-3 py-[10px] rounded-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/task-alt.svg" alt="" className="w-5 h-5 object-contain" />
          <span className="font-body font-bold text-[18px] text-white whitespace-nowrap">
            Key Skills
          </span>
        </div>
        <p className="font-heading font-semibold text-[36px] text-black text-center leading-normal whitespace-nowrap">
          What do I bring to the table?
        </p>
      </div>
      <div className="flex flex-wrap gap-[40px] items-start content-start w-full">
        {skills.map((skill) => (
          <SkillCard key={skill.title} {...skill} />
        ))}
      </div>
    </section>
  );
}
