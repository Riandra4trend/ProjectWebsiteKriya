import HeaderSection from "@/app/(site)/components/HeaderSection";
import MiddleSection from "@/app/(site)/components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";
import Slideshow from "@/components/Slideshow";

export default function Home() {
  return (
    <main>
      <HeaderSection />
      <MiddleSection />
      <NewArrivalsSection />
      <Slideshow />
    </main>
  );
}
