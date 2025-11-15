// app/page.tsx
import Link from "next/link";

const quickBlocks = [
  {
    href: "/destinos",
    label: "Destinos",
    title: "Pueblitos, ciudades e islas",
    description:
      "Los lugares que van apareciendo en las crónicas: costa, pueblos chicos y ciudades donde vamos armando vida.",
    tag: "Explorar lugares",
  },
  {
    href: "/episodios",
    label: "Episodios",
    title: "Vlogs y capítulos del canal",
    description:
      "Historias en primera persona: viajes, trámites, momentos raros y decisiones grandes contadas con cámara en mano.",
    tag: "Ver crónicas",
  },
  {
    href: "/guias",
    label: "Guías",
    title: "Info real para viajar y mudarse",
    description:
      "Guías pensadas para quienes sueñan con moverse: vivir en Italia, presupuestos, ciudadanía y organización.",
    tag: "Leer guías",
  },
];

const highlights = [
  "Contamos la parte real de viajar y mudarse, no solo los lugares lindos.",
  "Mostramos números, sensaciones y decisiones que hay detrás de cada cambio.",
  "Queremos que te sirva si estás pensando en viajar, mudarte o simplemente ver cómo es todo desde adentro.",
];

export default function HomePage() {
  return (
    <div className="space-y-10 md:space-y-12">
      {/* FAJA SUPERIOR */}
      <div className="flex flex-wrap items-center gap-3 text-[11px] md:text-xs text-slate-600">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 border border-slate-200 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Proyecto vivo · Crónicas de un Viaje
        </span>
        <span>
          Vlogs, historias y guías mientras vamos viviendo y viajando desde
          Italia.
        </span>
      </div>

      {/* HERO PRINCIPAL */}
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        {/* Columna texto principal */}
        <div className="space-y-5">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold tracking-tight text-slate-900">
            Un canal de viajes
            <span className="block text-sky-700 mt-1">
              hecho por una pareja que está cambiando de vida.
            </span>
          </h1>

          <p className="text-sm md:text-base text-slate-700 max-w-xl leading-relaxed">
            Somos Lucas y Laura, una pareja argentina viviendo en Italia. Entre
            trámites, mudanzas, temporadas de trabajo y escapadas, llevamos la
            cámara a todos lados para contar cómo se siente realmente viajar,
            vivir afuera y tomar decisiones grandes.
          </p>

          <p className="text-xs md:text-sm text-slate-600 max-w-lg">
            Crónicas de un Viaje es nuestro diario en formato vlog: capítulos
            honestos, con lugares lindos, sí, pero también con dudas, números
            reales y momentos que normalmente quedan fuera de cámara.
          </p>

          {/* CTA botones */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="https://www.youtube.com" // TODO: poner acá el link real del canal
              target="_blank"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2.5 text-xs md:text-sm font-medium text-white shadow-soft-lg hover:bg-sky-600 transition-colors"
            >
              Ver el canal en YouTube
            </Link>

            <Link
              href="/episodios"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-4 py-2 text-xs md:text-sm text-slate-800 hover:border-sky-400 hover:text-sky-700 transition-colors"
            >
              Ver últimos episodios
            </Link>
          </div>

          {/* Destacados tipo “por qué ver esto” */}
          <div className="pt-4 border-t border-slate-200 mt-2">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mb-2">
              Qué vas a encontrar en Crónicas de un Viaje
            </p>
            <ul className="space-y-1.5 text-[12px] md:text-[13px] text-slate-700">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Columna derecha: “Último episodio” / tarjeta visual */}
        <aside className="space-y-4">
          <article className="relative rounded-2xl bg-white/95 border border-slate-200 shadow-soft-lg p-4 md:p-5 overflow-hidden">
            {/* Glow de fondo */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -top-10 right-0 h-32 w-32 rounded-full bg-sky-200/70 blur-3xl" />
              <div className="absolute bottom-0 -left-5 h-32 w-32 rounded-full bg-amber-200/70 blur-3xl" />
            </div>

            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="rounded-full bg-sky-50 border border-sky-100 px-3 py-1 text-[10px] font-medium text-sky-800">
                Próximo episodio
              </span>
              <span className="text-[10px] text-slate-500">
                Vlog · Historia real
              </span>
            </div>

            <h2 className="text-xs md:text-sm font-heading font-semibold text-slate-900 mb-2">
              Firmando papeles, cambiando de ciudad y arrancando otra etapa
            </h2>
            <p className="text-xs md:text-sm text-slate-700 leading-relaxed mb-3">
              Te mostramos cómo es mezclar trámites importantes con viajes,
              búsqueda de lugares nuevos y decisiones que dan un poco de miedo
              pero también mucha emoción.
            </p>

            {/* “Thumbnail” abstracto */}
            <div className="mb-3 rounded-xl bg-gradient-to-tr from-sky-300 via-amber-200 to-rose-200 h-28 md:h-32 flex items-center justify-center text-[11px] md:text-xs font-semibold text-slate-900 shadow-sm">
              Vista previa del próximo vlog
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>Duración estimada: 12–15 minutos</span>
              <span>Grabado en Italia</span>
            </div>
          </article>

          {/* Bloque pequeño “Cómo usar la web” */}
          <div className="rounded-2xl bg-sky-50/90 border border-sky-100 p-3 md:p-4 text-[11px] md:text-xs text-sky-900">
            <p className="font-medium mb-1">Cómo usar esta web</p>
            <p className="leading-snug">
              Podés ver las crónicas, ubicar destinos, guardar guías para tu
              viaje o simplemente acompañarnos mientras vamos viviendo todo
              esto. Es como un mapa extra del canal.
            </p>
          </div>
        </aside>
      </section>

      {/* BLOQUES DE ACCESO RÁPIDO: DESTINOS / EPISODIOS / GUÍAS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
            Elegí por dónde querés empezar
          </h2>
          <span className="text-[11px] md:text-xs text-slate-500">
            Podés entrar por los lugares, por las historias o por la info
            práctica.
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {quickBlocks.map((block) => (
            <Link
              key={block.href}
              href={block.href}
              className="group rounded-2xl border border-slate-200 bg-white/90 p-4 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-sky-300 transition-all"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-2.5 py-1 text-[10px] text-sky-700 border border-sky-100">
                  {block.label}
                </span>
                <h3 className="text-xs md:text-sm font-medium text-slate-900 group-hover:text-sky-700">
                  {block.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                  {block.description}
                </p>
              </div>
              <div className="mt-3 text-[11px] text-sky-700 group-hover:underline underline-offset-2">
                {block.tag} →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
