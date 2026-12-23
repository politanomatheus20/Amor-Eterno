import { useEffect, useState } from "react";
import { WhatsAppIcon } from "./icons/SocialIcons";
import { PLAN_STARTING_PRICE, brl, whatsappLink } from "../lib/constants";

/**
 * Barra fixa no rodapé do celular: mantém o plano (e o WhatsApp) a um toque de
 * distância durante toda a rolagem. Some no topo da página e enquanto a seção
 * do plano estiver na tela, para não competir com ela.
 */
export default function MobileCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [planVisible, setPlanVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const plan = document.getElementById("plano-funerario");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0 });
      io.observe(hero);
      observers.push(io);
    }
    if (plan) {
      const io = new IntersectionObserver(([e]) => setPlanVisible(e.isIntersecting), {
        rootMargin: "-30% 0px -30% 0px",
      });
      io.observe(plan);
      observers.push(io);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const show = pastHero && !planVisible;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-cream/95 px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_rgba(43,32,17,0.12)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-2">
        <a
          href="#plano-funerario"
          tabIndex={show ? 0 : -1}
          className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-full bg-bronze-600 py-2.5 pl-5 pr-2 text-cream active:scale-[0.98]"
        >
          <span className="min-w-0 leading-tight">
            <span className="block text-[11px] text-cream/75">Plano Funerário Pet</span>
            <span className="block truncate text-sm font-semibold">a partir de {brl(PLAN_STARTING_PRICE)}/mês</span>
          </span>
          <span className="shrink-0 rounded-full bg-cream px-3.5 py-1.5 text-sm font-semibold text-bronze-700">
            Ver plano
          </span>
        </a>
        <a
          href={whatsappLink("Olá! Vim pelo site da Amor Eterno Pets e preciso de atendimento.")}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          aria-label="Fale conosco no WhatsApp"
          className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-olive-600 text-cream active:scale-95"
        >
          <WhatsAppIcon size={26} />
        </a>
      </div>
    </div>
  );
}
