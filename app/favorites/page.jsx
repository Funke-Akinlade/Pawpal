
// import React from 'react'
// import { Button } from './ui/button';
// import Link from 'next/link';
// import { LucideHeart } from 'lucide-react';


// async function Favorite() {

// const numberOfFavorites = 0; 

//   return (

//    <Button asChild variant="outline" size="icon" className="flex justify-center items-centerrelative">
//     <Link href={"/favorite"} className="relative flex">
//      <LucideHeart/>
//       <span className="absolute -top-3 -right-3 bg-primary text-white rounded-full h-6 w-6 items-center justify-center text-xs">{numberOfFavorites}</span>
//     </Link>
//   </Button>

//   )
// }

// export default Favorite;



// "use client";

// import { useFavorites } from "@/context/FavoritesContext";
// import EventCard from "@/components/EventCard";

// export default function FavoritesPage() {
//   const { favorites } = useFavorites();

//   if (favorites.length === 0) {
//     return (
//       <div className="text-center py-20">
//         <h1 className="text-2xl font-bold">No favorites yet ❤️</h1>
//         <p className="text-muted-foreground mt-2">
//           Add pets to favorites to see them here.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <h1 className="text-3xl font-bold text-center mb-8">
//         Your Favorite Pets ❤️
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {favorites.map((pet) => (
//           <EventCard key={pet.id} pet={pet} />
//         ))}
//       </div>
//     </div>
//   );
// }




// "use client";

// import { useFavorites } from "@/context/FavoritesContext";
// import EventCard from "@/components/EventCard";

// export default function FavoritesPage() {
//   const { favorites } = useFavorites();

//   if (favorites.length === 0) {
//     return <p className="text-center mt-10">No favorites yet ❤️</p>;
//   }

//   return (
//     <div>
//       <h1 className="text-3xl font-bold mb-6 text-center">Your Favorites</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {favorites.map((pet) => (
//           <EventCard key={pet.id} event={pet} />
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import EventCard from "@/components/EventCard";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">No favorites yet ❤️</h1>
        <p className="text-muted-foreground mt-2">
          Add pets to favorites to see them here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8">
        Your Favorite Pets ❤️
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {favorites.map((pet) => (
          <EventCard key={pet.id} pet={pet} />
        ))}
      </div>
    </div>
  );
}
