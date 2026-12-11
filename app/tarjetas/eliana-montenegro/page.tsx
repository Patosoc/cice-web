
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Eliana Montenegro | CICE",
  description:
    "Perfil profesional de Eliana Verónica Montenegro Feliciano, Directora de Bienestar y Protección Digital del Centro de Investigación en Ciberseguridad Educativa.",
  robots: {
    index: false,
    follow: false,
  },
};

const formacion = [
  "Psicología — Fundación Universitaria Konrad Lorenz",
];

const experiencia = [
  "Fundación Avante — Psicóloga",
  "Rehabilitación Integral Infantil Especializada — Psicóloga",
  "Centro Integral de Aprendizaje OpenMind — Psicóloga",
  "Clínica Howard Gardner — Psicóloga y coordinadora terapéutica de equipos interdisciplinares",
];

const responsabilidades = [
  {
    titulo: "Investigación",
    detalle:
      "Analizar los factores psicológicos, conductuales, emocionales y sociales asociados a los riesgos digitales educativos.",
  },
  {
    titulo: "Diagnóstico institucional",
    detalle:
      "Contribuir al diseño de instrumentos para evaluar las capacidades institucionales de prevención y gestión de riesgos psicosociales digitales.",
  },
  {
    titulo: "Prevención",
    detalle:
      "Diseñar estrategias preventivas diferenciadas según las etapas de desarrollo de los estudiantes.",
  },
  {
    titulo: "Formación",
    detalle:
      "Liderar los contenidos psicosociales de los programas dirigidos a directivos, docentes, familias y estudiantes.",
  },
  {
    titulo: "Orientación institucional",
    detalle:
      "Contribuir al diseño de protocolos y rutas institucionales de prevención, detección, orientación y atención.",
  },
  {
    titulo: "Inclusión",
    detalle:
      "Incorporar criterios de atención diferenciada frente a condiciones de vulnerabilidad.",
  },
  {
    titulo: "Evidencia",
    detalle:
      "Contribuir a la definición de indicadores de bienestar y riesgos psicosociales digitales.",
  },
  {
    titulo: "Articulación interdisciplinar",
    detalle:
      "Integrar la perspectiva psicológica con las dimensiones educativas, tecnológicas y de ciberseguridad.",
  },
];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="mb-5 border-b border-slate-200 pb-3 text-xl font-bold text-[#0F3057]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#B89650]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ElianaMontenegroPage() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="overflow-hidden rounded-3xl bg-[#0F3057] text-white shadow-2xl">
          <div className="h-2 bg-[#B89650]" />

          <div className="px-6 py-9 text-center sm:px-12 sm:py-12">
            <Image
              src="/logo-cice.jpeg"
              alt="Escudo institucional CICE"
              width={110}
              height={110}
              priority
              className="mx-auto mb-5 h-28 w-auto object-contain"
            />

            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
              Centro de Investigación en Ciberseguridad Educativa
            </p>

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#B89650] bg-white/10 text-2xl font-bold text-white">
              EM
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Eliana Montenegro
            </h1>

            <p className="mt-2 text-lg font-medium text-[#E5CA91]">
              Directora de Bienestar y Protección Digital
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Bienestar integral, prevención de riesgos digitales y protección
              de los derechos de niños, niñas y adolescentes.
            </p>
          </div>
        </header>

        <Section title="Contacto">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Eliana Verónica Montenegro Feliciano
              </h3>

              <p className="mt-2 text-slate-600">
                Directora de Bienestar y Protección Digital · CICE
              </p>

              <p className="mt-3 text-slate-700">Colombia</p>

              <a
                href="tel:+573102971583"
                className="mt-2 block text-[#0F3057] hover:underline"
              >
                +57 310 297 1583
              </a>

              <a
                href="mailto:eliana.montenegro@my-cice.com"
                className="mt-1 block break-all text-[#0F3057] hover:underline"
              >
                eliana.montenegro@my-cice.com
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+573102971583"
                  className="rounded-xl bg-[#0F3057] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194575]"
                >
                  Llamar
                </a>

                <a
                  href="mailto:eliana.montenegro@my-cice.com"
                  className="rounded-xl border border-[#0F3057] px-5 py-3 text-sm font-semibold text-[#0F3057] transition hover:bg-blue-50"
                >
                  Enviar correo
                </a>

                <a
                  href="/tarjetas/eliana-montenegro/contacto.vcf"
                  download
                  className="rounded-xl border border-[#B89650] px-5 py-3 text-sm font-semibold text-[#0F3057] transition hover:bg-amber-50"
                >
                  Guardar contacto
                </a>

                <a
                  href="https://www.linkedin.com/company/my-cice"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  LinkedIn CICE
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-44 rounded-2xl border border-slate-200 bg-white p-3 text-center">
              <Image
                src="/tarjetas/eliana-montenegro/qr.png"
                alt="Código QR del perfil de Eliana Montenegro"
                width={296}
                height={296}
                className="h-auto w-full"
              />

              <p className="mt-2 text-xs font-medium text-slate-500">
                Perfil digital CICE
              </p>
            </div>
          </div>
        </Section>

        <Section title="Perfil profesional">
          <p className="text-sm leading-8 text-slate-700 sm:text-base">
            Psicóloga con más de 11 años de experiencia clínica infantil y
            juvenil, en intervención conductual individual y grupal,
            valoración, regulación emocional, acompañamiento terapéutico en
            contextos escolares y domiciliarios y psicoeducación a familias.
            Su trayectoria incluye coordinación de equipos interdisciplinares
            y atención diferenciada a niños, niñas y adolescentes. En CICE
            aporta la perspectiva psicológica, conductual, emocional y social
            al fortalecimiento de las capacidades institucionales para
            gestionar los riesgos digitales educativos.
          </p>
        </Section>

        <Section title="Formación académica">
          <BulletList items={formacion} />
        </Section>

        <Section title="Experiencia destacada">
          <BulletList items={experiencia} />
        </Section>

        <Section title="Propósito del cargo">
          <p className="text-sm leading-8 text-slate-700 sm:text-base">
            Liderar el desarrollo de estrategias, metodologías, instrumentos y
            programas orientados al fortalecimiento de las capacidades
            institucionales para comprender, prevenir, identificar y gestionar
            los riesgos digitales que puedan afectar los derechos, la seguridad
            y el bienestar integral de niños, niñas y adolescentes, incorporando
            las dimensiones psicológica, conductual, emocional y social.
          </p>
        </Section>

        <Section title="Responsabilidades estratégicas">
          <div className="grid gap-4 sm:grid-cols-2">
            {responsabilidades.map((item, index) => (
              <article
                key={item.titulo}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <div className="mb-2 flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F3057] text-sm font-bold text-white">
                    {index + 1}
                  </span>

                  <h3 className="font-bold text-[#0F3057]">
                    {item.titulo}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {item.detalle}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <footer className="rounded-2xl bg-[#0F3057] px-6 py-7 text-center text-sm text-blue-100">
          <Image
            src="/logo-cice.jpeg"
            alt=""
            width={48}
            height={48}
            className="mx-auto mb-3 h-12 w-auto opacity-90"
          />

          <p className="font-semibold text-white">
            Centro de Investigación en Ciberseguridad Educativa
          </p>

          <a
            href="https://www.my-cice.com"
            className="mt-2 inline-block text-[#E5CA91] hover:underline"
          >
            www.my-cice.com
          </a>
        </footer>
      </div>
    </main>
  );
}
