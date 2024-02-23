import Image from "next/image";
import Link from "next/link";

// Data imports
import certificates from "@/constants/certificates.json";

export default function CertificatesPage() {
  return (
    <main>
      <section className="bg-GRAY-200 w-full pt-10 pb-8 md:pb-[46px] lg:pb-[60px] xl:pb-[75px] xl:pt-[80px]">
        <h1 className="w-full text-center font-inconsolata text-4xl md:text-5xl lg:text-[90px]">
          Certificates
        </h1>
        <div
        className="mt-10 xl:mt-[80px]"
        >
          {Array(4)
            .fill()
            .map((_, idx) => (
              <ul
                key={idx}
                className="w-full flex overflow-auto px-[30px] gap-4 mt-5 md:px-[60px] md:mt-[70px] md:first:mt-8 lg:gap-5 lg:px-0 lg:justify-center lg:mt-[120px] lg:first:mt-[52px] xl:gap-7"
              >
                {certificates.slice(3 * idx, 3 * idx + 3).map((cert, idx) => (
                  <Link key={idx} href={cert.imageURL} target="_blank">
                    <li>
                      <div>
                        <div className="cursor-pointer flex group overflow-hidden w-[77.7vw] h-auto aspect-[380/315] md:w-[39.9vw] lg:w-[26.3vw]">
                          <div className="w-[77.7vw] shrink-0 transition-transform duration-200 h-auto aspect-[380/315] relative z-10 md:w-[39.9vw] lg:w-[26.3vw]">
                            <Image
                              className="scale-150 hover:scale-100 transition-all duration-300 object-contain"
                              src={cert.imageURL}
                              fill={true}
                              alt="Certificate Image"
                            />
                          </div>
                        </div>
                      </div>
                      <p className="font-inter text-xl w-full text-center mt-6 font-medium">{cert.title}</p>
                    </li>
                  </Link>
                ))}
              </ul>
            ))}
        </div>
      </section>
    </main>
  );
}
