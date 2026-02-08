// 



"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import Container from "./global/Container";
import { Button } from "./ui/button";

const HomeView = () => {
  const router = useRouter();

  const handleClick = () => {
    router.push("/pets");
  };

  return (
    <Container className="py-10">
      {/* Hero Title */}

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-16">
        {/* Text Section */}
        <div className="flex flex-col gap-4 text-center md:text-left max-w-md">
          <p className="text-4xl sm:text-5xl md:text-6xl font-bold text-purple-600 text-center sm:text-left mb-8">
            Don't buy.
          </p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-black">
            Adopt
          </h1>
          <h3 className="text-xl sm:text-2xl font-semibold">
            A gentle tail wag.
          </h3>
          <p className="text-xl sm:text-2xl font-semibold">A quiet meow.</p>
          <p className="text-xl sm:text-2xl font-semibold">
            A heart full of love, waiting for a home.
          </p>

          {/* Button */}
          <div className="justify-center mt-10 hidden md:block">
            <Button size="lg" onClick={handleClick}>
              View All Pets
            </Button>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1563460716037-460a3ad24ba9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Happy pets"
            className="w-full h-64 sm:h-80 md:h-96 object-cover rounded-2xl"
          />
        </div>
      </div>

      {/* Button */}
      <div className="flex justify-center mt-10  md:hidden">
        <Button size="lg" onClick={handleClick}>
          View All Pets
        </Button>
      </div>
    </Container>
  );
};

export default HomeView;
