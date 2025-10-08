"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis,Tooltip,ResponsiveContainer} from "recharts";
import {Users, Briefcase, FileText, Settings, Shield, LayoutDashboard, LogOut} from "lucide-react";

export default function SuperAdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const statsData = [
    { name: "Jan", users: 400, offers: 240 },
    { name: "Feb", users: 300, offers: 139 },
    { name: "Mar", users: 200, offers: 980 },
    { name: "Apr", users: 278, offers: 390 },
    { name: "May", users: 189, offers: 480 },
  ];

  const pieData = [
    { name: "Clients", value: 60 },
    { name: "Agents", value: 25 },
    { name: "Admins", value: 15 },
  ];

  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b"];

  const navItems = [
    { key: "dashboard", label: "Vue d’ensemble", icon: <LayoutDashboard size={18} /> },
    { key: "agents", label: "Agents", icon: <Users size={18} /> },
    { key: "offres", label: "Offres", icon: <Briefcase size={18} /> },
    { key: "clients", label: "Clients", icon: <Users size={18} /> },
    { key: "cms", label: "CMS", icon: <FileText size={18} /> },
    { key: "parametres", label: "Paramètres", icon: <Settings size={18} /> },
    { key: "securite", label: "Sécurité", icon: <Shield size={18} /> },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white shadow-lg flex flex-col">
        {/* Profil */}
        <div className="px-6 py-6 border-b">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/40"
              alt="avatar"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h2 className="font-semibold text-gray-800">SuperAdmin</h2>
              <p className="text-xs text-gray-500">superadmin@site.com</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg w-full text-sm font-medium transition-all duration-200 relative
                ${
                  activeTab === item.key
                    ? "bg-green-50 text-green-600 font-semibold shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-green-600"
                }
              `}
            >
              <span
                className={`absolute left-0 h-full w-1 rounded-r ${
                  activeTab === item.key ? "bg-green-600" : "bg-transparent"
                }`}
              />
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Déconnexion */}
        <div className="p-4 border-t">
          <button className="flex items-center gap-2 px-3 py-2 w-full rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-sm font-semibold">
            <LogOut size={16} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <main className="flex-1 p-6 md:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            {/* Dashboard */}
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Graphique barres */}
                <div className="h-64">
                  <h2 className="text-lg font-semibold mb-4">
                    Évolution des utilisateurs et offres
                  </h2>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={statsData}>
                      <XAxis dataKey="name" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip />
                      <Bar
                        dataKey="users"
                        fill="#22c55e"
                        radius={[6, 6, 0, 0]}
                      />
                      <Bar
                        dataKey="offers"
                        fill="#3b82f6"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Graphique camembert */}
                <div className="h-64">
                  <h2 className="text-lg font-semibold mb-4">
                    Répartition des utilisateurs
                  </h2>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {pieData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Agents */}
            {activeTab === "agents" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Liste des agents</h2>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left bg-gray-50">
                      <th className="p-2">Nom</th>
                      <th>Email</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2">Jean Dupont</td>
                      <td>jean@example.com</td>
                      <td>
                        <span className="text-green-600 font-medium">Actif</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2">Marie Claire</td>
                      <td>marie@example.com</td>
                      <td>
                        <span className="text-red-500 font-medium">
                          Suspendu
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Offres */}
            {activeTab === "offres" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: "Pack Basique",
                    desc: "Accès limité",
                    price: "29€/mois",
                  },
                  {
                    title: "Pack Pro",
                    desc: "Accès complet",
                    price: "79€/mois",
                  },
                  {
                    title: "Pack Entreprise",
                    desc: "Solutions avancées",
                    price: "149€/mois",
                  },
                ].map((offer, i) => (
                  <div
                    key={i}
                    className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <h3 className="font-semibold text-gray-800">
                      {offer.title}
                    </h3>
                    <p className="text-gray-600 mt-2">{offer.desc}</p>
                    <p className="text-lg font-bold text-green-600 mt-4">
                      {offer.price}
                    </p>
                    <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
                      Choisir
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Clients */}
            {activeTab === "clients" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Liste des clients</h2>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left bg-gray-50">
                      <th className="p-2">Nom</th>
                      <th>Email</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2">Société Alpha</td>
                      <td>contact@alpha.com</td>
                      <td>
                        <span className="text-green-600 font-medium">Actif</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2">Entreprise Beta</td>
                      <td>support@beta.com</td>
                      <td>
                        <span className="text-yellow-500 font-medium">
                          En attente
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* CMS */}
            {activeTab === "cms" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Gestion du contenu</h2>
                <ul className="space-y-3">
                  <li className="p-4 bg-gray-50 rounded-lg shadow-sm flex justify-between">
                    <span>Article : Nouveautés 2025</span>
                    <button className="text-blue-600">Modifier</button>
                  </li>
                  <li className="p-4 bg-gray-50 rounded-lg shadow-sm flex justify-between">
                    <span>Page : À propos</span>
                    <button className="text-blue-600">Modifier</button>
                  </li>
                </ul>
              </div>
            )}

            {/* Paramètres */}
            {activeTab === "parametres" && (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Paramètres du site</h2>
                <label className="block">
                  <span className="text-gray-700">Nom du site</span>
                  <input
                    type="text"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                    placeholder="Mon Site"
                  />
                </label>
                <label className="block">
                  <span className="text-gray-700">Logo</span>
                  <input type="file" className="mt-1 block w-full" />
                </label>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  Sauvegarder
                </button>
              </div>
            )}

            {/* Sécurité */}
            {activeTab === "securite" && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Logs de sécurité</h2>
                <ul className="space-y-3">
                  <li className="p-4 bg-gray-50 rounded-lg shadow-sm flex justify-between">
                    <span>Connexion réussie - Admin</span>
                    <span className="text-green-600">Succès</span>
                  </li>
                  <li className="p-4 bg-gray-50 rounded-lg shadow-sm flex justify-between">
                    <span>Tentative échouée - IP inconnue</span>
                    <span className="text-red-500">Échec</span>
                  </li>
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
