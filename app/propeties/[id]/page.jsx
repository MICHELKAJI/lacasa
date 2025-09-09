"use client";

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Ruler, Bed, Bath, Coffee, Car, Star, Heart, Share2, MessageSquare, Phone, Mail, Home, Building, Globe } from "lucide-react";

const logements = [
  {
    id: 1,
    title: "Appartement moderne avec vue sur la tour Eiffel",
    description: "Magnifique appartement rénové avec vue imprenable sur la tour Eiffel. Idéalement situé à deux pas des Champs-Élysées, ce logement lumineux et calme vous offre tout le confort nécessaire pour un séjour inoubliable à Paris.",
    price: 195,
    duration: 2,
    rating: 4.89,
    reviews: 128,
    type: "Appartement",
    surface: 75,
    bedrooms: 2,
    bathrooms: 1,
    kitchens: 1,
    parkingSpaces: 1,
    furnished: true,
    country: "France",
    province: "Île-de-France",
    townId: 1,
    location: "Paris 8ème, Île-de-France",
    agent: {
      name: "Sophie Martin",
      phone: "+33 6 12 34 56 78",
      email: "sophie.martin@immo-paris.fr",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 4.9,
      sales: 42
    },
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448076-5c9e1b5db9a0?w=1200&q=80",
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80"
    ],
    amenities: ["Wi-Fi", "Cuisine équipée", "Lave-linge", "Climatisation", "Télévision", "Fer à repasser"]
  },
  {
    id: 2,
    title: "Appartement de luxe à Dubai Marina",
    description: "Appartement haut de gamme avec vue spectaculaire sur le Golfe et la skyline de Dubai. Situé dans une résidence sécurisée avec piscine, salle de sport et accès direct à la plage. Parfait pour des vacances inoubliables.",
    price: 338,
    duration: 2,
    rating: 4.94,
    reviews: 87,
    type: "Appartement",
    surface: 120,
    bedrooms: 3,
    bathrooms: 2,
    kitchens: 1,
    parkingSpaces: 2,
    furnished: true,
    country: "Émirats Arabes Unis",
    province: "Dubaï",
    townId: 2,
    location: "Dubai Marina, Dubaï",
    agent: {
      name: "Ahmed Al-Maktoum",
      phone: "+971 50 123 4567",
      email: "ahmed.almaktoum@dubaiproperties.ae",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 4.95,
      sales: 67
    },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80"
    ],
    amenities: ["Piscine", "Salle de sport", "Spa", "Conciergerie", "Parking sécurisé", "Climatisation"]
  },
];

