

import EventCard from '@/components/EventCard';
import FeaturedPets from '@/components/FeaturedPets';
import HomeView from '@/components/HomeView';
import { Button } from '@/components/ui/button';
import React from 'react'

const page = () => {
  return (
    <div className='p-9'>
      <h1 className=" text-4xl font-bold text-stone-900 text-center mb-6">
        Welcome to Pawpal your trusted companion in pet adoption!
      </h1>
     
      <HomeView />
     
    


      <div className="mt-20 border-t pt-8 text-center text-stone-600 max-w-2xl mx-auto">
        <p className="font-semibold mb-2">Our Mission</p>
        <p className="text-sm">
          To connect loving families with pets in need of homes, fostering joy
          and companionship for all.
        </p>
      </div>
    </div>
  );
}

export default page;
