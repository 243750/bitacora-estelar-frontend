"use client";

export default function ApodCard({ apod, onSave, saving, saved }) {
  if (!apod) return null;

  return (
    <div className="bg-nebula/60 border border-comet/20 rounded-2xl overflow-hidden">
      {apod.media_type === "video" ? (
        <iframe
          src={apod.url}
          title={apod.title}
          className="w-full h-64"
          allowFullScreen
        />
      ) : (
        <img
          src={apod.url}
          alt={apod.title}
          className="w-full max-h-[420px] object-cover"
        />
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-comet uppercase tracking-widest">{apod.date}</p>
            <h2 className="font-display text-2xl text-white mt-1">{apod.title}</h2>
          </div>
          {onSave && (
            <button
              onClick={() => onSave(apod)}
              disabled={saving || saved}
              className="shrink-0 px-4 py-2 rounded-full text-sm font-medium transition
                disabled:opacity-50
                bg-stardust text-void hover:brightness-110"
            >
              {saved ? "Guardada ★" : saving ? "Guardando…" : "Guardar ☆"}
            </button>
          )}
        </div>
        <p className="text-comet/90 text-sm mt-3 leading-relaxed">{apod.explanation}</p>
      </div>
    </div>
  );
}
