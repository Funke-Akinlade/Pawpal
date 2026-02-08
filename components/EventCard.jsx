
// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "./ui/button";

// export default function EventCard({ pet }) {
//   if (!pet) return null;

//   return (
//     <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
//       <Image
//         src={pet.image}
//         alt={pet.name}
//         width={400}
//         height={250}
//         className="rounded-lg w-full h-48 object-cover"
//       />

//       <h2 className="text-xl font-bold mt-2">{pet.name}</h2>
//       <p className="text-muted-foreground">
//         {pet.type} · {pet.breed}
//       </p>

//       <p className="mt-1 text-sm">{pet.description?.slice(0, 60)}...</p>

//       <Button className="w-full mt-4" asChild>
//         <Link href={`/pets/${pet.id}`}>View Details</Link>
//       </Button>
//     </div>
//   );
// }





// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "./ui/button";
// import { useFavorites } from "@/context/FavoritesContext";

// export default function EventCard({ pet }) {
//   if (!pet) return null;

//   const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
//   const favorite = isFavorite(pet.id);

//   return (
//     <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
//       <Image
//         src={pet.image}
//         alt={pet.name}
//         width={400}
//         height={250}
//         className="rounded-lg w-full h-48 object-cover"
//       />

//       <h2 className="text-xl font-bold mt-2">{pet.name}</h2>
//       <p className="text-muted-foreground">
//         {pet.type} · {pet.breed}
//       </p>

//       <p className="mt-1 text-sm">{pet.description?.slice(0, 60)}...</p>

//       <div className="flex gap-2 mt-4">
//         <Button className="flex-1" asChild>
//           <Link href={`/pets/${pet.id}`}>View Details</Link>
//         </Button>

//         <Button
//           variant={favorite ? "destructive" : "outline"}
//           onClick={() =>
//             favorite ? removeFromFavorites(pet.id) : addToFavorites(pet)
//           }
//         >
//           {favorite ? "♥" : "♡"}
//         </Button>
//       </div>
//     </div>
//   );
// }


"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { useFavorites } from "@/context/FavoritesContext";

export default function EventCard({ pet }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  if (!pet) return null;

  const favorite = isFavorite(pet.id);

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <Image
        src={pet.image}
        alt={pet.name}
        width={400}
        height={250}
        className="rounded-lg w-full h-48 object-cover"
      />
      <h2 className="text-xl font-bold mt-2">{pet.name}</h2>
      <p className="text-muted-foreground">
        {pet.type} · {pet.breed}
      </p>
      <p className="mt-1 text-sm">{pet.description?.slice(0, 60)}...</p>

      <div className="flex gap-2 mt-4">
        <Button asChild className="flex-1">
          <Link href={`/pets/${pet.id}`}>View Details</Link>
        </Button>

        <Button
          variant={favorite ? "destructive" : "outline"}
          onClick={() =>
            favorite ? removeFromFavorites(pet.id) : addToFavorites(pet)
          }
        >
          {favorite ? "♥" : "♡"}
        </Button>
      </div>
    </div>
  );
}
