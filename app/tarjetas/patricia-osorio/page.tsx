
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Patricia Osorio | CICE",
  description:
    "Perfil profesional de Sandra Patricia Osorio Correa, Directora de Tecnología del Centro de Investigación en Ciberseguridad Educativa.",
  robots: {
    index: false,
    follow: false,
  },
};

const formacion = [
  "Maestría en Gerencia de Proyectos — Universidad para la Cooperación Internacional",
  "Especialización en Seguridad Informática — Universidad Piloto de Colombia",
  "Ingeniería de Sistemas — Fundación Universitaria Los Libertadores",
];

const certificaciones = [
  "ITIL 4 Foundation",
  "ITIL 4 Create, Deliver and Support",
  "Auditor Líder ISO/IEC 27001:2022",
  "Formación en Scrum y metodologías PMI",
  "Formación en Microsoft Project, programación y análisis de datos",
];

const experiencia = [
  "Ministerio de Educación Nacional — seguridad digital y ciberseguridad",
  "MinCiencias — seguridad de la información",
  "Interventoría de servicios TIC del MEN y plataformas MinTIC",
  "Coordinación y jefatura de sistemas",
  "Datos al Ecosistema 2025 — integrante del equipo de MinCiencias que obtuvo sexto lugar en categoría Intermedio con el Observatorio de Equidad y Género en la Formación de Alto Nivel",
];

const responsabilidades = [
  {
    titulo: "Direccionamiento tecnológico",
    detalle:
      "Definir y liderar la estrategia tecnológica de CICE.",
  },
  {
    titulo: "Arquitectura tecnológica",
    detalle:
      "Diseñar y orientar la evolución de la arquitectura y los sistemas de información.",
  },
  {
    titulo: "Innovación",
    detalle:
      "Identificar y evaluar tecnologías emergentes aplicables al riesgo digital educativo.",
  },
  {
    titulo: "Soluciones digitales",
    detalle:
      "Liderar el diseño, desarrollo, implementación y evolución de plataformas y herramientas.",
  },
  {
    titulo: "Gobernanza y madurez digital",
    detalle:
      "Contribuir a metodologías e instrumentos de evaluación y fortalecimiento institucional.",
  },
  {
    titulo: "Datos e información",
    detalle:
      "Orientar la recopilación, integración, procesamiento y aprovechamiento responsable de datos.",
  },
  {
    titulo: "Seguridad y privacidad desde el diseño",
    detalle:
      "Incorporar requisitos de seguridad y privacidad en coordinación con la Dirección de Ciberseguridad.",
  },
  {
    titulo: "Servicios tecnológicos",
    detalle:
      "Establecer mecanismos de disponibilidad, continuidad y confiabilidad de los servicios.",
  },
  {
    titulo: "Calidad",
    detalle:
      "Definir criterios y mecanismos de evaluación de las soluciones tecnológicas.",
  },
  {
    titulo: "Investigación aplicada",
    detalle:
      "Contribuir al desarrollo de investigación aplicada desde la perspectiva tecnológica.",
  },
  {
    titulo: "Articulación interdisciplinar",
    detalle:
      "Integrar las capacidades tecnológicas con las demás dimensiones de CICE 360.",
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

export default function PatriciaOsorioPage() {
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
              PO
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Patricia Osorio
            </h1>

            <p className="mt-2 text-lg font-medium text-[#E5CA91]">
              Directora de Tecnología
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Dirección tecnológica, innovación, arquitectura de soluciones
              digitales y gestión responsable de la información.
            </p>
          </div>
        </header>

        <Section title="Contacto">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Sandra Patricia Osorio Correa
              </h3>

              <p className="mt-2 text-slate-600">
                Directora de Tecnología · CICE
              </p>

              <p className="mt-3 text-slate-700">Colombia</p>

              <a
                href="tel:+573214081818"
                className="mt-2 block text-[#0F3057] hover:underline"
              >
                +57 321 408 1818
              </a>

              <a
                href="mailto:patricia.osorio@my-cice.com"
                className="mt-1 block break-all text-[#0F3057] hover:underline"
              >
                patricia.osorio@my-cice.com
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+573214081818"
                  className="rounded-xl bg-[#0F3057] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194575]"
                >
                  Llamar
                </a>

                <a
                  href="mailto:patricia.osorio@my-cice.com"
                  className="rounded-xl border border-[#0F3057] px-5 py-3 text-sm font-semibold text-[#0F3057] transition hover:bg-blue-50"
                >
                  Enviar correo
                </a>

                <a
                  href="/tarjetas/patricia-osorio/contacto.vcf"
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
                src="/tarjetas/patricia-osorio/qr.png"
                alt="Código QR del perfil de Patricia Osorio"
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
            Ingeniera de Sistemas, magíster en Gerencia de Proyectos y
            especialista en Seguridad Informática, con más de 20 años de
            experiencia en dirección y gestión de tecnologías de la
            información, sistemas de información, transformación digital,
            seguridad de la información y gerencia de proyectos tecnológicos.
            Su trayectoria incluye dirección, coordinación, consultoría e
            interventoría tecnológica, arquitectura de soluciones, integración
            de sistemas, bases de datos y continuidad de servicios críticos.
            Cuenta con experiencia en el Ministerio de Educación Nacional y
            en iniciativas de innovación y aprovechamiento de datos del sector
            público.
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
            Liderar el direccionamiento tecnológico, la innovación y el
            desarrollo de soluciones digitales de CICE, promoviendo el diseño,
            implementación, integración y evolución de tecnologías, sistemas
            de información y herramientas orientados al fortalecimiento de
            las capacidades institucionales para la gestión integral del
            riesgo digital educativo. Orientar el desarrollo y aprovechamiento
            de las capacidades tecnológicas de CICE bajo principios de
            seguridad y privacidad desde el diseño, interoperabilidad,
            accesibilidad, calidad, sostenibilidad y mejora continua.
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
