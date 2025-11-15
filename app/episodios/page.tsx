// app/episodios/page.tsx
import Link from "next/link";

const filters = ["Todos", "Italia", "Pueblitos", "Ciudades", "Trámites", "Reflexiones"];

const episodes = [
  {
    id: "ep-01",
    title: "De Mendoza a Italia: el vuelo que lo cambió todo",
    description:
      "Salir de casa, despedidas, valijas al límite y un avión lleno de preguntas. El primer capítulo de esta nueva etapa.",
    length: "14 min",
    type: "Vlog",
    location: "Italia · comienzo",
    tag: "Trámites y cambios",
  },
  {
    id: "ep-02",
    title: "Un día viviendo en un pueblo frente al mar",
    description:
      "Rutina, helado, mar, calles tranquilas y esa sensación rara de estar lejos pero empezar a sentirse en casa.",
    length: "11 min",
    type: "Vlog",
    location: "Sur de Italia",
    tag: "Pueblitos costeros",
  },
  {
    id: "ep-03",
    title: "Firmando la ciudadanía y lo que pasa después",
    description:
      "Papeles, firma, nervios, alegría y la gran pregunta: ¿y ahora qué? Lo que nadie te cuenta de este momento.",
    length: "16 min",
    type: "Historia real",
    location: "Italia · trámites",
    tag: "Ciudadanía italiana",
  },
  {
    id: "ep-04",
    title: "Perderse por una ciudad nueva y encontrarse un poco",
    description:
      "Caminar sin mapa, entrar en cafés aleatorios y hablar con gente desconocida. A veces el viaje es más mental que físico.",
    length: "9 min",
    type: "Vlog",
    location: "Ciudad europea",
    tag: "Ciudades y café",
  },
];

export default function EpisodesPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      {/* ENCABEZADO DE LA SECCIÓN */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-slate-200 px-3 py-1 text-[11px] text-slate-600">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          Archivo de episodios
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-900">
            Todas las crónicas en un solo lugar
          </h1>
          <p className="text-sm md:text-base text-slate-700 max-w-2xl">
            Acá vas a encontrar los episodios que vamos subiendo al canal:
            vlogs, historias más íntimas y capítulos con información concreta
            para quienes sueñan con viajar, mudarse o simplemente ver cómo es
            vivir todo esto desde adentro.
          </p>
        </div>

        {/* Filtros (por ahora solo visuales) */}
        <div className="flex flex-wrap gap-2 pt-2">
          {filters.map((filter, idx) => (
            <button
              key={filter}
              type="button"
              className={`rounded-full px-3 py-1 text-[11px] border ${
                idx === 0
                  ? "bg-sky-500 text-white border-sky-500"
                  : "bg-white/80 text-slate-700 border-slate-200 hover:border-sky-300 hover:text-sky-700"
              } transition-colors`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* LISTA DE EPISODIOS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
            Episodios publicados
          </h2>
          <span className="text-[11px] md:text-xs text-slate-500">
            Por ahora, una selección de ejemplo. Después conectamos con YouTube.
          </span>
        </div>

        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          {episodes.map((ep) => (
            <article
              key={ep.id}
              className="group rounded-2xl border border-slate-200 bg-white/90 p-4 md:p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:border-sky-300 transition-all"
            >
              {/* “Mini thumbnail” abstracto */}
              <div className="flex items-center gap-3">
                <div className="h-14 w-20 rounded-xl bg-gradient-to-tr from-sky-300 via-amber-200 to-rose-200 flex items-center justify-center text-[10px] font-semibold text-slate-900 shadow-sm">
                  EP {ep.id.split("-")[1]}
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] text-sky-700 font-medium">
                    {ep.type} · {ep.location}
                  </p>
                  <h3 className="text-xs md:text-sm font-medium text-slate-900 group-hover:text-sky-700">
                    {ep.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                {ep.description}
              </p>

              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>{ep.length}</span>
                <span className="rounded-full bg-sky-50 px-2 py-1 text-[10px] text-sky-700">
                  {ep.tag}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200 mt-1 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  Próximamente: link directo al video
                </span>
                <Link
                  href="https://www.youtube.com"
                  target="_blank"
                  className="text-[11px] font-medium text-sky-700 hover:text-sky-800 underline-offset-2 hover:underline"
                >
                  Ver canal
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

