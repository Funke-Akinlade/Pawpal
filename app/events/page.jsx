import React from "react";
import Image from "next/image";
import Link from "next/link";

const EventCard = ({ event }) => {
  if (!event) return null;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center">
      {event.image ? (
        <Image
          src={event.image}
          alt={event.name}
          width={300}
          height={200}
          className="rounded-lg object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center">
          No Image
        </div>
      )}

      <h2 className="text-xl font-bold mt-4">{event.name}</h2>
      <p className="text-muted-foreground">
        {event.type} · {event.breed}
      </p>

      <Link href={`/pets/${event.id}`}>
        <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          View Details
        </button>
      </Link>
    </div>
  );
};

export default EventCard;
