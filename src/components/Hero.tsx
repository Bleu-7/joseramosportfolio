export default function Hero() {
  return (
    <div className="px-[84px] mt-6">
      <div className="bg-[#e9e9e9] rounded-[30px] flex flex-col items-center gap-6 pt-[200px] pb-[100px] px-[120px]">
        <p className="font-heading font-semibold text-[36px] text-black text-center leading-normal">
          {`Hi there. I'm J. & I'm a`}
        </p>
        <p className="font-heading font-extrabold text-[55px] text-black text-center leading-normal">
          Product Designer
        </p>
        <p className="font-heading font-semibold text-[22.5px] text-black/35 text-center leading-normal">
          (to put it simply...)
        </p>
        <div className="mt-[56px] px-[10px] pb-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/arrow-down.svg" alt="Scroll down" className="w-7 object-contain" />
        </div>
      </div>
    </div>
  );
}
