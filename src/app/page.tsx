"use client";
import CreateItems from "@/components/create-item";
import ItemsGrid from "@/components/items-grid";
import { useState } from "react";

export default function Home() {
  const [items, setItems] = useState<{ name: string; id: string }[]>([]);
  return (
    <main className="min-h-screen p-10 max-w-[900px] mx-auto">
      <h1 className="text-4xl text-center font-bold">
        Cat Reload Task By: <span className="text-amber-700">Abdalla Emad Mohamed Ali</span>
      </h1>
      <CreateItems setItems={setItems} />

      <ItemsGrid items={items} setItems={setItems} />

    </main>
  );
}
