// "use client";
// import { useState } from "react";
// import { Input } from "./ui/input";

// const events = [
//   /* 👈 your events array exactly as you pasted */
// ];

// const PetsSearch = () => {
//   const [query, setQuery] = useState("");

//   const filteredEvents = events.filter((pet) => {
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
//     <div className="max-w-3xl mx-auto space-y-4">
//       {/* Search Input */}
//       <Input
//         placeholder="Search dogs, cats, breeds..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="w-full"
//       />

//       {/* Results */}
//       {query && filteredEvents.length === 0 && (
//         <p className="text-sm text-muted-foreground">No pets found</p>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//         {filteredEvents.map((pet) => (
//           <div key={pet.id} className="border rounded-lg p-3 flex gap-3">
//             <img
//               src={pet.image}
//               alt={pet.name}
//               className="w-24 h-24 object-cover rounded-md"
//             />

//             <div>
//               <h3 className="font-semibold">{pet.name}</h3>
//               <p className="text-sm text-muted-foreground">
//                 {pet.type} · {pet.breed}
//               </p>
//               <p className="text-xs mt-1">{pet.description}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default PetsSearch;




// "use client";
// import { Input } from "./ui/input";

// const PetsSearch = ({ query, setQuery }) => {
//   return (
//     <Input
//       placeholder="Search dogs, cats, breeds..."
//       value={query}
//       onChange={(e) => setQuery(e.target.value)}
//       className="max-w-md mx-auto mb-6"
//     />
//   );
// };

// export default PetsSearch;


"use client";
import { Input } from "./ui/input";

const PetsSearch = ({ query, setQuery }) => {
  return (
    <Input
      placeholder="Search pets, breed, type..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="max-w-xl mx-auto"
    />
  );
};

export default PetsSearch;
