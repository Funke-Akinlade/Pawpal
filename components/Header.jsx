// app/components/Header.jsx
"use client";
import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { MdPets } from "react-icons/md";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import Container from "./global/Container";

const LinksDropdown = dynamic(() => import("./LinksDropdown"), { ssr: false });

const Header = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;
    const value = searchValue.trim();
    if (!value) return;
    router.push(`/pets?search=${encodeURIComponent(value)}`);
    setSearchValue("");
  };

  return (
    <header className="sticky top-0 z-50 bg-primary text-white shadow-md">
      <Container className="flex items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-2">
          <Button asChild size="icon" variant="ghost">
            <Link href="/" aria-label="Go to homepage">
              <MdPets className="h-8 w-8" />
            </Link>
          </Button>
          <Link href="/" className="text-xl font-bold tracking-wide">
            Pawpal
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 font-medium">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/pets" className="hover:underline">
            Pets
          </Link>
          <Link href="/favorites" className="hover:underline">
            Favorites
          </Link>
          <Link href="/adopt" className="hover:underline">
            Adopt
          </Link>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <LinksDropdown />
        </div>
      </Container>
    </header>
  );
};

export default Header;
