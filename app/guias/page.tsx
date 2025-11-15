// app/guias/page.tsx
import Link from "next/link";

const categories = [
  "Vivir en Italia",
  "Ciudadanía / trámites",
  "Presupuesto de viaje",
  "Organización",
  "Consejos prácticos",
];

const featuredGuide = {
  slug: "vivir-en-italia-primeros-pasos",
  title: "Vivir en Italia: primeros pasos cuando recién llegás",
  intro:
    "Documentos básicos, primeros trámites, dónde buscar alojamiento y qué cosas conviene resolver en la primera semana.",
  category: "Vivir en Italia",
  readingTime: "10 min de lectura",
  status: "En preparación",
};

const guides = [
  {
    slug: "ciudadania-italiana-experiencia-real",
    title: "Ciudadanía italiana: cómo se siente realmente el proceso",
    description:
      "Más que una guía técnica, es una mirada sincera sobre tiempos, ansiedad, decisiones y lo que pasa alrededor de los papeles.",
    category: "Ciudadanía / trámites",
    readingTime: "8 min",
  },
  {
    slug: "presupuesto-viaje-un-mes-italia",
    title: "Presupuesto real para un mes viajando por Italia",
    description:
      "Comida, alojamiento, transporte, imprevistos y pequeños lujos. Números honestos para que puedas hacer tus cuentas.",
    category: "Presupuesto de viaje",
    readingTime: "7 min",
  },
  {
    slug: "armar-valija-sin-volverse-loco",
    title: "Cómo armar la valija sin volverte loco",
    description:
      "Qué llevar, qué dejar, cómo pensar en distintas estaciones y cómo no caer en el “por las dudas” eterno.",
    category: "Organización",
    readingTime: "6 min",
  },
  {
    slug: "consejos-practicos-vida-cotidiana-italia",
    title: "Pequeños consejos prácticos para el día a día en Italia",
    description:
      "Supermercados, horarios raros, transporte, idioma y esos detalles que nadie te explica pero te cambian la vida cotidiana.",
    category: "Consejos prácticos",
    readingTime: "9 min",
  },
];

export default function GuiasPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      {/* HERO / INTRO */}
      <section className="space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-[11px] text-slate-600 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          Guías de Crónicas de un Viaje
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-900">
              Información real para tomar decisiones con más calma
            </h1>
            <p className="text-sm md:text-base text-slate-700 leading-relaxed max-w-2xl">
              Acá vamos a ir juntando guías más ordenadas sobre los temas que
              más se repiten en nuestros días: vivir en Italia, trámites,
              presupuestos de viaje y pequeños detalles que no se llegan a
              explicar del todo en un vlog.
            </p>
            <p className="text-xs md:text-sm text-slate-600 max-w-2xl">
              La idea no es reemplazar información oficial, sino sumar la parte
              humana: qué sentimos, qué haríamos distinto y qué nos hubiera
              gustado saber antes.
            </p>

            {/* Categorías */}
            <div className="pt-2">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500 mb-2">
                Temas que vas a encontrar acá
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-white/80 border border-slate-200 px-3 py-1 text-[11px] text-slate-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Guía destacada */}
          <aside className="rounded-2xl bg-white/95 border border-slate-200 shadow-soft-lg p-4 md:p-5 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Guía destacada (borrador)
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-[10px] text-sky-700 border border-sky-100">
              {featuredGuide.category}
            </span>
            <h2 className="text-xs md:text-sm font-heading font-semibold text-slate-900">
              {featuredGuide.title}
            </h2>
            <p className="text-xs text-slate-700 leading-relaxed">
              {featuredGuide.intro}
            </p>
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
              <span>{featuredGuide.readingTime}</span>
              <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] text-amber-700 border border-amber-100">
                {featuredGuide.status}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              Más adelante, esta guía va a tener su propia página con secciones,
              links útiles y tal vez descargables.
            </p>
          </aside>
        </div>
      </section>

      {/* LISTA DE GUÍAS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
            Guías que tenemos en mente
          </h2>
          <span className="text-[11px] md:text-xs text-slate-500">
            Por ahora son ejemplos para darle estructura a la sección. Después
            podemos escribir cada guía en detalle.
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="group rounded-2xl border border-slate-200 bg-white/90 p-4 md:p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:border-sky-300 transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] text-sky-700 border border-sky-100">
                  {guide.category}
                </span>
                <span className="text-[10px] text-slate-500">
                  {guide.readingTime} aprox.
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs md:text-sm font-medium text-slate-900 group-hover:text-sky-700">
                  {guide.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                  {guide.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 mt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>Próximamente: contenido completo de esta guía.</span>
                <Link
                  href="/episodios"
                  className="text-sky-700 hover:text-sky-800 underline-offset-2 hover:underline"
                >
                  Ver vlogs relacionados
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
