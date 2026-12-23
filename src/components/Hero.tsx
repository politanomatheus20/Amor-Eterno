import { Clock, Heart, MapPin, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "./icons/SocialIcons";
import { PLAN_STARTING_PRICE, brl, perDay, whatsappLink } from "../lib/constants";

const HERO_SRCSET_WEBP = "/images/hero-480.webp 480w, /images/hero-720.webp 720w, /images/hero-1080.webp 1080w";
const HERO_SRCSET_JPG = "/images/hero-480.jpg 480w, /images/hero-720.jpg 720w, /images/hero-1080.jpg 1080w";
const HERO_SIZES = "(min-width: 1024px) 480px, (min-width: 768px) 45vw, 45vw";

const TRUST = [
  { icon: MapPin, label: "Todo o Brasil" },
  { icon: Clock, label: "Atendimento 24h" },
  { icon: ShieldCheck, label: "Contratação em minutos" },
];

/*
 * Layout: no computador (md+), texto à esquerda e foto em arco à direita.
 * No celular a composição é a mesma — título ao lado da foto — e o resto
 * (texto, preço, botões, selos) vem logo abaixo. As medidas do celular são
 * fluidas (classes hero-* em index.css): foto com metade da largura e título
 * grande, proporcional a ela.
 */

function PriceBadge({ className = "" }: { className?: string }) {
  return (
    <div
      className={`hero-badge rounded-xl bg-cream/95 px-2.5 py-1.5 shadow-lg ring-1 ring-sand-200 backdrop-blur-sm md:rounded-2xl md:px-4 md:py-3 md:shadow-xl ${className}`}
    >
      <p className="hero-badge-label text-[8px] font-semibold uppercase tracking-[0.12em] text-olive-700 md:text-[11px] md:tracking-[0.14em]">
        Plano Funerário Pet
      </p>
      <p className="hero-badge-row mt-0.5 flex items-baseline gap-0.5 whitespace-nowrap text-bronze-700 md:gap-1">
        <span className="hero-badge-small text-[9px] text-ink/60 md:text-xs">a partir de</span>
        <span className="hero-badge-price font-display text-base font-semibold md:text-2xl">{brl(PLAN_STARTING_PRICE)}</span>
        <span className="hero-badge-small text-[9px] text-ink/60 md:text-xs">/mês</span>
      </p>
    </div>
  );
}

export default function Hero() {
  const daily = brl(perDay(PLAN_STARTING_PRICE));

  return (
    <section
      id="inicio"
      className="hero relative overflow-hidden bg-gradient-to-b from-sand-100 via-cream to-cream pt-16 sm:pt-24"
    >
      <div
        className="pointer-events-none absolute -right-32 top-24 h-[28rem] w-[28rem] rounded-full bg-bronze-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-olive-200/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="hero-grid relative mx-auto grid max-w-6xl items-center px-4 pb-8 pt-2 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:px-6 md:pb-20 md:pt-8 lg:gap-16">
        {/* Foto em arco — à direita, no celular e no computador */}
        <div className="hero-photo relative mx-auto w-full md:order-2 md:max-w-[480px]">
          <div className="relative aspect-[5/7] w-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] shadow-xl ring-4 ring-cream md:aspect-[4/5] md:rounded-b-[2.5rem] md:shadow-2xl md:ring-8">
            <picture>
              <source type="image/webp" srcSet={HERO_SRCSET_WEBP} sizes={HERO_SIZES} />
              <img
                src="/images/hero-720.jpg"
                srcSet={HERO_SRCSET_JPG}
                sizes={HERO_SIZES}
                alt="Um gatinho abraçando um filhote de cachorro deitado na grama"
                width={1080}
                height={1350}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_40%]"
              />
            </picture>
          </div>

          <PriceBadge className="absolute -left-2.5 bottom-2.5 md:-left-8 md:bottom-12" />

          <div className="hero-chip absolute -right-1.5 -top-1 flex items-center gap-1 whitespace-nowrap rounded-full bg-cream/95 px-2 py-1 text-[9.5px] font-semibold text-bronze-700 shadow-lg md:-right-4 md:top-16 md:gap-1.5 md:px-3 md:py-1.5 md:text-xs">
            <Heart size={14} className="hero-chip-heart h-2.5 w-2.5 fill-bronze-400 text-bronze-400 md:h-3.5 md:w-3.5" />
            Amor que não tem fim
          </div>
        </div>

        {/* Texto — no celular os itens se encaixam direto na grade (display: contents) */}
        <div className="hero-text md:order-1">
          <h1 className="hero-title font-display leading-[1.1] text-balance text-bronze-700 md:text-5xl lg:text-[3.6rem]">
            {/* no computador as partes ficam em linha (3 linhas); no celular, 5 linhas curtas e grandes */}
            <span className="hero-line">Cuide hoje</span>{" "}
            <span className="hero-line">de quem</span>{" "}
            <span className="hero-line">sempre</span>{" "}
            <span className="hero-line">cuidou</span>{" "}
            <span className="hero-line">de você</span>
          </h1>

          <p className="hero-desc max-w-xl leading-relaxed text-ink/75 md:mt-6 md:text-lg">
            Com o Plano Funerário Amor Eterno, quando chegar a hora da despedida
            nossa equipe cuida de tudo, em qualquer lugar do Brasil. Você só
            precisa estar ao lado dele.
          </p>

          <p className="hero-price text-sm text-ink/70 md:mt-5">
            A partir de{" "}
            <strong className="font-display text-xl text-bronze-700">
              {brl(PLAN_STARTING_PRICE)}/mês
            </strong>{" "}
            <span className="block whitespace-nowrap md:inline">
              <span className="hidden md:inline">· </span>menos de {daily} por dia
            </span>
          </p>

          <div className="hero-cta flex flex-col gap-2.5 sm:flex-row md:mt-6 md:gap-3 md:max-lg:flex-wrap">
            <a
              href="#plano-funerario"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-bronze-600 whitespace-nowrap px-7 py-3.5 text-[15px] font-semibold text-cream shadow-lg shadow-bronze-600/25 transition hover:bg-bronze-700 active:scale-[0.98] md:py-4 md:text-base"
            >
              <ShieldCheck size={20} />
              Quero proteger meu pet
            </a>
            <a
              href={whatsappLink("Olá! Quero saber mais sobre o Plano Funerário Pet da Amor Eterno.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-olive-600 whitespace-nowrap px-7 py-3 text-[15px] font-semibold text-olive-700 transition hover:bg-olive-600 hover:text-cream active:scale-[0.98] md:py-3.5 md:text-base"
            >
              <WhatsAppIcon size={20} />
              Tirar dúvidas no WhatsApp
            </a>
          </div>

          <ul className="hero-trust flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-ink/70 md:mt-7 md:gap-x-5 md:gap-y-2 md:text-sm">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5">
                <Icon size={16} className="h-3.5 w-3.5 text-olive-600 md:h-4 md:w-4" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
