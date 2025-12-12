"use client";
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

function CreateItems({
  setItems,
}: {
  setItems: React.Dispatch<
    React.SetStateAction<{ name: string; id: string }[]>
  >;
}) {
  const [input, setInput] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setItems((prev) => [...prev, { name: input, id: crypto.randomUUID() }]);
    setInput("");
  }
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <Card className="">
        <CardHeader>
          <CardTitle>
            Add Items
          </CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <Input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button
            type="submit"
          >
            Add Item
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}

export default CreateItems;
