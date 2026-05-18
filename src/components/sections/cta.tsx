"use client";

import Button from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="
        relative overflow-hidden
        py-20 md:py-28
      "
    >
      {/* BACKGROUND */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-primary/20
          via-secondary/10
          to-primary/10
        "
      />

      {/* GLOWS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(181,138,90,0.18),transparent_32%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(239,226,211,0.22),transparent_32%)]" />

      <div
        className="
          container-premium relative
          max-w-4xl
          text-center
          space-y-8
        "
      >
        {/* TAG */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="
            inline-flex
            items-center gap-2
            rounded-full
            border border-primary/10
            bg-white/60
            px-4 py-2
            text-xs font-medium uppercase
            tracking-[0.22em]
            text-primary
            backdrop-blur
          "
        >
          <Sparkles size={14} />
          Beauty Experience
        </motion.div>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
            text-4xl md:text-5xl lg:text-[56px]
            font-semibold
            tracking-tight
            leading-[1.05]
          "
        >
          Sua beleza merece
          <span className="block text-primary">
            cuidado e sofisticação
          </span>
        </motion.h2>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          viewport={{ once: true }}
          className="
            mx-auto
            max-w-2xl
            text-lg md:text-xl
            leading-relaxed
            text-muted
          "
        >
          Agende seu horário e viva uma experiência exclusiva
          em beleza, autoestima e bem-estar em um ambiente
          pensado para você.
        </motion.p>

        {/* BUTTON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.2,
          }}
          viewport={{ once: true }}
        >
          <a
            href="https://wa.me/5513999999999?text=Olá! Gostaria de agendar um horário."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="h-12 px-8 text-base">
              Agendar pelo WhatsApp
            </Button>
          </a>
        </motion.div>

        {/* MICRO TRUST */}
        <p className="text-sm text-muted">
          Atendimento personalizado • Ambiente sofisticado • Experiência premium
        </p>
      </div>
    </section>
  );
}