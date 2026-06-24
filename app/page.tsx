import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-100 to-white">

      <div className="text-center">

        <h1 className="text-7xl font-bold">
          Digi Bouquet 💐
        </h1>

        <p className="mt-4 text-xl text-gray-600">
          Create beautiful digital bouquets
        </p>

        <Link
          href="/create"
          className="inline-block mt-8 px-8 py-4 bg-pink-500 text-white rounded-2xl"
        >
          Create Bouquet
        </Link>

      </div>
    </main>
  );
}