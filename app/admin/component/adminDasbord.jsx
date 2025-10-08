"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, FileText, Users, Eye, Edit,Trash, Building,User as UserIcon,LogOut,ChevronDown,} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell,BarChart,Bar,Line,XAxis,YAxis,Tooltip,LineChart,} from "recharts";
import Link from "next/link";
import {Sheet,SheetContent,SheetDescription,SheetHeader,SheetTitle,SheetTrigger,} from "@/components/ui/sheet"
import PropertyForm from "./formProperties";

// Petite util pour l'animation des chiffres
function AnimatedNumber({ value, duration = 900, className = "" }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const diff = value - start;
    if (diff === 0) return setDisplay(value);
    const stepTime = Math.max(Math.floor(duration / diff), 10);
    let current = start;
    const timer = setInterval(() => {
      current += Math.ceil(diff / (duration / stepTime));
      if (current >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(current);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <div className={className}>{display.toLocaleString()}</div>;
}

export default function ProDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [profileOpen, setProfileOpen] = useState(false);

  // Mock data — remplace par tes données réelles
  const stats = {
    consultations: 1245,
    offres: 32,
    clients: 89,
  };

  const pieData = [
    { name: "Consultations", value: stats.consultations },
    { name: "Offres", value: stats.offres },
    { name: "Clients", value: stats.clients },
  ];

  const comboData = [
    { month: "Jan", offres: 10, vues: 200 },
    { month: "Fév", offres: 15, vues: 240 },
    { month: "Mar", offres: 7, vues: 180 },
    { month: "Avr", offres: 20, vues: 320 },
    { month: "Mai", offres: 12, vues: 260 },
    { month: "Juin", offres: 18, vues: 300 },
  ];

  const sparkData = [
    { v: 120 },
    { v: 180 },
    { v: 90 },
    { v: 240 },
    { v: 200 },
    { v: 260 },
  ];

  const COLORS = ["#7C3AED", "#C084FC", "#A78BFA"];

  // Sample offers & clients
  const offers = [
    { id: 1, title: "Appartement Moderne", price: 1200, status: "Publié", views: 320 },
    { id: 2, title: "Studio Centre Ville", price: 800, status: "Brouillon", views: 142 },
    { id: 3, title: "Loft Design", price: 2000, status: "Publié", views: 490 },
  ];

  const clients = [
    { id: 1, name: "Jean Dupont", interest: "Appartement Moderne" },
    { id: 2, name: "Marie Claire", interest: "Studio Centre Ville" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-violet-50 text-gray-800">
      <div className="md:flex">
        {/* Desktop sidebar */}
        <aside className="hidden md:flex md:w-72 flex-col bg-white/60 backdrop-blur-lg border-r h-[100vh] border-gray-100 px-6 py-8 gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center text-white shadow-md">
              <Link href="/" className="text-xs text-gray-500"><Home size={18} /></Link>
              </div>
              <div>
                <h3 className="text-lg font-bold">Lacasa</h3>
                <p className="text-xs text-gray-500">Dashboard Agent</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 flex flex-col gap-2">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeTab === "dashboard" ? "bg-violet-100 text-violet-700 shadow-sm" : "hover:bg-violet-50"
              }`}
            >
              <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
                <Home size={16} />
              </div>
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab("offres")}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeTab === "offres" ? "bg-violet-100 text-violet-700 shadow-sm" : "hover:bg-violet-50"
              }`}
            >
              <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
                <FileText size={16} />
              </div>
              Mes Offres
            </button>

            <button
              onClick={() => setActiveTab("clients")}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                activeTab === "clients" ? "bg-violet-100 text-violet-700 shadow-sm" : "hover:bg-violet-50"
              }`}
            >
              <div className="p-2 rounded-lg bg-violet-50 text-violet-600">
                <Users size={16} />
              </div>
              Clients
            </button>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-violet-600 text-white px-3 py-2 text-sm font-semibold shadow">Nouvelle Offre</button>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-gray-50">Aide & Support</button>
          </div>
        </aside>

        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-md hover:bg-gray-100">
              <Menu size={22} />
            </button>
            <div className="font-semibold">Lacasa</div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-md hover:bg-gray-100">
              <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3M3 11h18" />
              </svg>
            </button>
            <div className="relative">
              <button onClick={() => setProfileOpen((s) => !s)} className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100">
                <div className="h-8 w-8 rounded-full bg-violet-600 flex items-center justify-center text-white">A</div>
                <ChevronDown size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/40 z-40"
                onClick={() => setSidebarOpen(false)}
              />

              <motion.aside
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed top-0 left-0 h-full w-72 bg-white z-50 p-6 shadow-xl"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="font-bold">Lacasa</div>
                  <button onClick={() => setSidebarOpen(false)}>
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col gap-3">
                  <button onClick={() => { setActiveTab("dashboard"); setSidebarOpen(false); }} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                    <Home size={16} /> Dashboard
                  </button>
                  <button onClick={() => { setActiveTab("offres"); setSidebarOpen(false); }} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                    <FileText size={16} /> Mes Offres
                  </button>
                  <button onClick={() => { setActiveTab("clients"); setSidebarOpen(false); }} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                    <Users size={16} /> Clients
                  </button>
                </nav>

                <div className="mt-auto">
                  <button className="w-full rounded-lg bg-violet-600 text-white py-2">Nouvelle Offre</button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main area */}
        <main className="flex-1 p-6 md:p-10">
          {/* Header */}
          <div className="sticky top-0 z-20 bg-transparent backdrop-blur-sm py-2 mb-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold">Bonjour, Agent</h1>
                <p className="text-sm text-gray-500">Voici vos performances récentes</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-3 bg-white rounded-xl px-3 py-2 shadow-sm border">
                  <input className="outline-none text-sm" placeholder="Rechercher offre ou client..." />
                </div>

                <div className="relative">
                  <button onClick={() => setProfileOpen((s) => !s)} className="flex items-center gap-2 p-1 rounded-md hover:bg-gray-100">
                    <div className="h-10 w-10 rounded-full bg-violet-600 flex items-center justify-center text-white">A</div>
                    <div className="hidden sm:block text-sm text-gray-700">Alex</div>
                    <ChevronDown size={16} />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2"><UserIcon size={16}/> Profil</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2"><LogOut size={16}/> Se déconnecter</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Content area with tabs */}
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.section key="tab-dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} whileHover={{ y: -6 }} className="bg-white rounded-2xl p-5 shadow-md border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-violet-50 text-violet-600 rounded-lg">
                          <Eye size={20} />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Consultations</div>
                          <AnimatedNumber value={stats.consultations} className="text-2xl font-bold text-violet-700" />
                        </div>
                      </div>
                      <div className="w-24 h-8">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparkData} margin={{ left: -10, right: -10 }}>
                            <Line type="monotone" dataKey="v" stroke="#7C3AED" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-gray-500">+12% ce mois-ci</div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }} whileHover={{ y: -6 }} className="bg-white rounded-2xl p-5 shadow-md border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-violet-50 text-violet-600 rounded-lg">
                          <Building size={20} />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Offres Actives</div>
                          <AnimatedNumber value={stats.offres} className="text-2xl font-bold text-violet-700" />
                        </div>
                      </div>
                      <div className="w-24 h-8">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparkData} margin={{ left: -10, right: -10 }}>
                            <Line type="monotone" dataKey="v" stroke="#C084FC" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-gray-500">+2 nouvelles offres ce mois-ci</div>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} whileHover={{ y: -6 }} className="bg-white rounded-2xl p-5 shadow-md border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-violet-50 text-violet-600 rounded-lg">
                          <Users size={20} />
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Clients intéressés</div>
                          <AnimatedNumber value={stats.clients} className="text-2xl font-bold text-violet-700" />
                        </div>
                      </div>
                      <div className="w-24 h-8">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparkData} margin={{ left: -10, right: -10 }}>
                            <Line type="monotone" dataKey="v" stroke="#A78BFA" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-gray-500">+8 leads ce mois-ci</div>
                  </motion.div>
                </div>

                {/* Charts area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-md h-80">
                    <h4 className="text-md font-semibold mb-4">Vue & Offres par mois</h4>
                    <ResponsiveContainer width="100%" height="85%">
                      <BarChart data={comboData}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="vues" fill="#7C3AED" radius={[6,6,0,0]} />
                        <Line type="monotone" dataKey="offres" stroke="#C084FC" strokeWidth={3} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-md h-80">
                    <h4 className="text-md font-semibold mb-4">Répartition</h4>
                    <ResponsiveContainer width="100%" height="60%">
                      <PieChart>
                        <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-4 flex flex-col gap-2 text-sm">
                      {pieData.map((d, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} />
                            <span className="text-gray-600">{d.name}</span>
                          </div>
                          <div className="font-semibold">{d.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === "offres" && (
              <motion.section key="tab-offres" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Mes Offres</h3>
                    <div className="flex items-center gap-3">
                      <input className="px-3 py-2 rounded-xl border text-sm" placeholder="Rechercher..." />
                      <Sheet>
                    <SheetTrigger className='bg-violet-600 text-white px-4 py-2 rounded-xl'>Nouvelle Offre</SheetTrigger>
                     <SheetContent>
                        <SheetHeader>
                        <SheetTitle>Are you absolutely sure?</SheetTitle>
                          <SheetDescription className={"overflow-y-auto h-screen"}>
                              <PropertyForm />
                            </SheetDescription>
                          </SheetHeader>
                        </SheetContent>
                      </Sheet>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="text-sm text-gray-600 bg-gray-50">
                        <tr>
                          <th className="p-3">Titre</th>
                          <th className="p-3">Prix</th>
                          <th className="p-3">Consultations</th>
                          <th className="p-3">Statut</th>
                          <th className="p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {offers.map((o) => (
                          <tr key={o.id} className="border-b hover:bg-gray-50">
                            <td className="p-3 font-medium">{o.title}</td>
                            <td className="p-3">${o.price}</td>
                            <td className="p-3">{o.views}</td>
                            <td className="p-3">
                              <span className={`px-3 py-1 rounded-full text-sm ${o.status === "Publié" ? "bg-emerald-100 text-emerald-800" : "bg-yellow-100 text-yellow-800"}`}>
                                {o.status}
                              </span>
                            </td>
                            <td className="p-3 flex items-center gap-3">
                              <button title="Éditer" className="p-2 rounded-md hover:bg-gray-100"><Edit size={16} className="text-violet-600"/></button>
                              <button title="Supprimer" className="p-2 rounded-md hover:bg-gray-100"><Trash size={16} className="text-red-500"/></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === "clients" && (
              <motion.section key="tab-clients" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                <div className="bg-white rounded-2xl p-6 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Clients intéressés</h3>
                    <input className="px-3 py-2 rounded-xl border text-sm" placeholder="Rechercher client..." />
                  </div>

                  <ul className="space-y-3">
                    {clients.map((c) => (
                      <li key={c.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-violet-600 text-white flex items-center justify-center">{c.name.charAt(0)}</div>
                          <div>
                            <div className="font-medium">{c.name}</div>
                            <div className="text-sm text-gray-500">Intéressé par: {c.interest}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button className="text-violet-700 text-sm">Voir</button>
                          <button className="text-sm text-gray-500">Contacter</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
