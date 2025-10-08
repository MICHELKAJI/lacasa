import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// ✅ Validation
const schema = yup.object({
  title: yup.string().required("Le titre est requis"),
  description: yup.string().required("La description est requise"),
  price: yup.number().typeError("Doit être un nombre").required("Le prix est requis"),
  location: yup.string().required("La localisation est requise"),
  type: yup.string().required("Le type est requis"),
  surface: yup.number().nullable(),
  bedrooms: yup.number().nullable(),
  bathrooms: yup.number().nullable(),
  kitchens: yup.number().nullable(),
  parkingSpaces: yup.number().nullable(),
  countryId: yup.number().nullable(),
  provinceId: yup.number().nullable(),
  townId: yup.number().nullable(),
  communeId: yup.number().nullable(),
  images: yup
    .mixed()
    .test("fileSize", "Chaque image doit faire moins de 4Mo", (files) => {
      if (!files?.length) return true;
      return Array.from(files).every((file) => file.size <= 4 * 1024 * 1024);
    })
});

export default function PropertyForm({ onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema)
  });

  // 🔹 Données de test pour selects
  const countries = [
    { id: 1, name: "Congo" },
    { id: 2, name: "France" }
  ];
  const provinces = [
    { id: 1, name: "Province A" },
    { id: 2, name: "Province B" }
  ];
  const towns = [
    { id: 1, name: "Ville 1" },
    { id: 2, name: "Ville 2" }
  ];
  const communes = [
    { id: 1, name: "Commune 1" },
    { id: 2, name: "Commune 2" }
  ];

  // 🔹 style des inputs (sans shadow)
  const inputStyle =
    "w-full rounded-xl border border-purple-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-300 transition p-3 bg-white text-gray-800";

  const labelStyle = "block mb-2 font-semibold text-purple-700";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-4xl mx-auto pt-8 pb-16 px-2 bg-gradient-to-br from-purple-50 to-white shadow-xl rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      <p className="col-span-2 text-gray-500 mb-4">
        Remplissez les informations ci-dessous
      </p>

      {/* Titre */}
      <div className="col-span-2">
        <label className={labelStyle}>Titre</label>
        <input {...register("title")} className={inputStyle} />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      {/* Description */}
      <div className="col-span-2">
        <label className={labelStyle}>Description</label>
        <textarea {...register("description")} className={inputStyle + " h-32"} />
        {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
      </div>

      {/* Prix */}
      <div>
        <label className={labelStyle}>Prix</label>
        <input type="number" step="0.01" {...register("price")} className={inputStyle} />
        {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
      </div>

      {/* Localisation */}
      <div>
        <label className={labelStyle}>Localisation</label>
        <input {...register("location")} className={inputStyle} />
        {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
      </div>

      {/* Type */}
      <div>
        <label className={labelStyle}>Type</label>
        <select {...register("type")} className={inputStyle}>
          <option value="">Sélectionnez</option>
          <option value="HOUSE">Maison</option>
          <option value="APARTMENT">Appartement</option>
          <option value="LAND">Terrain</option>
        </select>
        {errors.type && <p className="text-red-500 text-sm">{errors.type.message}</p>}
      </div>

      {/* Surface */}
      <div>
        <label className={labelStyle}>Surface (m²)</label>
        <input type="number" step="0.1" {...register("surface")} className={inputStyle} />
      </div>

      {/* Chambres */}
      <div>
        <label className={labelStyle}>Chambres</label>
        <input type="number" {...register("bedrooms")} className={inputStyle} />
      </div>

      {/* Salles de bain */}
      <div>
        <label className={labelStyle}>Salles de bain</label>
        <input type="number" {...register("bathrooms")} className={inputStyle} />
      </div>

      {/* Cuisines */}
      <div>
        <label className={labelStyle}>Cuisines</label>
        <input type="number" {...register("kitchens")} className={inputStyle} />
      </div>

      {/* Parking */}
      <div>
        <label className={labelStyle}>Places de parking</label>
        <input type="number" {...register("parkingSpaces")} className={inputStyle} />
      </div>

      {/* Country */}
      <div>
        <label className={labelStyle}>Pays</label>
        <select {...register("countryId")} className={inputStyle}>
          <option value="">Sélectionnez un pays</option>
          {countries.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Province */}
      <div>
        <label className={labelStyle}>Province</label>
        <select {...register("provinceId")} className={inputStyle}>
          <option value="">Sélectionnez une province</option>
          {provinces.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Ville */}
      <div>
        <label className={labelStyle}>Ville</label>
        <select {...register("townId")} className={inputStyle}>
          <option value="">Sélectionnez une ville</option>
          {towns.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      {/* Commune */}
      <div>
        <label className={labelStyle}>Commune</label>
        <select {...register("communeId")} className={inputStyle}>
          <option value="">Sélectionnez une commune</option>
          {communes.map((co) => (
            <option key={co.id} value={co.id}>{co.name}</option>
          ))}
        </select>
      </div>

      {/* Images */}
      <div className="col-span-2">
        <label className={labelStyle}>Images (max 4Mo chacune)</label>
        <input type="file" multiple accept="image/*" {...register("images")} className={inputStyle} />
        {errors.images && <p className="text-red-500 text-sm">{errors.images.message}</p>}
      </div>

      {/* Bouton */}
      <div className="col-span-2 flex justify-center mt-4">
        <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl transition transform hover:scale-105 w-full"> Sauvegarder </button>
      </div>
    </form>
  );
}
