import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

function ItemsGrid({
  items,
  setItems,
}: {
  items: { name: string; id: string }[];
  setItems: React.Dispatch<
    React.SetStateAction<{ name: string; id: string }[]>
  >;
}) {
  function handleDelete(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }
  return (
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
      {items.map((i) => (
        <li key={i.id}>
          <Card>
            <CardContent className="flex items-center flex-col gap-4">
              {i.name}
              <Button
                variant={"destructive"}
                onClick={() => handleDelete(i.id)}
              >
                Delete
              </Button>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default ItemsGrid;
