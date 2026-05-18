"use client";

import Button from "@/components/ui/button";
import Reveal from "@/components/motion/reveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="
        relative overflow-hidden
        bg-gradient-to-b from-soft via-cream to-white
        pt-28 pb-16
        md:pt-32 md:pb-20
        lg:pt-36 lg:pb-24
      "
    >
      {/* GLOWS PREMIUM */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(181,138,90,0.14),transparent_30%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(239,226,211,0.18),transparent_30%)]" />

      <div className="container-premium relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* TEXTO */}
        <div className="space-y-8 text-center lg:text-left">

          {/* TAG */}
          <Reveal>
            <p className="text-sm uppercase tracking-[0.28em] text-primary">
              Hair Studio • Beauty • Self Care
            </p>
          </Reveal>

          {/* TITLE */}
          <Reveal delay={0.1}>
            <h1
              className="
                mx-auto lg:mx-0
                max-w-3xl
                text-4xl md:text-5xl lg:text-[64px]
                font-semibold
                tracking-tight
                leading-[1.02]
              "
            >
              <span className="block">
                Beleza que realça
              </span>

              <span className="block text-primary">
                sua essência
              </span>

              <span className="block">
                com sofisticação.
              </span>
            </h1>
          </Reveal>

          {/* SUBTITLE */}
          <Reveal delay={0.2}>
            <p
              className="
                mx-auto lg:mx-0
                max-w-xl
                text-lg md:text-xl
                leading-relaxed
                text-muted
              "
            >
              Um espaço pensado para transformar autoestima,
              bem-estar e estilo através de experiências
              exclusivas em beleza e cuidado pessoal.
            </p>
          </Reveal>

          {/* BENEFÍCIOS */}
          <Reveal delay={0.3}>
            <div
              className="
                hidden md:grid
                max-w-xl
                gap-3
                text-sm text-muted
                md:grid-cols-2
                text-left
                mx-auto lg:mx-0
              "
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                Atendimento personalizado
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                Profissionais especializados
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                Técnicas modernas
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                Experiência premium
              </div>
            </div>
          </Reveal>

          {/* CTA */}
          <Reveal delay={0.4}>
            <div
              className="
                flex flex-col sm:flex-row
                items-center
                justify-center lg:justify-start
                gap-4
                pt-2
              "
            >
              <a
                href="https://wa.me/5513999999999"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button>
                  Agendar Horário
                </Button>
              </a>

              <Button
                variant="ghost"
                className="gap-2"
                onClick={() => {
                  document.getElementById("servicos")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                Conhecer Serviços
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </div>

        {/* IMAGE */}
        <Reveal delay={0.2}>
          <div className="relative hidden lg:block">

            {/* Glow */}
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />

            {/* Image card */}
            <div
              className="
                rounded-[36px]
                border border-white/70
                bg-white/80
                p-3
                backdrop-blur
                shadow-[var(--shadow-float)]
              "
            >
              <div
                className="
                  h-[620px]
                  rounded-[30px]
                  bg-[url('/hero-beauty.jpg')]
                  bg-cover
                  bg-center
                "
              />
            </div>

            {/* Floating card */}
            <div
              className="
                absolute -bottom-6 -left-6
                rounded-[24px]
                bg-white
                px-6 py-5
                shadow-[var(--shadow-card)]
              "
            >
              <p className="text-sm text-muted">
                Elegância, cuidado e autoestima em cada detalhe
              </p>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}