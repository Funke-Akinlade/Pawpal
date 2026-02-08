'use client'
import React from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {events} from '@/data/events';
import EventCard from './EventCard';
import Link from 'next/link';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';


const FeaturedPets = () => {
    const featuredPetsSlice = events.slice(0, 4);
    
    const router = useRouter()

    const handleClick = () => {
      router.push('/events');
    }



  return (
    <>
    <h2 className="text-3xl font-medium mb-8  text-stone-800 text-center">Meet Pets Looking for a Home</h2>

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {featuredPetsSlice.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Button onClick={handleClick}>View All Pets</Button>
      </div>
    </>
  );
}

export default FeaturedPets;
