"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Scissors,
  Sparkles,
} from "lucide-react";

const professionals = [
  {
    name: "Barbara Ellen",
    role: "Hair Stylist • Color Expert",
    image: "/barbaraellen.png",
    description:
      "Especialista em coloração, iluminação e transformação capilar, oferecendo atendimentos personalizados que unem técnica, sofisticação e valorização da beleza natural de cada cliente.",
    badges: [
      "Coloração Premium",
      "Hair Blonde",
      "Visagismo",
      "Atendimento Exclusivo",
    ],
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="
        relative overflow-hidden
        bg-white
        py-20 md:py-28
      "
    >
      {/* GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(181,138,90,0.12),transparent_35%)]" />

      <div className="container-premium relative">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p
            className="
              mb-4 inline-flex items-center gap-2
              rounded-full
              border border-primary/10
              bg-primary/5
              px-4 py-2
              text-xs font-medium uppercase
              tracking-[0.22em]
              text-primary
            "
          >
            <Scissors size={14} />
            Equipe Especializada
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Beleza criada com técnica, cuidado e sofisticação
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
            Profissionais apaixonadas por realçar a beleza natural,
            oferecendo experiências exclusivas e atendimento
            personalizado em cada detalhe.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="mt-14 flex justify-center">
          {professionals.map((person, index) => {
            const Icon = person.icon;

            return (
              <motion.article
                key={person.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                viewport={{ once: true }}
                className="
                  group
                  w-full max-w-5xl
                  rounded-[32px]
                  border border-black/5
                  bg-white/90
                  p-5 md:p-7
                  backdrop-blur
                  shadow-[var(--shadow-card)]
                  transition-all duration-500
                  hover:-translate-y-1
                  hover:shadow-[var(--shadow-float)]
                "
              >
                <div className="grid gap-6 md:grid-cols-[280px_1fr] md:items-stretch">

                  {/* FOTO */}
                  <div className="relative mx-auto h-full w-full max-w-[280px]">
                    <div
                      className="
                        absolute -inset-2
                        rounded-[28px]
                        bg-gradient-to-br
                        from-primary/10
                        to-secondary/20
                        blur-xl
                        opacity-70
                        transition-opacity duration-500
                        group-hover:opacity-100
                      "
                    />

                    <div
                      className="
                        relative
                        h-full min-h-[420px]
                        overflow-hidden
                        rounded-[28px]
                        border border-black/5
                        bg-soft
                      "
                    >
                      <Image
                        src={person.image}
                        alt={person.name}
                        fill
                        className="
                          object-cover object-top
                          transition-transform duration-700
                          group-hover:scale-[1.03]
                        "
                      />
                    </div>
                  </div>

                  {/* CONTEÚDO */}
                  <div className="space-y-5 text-center md:text-left">
                    <div>
                      <div
                        className="
                          mb-3 inline-flex
                          h-10 w-10
                          items-center justify-center
                          rounded-2xl
                          bg-primary/10
                          text-primary
                        "
                      >
                        <Icon size={18} />
                      </div>

                      <h3 className="text-2xl font-semibold tracking-tight">
                        {person.name}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-primary">
                        {person.role}
                      </p>
                    </div>

                    <p className="leading-relaxed text-muted">
                      {person.description}
                    </p>

                    {/* TAGS */}
                    <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                      {person.badges.map((badge) => (
                        <span
                          key={badge}
                          className="
                            rounded-full
                            border border-primary/10
                            bg-primary/5
                            px-3 py-1
                            text-xs font-medium
                            text-primary
                          "
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}