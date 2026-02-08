import Link from "next/link";


export default function PetDetails({ pet }) {
  if (!pet) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">No pet found</h1>
        <Link href="/pets" className="text-blue-500 underline mt-4 block">
          Back to Pets
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-4">{pet.name}</h1>
      <img
        src={pet.image}
        alt={pet.name}
        className="w-full max-w-md rounded-lg mb-6"
      />
      <p className="mb-2">
        <strong>Age:</strong> {pet.age}
      </p>
      <p className="mb-2">
        <strong>Breed:</strong> {pet.breed}
      </p>
      <p className="mb-2">
        <strong>Description:</strong> {pet.description}
      </p>

      <Link href="/pets" className="mt-6 inline-block text-blue-500 underline">
        Back to Pets
      </Link>
    </div>
  );
}
