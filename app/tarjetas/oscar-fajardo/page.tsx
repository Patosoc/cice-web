
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Óscar Fajardo | CICE",
  description:
    "Perfil profesional de Óscar Alfredo Fajardo Ortega, Director Ejecutivo del Centro de Investigación en Ciberseguridad Educativa.",
  robots: {
    index: false,
    follow: false,
  },
};

const formacion = [
  "Doctorado en Gerencia de Proyectos (en curso) — Universidad EAN",
  "Maestría en Gerencia de Proyectos — Universidad para la Cooperación Internacional",
  "Maestría en Ciencias de la Información y las Comunicaciones — Universidad Distrital Francisco José de Caldas",
  "Especialización en Seguridad Informática — Universidad Piloto de Colombia",
  "Especialización en Ingeniería de Software e Ingeniería de Sistemas — Universidad INCCA de Colombia",
];

const certificaciones = [
  "PMP® — vigente",
  "CISM® — vigente",
  "ITIL 4 Managing Professional e ITIL Expert",
  "Auditor Líder e Interno ISO/IEC 27001:2022",
  "ISO/IEC 20000 Foundation; Scrum Master y Product Owner",
];

const experiencia = [
  "Director de Informática Educativa — Secretaría de Educación de Cundinamarca",
  "Gerencia de proyectos relacionados con el Ministerio de Educación Nacional",
  "Consultoría y gerencia de proyectos tecnológicos",
  "Docencia universitaria de pregrado y posgrado",
];

const responsabilidades = [
  {
    titulo: "Direccionamiento estratégico",
    detalle: "Definir y liderar la estrategia corporativa, la visión institucional y los objetivos de desarrollo.",
  },
  {
    titulo: "Investigación aplicada",
    detalle: "Orientar y promover las líneas de investigación.",
  },
  {
    titulo: "Desarrollo metodológico",
    detalle: "Orientar el diseño, validación y evolución de modelos, metodologías e instrumentos.",
  },
  {
    titulo: "CICE 360",
    detalle: "Liderar la articulación, implementación y evolución de sus componentes.",
  },
  {
    titulo: "Gobernanza corporativa",
    detalle: "Establecer mecanismos de dirección, coordinación, gestión de riesgos y toma de decisiones.",
  },
  {
    titulo: "Desarrollo empresarial",
    detalle: "Liderar la sostenibilidad financiera, crecimiento y escalabilidad.",
  },
  {
    titulo: "Alianzas estratégicas",
    detalle: "Promover alianzas con instituciones educativas, universidades, entidades gubernamentales y organismos multilaterales.",
  },
  {
    titulo: "Cooperación",
    detalle: "Impulsar investigación, transferencia de conocimiento y acceso a financiación.",
  },
  {
    titulo: "Representación institucional",
    detalle: "Representar a CICE ante actores nacionales e internacionales.",
  },
  {
    titulo: "Liderazgo interdisciplinar",
    detalle: "Articular las Direcciones en torno a la misión.",
  },
  {
    titulo: "Calidad y mejora continua",
    detalle: "Promover evaluación, aprendizaje y mejora basada en evidencia.",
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

export default function OscarFajardoPage() {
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
              OF
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Oscar Fajardo Ortega
            </h1>

            <p className="mt-2 text-lg font-medium text-[#E5CA91]">
              Director Ejecutivo
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Liderazgo estratégico, investigación, gobernanza tecnológica
              y fortalecimiento de la ciberseguridad educativa.
            </p>
          </div>
        </header>

        <Section title="Contacto">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Oscar Alfredo Fajardo Ortega
              </h3>
              <p className="mt-2 text-slate-600">Director Ejecutivo · CICE</p>
              <p className="mt-3 text-slate-700">Colombia</p>
              <a
                href="tel:+573175999993"
                className="mt-2 block text-[#0F3057] hover:underline"
              >
                +57 317 599 9993
              </a>
              <a
                href="mailto:oscar.fajardo@my-cice.com"
                className="mt-1 block break-all text-[#0F3057] hover:underline"
              >
                oscar.fajardo@my-cice.com
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+573175999993"
                  className="rounded-xl bg-[#0F3057] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194575]"
                >
                  Llamar
                </a>
                <a
                  href="mailto:oscar.fajardo@my-cice.com"
                  className="rounded-xl border border-[#0F3057] px-5 py-3 text-sm font-semibold text-[#0F3057] transition hover:bg-blue-50"
                >
                  Enviar correo
                </a>
                <a
                  href="/tarjetas/oscar-fajardo/contacto.vcf"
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
                src="/tarjetas/oscar-fajardo/qr.png"
                alt="Código QR del perfil de Oscar Fajardo"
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
            Ingeniero de Sistemas, magíster en Gerencia de Proyectos y en
            Ciencias de la Información y las Comunicaciones, especialista en
            Seguridad Informática y en Ingeniería de Software. Doctorando en
            Gerencia de Proyectos de la Universidad EAN. Cuenta con más de
            25 años de experiencia en dirección estratégica, gerencia de
            proyectos, gobernanza tecnológica, transformación digital,
            ciberseguridad y gestión de riesgos. Su trayectoria incluye cargos
            directivos, consultoría y docencia universitaria. Fundador de CICE,
            orienta su actividad profesional y de investigación al
            fortalecimiento de las capacidades institucionales para la gestión
            integral del riesgo digital educativo.
          </p>
        </Section>

        <Section title="Formación académica">
          <BulletList items={formacion} />
        </Section>

        <Section title="Certificaciones y formación">
          <BulletList items={certificaciones} />
        </Section>

        <Section title="Experiencia destacada">
          <BulletList items={experiencia} />
        </Section>

        <Section title="Propósito del cargo">
          <p className="text-sm leading-8 text-slate-700 sm:text-base">
            Liderar el direccionamiento estratégico, organizacional y
            empresarial de CICE, promoviendo la generación de conocimiento,
            la investigación aplicada, el desarrollo metodológico y la
            innovación orientados al fortalecimiento de las capacidades
            institucionales para comprender, prevenir, priorizar y gestionar
            integralmente el riesgo digital educativo. Articular las
            capacidades científicas, humanas, tecnológicas y organizacionales
            de CICE, promoviendo su sostenibilidad, crecimiento, cooperación
            institucional y posicionamiento nacional e internacional, bajo un
            enfoque preventivo, sociotécnico y centrado en los derechos y el
            bienestar de niños, niñas y adolescentes.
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
