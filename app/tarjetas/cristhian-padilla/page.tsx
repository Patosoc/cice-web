
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Cristhian Padilla | CICE",
  description:
    "Perfil profesional de Cristhian Alexander Padilla Rodríguez, Director de Ciberseguridad del Centro de Investigación en Ciberseguridad Educativa.",
  robots: {
    index: false,
    follow: false,
  },
};

const formacion = [
  "Especialización en Seguridad Informática — Universidad Nacional Abierta y a Distancia (UNAD)",
  "Especialización en Telecomunicaciones — Universidad Tecnológica de Bolívar",
  "Ingeniería de Sistemas — Politécnico Grancolombiano",
];

const certificaciones = [
  "CISM® — vigente",
  "Auditor Líder ISO/IEC 27001:2022 — vigente",
  "CEH Master, CPTE y ECIH",
  "Auditor Líder ISO 22301:2019",
  "Formación en ISO/IEC 27032",
  "AWS Security Specialty — credencial histórica, con vencimiento registrado en enero de 2025",
  "AWS Solutions Architect Associate y Cloud Practitioner",
  "Fortinet NSE 4",
  "Scrum Master",
  "Entrenamiento en informática forense",
];

const experiencia = [
  "PwC Colombia — Gerente y Consultor Senior de Ciberseguridad",
  "Mercado Libre — Project Leader",
  "PMO Consultoría — Especialista en seguridad perimetral",
  "Fundación Universitaria Tecnológico Comfenalco — Jefe de Seguridad Informática y Catedrático Universitario",
];

const responsabilidades = [
  {
    titulo: "Direccionamiento estratégico",
    detalle: "Definir y liderar la estrategia de ciberseguridad de CICE.",
  },
  {
    titulo: "Gobernanza",
    detalle:
      "Orientar metodologías, políticas y estándares de seguridad de la información.",
  },
  {
    titulo: "Gestión de riesgos",
    detalle:
      "Liderar instrumentos de identificación, evaluación, priorización y tratamiento de riesgos.",
  },
  {
    titulo: "Evaluación de vulnerabilidades",
    detalle:
      "Orientar evaluaciones técnicas y pruebas de penetración autorizadas.",
  },
  {
    titulo: "Arquitectura y controles",
    detalle:
      "Definir requisitos y controles de seguridad para los entornos digitales educativos.",
  },
  {
    titulo: "Amenazas e incidentes",
    detalle:
      "Desarrollar orientaciones para la prevención, detección, respuesta y recuperación.",
  },
  {
    titulo: "Continuidad y resiliencia",
    detalle:
      "Contribuir al fortalecimiento de las capacidades institucionales de continuidad y resiliencia digital.",
  },
  {
    titulo: "Seguridad y privacidad desde el diseño",
    detalle:
      "Definir y evaluar requisitos en coordinación con la Dirección de Tecnología.",
  },
  {
    titulo: "Formación",
    detalle:
      "Liderar contenidos técnicos de sensibilización y prevención.",
  },
  {
    titulo: "Investigación aplicada",
    detalle:
      "Contribuir a investigaciones e indicadores de amenazas y riesgos.",
  },
  {
    titulo: "Articulación interdisciplinar",
    detalle:
      "Integrar la ciberseguridad con las demás dimensiones de CICE 360.",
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

export default function CristhianPadillaPage() {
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
              CP
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Cristhian Padilla
            </h1>

            <p className="mt-2 text-lg font-medium text-[#E5CA91]">
              Director de Ciberseguridad
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Estrategia, gobernanza, gestión de riesgos y resiliencia digital
              para la protección de los entornos educativos.
            </p>
          </div>
        </header>

        <Section title="Contacto">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Cristhian Alexander Padilla Rodríguez
              </h3>

              <p className="mt-2 text-slate-600">
                Director de Ciberseguridad · CICE
              </p>

              <p className="mt-3 text-slate-700">Colombia</p>

              <a
                href="tel:+573178251757"
                className="mt-2 block text-[#0F3057] hover:underline"
              >
                +57 317 825 1757
              </a>

              <a
                href="mailto:cristhian.padilla@my-cice.com"
                className="mt-1 block break-all text-[#0F3057] hover:underline"
              >
                cristhian.padilla@my-cice.com
              </a>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="tel:+573178251757"
                  className="rounded-xl bg-[#0F3057] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#194575]"
                >
                  Llamar
                </a>

                <a
                  href="mailto:cristhian.padilla@my-cice.com"
                  className="rounded-xl border border-[#0F3057] px-5 py-3 text-sm font-semibold text-[#0F3057] transition hover:bg-blue-50"
                >
                  Enviar correo
                </a>

                <a
                  href="/tarjetas/cristhian-padilla/contacto.vcf"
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
                src="/tarjetas/cristhian-padilla/qr.png"
                alt="Código QR del perfil de Cristhian Padilla"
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
            Ingeniero de Sistemas, especialista en Telecomunicaciones y
            especialista en Seguridad Informática, con más de 15 años de
            experiencia profesional en ciberseguridad, seguridad de la
            información, gestión de riesgos tecnológicos y arquitectura de
            seguridad. Su trayectoria comprende cargos gerenciales, liderazgo
            de proyectos, consultoría especializada y docencia universitaria.
            Cuenta con experiencia en evaluación de amenazas y
            vulnerabilidades, pruebas de penetración, seguridad de
            aplicaciones y nube, gestión de incidentes y aseguramiento de
            sistemas de información. Su experiencia educativa incluye la
            dirección de seguridad informática institucional y la docencia
            universitaria.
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
            Liderar el direccionamiento estratégico y técnico en materia de
            ciberseguridad de CICE, promoviendo el desarrollo de modelos,
            metodologías, instrumentos y soluciones orientados al
            fortalecimiento de las capacidades institucionales para gobernar,
            identificar, proteger, detectar, responder y recuperarse frente a
            los riesgos de ciberseguridad asociados a los entornos digitales
            educativos. Orientar la incorporación de principios, estándares,
            buenas prácticas y controles de seguridad de la información,
            ciberseguridad, continuidad y resiliencia digital, articulando las
            dimensiones tecnológicas, organizacionales, educativas y
            psicosociales.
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
