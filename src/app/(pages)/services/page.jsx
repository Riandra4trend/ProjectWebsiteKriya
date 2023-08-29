import Link from "next/link";

// Asset imports
import services from "@/constants/services.json";

export default function ServicesPage() {
  return (
    <main className="bg-GRAY-200 pt-[66px] px-[70px] pb-[174px] xl:px-[120px]">
      <h1 className="w-full text-center font-inconsolata text-[90px]">
        Our Services
      </h1>
      <ul className="flex flex-col gap-[120px] mt-[66px]">
        {services.map((service, idx) => (
          <li
            key={idx}
            className="flex gap-7 group even:flex-row-reverse items-center"
          >
            <div className="w-[480px] h-[320px] bg-purple-300 shrink-0"></div>
            <div className="group-even:flex group-even:flex-col group-even:items-end">
              <h3 className="text-lg font-medium">{service.title}</h3>
              <p className="font-inconsolata text-justify mt-4 leading-4 xl:w-[80%]">
                {service.description}
              </p>
              <Link href={service.link}>
                <button className="mt-10 text-white text-sm font-prata bg-[#8F8F8F] hover:bg-[#7F7F7F] px-5 py-4 rounded-lg">
                  Read More
                </button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
