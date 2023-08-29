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
    <main className="bg-GRAY-200 pt-12 px-[120px] pb-[800px]">
      <h1 className="text-[90px] font-inconsolata w-full text-center">
        {service.title}
      </h1>
      <div className="flex gap-7 mt-[70px]">
        <div className="w-[480px] h-[320px] bg-purple-300 shrink-0"></div>
        <div>
          <h3 className="text-lg font-medium mt-4">{service.title}</h3>
          <p className="font-inconsolata w-[80%] text-justify mt-4 leading-5">
            {service.description}
          </p>
        </div>
      </div>
    </main>
  );
}
