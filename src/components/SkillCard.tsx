interface SkillCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function SkillCard({ icon, title, description }: SkillCardProps) {
  return (
    <div className="bg-[#e9e9e9] flex gap-[29px] items-center justify-center min-h-[159px] px-7 py-[26px] rounded-[30px]">
      <div className="flex items-center justify-center shrink-0 w-[50px] h-[50px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" className="object-contain max-w-full max-h-full" />
      </div>
      <div className="flex flex-col gap-[5px] w-[273px]">
        <p className="font-heading font-semibold text-[22.5px] text-black leading-normal overflow-hidden text-ellipsis whitespace-nowrap">
          {title}
        </p>
        <p className="font-body font-normal text-[18px] text-black leading-normal line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
}
