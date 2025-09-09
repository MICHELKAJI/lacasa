"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "En quoi consiste Airbnb et comment la plateforme fonctionne-t-elle ?",
    answer:
      "Airbnb est une plateforme qui met en relation des hôtes proposant un logement et des voyageurs cherchant un hébergement unique.",
  },
  {
    question: "Comment utiliser les filtres de recherche ?",
    answer:
      "Utilisez les filtres pour affiner vos résultats : prix, type de logement, équipements, emplacement et plus encore.",
  },
  {
    question: "Dois-je rencontrer mon hôte en personne ?",
    answer:
      "Cela dépend du logement. Certains hôtes remettent les clés en main propre, d’autres utilisent des boîtes à clés ou des serrures connectées.",
  },
  {
    question:
      "Que se passe-t-il si je dois annuler en raison d'un problème avec le logement ou l'hôte ?",
    answer:
      "Airbnb dispose d'une politique d'annulation et d'un service client pour vous aider en cas de problème.",
  },
  {
    question: "Besoin de plus d'informations ?",
    answer:
      "Consultez notre centre d'aide ou contactez le support pour obtenir de l'assistance supplémentaire.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 z-10">
      {/* Titre */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Des réponses à vos questions
        </h2>
      </div>

      {/* FAQ */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-200 pb-4 cursor-pointer"
            onClick={() => toggleFaq(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-800">
                {faq.question}
              </h3>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5 text-gray-600" />
              </motion.div>
            </div>

            <AnimatePresence>
              {openIndex === index && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-gray-600"
                >
                  {faq.answer}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
