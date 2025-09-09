"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const listings = [
  {
    id: 1,
    title: "Appartement · Lomé, Togo",
    rating: 4.56,
    reviews: 34,
    desc: "Appartement avec piscine / rooftop / vue",
    host: "Hôte particulier",
    date: "1–6 nov.",
    price: "59 $",
    total: "292,35 $",
    image: "/images/backgroundOne.jpg",
  },
  {
    id: 2,
    title: "Villa · Lusaka, Zambie",
    rating: null,
    reviews: null,
    desc: "Retraite urbaine élégante : appartement moderne",
    host: "Hôte particulier",
    date: "1–6 sept.",
    price: "61 $",
    total: "304,99 $",
    image: "/images/backgroundOne.jpg",
  },
  {
    id: 3,
    title: "Appartement · Kigali, Rwanda",
    rating: 5.0,
    reviews: 4,
    desc: "Appartement de 2 chambres Neptune",
    host: "",
    date: "6–11 oct.",
    price: "82 $",
    total: "406,63 $",
    image: "/images/backgroundThree.jpg",
  },
  {
    id: 4,
    title: "Appartement · Lagos, Nigéria",
    rating: 5.0,
    reviews: 5,
    desc: "Autumn Green's 2 BR 1004 Estate",
    host: "",
    date: "1–6 sept.",
    price: "74 $",
    total: "367,23 $",
    image: "/images/backgroundTow.jpg",
    oldPrice: "85 $",
    badge: "Coup de cœur voyageurs",
  },
];

export default function PoolListings() {
  return (
    <section className="px-6 py-12 w-full lg:px-40">
      {/* Titre */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl md:text-3xl font-bold">
          Des logements avec piscine pour vous rafraîchir
        </h2>
        <p className="text-gray-600 mt-2">
          Détendez-vous avec vos proches au bord de la piscine d&apos;un logement avec 2 chambres ou plus.
        </p>
      </motion.div>

      {/* Liste */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {listings.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition relative bg-white"
          >
            {/* Badge */}
            {item.badge && (
              <span className="absolute top-3 left-3 bg-white text-sm font-semibold px-2 py-1 rounded-full shadow">
                {item.badge}
              </span>
            )}

            {/* Image */}
            <div className="relative h-48 w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Contenu */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              {item.rating && (
                <p className="text-sm text-gray-500 mt-1">
                  ⭐ {item.rating} ({item.reviews})
                </p>
              )}
              <p className="text-sm text-gray-500 line-clamp-1">{item.desc}</p>
              <p className="text-xs text-gray-400">{item.host}</p>
              <p className="text-xs text-gray-400 mb-2">{item.date}</p>

              <div className="flex items-center justify-between">
                <div>
                  {item.oldPrice && (
                    <span className="text-xs text-gray-400 line-through mr-1">
                      {item.oldPrice}
                    </span>
                  )}
                  <span className="font-semibold">{item.price}</span>
                  <span className="text-sm text-gray-500"> / nuit</span>
                </div>
              </div>
              <p className="text-xs text-gray-400">{item.total} au total</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex justify-center mt-10"
      >
        <Link href="/propeties" className="px-6 bg-purple-600 text-white py-3 border rounded-lg font-medium hover:bg-pink-700 transition">
          Par ici la détente
        </Link>
      </motion.div>
    </section>
  );
}
