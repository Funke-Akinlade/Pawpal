"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { events } from "@/data/events";
import EventCard from "@/components/EventCard";
import PetsSearch from "@/components/PetsSearch";
import PetsFilter from "@/components/PetsFilter";

const PetsPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [type, setType] = useState("all");

  // Sync query with URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (type !== "all") params.set("type", type);
    router.replace(`?${params.toString()}`);
  }, [query, type]);

  const filteredEvents = events.filter((pet) => {
    const search = query.toLowerCase();
    const matchesSearch =
      pet.name.toLowerCase().includes(search) ||
      pet.breed.toLowerCase().includes(search) ||
      pet.description.toLowerCase().includes(search) ||
      pet.keywords.some((k) => k.includes(search));

    const matchesType = type === "all" || pet.type === type;

    return matchesSearch && matchesType;
  });

  return (
    <div className="px-4">
      <PetsSearch query={query} setQuery={setQuery} />
      <PetsFilter type={type} setType={setType} />

      {filteredEvents.length === 0 && (
        <p className="text-center text-muted-foreground mt-6">No pets found</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default PetsPage;
