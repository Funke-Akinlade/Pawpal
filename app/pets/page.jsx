// // app/pets/page.jsx
// "use client";

// import React, { useState } from "react";
// import EventCard from "@/components/EventCard";
// import { events } from "@/data/events";
// import { Input } from "@/components/ui/input";

// const PetsPage = () => {
//   const [query, setQuery] = useState("");

//   const filteredPets = events.filter((pet) => {
//     const search = query.toLowerCase();
//     return (
//       pet.name.toLowerCase().includes(search) ||
//       pet.type.toLowerCase().includes(search) ||
//       pet.breed.toLowerCase().includes(search) ||
//       pet.description.toLowerCase().includes(search) ||
//       pet.keywords.some((k) => k.toLowerCase().includes(search))
//     );
//   });

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">
//         Meet Pets Looking for a Home
//       </h1>

//       {/* Search Input */}
//       <Input
//         placeholder="Search pets, types, breeds..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="w-full max-w-md mx-auto mb-8"
//       />

//       {/* Pets Grid */}
//       {filteredPets.length === 0 ? (
//         <p className="text-center text-muted-foreground">No pets found.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//           {filteredPets.map((pet) => (
//             <EventCard key={pet.id} event={pet} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default PetsPage;




"use client";

import { useState } from "react";
import { events } from "@/data/events"; // your pets data
import EventCard from "@/components/EventCard";
import PetsSearch from "@/components/PetsSearch";

export default function PetsPage() {
  const [query, setQuery] = useState("");

  const filteredPets = events.filter((pet) => {
    const search = query.toLowerCase();
    return (
      pet.name.toLowerCase().includes(search) ||
      pet.type.toLowerCase().includes(search) ||
      pet.breed.toLowerCase().includes(search) ||
      pet.description.toLowerCase().includes(search) ||
      pet.keywords.some((k) => k.toLowerCase().includes(search))
    );
  });

  return (
    <div className="px-6 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Meet Pets Looking for a Home
      </h1>

      <PetsSearch query={query} setQuery={setQuery} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {filteredPets.map((pet) => (
          <EventCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}

