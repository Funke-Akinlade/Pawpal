"use client";

import { events } from "@/data/events";
import Image from "next/image";
import Link from "next/link";

export default async function PetDetailsPage({ params }) {
  const { id } = await params;
  const petId = Number(id);

  const pet = events.find((p) => p.id === petId);

  if (!pet) {
    return (
      <div className="text-center mt-20">
        <p>Pet not found</p>
        <Link href="/pets" className="text-blue-500 mt-4 inline-block">
          Back to Pets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Image
        src={pet.image}
        alt={pet.name}
        width={800}
        height={500}
        className="rounded-lg w-full h-80 object-cover"
      />

      <h1 className="text-3xl font-bold mt-4">{pet.name}</h1>
      <p className="text-gray-500">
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

      <Link
        href="/pets"
        className="inline-block mt-6 text-blue-500 hover:underline"
      >
        ← Back to Pets
      </Link>
    </div>
  );
}


