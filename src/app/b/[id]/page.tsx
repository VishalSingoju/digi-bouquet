"use client";

import { useEffect, useState } from "react";
import BouquetPreview from "../../../components/BouquetPreview";

export default function BouquetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    params.then(({ id }) => {
      const bouquet = localStorage.getItem(
        `bouquet-${id}`
      );

      if (bouquet) {
        setData(JSON.parse(bouquet));
      }
    });
  }, [params]);

  if (!data) {
    return (
      <div className="p-10">
        Bouquet not found
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50 p-6">

      <div className="max-w-2xl w-full bg-white rounded-3xl p-8 shadow-xl">

        <h1 className="text-4xl font-bold text-center">
          For {data.receiver} ❤️
        </h1>

        <p className="text-center mt-6 text-lg">
          {data.message}
        </p>

        <div className="my-10">
          <BouquetPreview flowers={data.flowers} />
        </div>

        <p className="text-center text-gray-600">
          From {data.sender}
        </p>
      </div>

    </main>
  );
}