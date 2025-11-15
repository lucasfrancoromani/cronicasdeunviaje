// app/destinos/[slug]/page.tsx
// @ts-nocheck

import Image from "next/image";
import Link from "next/link";

const destinations = [
  {
    slug: "pizzo-calabria",
    title: "Pizzo · Calabria",
    category: "Playas",
    image: "/destinos/pizzo.jpeg",
    region: "Calabria, sur de Italia",
    vibe: "Playas, helado, callecitas y vida tranquila frente al mar.",
    summary:
      "Pizzo es uno de esos lugares que se sienten a medio camino entre pueblo tranquilo y destino turístico. Ideal para capítulos donde se mezclan caminatas, helado, vistas al mar y charlas largas frente a la costa.",
    story:
      "Acá se pueden grabar días bastante completos sin necesidad de hacer grandes planes: caminar por el centro histórico, bajar a la playa, probar diferentes heladerías y simplemente dejar que el ritmo del lugar marque el día. Es uno de esos pueblos donde es fácil empezar a sentirse un poco local si te quedás más de una visita rápida.",
    practical: [
      "Es un buen punto base para combinar con otros destinos de Calabria.",
      "Ideal para vlogs tranquilos y más cotidianos.",
      "Suele haber movimiento de gente en temporada, pero sin volverse una ciudad grande.",
    ],
    episodesCount: 1,
  },
  {
    slug: "tropea-calabria",
    title: "Tropea · Calabria",
    category: "Playas",
    image: "/destinos/tropea.jpg",
    region: "Costa tirrena de Calabria",
    vibe: "Playas con agua increíble, vistas desde los acantilados y mucha vida en verano.",
    summary:
      "Tropea es probablemente uno de los lugares más conocidos de la zona: acantilados, mar turquesa y una parte alta del pueblo con vistas que parecen postales.",
    story:
      "Es un destino perfecto para grabar capítulos más visuales: planos desde arriba mirando la playa, bajadas a pie hasta el mar, atardeceres y escenas de verano. También es un buen lugar para mostrar la diferencia entre la temporada alta y los momentos más tranquilos del año.",
    practical: [
      "En temporada alta puede estar bastante lleno, ideal mostrar esa diferencia en cámara.",
      "Hay muchas opciones de heladerías, bares y restaurantes para integrar en el vlog.",
      "Si se combina con otros pueblos de la costa, puede armarse un capítulo de ruta costera.",
    ],
    episodesCount: 1,
  },
  {
    slug: "roma",
    title: "Roma",
    category: "Ciudades",
    image: "/destinos/roma.jpg",
    region: "Lacio, centro de Italia",
    vibe: "Ciudad eterna, mezcla de caos, historia y rincones tranquilos escondidos.",
    summary:
      "Roma aparece en las crónicas como el punto donde empiezan muchas cosas: trámites, cambios importantes y también escapadas dentro de la propia ciudad.",
    story:
      "Más allá de los lugares típicos, Roma es interesante para mostrar la vida cotidiana: moverse en transporte público, entrar a bares o restaurantes donde van los locales, perderse por barrios menos turísticos y registrar esa mezcla entre historia pesada y vida moderna.",
    practical: [
      "Es un buen escenario para capítulos relacionados con trámites y vida cotidiana.",
      "Conviene mostrar contrastes: zonas llenas de turistas vs. barrios más tranquilos.",
      "Hay infinitos rincones para grabar sin repetir demasiado plano.",
    ],
    episodesCount: 2,
  },
  {
    slug: "milano",
    title: "Milán",
    category: "Ciudades",
    image: "/destinos/milan.jpg",
    region: "Lombardía, norte de Italia",
    vibe: "Ciudad moderna, ritmo rápido y mezcla de arquitectura clásica con diseño.",
    summary:
      "Milán puede aparecer en las crónicas como ciudad de paso, de trabajo o de escapadas cortas. Es un contraste fuerte con el sur y con los pueblos costeros.",
    story:
      "Sirve para mostrar otra cara de Italia: oficinas, moda, vida urbana más acelerada y barrios muy distintos entre sí. En video se puede jugar con el contraste entre lo histórico del centro y las zonas modernas.",
    practical: [
      "Ideal para capítulos donde se habla de trabajo, cambios de ciudad o trámites en el norte.",
      "Se presta a grabar mucho contenido de calle y transporte.",
      "Puede combinarse con escapadas a pueblos o lagos cercanos.",
    ],
    episodesCount: 1,
  },
  {
    slug: "vibo-valentia",
    title: "Vibo Valentia",
    category: "Pueblos",
    image: "/destinos/vibo.jpg",
    region: "Calabria, sur de Italia",
    vibe: "Vida más local, ritmo tranquilo y vistas al mar desde lo alto.",
    summary:
      "Vibo Valentia es uno de esos lugares que no siempre aparecen en las guías turísticas, pero que pueden tener mucho peso en el día a día cuando estás viviendo en la zona.",
    story:
      "En las crónicas puede funcionar como escenario de vida cotidiana: hacer compras, moverse para trámites, ir y venir desde la costa y mostrar cómo es realmente vivir en un lugar así, más allá del turismo.",
    practical: [
      "Ideal para capítulos íntimos sobre vida cotidiana lejos de las grandes ciudades.",
      "Se puede mostrar el contraste entre Vibo y los pueblos puramente turísticos.",
      "Es un buen lugar para hablar de búsqueda de alojamiento, rutinas y decisiones.",
    ],
    episodesCount: 1,
  },
  {
    slug: "sicilia-islas",
    title: "Sicilia",
    category: "Islas",
    image: "/destinos/sicilia.jpg",
    region: "Isla al sur de Italia",
    vibe: "Historia, mar, volcanes, pueblos y ciudades con mucho carácter.",
    summary:
      "Sicilia es un mundo aparte dentro de Italia: cultura propia, acentos particulares y paisajes muy diferentes entre sí.",
    story:
      "En las crónicas puede aparecer tanto por temas prácticos (trámites, residencia, trabajo) como por exploración pura: ciudades, pueblos, playas, visitas al Etna, etc. Es un lugar ideal para hacer episodios más largos, mostrando distintos lados de la isla.",
    practical: [
      "Es un escenario perfecto para combinar viajes con temas de residencia o trámites.",
      "Da material para muchos capítulos distintos, sin repetirse.",
      "Se puede mostrar tanto la parte más turística como zonas más locales.",
    ],
    episodesCount: 2,
  },
];

