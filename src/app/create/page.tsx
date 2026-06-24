"use client";

import { useState } from "react";
import BouquetPreview from "../../components/BouquetPreview";
import { flowers } from "../../lib/flowers";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";

export default function CreatePage() {
  const router = useRouter();

  const [selected, setSelected] = useState<string[]>([]);
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");

  const addFlower = (emoji: string) => {
    setSelected((prev) => [...prev, emoji]);
  };

  const createBouquet = () => {
    const bouquet = {
      sender,
      receiver,
      message,
      flowers: selected,
    };

    const id = nanoid();

    localStorage.setItem(
      `bouquet-${id}`,
      JSON.stringify(bouquet)
    );

    router.push(`/b/${id}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 to-white p-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-8">
          Create Bouquet 🌸
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          <div>

            <BouquetPreview flowers={selected} />

            <div className="grid grid-cols-3 gap-3 mt-6">
              {flowers.map((flower) => (
                <button
                  key={flower.id}
                  onClick={() => addFlower(flower.emoji)}
                  className="rounded-xl border p-4 bg-white hover:shadow"
                >
                  <div className="text-4xl">
                    {flower.emoji}
                  </div>

                  <p>{flower.name}</p>
                </button>
              ))}
            </div>

          </div>

          <div className="space-y-4">

            <input
              placeholder="Recipient"
              value={receiver}
              onChange={(e) =>
                setReceiver(e.target.value)
              }
              className="w-full border rounded-xl p-3"
            />

            <input
              placeholder="Your Name"
              value={sender}
              onChange={(e) =>
                setSender(e.target.value)
              }
              className="w-full border rounded-xl p-3"
            />

            <textarea
              placeholder="Write a message..."
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              className="w-full border rounded-xl p-3 h-40"
            />

            <button
              onClick={createBouquet}
              className="w-full bg-pink-500 text-white p-4 rounded-xl"
            >
              Create Bouquet
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}