import "./globals.css";
import { Inconsolata, Inter, Poppins, Prata } from "next/font/google";

// Component imports
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import LoginPopup from "@/components/LoginPopup";

// Context imports
import AuthContext from "@/app/context/AuthContext";
import ToasterContext from "@/app/context/ToasterContext";

const prata = Prata({
  subsets: ["latin"],
  variable: "--font-prata",
  weight: "400",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "600"],
});

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
  weight: ["300", "400", "600"],
});

export const metadata = {
  title: "Kriya ID",
  description: "Kriya ID",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
      <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${prata.variable} ${inter.variable} ${poppins.variable} ${inconsolata.variable}`}
      >
        <AuthContext>
          <ToasterContext />
          <div className="relative overflow-hidden mt-[104px] lg:mt-[92px]">
            <div className="fixed left-0 top-0 z-[80] w-full">
              <LoginPopup />
            </div>
            <Navbar />
            <Sidebar />
            {children}
            <Footer />
          </div>
        </AuthContext>
      </body>
    </html>
  );
}
