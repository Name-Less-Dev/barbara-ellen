"use client";

import { motion } from "framer-motion";
import { Quote, Star, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Cliente",
    role: "Coloração & Hair Care",
    text: "Atendimento impecável, ambiente sofisticado e um cuidado que faz toda diferença. Me senti renovada desde o primeiro atendimento.",
  },
  {
    name: "Cliente fidelizada",
    role: "Transformação capilar",
    text: "Profissionais extremamente cuidadosas e talentosas. O resultado ficou ainda melhor do que eu imaginava.",
  },
  {
    name: "Cliente atendida",
    role: "Experiência premium",
    text: "Além do resultado incrível, toda a experiência transmite leveza, autoestima e sofisticação em cada detalhe.",
  },
  {
    name: "Cliente",
    role: "Beauty & Self Care",
    text: "Um espaço acolhedor, elegante e com atendimento personalizado. É impossível sair sem se sentir maravilhosa.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="
        relative overflow-hidden
        bg-gradient-to-br
        from-primary/5
        via-cream
        to-secondary/20
        py-16 md:py-24 lg:py-28
      "
    >
      {/* GLOWS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(181,138,90,0.14),transparent_32%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(239,226,211,0.20),transparent_32%)]" />

      <div className="container-premium relative space-y-12 md:space-y-16">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-primary/10
              bg-white/70
              px-4 py-2
              text-xs font-medium uppercase
              tracking-[0.22em]
              text-primary
              backdrop-blur
            "
          >
            <Sparkles size={14} />
            Experiências Reais
          </div>

          <h2 className="text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
            Beleza que transforma autoestima
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Histórias de clientes que encontraram cuidado,
            sofisticação e experiências únicas em cada atendimento.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name + index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="
                group
                rounded-[30px]
                border border-white/60
                bg-white/80
                p-6 md:p-8
                backdrop-blur
                shadow-[var(--shadow-card)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[var(--shadow-float)]
              "
            >
              {/* TOPO */}
              <div className="mb-5 flex items-center justify-between">

                {/* STARS */}
                <div className="flex gap-1 text-primary">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>

                {/* QUOTE */}
                <div
                  className="
                    flex h-10 w-10
                    items-center justify-center
                    rounded-2xl
                    bg-primary/10
                    text-primary
                  "
                >
                  <Quote size={18} />
                </div>
              </div>

              {/* TEXT */}
              <p className="text-base leading-relaxed text-muted md:text-lg">
                “{item.text}”
              </p>

              {/* FOOTER */}
              <div className="mt-6 border-t border-black/5 pt-5">
                <p className="font-semibold">
                  {item.name}
                </p>

                <p className="text-sm text-primary">
                  {item.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* FINAL BLOCK */}
        <div
          className="
            mx-auto max-w-3xl
            rounded-[30px]
            border border-primary/10
            bg-white/80
            px-6 py-8
            text-center
            backdrop-blur
            shadow-sm
          "
        >
          <p className="text-lg font-medium tracking-tight md:text-xl">
            Cada atendimento é pensado para elevar sua beleza e confiança.
          </p>

          <p className="mt-3 text-muted">
            Mais do que estética, criamos experiências que valorizam sua essência
            com cuidado, técnica e sofisticação.
          </p>
        </div>
      </div>
    </section>
  );
}