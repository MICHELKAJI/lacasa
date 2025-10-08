"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");

  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    const confirmEmail = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/users/confirm-email`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ token }),
          }
        );

        if (res.ok) {
          setStatus("success");
          setTimeout(() => router.push("/propeties"), 3000);
        } else {
          setStatus("error");
        }
      } catch (err) {
        setStatus("error");
      }
    };

    if (token) confirmEmail();
    else setStatus("error");
  }, [token, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
      >
        {status === "loading" && (
          <div className="flex flex-col items-center text-center">
            <Loader2 className="h-12 w-12 animate-spin text-pink-500" />
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Vérification en cours...
            </h2>
            <p className="mt-2 text-gray-500">
              Veuillez patienter pendant que nous confirmons votre email.
            </p>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center text-center">
            <CheckCircle className="h-12 w-12 text-green-500" />
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Email confirmé avec succès 🎉
            </h2>
            <p className="mt-2 text-gray-500">
              Redirection vers la page de connexion...
            </p>
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center text-center">
            <XCircle className="h-12 w-12 text-red-500" />
            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              Échec de la confirmation
            </h2>
            <p className="mt-2 text-gray-500">
              Le lien est invalide ou a expiré.
            </p>
            <button
              onClick={() => router.push("connexion/signup")}
              className="mt-4 rounded-lg bg-pink-500 px-4 py-2 text-white transition hover:bg-pink-600"
            >
              Revenir à l’inscription
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
