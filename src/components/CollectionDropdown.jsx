import { Ultra } from "next/font/google";
import Link from "next/link";

const collections = [
  {
    title: "Material",
    items: ["Woods", "Rattan", "Jati"],
  },
  {
    title: "Lamp",
    items: ["Hanging", "Stand Lamp", "Wall Lamp", "Table Lamp"],
  },
  {
    title: "Chair",
    items: ["Dining Chair", "Lounge Chair", "Stools and Barstools"],
  },
  {
    title: "Table",
    items: ["Hanging", "Hanging", "Hanging"],
  },
];

export default function CollectionDropdown({ navigateAction }) {
  return (
    <div className="w-full bg-GRAY-200 px-[128px] flex justify-between py-10">
      {collections.map((collection, idx) => (
        <ul key={idx}>
          <h3 className="font-inconsolata text-2xl font-bold">
            {collection.title}
          </h3>
          {collection.items.map((item, idx) => (
            <li key={idx}>
              <Link
                href={`/collections/${item.toLowerCase().split().join("-")}`}
                onClick={navigateAction}
              >
                <p className="font-inconsolata text-xl font-light text-[#292929] hover:text-CREAM-600">
                  {item}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
