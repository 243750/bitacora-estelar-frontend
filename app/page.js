"use client";

import { useState } from "react";
import { getApod, getRandomApod, addFavorite } from "./lib/gateway";
import ApodCard from "./components/ApodCard";

export default function HomePage() {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [apod, setApod] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [savingId, setSavingId] = useState(null);
  const [savedDates, setSavedDates] = useState(new Set());

  async function handleSearch(e) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    setGallery([]);
    try {
      const data = await getApod(date || undefined);
      setApod(data);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  }

  async function handleRandom() {
    setStatus("loading");
    setErrorMsg("");
    setApod(null);
    try {
      const data = await getRandomApod(6);
      setGallery(data);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  }

  async function handleSave(item) {
    setSavingId(item.date);
    try {
      await addFavorite({
        apod_date: item.date,
        title: item.title,
        url: item.url,
        media_type: item.media_type,
      });
      setSavedDates((prev) => new Set(prev).add(item.date));
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="font-display text-3xl text-white">Explora el cosmos, un día a la vez</h1>
        <p className="text-comet/80 text-sm">
          Consulta la imagen astronómica del día publicada por la NASA. Elige una fecha
          o descubre una galería aleatoria.
        </p>
      </header>

      <form onSubmit={handleSearch} className="flex flex-wrap gap-3 items-center">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={new Date().toISOString().slice(0, 10)}
          min="1995-06-16"
          className="bg-nebula border border-comet/30 rounded-lg px-4 py-2 text-white
            focus:outline-none focus:ring-2 focus:ring-stardust"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-comet/20 border border-comet/40 text-comet
            hover:bg-comet/30 transition font-medium"
        >
          Buscar fecha
        </button>
        <button
          type="button"
          onClick={handleRandom}
          className="px-5 py-2 rounded-lg bg-ember/20 border border-ember/40 text-ember
            hover:bg-ember/30 transition font-medium"
        >
          Galería aleatoria ✨
        </button>
      </form>

      {status === "loading" && (
        <div className="flex items-center gap-3 text-comet py-10 justify-center">
          <div className="w-5 h-5 border-2 border-comet border-t-transparent rounded-full animate-spin" />
          <span>Consultando la NASA…</span>
        </div>
      )}

      {status === "error" && (
        <div className="border border-ember/40 bg-ember/10 text-ember rounded-xl p-5">
          <p className="font-medium">No se pudo cargar la información.</p>
          <p className="text-sm mt-1 text-ember/80">{errorMsg || "Intenta de nuevo en unos momentos."}</p>
        </div>
      )}

      {status === "success" && apod && (
        <ApodCard
          apod={apod}
          onSave={handleSave}
          saving={savingId === apod.date}
          saved={savedDates.has(apod.date)}
        />
      )}

      {status === "success" && gallery.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-5">
          {gallery.map((item) => (
            <ApodCard
              key={item.date}
              apod={item}
              onSave={handleSave}
              saving={savingId === item.date}
              saved={savedDates.has(item.date)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
