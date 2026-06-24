"use client";

import { motion } from "framer-motion";

interface Props {
  flowers: string[];
}

export default function BouquetPreview({ flowers }: Props) {
  return (
    <div className="relative h-80 w-full rounded-3xl bg-pink-50 border overflow-hidden">
      {flowers.map((flower, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: 100,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: index * 0.08,
          }}
          className="absolute text-5xl"
          style={{
            left: `${20 + index * 12}%`,
            bottom: `${30 + (index % 3) * 20}px`,
          }}
        >
          {flower}
        </motion.div>
      ))}

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-7xl">
        💐
      </div>
    </div>
  );
}