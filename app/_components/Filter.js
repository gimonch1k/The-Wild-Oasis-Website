"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeFilter = searchParams.get("capacity") || "all";

  const handleFilter = (filter) => {
    const params = new URLSearchParams(searchParams);
    params.set("capacity", filter);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="border border-primary-800 flex">
      <Button filter="all" activeFilter={activeFilter} handleFilter={handleFilter}>
        All cabins
      </Button>

      <Button filter="small" activeFilter={activeFilter} handleFilter={handleFilter}>
        1&mdash;2 guests
      </Button>

      <Button filter="medium" activeFilter={activeFilter} handleFilter={handleFilter}>
        3&mdash;6 guests
      </Button>

      <Button filter="large" activeFilter={activeFilter} handleFilter={handleFilter}>
        7&mdash;10 guests
      </Button>
    </div>
  );
}

function Button({ filter, activeFilter, handleFilter, children }) {
  return (
    <button
      className={`px-5 py-2 hover:bg-primary-700 cursor-pointer ${filter === activeFilter ? "bg-primary-700" : ""}`}
      onClick={() => handleFilter(filter)}
    >
      {children}
    </button>
  );
}
