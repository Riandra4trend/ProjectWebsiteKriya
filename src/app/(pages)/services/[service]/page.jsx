// Asset imports
import services from "@/constants/services.json";

export async function generateStaticParams() {
  return services.map((service) => ({
    service: service.title.toLowerCase().split(" ").join("-"),
  }));
}

export default function EachServicePage({ params }) {
  const { service: serviceName } = params;
  const service = services.find(
    (service) =>
      service.title.toLowerCase().split(" ").join("-") === serviceName
  );

  return (
    <main className="bg-GRAY-200 pt-12 px-[40px] pb-[200px] lg:px-[120px]">
      <h1 className="w-full text-center font-inconsolata text-4xl md:text-5xl lg:text-[90px]">
        {service.title}
      </h1>
      <div className="flex flex-col gap-7 mt-[70px] lg:flex-row">
      <div className="w-full h-auto aspect-[480/320] shrink-0 lg:w-[480px]" style={{ backgroundImage: `url(${service.image})`, backgroundSize: 'cover' }}></div>
        <div>
          <h3 className="text-lg font-medium mt-4 text-center lg:text-left">
            {service.title}
          </h3>
          <p className="font-inconsolata w-full text-justify mt-4 leading-5 lg:w-[80%]">
            {service.description}
          </p>
        </div>
      </div>
    </main>
  );
}
