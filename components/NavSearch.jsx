
// import React from 'react'

// const NavSearch = () => {
//   return (
//     <input
//       type="search"
//       placeholder="Search pets..."
//       className="max-w-xs  bg-white dark:bg-zinc-900
//     border-zinc-300 dark:border-zinc-700
//     text-zinc-900 dark:text-zinc-100
//     placeholder:text-zinc-400 dark:placeholder:text-zinc-500
//     rounded-md
//     px-3 py-2
//     focus-visible:outline-none
//     focus-visible:ring-2
//     focus-visible:ring-gray-800
//     focus-visible:border-gray-800"
//     />
//   );
// }

// export default NavSearch;




"use client";
import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";

const NavSearch = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = searchValue.trim();
    if (!value) return;
    router.push(`/pets?search=${encodeURIComponent(value)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md"
    >
      <div className="relative w-full">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search pets..."
          className="pl-9 w-full"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        Search
      </Button>
    </form>
  );
};

export default NavSearch;
