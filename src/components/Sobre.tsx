import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Vídeo dos cães correndo — só é baixado quando a seção se aproxima da tela,
 * para não pesar no carregamento inicial do site.
 */
function LazyVideo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!load || !video) return;
    video.muted = true;
    video.play().catch(() => {
      const resume = () => video.play().catch(() => {});
      window.addEventListener("pointerdown", resume, { once: true });
      window.addEventListener("touchstart", resume, { once: true });
    });
  }, [load]);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-bronze-900 shadow-2xl sm:aspect-[16/11]"
    >
      {load && (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster="/videos/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/videos/hero-dogs-running-mobile.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/videos/hero-dogs-running-desktop.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bronze-900/70 via-transparent to-transparent" aria-hidden="true" />
      <p className="absolute bottom-5 left-5 right-5 font-display text-xl leading-snug text-cream sm:text-2xl">
        “Eles correm livres na nossa memória. Para sempre.”
      </p>
    </div>
  );
}

export default function Sobre() {
  return (
    <section id="sobre" className="relative overflow-hidden py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-bronze-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-700 sm:text-sm">
            Quem Somos
          </span>
          <h2 className="mb-6 mt-4 font-display text-3xl text-bronze-700 sm:text-4xl">
            Cuidamos de quem cuidou de você
          </h2>
          <p className="leading-relaxed text-ink/70">
            {/* TEXTO A REVISAR — ajustar com a história real da empresa */}
            A Amor Eterno Pets nasceu do desejo de oferecer, a quem perdeu um
            animal de estimação, uma despedida digna e cheia de respeito. Mais
            do que um serviço, oferecemos acolhimento: cada pet é tratado como
            parte de uma família, e cada família é acompanhada com o cuidado
            que ela merece.
          </p>
          <p className="mt-4 leading-relaxed text-ink/70">
            Hoje levamos esse cuidado para todo o Brasil com o Plano Funerário
            Pet, para que nenhuma família precise enfrentar esse momento
            sozinha ou despreparada.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <LazyVideo />
        </motion.div>
      </div>
    </section>
  );
}
