"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const sections = [
  {
    title: "Logements populaires · Paris",
    logements: [
      {
        id: 1,
        title: "Appartement · Gennevilliers",
        date: "23–25 janv. · Hôte particulier",
        price: 147,
        duration: 2,
        rating: 4.96,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
      {
        id: 2,
        title: "Appartement · Paris",
        date: "26–28 déc. · Hôte particulier",
        price: 195,
        duration: 2,
        rating: 4.89,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1502672260266-37b1a0ddf3a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: false,
      },
      {
        id: 3,
        title: "Appartement en résidence · Paris",
        date: "5–7 déc. · Hôte professionnel",
        price: 265,
        duration: 2,
        rating: 4.75,
        reviews: 42,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
      {
        id: 4,
        title: "Studio moderne · Montmartre",
        date: "15–17 nov. · Hôte particulier",
        price: 178,
        duration: 2,
        rating: 4.92,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
    ],
  },
  {
    title: "Logements disponibles le mois prochain · Dubaï",
    logements: [
      {
        id: 5,
        title: "Appartement · Downtown Dubai",
        date: "10–12 oct.",
        price: 159,
        duration: 2,
        rating: 5.0,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
      {
        id: 6,
        title: "Appartement · Downtown Dubai",
        date: "3–5 oct.",
        price: 184,
        duration: 2,
        rating: 4.89,
        reviews: 34,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: false,
      },
      {
        id: 7,
        title: "Appartement · Al Satwa",
        date: "31 oct.–2 nov.",
        price: 47,
        duration: 2,
        rating: 5.0,
        reviews: 29,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
      {
        id: 8,
        title: "Villa avec piscine · Palm Jumeirah",
        date: "20–25 nov.",
        price: 320,
        duration: 5,
        rating: 4.95,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
        superhost: true,
      },
    ],
  },
];

const PropertyCard = ({ property, onFavoriteToggle }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    onFavoriteToggle?.(property.id, !isFavorite);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="w-72 flex-shrink-0 cursor-pointer rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-200"
    >
      <div className="relative w-full h-64">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover rounded-xl"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={property.id <= 4}
        />
        
        {property.superhost && (
          <div className="absolute top-3 left-3 bg-white text-xs font-medium px-2 py-1 rounded-md shadow-sm">
            Superhost
          </div>
        )}
        
        <button 
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:scale-110 transition-transform"
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-700'}`} 
            strokeWidth={2}
          />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-medium text-gray-900 line-clamp-1">{property.title}</h3>
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-current text-amber-400 mr-1" />
            <span className="text-sm">{property.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 mt-1">{property.date}</p>
        
        <div className="mt-2">
          <p className="font-medium">
            {property.price.toLocaleString('fr-FR')} € 
            <span className="text-gray-500 font-normal">pour {property.duration} nuit{property.duration > 1 ? 's' : ''}</span>
          </p>
          <p className="text-sm text-gray-500">{property.reviews} avis</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function AirbnbLike() {
  const [favorites, setFavorites] = useState({});

  const handleFavoriteToggle = (propertyId, isFavorite) => {
    setFavorites(prev => ({
      ...prev,
      [propertyId]: isFavorite
    }));
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
      {sections.map((section, sectionIndex) => (
        <section key={sectionIndex} className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.title}</h2>
          
          <div className="relative">
            <div className="flex space-x-6 overflow-x-auto pb-6 -mx-4 px-4 scrollbar-hide" style={{
              msOverflowStyle: 'none',  /* IE and Edge */
              scrollbarWidth: 'none',  /* Firefox */
            }}>
              <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;  /* Chrome, Safari and Opera */
                }
              `}</style>
              {section.logements.map((property) => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  onFavoriteToggle={handleFavoriteToggle}
                />
              ))}
            </div>
            
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              aria-label="Voir la suite"
            >
              <ArrowRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </section>
      ))}
    </div>
  );
}