function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}

// 👇 AHORA LA PAGE ES ASYNC Y DESEMPAQUETAMOS params
export default async function DestinationDetailPage({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);

  if (!destination) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-700">
          No encontramos este destino. Probá volver al listado.
        </p>
        <Link
          href="/destinos"
          className="inline-flex items-center rounded-full border border-sky-300 bg-sky-50 px-3 py-1.5 text-[11px] text-sky-700 hover:bg-sky-100"
        >
          Volver a Destinos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 md:space-y-10">
      {/* BREADCRUMB */}
      <div className="text-[11px] md:text-xs text-slate-500 flex items-center gap-1">
        <Link href="/destinos" className="hover:text-sky-700">
          Destinos
        </Link>
        <span>/</span>
        <span className="text-slate-700">{destination.title}</span>
      </div>

      {/* HERO */}
      <section className="grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-start">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-100 px-3 py-1 text-[10px] text-sky-700">
            {destination.category} · {destination.region}
          </span>
          <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-900">
            {destination.title}
          </h1>
          <p className="text-sm md:text-base text-slate-700 leading-relaxed">
            {destination.summary}
          </p>
        </div>

        <div className="relative h-44 md:h-56 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
          <Image
            src={destination.image}
            alt={destination.title}
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start">
        {/* Historia / parte emocional */}
        <article className="rounded-2xl bg-white/95 border border-slate-200 shadow-soft-lg p-5 space-y-3">
          <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
            Cómo se siente este lugar
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {destination.story}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            La idea es que en los vlogs se pueda transmitir esa sensación:
            planos tranquilos, escenas cotidianas, detalles del lugar y lo que
            les va pasando internamente mientras están ahí.
          </p>
        </article>

        {/* Info práctica / bullets */}
        <aside className="rounded-2xl bg-sky-50/90 border border-sky-100 p-4 md:p-5 space-y-3 text-[11px] md:text-xs text-sky-900">
          <p className="font-medium">Algunas ideas para las crónicas acá:</p>
          <ul className="space-y-1.5">
            {destination.practical.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
          <p className="pt-2">
            En el futuro, esta sección puede tener mapas, links útiles y datos
            más concretos (transporte, precios, etc.).
          </p>
        </aside>
      </section>

      {/* EPISODIOS RELACIONADOS */}
      <section className="space-y-3">
        <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
          Crónicas grabadas en este destino
        </h2>
        <div className="rounded-2xl bg-white/95 border border-slate-200 p-4 md:p-5 flex flex-col gap-2 text-[11px] md:text-xs text-slate-700">
          <p>
            Por ahora lo dejamos como texto descriptivo: se estima que hay{" "}
            <strong>{destination.episodesCount}</strong> episodio(s) en el canal
            grabados en este lugar.
          </p>
          <p>
            Más adelante, se puede conectar esta sección con episodios reales,
            mostrando miniaturas y links directos a YouTube.
          </p>
          <Link
            href="/episodios"
            className="mt-1 inline-flex w-fit items-center gap-1 rounded-full border border-sky-300 bg-sky-50 px-3 py-1.5 text-sky-700 hover:bg-sky-100"
          >
            Ver episodios del canal →
          </Link>
        </div>
      </section>
    </div>
  );
}
