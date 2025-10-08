"use client";

import { useState } from 'react';
import { Search, Globe, Menu, User, Heart, Star, Filter, MapPin, Home, Bed, Users, Bell, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const HeaderProperties = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    location: '',
    priceRange: [0, 1000],
    bedrooms: 0,
    guests: 1,
    amenities: []
  });

  const amenities = [
    { id: 'wifi', label: 'Wi-Fi' },
    { id: 'kitchen', label: 'Cuisine' },
    { id: 'parking', label: 'Parking' },
    { id: 'tv', label: 'Télévision' },
    { id: 'ac', label: 'Climatisation' },
    { id: 'pool', label: 'Piscine' }
  ];

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const toggleAmenity = (amenityId) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter(id => id !== amenityId)
        : [...prev.amenities, amenityId]
    }));
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-bold text-purple-500">
              Lacasa
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center justify-center flex-1 max-w-xl mx-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                placeholder="Rechercher des destinations"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
              Devenez hôte
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 relative">
              <Link href="/admin"><Globe className="h-5 w-5 text-gray-700" /></Link>
            </button>
            
            {/* Bouton de notification */}
            <button className="p-2 rounded-full hover:bg-gray-100 relative">
              <div className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </div>
            </button>
            
            {/* Bouton de messages */}
            <button className="p-2 rounded-full hover:bg-gray-100 relative">
              <div className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">2</span>
              </div>
            </button>
            <div className="relative">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-2 p-1 pl-3 border border-gray-200 rounded-full hover:shadow-md transition-shadow"
              >
                <Menu className="h-4 w-4 text-gray-700" />
                <div className="w-8 h-8 bg-gray-500 rounded-full overflow-hidden">
                  <User className="h-full w-full text-white p-1.5" />
                </div>
              </button>
              {/* Dropdown Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-medium">S'inscrire</p>
                    <p className="text-xs text-gray-500">Créez un compte</p>
                  </div>
                  <Link
                    href="/connexion/login"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Se connecter
                  </Link>
                  <div className="border-t my-1"></div>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Devenez hôte
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Aide
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Barre de filtres */}
        <div className="border-t border-gray-200 py-4">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
                isFilterOpen ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              } transition-colors`}
            >
              <Filter className="h-4 w-4" />
              <span>Filtres</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 text-sm font-medium transition-colors">
              <MapPin className="h-4 w-4" />
              <span>Localisation</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 text-sm font-medium transition-colors">
              <Home className="h-4 w-4" />
              <span>Type de logement</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 text-sm font-medium transition-colors">
              <Bed className="h-4 w-4" />
              <span>Chambres</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200 text-sm font-medium transition-colors">
              <Users className="h-4 w-4" />
              <span>Voyageurs</span>
            </button>
          </div>

          {/* Panneau de filtres détaillés */}
          {isFilterOpen && (
            <div className="mt-4 p-6 bg-white border border-gray-200 rounded-xl shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Prix par nuit</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>0 €</span>
                      <span>1000+ €</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={filters.priceRange[1]}
                      onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="text-sm text-gray-500">
                      Jusqu'à {filters.priceRange[1]} €
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Chambres</h3>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, '5+'].map((num) => (
                      <button
                        key={num}
                        onClick={() => handleFilterChange('bedrooms', num === '5+' ? 5 : num)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          filters.bedrooms === (num === '5+' ? 5 : num)
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                      >
                        {num === '5+' ? '5+' : num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Voyageurs</h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleFilterChange('guests', Math.max(1, filters.guests - 1))}
                      className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="text-sm font-medium">{filters.guests} {filters.guests > 1 ? 'voyageurs' : 'voyageur'}</span>
                    <button
                      onClick={() => handleFilterChange('guests', filters.guests + 1)}
                      className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Équipements</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {amenities.map((amenity) => (
                      <label key={amenity.id} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity.id)}
                          onChange={() => toggleAmenity(amenity.id)}
                          className="rounded text-rose-500 focus:ring-rose-500"
                        />
                        <span>{amenity.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center border-t border-gray-200 pt-4">
                <button
                  onClick={() => {
                    setFilters({
                      location: '',
                      priceRange: [0, 1000],
                      bedrooms: 0,
                      guests: 1,
                      amenities: []
                    });
                  }}
                  className="text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  Tout effacer
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="px-4 py-2 bg-rose-500 text-white text-sm font-medium rounded-lg hover:bg-rose-600 transition-colors"
                >
                  Afficher les résultats
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <div className="px-4 py-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  placeholder="Rechercher des destinations"
                />
              </div>
            </div>
            <Link
              href="#"
              className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              Devenez hôte
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              Aide
            </Link>
            <Link
              href="#"
              className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              S'inscrire
            </Link>
            <Link href="/connexion/login" className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100">
              Se connecter
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderProperties;