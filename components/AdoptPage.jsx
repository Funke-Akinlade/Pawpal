

// import { events } from "@/data/events";
// import Image from "next/image";
// import Link from "next/link";

// export default function AdoptPage() {
//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">
//       <h1 className="text-3xl font-bold text-center mb-8">Adopt a Pet 🐾</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {events.map((pet) => (
//           <div
//             key={pet.id}
//             className="border rounded-lg p-4 shadow hover:shadow-lg transition"
//           >
//             <Image
//               src={pet.image}
//               alt={pet.name}
//               width={400}
//               height={250}
//               className="rounded-lg w-full h-48 object-cover"
//             />

//             <h2 className="text-xl font-bold mt-2">{pet.name}</h2>
//             <p className="text-muted-foreground">
//               {pet.type} · {pet.breed}
//             </p>

//             <Link
//               href={`/pets/${pet.id}`}
//               className="block mt-4 text-center text-blue-500 hover:underline"
//             >
//               View Details
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



"use client";

import { events } from "@/data/events";
import EventCard from "@/components/EventCard";

export default function AdoptPage() {
  // Filter pets that are adoptable if you have a property like `availableForAdoption`
  const adoptablePets = events.filter(
    (pet) => pet.availableForAdoption !== false,
  );

  return (
    <div className="px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Adopt a Pet 🐾</h1>

      {adoptablePets.length === 0 ? (
        <p className="text-center text-muted-foreground">
          No pets are available for adoption right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {adoptablePets.map((pet) => (
            <EventCard key={pet.id} pet={pet} />
          ))}
        </div>
      )}
    </div>
  );
}
