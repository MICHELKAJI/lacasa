// components/CategoriesSection.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const categories = [
  {
    title: "Cabanes",
    description: "Des petits refuges confortables dans la nature.",
    image: "/images/backgroundOne.jpg", // Mets ton image
  },
  {
    title: "Wow !",
    description: "Trouvez à peu près tout, des ovnis aux sous-marins.",
    image: "/images/backgroundTow.jpg",
  },
  {
    title: "Bord de mer",
    description: "Des logements recherchés au bord de l'eau.",
    image: "/images/backgroundThree.jpg",
  },
];

export default function CategoriesSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12 z-10">
      {/* Titre */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Explorez plus de 60 catégories Airbnb
        </h2>
        <p className="text-gray-600 mt-2">
          Ce ne sont que quelques-unes de nos collections regroupées par style,
          emplacement et activités à proximité.
        </p>
      </div>

      {/* Cartes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="rounded-xl overflow-hidden shadow-lg cursor-pointer group bg-white"
          >
            {/* Image */}
            <div className="relative h-64 w-full overflow-hidden">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Texte */}
            <div className="p-4">
              <h3 className="text-lg font-semibold flex items-center gap-1">
                {cat.title} <span className="text-xl">›</span>
              </h3>
              <p className="text-gray-600 text-sm">{cat.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
