// "use client";

// import { createContext, useContext, useState } from "react";

// const FavoritesContext = createContext();

// export function FavoritesProvider({ children }) {
//   const [favorites, setFavorites] = useState([]);

//   const addToFavorites = (pet) => {
//     setFavorites((prev) => {
//       if (prev.find((p) => p.id === pet.id)) return prev;
//       return [...prev, pet];
//     });
//   };

//   const removeFromFavorites = (id) => {
//     setFavorites((prev) => prev.filter((pet) => pet.id !== id));
//   };

//   const isFavorite = (id) => {
//     return favorites.some((pet) => pet.id === id);
//   };

//   return (
//     <FavoritesContext.Provider
//       value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}
//     >
//       {children}
//     </FavoritesContext.Provider>
//   );
// }

// export function useFavorites() {
//   return useContext(FavoritesContext);
// }




"use client";

import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // 1️⃣ Load favorites from localStorage on first mount
  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");
    if (storedFavorites) {
      setFavorites(JSON.parse(storedFavorites));
    }
  }, []);

  // 2️⃣ Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (pet) => {
    setFavorites((prev) => {
      if (prev.some((p) => p.id === pet.id)) return prev;
      return [...prev, pet];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((pet) => pet.id !== id));
  };

  const isFavorite = (id) => {
    return favorites.some((pet) => pet.id === id);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return context;
}
