import Image from "next/image";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  tag: string;
  href?: string;
}

export default function ProjectCard({ image, title, description, tag, href = "#" }: ProjectCardProps) {
  return (
    <div className="group flex flex-col gap-5 items-start w-[303px]">
      <a href={href} className="relative block w-[303px] h-[422px] rounded-[25px] overflow-hidden cursor-pointer">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        {/* Grayscale overlay — fades out on hover to reveal full color */}
        <div className="absolute inset-0 bg-black mix-blend-color rounded-[25px] transition-opacity duration-300 group-hover:opacity-0" />
      </a>
      <div className="flex flex-col gap-3 items-start w-full">
        <p className="font-heading font-extrabold text-[28.1px] leading-normal text-transparent group-hover:text-black transition-colors duration-300">
          {title}
        </p>
        <p className="font-body font-semibold text-[18px] leading-normal text-transparent group-hover:text-black transition-colors duration-300">
          {description}
        </p>
        <div className="border border-transparent group-hover:border-black/30 flex items-center justify-center px-3 py-[5px] rounded-[20px] transition-colors duration-300">
          <span className="font-body font-bold text-[18px] text-transparent group-hover:text-black transition-colors duration-300">
            {tag}
          </span>
        </div>
      </div>
    </div>
  );
}
