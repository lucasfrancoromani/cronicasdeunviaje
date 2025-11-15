// app/nosotros/page.tsx
import Image from "next/image";

const timeline = [
  {
    year: "Antes",
    label: "Argentina",
    title: "La idea de cambiar",
    text: "Vida en Argentina, trabajos, proyectos y esa sensación de que en algún momento había que animarse a algo distinto.",
  },
  {
    year: "Llegada",
    label: "Italia",
    title: "Primeros pasos afuera",
    text: "Valijas, despedidas, choque cultural y toda la parte de empezar a entender cómo funciona un país nuevo.",
  },
  {
    year: "Cámara encendida",
    label: "Crónicas de un Viaje",
    title: "De recuerdos a capítulos",
    text: "Empezamos a grabar para nosotros, para guardar momentos… y de a poco se fue convirtiendo en un canal.",
  },
  {
    year: "Ahora",
    label: "Proyecto vivo",
    title: "Diario de viaje real",
    text: "Mostramos viajes, trámites, decisiones y todo lo que pasa mientras vamos armando esta vida nueva juntos.",
  },
];

const facts = [
  "Preferimos mostrar la parte real de los viajes: lo lindo y lo incómodo.",
  "Nos gustan los pueblos chicos, las playas tranquilas y las charlas largas.",
  "No buscamos que todo se vea perfecto: también aparecen miedos y dudas.",
];

export default function NosotrosPage() {
  return (
    <div className="space-y-10 md:space-y-12">

      {/* BLOQUE PRINCIPAL: FOTO IZQUIERDA + TEXTO DERECHA */}
      <section className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)] items-start">

        {/* FOTO IZQUIERDA */}
        <div>
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-soft-lg">
            <div className="relative h-56 md:h-72 w-full">
              <Image
                src="/nosotros/lucas-laura.jpg"
                alt="Lucas y Laura"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* TEXTO PRINCIPAL */}
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-[11px] text-slate-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
            Sobre Lucas y Laura
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl md:text-3xl font-heading font-semibold text-slate-900">
              Quiénes estamos detrás de la cámara
            </h1>

            <p className="text-sm md:text-base text-slate-700 leading-relaxed max-w-2xl">
              Somos Lucas y Laura, una pareja argentina que decidió dejar la
              vida conocida en Argentina para empezar una nueva etapa en Italia.
              Entre trámites, mudanzas, trabajos y cambios de ciudad, algo se
              repite siempre: las ganas de registrar lo que estamos viviendo.
            </p>

            <p className="text-xs md:text-sm text-slate-600 max-w-2xl">
              Crónicas de un Viaje surge de esa necesidad de contar lo real.
              Sin guiones perfectos, sin actuar nada: solo la vida tal como
              pasa, con sus momentos hermosos, sus dudas y la aventura constante
              de estar construyendo algo juntos lejos de casa.
            </p>
          </div>
        </div>
      </section>

      {/* LÍNEA DE TIEMPO — CUADROS ORDENADOS */}
      <section className="space-y-4">
        <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
          Nuestra historia en este viaje
        </h2>

        <div className="relative">
          {/* Línea vertical desktop */}
          <div className="absolute left-4 top-0 bottom-0 hidden md:block border-l border-slate-200" />

          <div className="space-y-4">
            {timeline.map((item) => (
              <div key={item.title} className="relative pl-0 md:pl-10">
                {/* Punto */}
                <div className="hidden md:flex absolute left-3 top-5 h-3 w-3 rounded-full bg-sky-500 border-2 border-white shadow-sm" />

                <div className="rounded-2xl bg-white/95 border border-slate-200 p-4 md:p-5 shadow-soft-lg flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-800">{item.year}</span>
                    <span className="rounded-full bg-sky-50 border border-sky-100 px-2 py-0.5 text-[10px] text-sky-700">
                      {item.label}
                    </span>
                  </div>

                  <h3 className="text-xs md:text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUÉ BUSCAMOS */}
      <section className="grid gap-6 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start">
        <article className="rounded-2xl bg-white/95 border border-slate-200 shadow-soft-lg p-5 space-y-3">
          <h2 className="text-sm md:text-base font-heading font-semibold text-slate-900">
            Qué queremos que sea Crónicas de un Viaje
          </h2>

          <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
            Más que un canal de viajes, queremos que sea un espacio donde se
            vea lo real: la logística, los trámites, los lugares hermosos, pero
            también las dudas y los desafíos de construir una vida en otro país.
          </p>

          <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
            Si nuestros videos ayudan a alguien a animarse a un cambio, a viajar
            o simplemente acompañan en el día a día, ya vale la pena.
          </p>
        </article>

        <aside className="rounded-2xl bg-sky-50/90 border border-sky-100 p-4 md:p-5 space-y-3 text-[11px] md:text-xs text-sky-900">
          <p className="font-medium">Algunas cosas que se repiten en el canal:</p>

          <ul className="space-y-1.5">
            {facts.map((fact) => (
              <li key={fact}>• {fact}</li>
            ))}
          </ul>

          <p className="pt-1">
            Y, obviamente, heladerías, cafés random, trenes y muchas caminatas
            hablando de la vida.
          </p>
        </aside>
      </section>
    </div>
  );
}
