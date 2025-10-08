"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, Check, ArrowRight, Shield, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

export default function AirbnbStyleSignup() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    role: "CUSTOMER"
  });
  const [showPwd, setShowPwd] = useState(false);
  const [done, setDone] = useState(false);
  const router = useRouter();
  const { signup, loading, error, user } = useAuthStore();

  // Rediriger si l'utilisateur est déjà connecté
  useEffect(() => {
    if (user) {
      router.push('/propeties');
    }
  }, [user, router]);

  const roles = [
    { key: "CUSTOMER", icon: <User className="h-4 w-4" /> },
    { key: "AGENT", icon: <Shield className="h-4 w-4" /> },
  ];

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    
    // Validation des champs
    if (!form.name || !form.email || !form.password) {
      useAuthStore.setState({ error: 'Veuillez remplir tous les champs' });
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      useAuthStore.setState({ error: 'Veuillez entrer une adresse email valide' });
      return;
    }

    // Validation du mot de passe
    if (form.password.length < 6) {
      useAuthStore.setState({ error: 'Le mot de passe doit contenir au moins 6 caractères' });
      return;
    }

    try {
      await signup(form.email, form.password, form.role, form.name);
      setDone(true);
      // Si l'inscription réussit, l'utilisateur sera redirigé par l'effet ci-dessus
    } catch (err) {
      console.error("Erreur lors de l'inscription:", err);
      // L'erreur est déjà gérée dans le store
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 16 } },
  };

  const float = {
    animate: {
      y: [0, -10, 0],
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-purple-50 to-purple-100/60 relative overflow-hidden">
      {/* Décor bulles flottantes */}
      <motion.div
        aria-hidden
        className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-purple-200/50 blur-3xl"
        {...float}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-fuchsia-200/40 blur-3xl"
        {...float}
        transition={{ duration: 7 }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-5 sm:py-10">
        {/* En-tête */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1 shadow-sm ring-1 ring-purple-200 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            <p className="text-xs font-medium text-purple-600">Bienvenue • inspiré par Lacasa</p>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Créez votre compte
          </h1>
          <p className="mt-2 text-gray-600">
            Rejoignez la communauté et commencez à explorer des hébergements uniques partout dans le monde.
          </p>
        </motion.header>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Carte Formulaire */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="relative"
          >
            <motion.div
              layout
              className="rounded-3xl border border-purple-100 bg-white/80 p-6 shadow-xl backdrop-blur-sm sm:p-8"
            >
              <form onSubmit={onSubmit} className="space-y-5">
                {/* Message d'erreur */}
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-purple-50 text-red-600 rounded-lg text-sm flex items-center gap-2"
                  >
                    <AlertCircle className="h-5 w-5" />
                    {error}
                  </motion.div>
                )}

                {/* Nom */}
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Nom complet
                  </label>
                  <div className="group relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                      <User className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500" />
                    </span>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="Ex: Michel Kajibwami"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-11 py-3 text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-purple-300 focus:ring-4 focus:ring-purple-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="group relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                      <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500" />
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={onChange}
                      placeholder="vous@exemple.com"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-11 py-3 text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-purple-300 focus:ring-4 focus:ring-purple-100"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-gray-700">
                    Mot de passe
                  </label>
                  <div className="group relative">
                    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
                      <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500" />
                    </span>
                    <input
                      id="password"
                      name="password"
                      type={showPwd ? "text" : "password"}
                      required
                      value={form.password}
                      onChange={onChange}
                      placeholder="••••••••"
                      className="w-full rounded-2xl border border-gray-200 bg-white px-11 py-3 pr-11 text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition focus:border-purple-300 focus:ring-4 focus:ring-purple-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((s) => !s)}
                      className="absolute inset-y-0 right-3 inline-flex items-center justify-center rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
                      aria-label={showPwd ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPwd ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">8+ caractères, 1 majuscule, 1 chiffre recommandé.</p>
                </div>

                {/* Rôle */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">Rôle</label>
                  <div className="flex flex-wrap gap-2">
                    {roles.map((r) => {
                      const active = form.role === r.key;
                      return (
                        <motion.button
                          key={r.key}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, role: r.key }))}
                          whileTap={{ scale: 0.98 }}
                          className={
                            "inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition " +
                            (active
                              ? "border-rose-300 bg-rose-50 text-rose-700 shadow-sm"
                              : "border-gray-200 bg-white text-gray-700 hover:border-rose-200 hover:bg-purple-50")
                          }
                        >
                          <span>{r.icon}</span>
                          <span>{r.key}</span>
                          <AnimatePresence>
                            {active && (
                              <motion.span
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="ml-1 rounded-full bg-purple-500/10 p-1"
                              >
                                <Check className="h-3.5 w-3.5 text-purple-600" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full rounded-xl px-6 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                    loading 
                      ? 'bg-purple-400 cursor-not-allowed' 
                      : 'bg-purple-600 hover:bg-purple-700 shadow-purple-100'
                  }`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Création du compte...
                    </>
                  ) : (
                    'Créer mon compte'
                  )}
                </button>

                <p className="text-center text-sm text-gray-600">
                  Déjà inscrit ? <Link href="/connexion/login" className="font-medium text-purple-600 underline-offset-2 hover:underline">Se connecter</Link>
                </p>

                {/* Badge de confiance */}
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-3 text-xs text-gray-600">
                  <Shield className="h-4 w-4 text-purple-600" />
                  <p>
                    Nous protégeons vos données. En continuant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                  </p>
                </div>
              </form>
            </motion.div>
          </motion.div>

          {/* Panneau accroche visuel */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.05 }}
            className="relative"
          >
            <div className="relative h-full overflow-hidden rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 via-white to-purple-100 p-8 shadow-xl">
              <div className="mx-auto max-w-md">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-purple-600 ring-1 ring-purple-200 backdrop-blur"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                  Séjours, expériences & plus encore
                </motion.div>
                <h2 className="mt-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                  Trouvez des lieux qui <span className="text-purple-600">ressemblent</span> à vos rêves
                </h2>
                <p className="mt-2 text-gray-600">
                  Des tiny houses aux lofts design, découvrez des hébergements uniques sélectionnés avec soin.
                </p>

                {/* Pile de cartes visuelles */}
                <div className="mt-8 grid gap-4">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-purple-100 bg-white p-4 shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-purple-200 to-purple-100" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Vérification simplifiée</p>
                        <p className="text-xs text-gray-600">Inscription en moins de 2 minutes.</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-purple-100 bg-white p-4 shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-purple-200 to-purple-100" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Rôles adaptés</p>
                        <p className="text-xs text-gray-600">Choisissez entre Voyageur, Hôte ou Admin.</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -3 }}
                    className="rounded-2xl border border-purple-100 bg-white p-4 shadow-md"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-purple-200 to-purple-100" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Sécurité d'abord</p>
                        <p className="text-xs text-gray-600">Protection des données et connexions sécurisées.</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Confirmation visuelle */}
                <AnimatePresence>
                  {done && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
                    >
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4" />
                        Compte créé avec succès ! Vous pouvez maintenant explorer.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Halo dégradé */}
              <motion.div
                aria-hidden
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-gradient-to-tr from-purple-200 to-purple-400 blur-3xl opacity-60"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
} 