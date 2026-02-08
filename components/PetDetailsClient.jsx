
// "use client";

// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import { useFavorites } from "@/context/FavoritesContext";

// export default function PetDetailsClient({ pet }) {
//   const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
//   const favorite = isFavorite(pet.id);

//   return (
//     <div className="max-w-3xl mx-auto px-4 py-8">
//       <Image
//         src={pet.image}
//         alt={pet.name}
//         width={800}
//         height={500}
//         className="rounded-lg w-full h-80 object-cover"
//       />

//       <div className="flex items-center justify-between mt-4">
//         <h1 className="text-3xl font-bold">{pet.name}</h1>

//         <Button
//           variant={favorite ? "destructive" : "outline"}
//           onClick={() =>
//             favorite ? removeFromFavorites(pet.id) : addToFavorites(pet)
//           }
//         >
//           {favorite ? "♥ Remove" : "♡ Favorite"}
//         </Button>
//       </div>

//       <p className="text-muted-foreground mt-1">
//         {pet.type} · {pet.breed}
//       </p>

//       <div className="mt-4 space-y-2">
//         <p>
//           <strong>Age:</strong> {pet.age}
//         </p>
//         <p>
//           <strong>Gender:</strong> {pet.gender}
//         </p>
//         <p>{pet.description}</p>
//       </div>
//     </div>
//   );
// }


"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/context/FavoritesContext";

export default function PetDetailsClient({ pet }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const favorite = isFavorite(pet.id);
  console.log("PetDetailsClient rendered", pet);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Image
        src={pet.image}
        alt={pet.name}
        width={800}
        height={500}
        className="rounded-lg w-full h-80 object-cover"
      />

      <div className="flex items-center justify-between mt-4">
        <h1 className="text-3xl font-bold">{pet.name}</h1>

        <Button
          variant={favorite ? "destructive" : "outline"}
          onClick={() =>
            favorite ? removeFromFavorites(pet.id) : addToFavorites(pet)
          }
        >
          {favorite ? "♥ Remove" : "♡ Favorite"}
        </Button>
      </div>

      <p className="text-muted-foreground mt-1">
        {pet.type} · {pet.breed}
      </p>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Age:</strong> {pet.age}
        </p>
        <p>
          <strong>Gender:</strong> {pet.gender}
        </p>
        <p>{pet.description}</p>
      </div>
    </div>
  );
}
