// app/destinos/page.tsx
import Image from "next/image";
import Link from "next/link";

const categories = ["Playas", "Ciudades", "Pueblos", "Islas", "Italia"];

const destinations = [
  {
    slug: "pizzo-calabria",
    title: "Pizzo · Calabria",
    category: "Playas",
    image: "/destinos/pizzo.jpeg", // asegurate de que exista en public/destinos/
    description:
      "Playa, historia y gastronomía en un pueblo costero con muchísimo encanto.",
  },
  {
    slug: "tropea-calabria",
    title: "Tropea · Calabria",
    category: "Playas",
    image: "/destinos/tropea.jpg",
    description:
      "Agua cristalina y vistas increíbles desde los acantilados más famosos de Calabria.",
  },
  {
    slug: "roma",
    title: "Roma",
    category: "Ciudades",
    image: "/destinos/roma.jpg",
    description:
      "La ciudad eterna: historia, caos, rincones mágicos y mucho más que monumentos.",
  },
  {
    slug: "milano",
    title: "Milán",
    category: "Ciudades",
    image: "/destinos/milan.jpg",
    description:
      "Moda, arquitectura moderna y barrios muy distintos entre sí.",
  },
  {
    slug: "vibo-valentia",
    title: "Vibo Valentia",
    category: "Pueblos",
    image: "/destinos/vibo.jpg",
    description:
      "Pequeña ciudad calabresa con vistas al mar y ritmo tranquilo.",
  },
  {
    slug: "sicilia-islas",
    title: "Sicilia",
    category: "Islas",
    image: "/destinos/sicilia.jpg",
    description:
      "Playas, comida, volcanes, pueblos históricos y uno de los lugares más especiales de Italia.",
  },
];

export default function DestinosPage() {
  return (
    <div className="space-y-8 md:space-y-10">
      {/* ENCABEZADO */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-[11px] text-slate-600 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
          Destinos del viaje
        </div>

        <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-900">
          Lugares que vamos conociendo
        </h1>

        <p className="text-sm md:text-base text-slate-700 max-w-2xl leading-relaxed">
          Una colección de lugares donde grabamos, vivimos o simplemente pasamos
          un día explorando. Playas, ciudades, pueblitos y destinos de Italia
          que aparecen en nuestras crónicas.
        </p>

        {/* CATEGORÍAS (por ahora solo visuales) */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-white/80 border border-slate-200 px-3 py-1 text-[11px] text-slate-700"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* GRID DE DESTINOS */}
      <section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinos/${dest.slug}`}
              className="group rounded-2xl overflow-hidden border border-slate-200 bg-white/90 shadow-sm hover:shadow-md hover:border-sky-300 transition-all flex flex-col"
            >
              {/* IMAGEN */}
              <div className="relative h-40 md:h-44 w-full overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* CONTENIDO */}
              <div className="p-4 flex flex-col gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-100 px-2.5 py-1 text-[10px] text-sky-700">
                  {dest.category}
                </span>

                <h3 className="text-sm md:text-base font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                  {dest.title}
                </h3>

                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {dest.description}
                </p>

                <span className="mt-1 text-[11px] text-sky-700 group-hover:underline underline-offset-2">
                  Ver detalles →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
