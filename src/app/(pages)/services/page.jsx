import Link from "next/link";
import Image from "next/image";

// Asset imports
import services from "@/constants/services.json";

export default function ServicesPage() {
  return (
    <main className="bg-GRAY-200 w-full pt-10 pb-[174px] px-[50px] md:px-[70px] xl:pt-[80px] xl:px-[400px]">
      <h1 className="w-full text-center font-inconsolata text-4xl md:text-5xl lg:text-[90px]">
        Our Services
      </h1>
      <ul className="flex flex-col gap-[120px] mt-10 xl:mt-[80px]">
        {services.map((service, idx) => (
          <li
            key={idx}
            className="flex gap-7 group flex-col items-center lg:even:flex-row-reverse lg:odd:flex-row"
          >
            
            <div className="w-full h-auto aspect-[480/320] shrink-0 lg:w-[480px]" style={{ backgroundImage: `url(${service.image})`, backgroundSize: 'cover' }}></div>
            <div className="lg:group-even:flex lg:group-even:flex-col lg:group-even:items-end">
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
