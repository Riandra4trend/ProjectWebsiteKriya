import HeaderSection from "./components/HeaderSection";
import MiddleSection from "./components/MiddleSection";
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
