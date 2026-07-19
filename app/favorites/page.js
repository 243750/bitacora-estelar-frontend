"use client";

import { useEffect, useState } from "react";
import { getFavorites, deleteFavorite } from "../lib/gateway";

export default function FavoritesPage() {
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [favorites, setFavorites] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setStatus("loading");
    try {
      const data = await getFavorites();
      setFavorites(data);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteFavorite(id);
      setFavorites((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl text-white">Mis favoritos</h1>

      {status === "loading" && (
        <div className="flex items-center gap-3 text-comet py-10 justify-center">
          <div className="w-5 h-5 border-2 border-comet border-t-transparent rounded-full animate-spin" />
          <span>Cargando tus favoritos…</span>
        </div>
      )}

      {status === "error" && (
        <div className="border border-ember/40 bg-ember/10 text-ember rounded-xl p-5">
          <p className="font-medium">No se pudieron cargar tus favoritos.</p>
          <p className="text-sm mt-1 text-ember/80">{errorMsg}</p>
        </div>
      )}

      {status === "success" && favorites.length === 0 && (
        <p className="text-comet/70">
          Aún no has guardado ninguna imagen. Ve a{" "}
          <a href="/" className="text-stardust underline">
            Explorar
          </a>{" "}
          y guarda tu primera.
        </p>
      )}

      {status === "success" && favorites.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-5">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="bg-nebula/60 border border-comet/20 rounded-2xl overflow-hidden"
            >
              <img src={fav.url} alt={fav.title} className="w-full h-48 object-cover" />
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-comet uppercase tracking-widest">{fav.apod_date}</p>
                  <h3 className="text-white font-medium mt-1">{fav.title}</h3>
                </div>
                <button
                  onClick={() => handleDelete(fav.id)}
                  className="shrink-0 text-ember text-sm hover:underline"
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
