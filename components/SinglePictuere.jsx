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

const SinglePictuere = () => {
  return (
    <div>
      <Card className="w-100 h-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1563460716037-460a3ad24ba9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Happy pets"
          className='w-full h-48 object-cover'
        />
       
      </Card>
    </div>
  );
}

export default SinglePictuere;