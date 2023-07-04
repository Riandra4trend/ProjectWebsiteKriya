import HeaderSection from "@/app/(site)/components/HeaderSection";
import MiddleSection from "@/app/(site)/components/MiddleSection";
import NewArrivalsSection from "./components/NewArrivalsSection";

export default function Home() {
  return (
    <main>
      <HeaderSection />
      <MiddleSection />
      <NewArrivalsSection />
    </main>
  );
}
