"use client";
import { Button } from "./ui/button";

const PetsFilter = ({ type, setType }) => {
  const filters = ["all", "Dog", "Cat", "Bird", "Rabbit"];

  return (
    <div className="flex justify-center gap-3 flex-wrap">
      {filters.map((item) => (
        <Button
          key={item}
          variant={type === item ? "default" : "outline"}
          onClick={() => setType(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  );
};

export default PetsFilter;