export default function LogementDetail() {
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(0);
  const [message, setMessage] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  
  const logement = logements.find((item) => item.id === parseInt(id));

  if (!logement) return <p className="p-8 text-center text-gray-500">Logement non trouvé</p>;

  const handleSendMessage = (e) => {
    e.preventDefault();
    // Ici, vous pourriez ajouter la logique pour envoyer le message
    alert(`Message envoyé à ${logement.agent.name}: ${message}`);
    setMessage('');
    setShowContactForm(false);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête avec titre et actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{logement.title}</h1>
          <div className="flex items-center mt-2 text-gray-600">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{logement.location}</span>
            <span className="mx-2">·</span>
            <span className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
              {logement.rating} ({logement.reviews} avis)
            </span>
          </div>
        </div>
        <div className="flex space-x-3 mt-4 md:mt-0">
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart 
              className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-gray-700'}`} 
              strokeWidth={1.5} 
            />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Share2 className="w-5 h-5 text-gray-700" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Galerie d'images */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
        <div className="lg:col-span-3 h-96 rounded-xl overflow-hidden">
          <Image
            src={logement.images[activeImage]}
            alt={`${logement.title} - Vue ${activeImage + 1}`}
            width={1200}
            height={800}
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <div className="hidden lg:grid grid-cols-2 gap-2">
          {logement.images.slice(0, 4).map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveImage(index)}
              className={`h-48 rounded-lg overflow-hidden transition-opacity ${activeImage === index ? 'ring-2 ring-blue-500' : 'opacity-80 hover:opacity-100'}`}
            >
              <Image
                src={img}
                alt={`${logement.title} - Vue ${index + 2}`}
                width={400}
                height={300}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
          {logement.images.length > 4 && (
            <button 
              onClick={() => setActiveImage(4)}
              className="h-48 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200"
            >
              +{logement.images.length - 4} photos
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Section principale */}
        <div className="lg:col-span-2">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">Logement entier : {logement.type} à {logement.location.split(',')[0]}</h2>
            <p className="text-gray-700 mb-4">{logement.description}</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center">
                <Home className="w-5 h-5 text-gray-500 mr-2" />
                <span>Type: {logement.type}</span>
              </div>
              <div className="flex items-center">
                <Ruler className="w-5 h-5 text-gray-500 mr-2" />
                <span>Surface: {logement.surface} m²</span>
              </div>
              <div className="flex items-center">
                <Bed className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.bedrooms} chambre{logement.bedrooms > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center">
                <Bath className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.bathrooms} salle{logement.bathrooms > 1 ? 's' : ''} de bain</span>
              </div>
              <div className="flex items-center">
                <Coffee className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.kitchens} cuisine{logement.kitchens > 1 ? 's' : ''}</span>
              </div>
              <div className="flex items-center">
                <Car className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.parkingSpaces} place{logement.parkingSpaces > 1 ? 's' : ''} de parking</span>
              </div>
              <div className="flex items-center">
                <Building className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.furnished ? 'Meublé' : 'Non meublé'}</span>
              </div>
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-gray-500 mr-2" />
                <span>{logement.country}, {logement.province}</span>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200 pb-6 mb-6">
            <h3 className="text-xl font-semibold mb-4">Équipements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {logement.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Localisation</h3>
            <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
              Carte de localisation (intégration avec Google Maps possible ici)
            </div>
            <p className="mt-2 text-sm text-gray-500">{logement.location}</p>
          </div>
        </div>

        {/* Formulaire de contact */}
        <div className="lg:sticky lg:top-8 h-fit">
          <div className="border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-2xl font-semibold">{formatPrice(logement.price)}</p>
                <p className="text-gray-600">pour {logement.duration} nuit{logement.duration > 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1" />
                <span>{logement.rating} ({logement.reviews} avis)</span>
              </div>
            </div>

            {!showContactForm ? (
              <>
                <button 
                  onClick={() => setShowContactForm(true)}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors mb-4"
                >
                  Contacter l'agent
                </button>
                <button className="w-full border border-gray-300 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Réserver maintenant
                </button>
              </>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={logement.agent.avatar}
                      alt={logement.agent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium">{logement.agent.name}</p>
                    <p className="text-sm text-gray-500">Agent immobilier</p>
                  </div>
                </div>
                
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Votre message
                    </label>
                    <textarea
                      id="message"
                      rows="4"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Bonjour, je suis intéressé(e) par ce bien..."
                      required
                    ></textarea>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowContactForm(false)}
                      className="flex-1 border border-gray-300 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Envoyer
                    </button>
                  </div>
                </form>
                
                <div className="pt-4 border-t border-gray-200 mt-4">
                  <p className="text-sm text-gray-500 text-center mb-3">Ou contactez directement :</p>
                  <div className="flex space-x-3">
                    <a 
                      href={`tel:${logement.agent.phone}`}
                      className="flex-1 flex items-center justify-center space-x-2 bg-green-100 text-green-700 py-2 px-4 rounded-lg hover:bg-green-200 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Appeler</span>
                    </a>
                    <a 
                      href={`mailto:${logement.agent.email}`}
                      className="flex-1 flex items-center justify-center space-x-2 bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0 text-blue-500">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  Votre sécurité est notre priorité. Ne transférez jamais d'argent ou ne communiquez pas d'informations personnelles en dehors du site ou de l'application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
