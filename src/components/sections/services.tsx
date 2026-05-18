"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Scissors,
  Brush,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Coloração & Iluminação",
    description:
      "Técnicas modernas para criar tons sofisticados, iluminados e personalizados para cada estilo.",
  },
  {
    icon: Scissors,
    title: "Cortes & Transformação",
    description:
      "Cortes femininos com visagismo e acabamento refinado para valorizar sua essência e personalidade.",
  },
  {
    icon: Brush,
    title: "Tratamentos Capilares",
    description:
      "Cuidados intensivos para hidratação, reconstrução e fortalecimento dos fios com resultados duradouros.",
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="
        relative overflow-hidden
        bg-soft
        py-16 md:py-24 lg:py-28
      "
    >
      {/* GLOWS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(181,138,90,0.12),transparent_30%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(239,226,211,0.18),transparent_30%)]" />

      <div className="container-premium relative space-y-12 md:space-y-16">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl space-y-4 text-center lg:mx-0 lg:max-w-2xl lg:text-left">
          <p className="text-sm uppercase tracking-[0.25em] text-primary">
            Serviços
          </p>

          <h2 className="text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
            Experiências de beleza pensadas para valorizar você
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-lg lg:mx-0">
            Atendimento personalizado, técnicas modernas e cuidados
            especializados para transformar autoestima, estilo e bem-estar.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                className={`
                  group
                  rounded-[30px]
                  border border-white/60
                  bg-white/80
                  p-6 md:p-8
                  text-center md:text-left
                  backdrop-blur
                  shadow-[var(--shadow-card)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-[var(--shadow-float)]
                  ${index === 0 ? "md:col-span-2 lg:col-span-1" : ""}
                `}
              >
                {/* ICON */}
                <div
                  className="
                    mb-5 inline-flex
                    h-14 w-14
                    items-center justify-center
                    rounded-2xl
                    bg-primary/10
                    text-primary
                  "
                >
                  <Icon size={22} />
                </div>

                {/* TITLE */}
                <h3 className="mb-3 text-lg font-semibold tracking-tight md:text-xl">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="leading-relaxed text-muted">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}