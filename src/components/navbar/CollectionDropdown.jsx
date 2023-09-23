import Link from "next/link";

// Data imports
import collections from "./constants/collections.json"

export default function CollectionDropdown({ navigateAction }) {
  return (
    <div className="w-full bg-GRAY-200 px-[128px] flex justify-between py-10 border-b border-black">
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
