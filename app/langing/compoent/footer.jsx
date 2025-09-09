"use client";

import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"; // tu peux remplacer par Heroicons si tu préfères

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-16 border-t border-gray-200 z-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        {/* Colonne 1 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">À propos</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Fonctionnement</a></li>
            <li><a href="#" className="hover:underline">Newsroom</a></li>
            <li><a href="#" className="hover:underline">Investisseurs</a></li>
            <li><a href="#" className="hover:underline">Airbnb Plus</a></li>
          </ul>
        </div>

        {/* Colonne 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Communauté</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Accessibilité</a></li>
            <li><a href="#" className="hover:underline">Partenaires</a></li>
            <li><a href="#" className="hover:underline">Parrainage</a></li>
            <li><a href="#" className="hover:underline">Événements</a></li>
          </ul>
        </div>

        {/* Colonne 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Hôte</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Devenir hôte</a></li>
            <li><a href="#" className="hover:underline">Ressources pour hôtes</a></li>
            <li><a href="#" className="hover:underline">Forums</a></li>
            <li><a href="#" className="hover:underline">Responsabilité</a></li>
          </ul>
        </div>

        {/* Colonne 4 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Assistance</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Centre d'aide</a></li>
            <li><a href="#" className="hover:underline">Sécurité</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">COVID-19</a></li>
          </ul>
        </div>
      </div>

      {/* Bas du footer */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">&copy; {new Date().getFullYear()} MonSite. Tous droits réservés.</p>

          {/* Réseaux sociaux */}
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-900"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gray-900"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gray-900"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-gray-900"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
