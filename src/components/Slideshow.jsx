import Image from "next/image";

// Asset imports
import Bottom1 from "@/assets/images/landing/bottom/bottom1.png";
import Bottom2 from "@/assets/images/landing/bottom/bottom2.png";
import Bottom3 from "@/assets/images/landing/bottom/bottom3.png";
import Bottom4 from "@/assets/images/landing/bottom/bottom4.png";

export default function BottomSection() {
  return (
    <section className="flex py-11 px-[30px] bg-[#868686] overflow-auto gap-4 w-full md:px-11 lg:gap-6">
      <div className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={Bottom1} fill={true} alt="bottom 1" />
      </div>
      <div className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={Bottom2} fill={true} alt="bottom 2" />
      </div>
      <div className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={Bottom3} fill={true} alt="bottom 3" />
      </div>
      <div className="w-[71.3vw] h-auto aspect-square relative shrink-0 md:w-[33.2vw] lg:w-[30.1vw]">
        <Image src={Bottom4} fill={true} alt="bottom 4" />
      </div>
    </section>
  );
}
