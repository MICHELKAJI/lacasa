"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";

export default function HeroSection() {
  const [filters, setFilters] = useState({
    location: "",
    checkIn: "",
    checkOut: "",
    adults: 2,
    children: 0,
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Recherche avec filtres:", filters);
  };

  return (
    <section className="relative w-full h-screen">
      {/* Background carousel */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="absolute top-0 left-0 w-full h-full -z-10"
      >
        <SwiperSlide>
          <img
            src="/images/backgroundOne.jpg"
            alt="Background 1"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/images/backgroundTow.jpg"
            alt="Background 2"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="/images/backgroundThree.jpg"
            alt="Background 3"
            className="w-full h-full object-cover"
          />
        </SwiperSlide>
      </Swiper>

      {/* Bloc filtre centré */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/40 backdrop-blur-md shadow-xl rounded-xl p-6 w-full max-w-lg"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Trouvez des hébergements
          </h2>
          <p className="text-gray-600 mb-4">
            Découvrez des logements entiers et des chambres pour tout type de voyage.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="location"
              placeholder="Adresse"
              value={filters.location}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                name="checkIn"
                value={filters.checkIn}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />
              <input
                type="date"
                name="checkOut"
                value={filters.checkOut}
                onChange={handleChange}
                className="border rounded-lg p-3"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                name="adults"
                value={filters.adults}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} Adulte(s)
                  </option>
                ))}
              </select>

              <select
                name="children"
                value={filters.children}
                onChange={handleChange}
                className="border rounded-lg p-3"
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i} value={i}>
                    {i} Enfant(s)
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-purple-600 text-white font-semibold rounded-lg py-3 hover:bg-pink-700 transition"
            >
              Rechercher
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
