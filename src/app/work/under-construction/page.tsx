import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function UnderConstructionPage() {
  return (
    <div className="bg-[#f2f2f2] min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/construction.svg"
          alt=""
          className="w-[120px] h-[120px] object-contain"
        />
        <div className="flex flex-col gap-5 items-center text-center w-[771px]">
          <p className="font-heading font-extrabold text-[36px] text-[rgba(217,217,217,0.75)] leading-normal">
            Page currently under construction
          </p>
          <div className="font-heading font-medium text-[22.5px] text-black/30 leading-normal">
            <p>Apologies for the inconvenience, but this web page is not yet ready.</p>
            <p>Check back again soon</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
