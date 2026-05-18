"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";

const images = [
  {
    src: "/gallery/1.jpg",
    alt: "Studio de beleza premium",
    large: true,
  },
  {
    src: "/gallery/2.jpg",
    alt: "Coloração sofisticada",
  },
  {
    src: "/gallery/3.jpg",
    alt: "Finalização profissional",
  },
  {
    src: "/gallery/4.jpg",
    alt: "Ambiente elegante",
  },
  {
    src: "/gallery/5.jpg",
    alt: "Hair care premium",
  },
  {
    src: "/gallery/6.jpg",
    alt: "Experiência beauty",
  },
];

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="
        relative overflow-hidden
        bg-white
        py-16 md:py-24 lg:py-28
      "
    >
      {/* GLOWS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(181,138,90,0.12),transparent_30%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(239,226,211,0.18),transparent_30%)]" />

      <div className="container-premium relative space-y-12 md:space-y-16">

        {/* HEADER */}
        <div className="mx-auto max-w-3xl space-y-5 text-center lg:mx-0 lg:max-w-2xl lg:text-left">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-primary/10
              bg-primary/5
              px-4 py-2
              text-xs font-medium uppercase
              tracking-[0.22em]
              text-primary
            "
          >
            <Sparkles size={14} />
            Nosso Espaço
          </div>

          <h2 className="text-3xl font-semibold tracking-tight leading-tight md:text-5xl">
            Sofisticação e beleza em cada detalhe
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-lg lg:mx-0">
            Conheça o ambiente pensado para proporcionar conforto,
            autoestima e experiências exclusivas em cada atendimento.
          </p>
        </div>

        {/* DESKTOP GRID */}
        <div className="hidden gap-5 lg:grid lg:grid-cols-3">

          {/* IMAGE LARGE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true }}
            className="
              group relative
              col-span-2 row-span-2
              min-h-[620px]
              overflow-hidden
              rounded-[36px]
              shadow-[var(--shadow-float)]
            "
          >
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              className="
                object-cover
                transition duration-700
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            <div
              className="
                absolute bottom-6 left-6
                rounded-2xl
                bg-white/85
                px-5 py-4
                backdrop-blur
              "
            >
              <p className="text-sm font-medium">
                Um espaço criado para elevar sua autoestima e bem-estar
              </p>
            </div>
          </motion.div>

          {/* SIDE IMAGES */}
          {images.slice(1).map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="
                group relative
                min-h-[300px]
                overflow-hidden
                rounded-[28px]
                shadow-[var(--shadow-card)]
              "
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="
                  object-cover
                  transition duration-700
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
            </motion.div>
          ))}
        </div>

        {/* MOBILE / TABLET */}
        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className={`
                group relative
                overflow-hidden
                rounded-[26px]
                shadow-[var(--shadow-card)]
                ${
                  index === 0
                    ? "min-h-[320px] sm:col-span-2"
                    : "min-h-[220px]"
                }
              `}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="
                  object-cover
                  transition duration-700
                  group-hover:scale-105
                "
              />
            </motion.div>
          ))}
        </div>

        {/* FINAL BLOCK */}
        <div
          className="
            mx-auto max-w-3xl
            rounded-[30px]
            border border-primary/10
            bg-soft
            px-6 py-8
            text-center
          "
        >
          <div
            className="
              mb-4 inline-flex
              h-11 w-11
              items-center justify-center
              rounded-2xl
              bg-white
              text-primary
              shadow-sm
            "
          >
            <Camera size={18} />
          </div>

          <p className="text-lg font-medium tracking-tight md:text-xl">
            Um ambiente pensado para realçar sua beleza com sofisticação.
          </p>

          <p className="mt-3 text-muted">
            Cada detalhe do espaço foi criado para proporcionar conforto,
            exclusividade e experiências memoráveis em beleza e autocuidado.
          </p>
        </div>
      </div>
    </section>
  );
}