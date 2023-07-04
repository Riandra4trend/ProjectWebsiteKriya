import HeaderSection from "@/app/(site)/components/HeaderSection";
import MiddleSection from "@/app/(site)/components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";
import BottomSection from "./components/BottomSection";

export default function Home() {
  return (
    <main>
      <HeaderSection />
      <MiddleSection />
      <NewArrivalsSection />
      <BottomSection />
    </main>
  );
}
