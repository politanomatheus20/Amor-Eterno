import { motion } from "framer-motion";
import { Cat, Check, Dog, Heart, MessageCircleHeart, PhoneCall, ShieldCheck, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { WhatsAppIcon } from "./icons/SocialIcons";
import {
  CREMATION_FROM,
  FUNERAL_PLANS,
  FUNERAL_PLAN_BENEFITS,
  PLAN_STARTING_PRICE,
  type PorteId,
  brl,
  perDay,
  whatsappLink,
} from "../lib/constants";

const DOG_ICON_SIZE: Record<PorteId, number> = { pequeno: 20, medio: 26, grande: 32 };
/** No celular a lista fica ao lado do cartão: ícones proporcionalmente menores */
const DOG_ICON_PHONE: Record<PorteId, string> = {
  pequeno: "max-sm:h-3.5 max-sm:w-3.5",
  medio: "max-sm:h-[18px] max-sm:w-[18px]",
  grande: "max-sm:h-[22px] max-sm:w-[22px]",
};

/** Exemplo do campo de nome: no celular o campo é estreito, então o exemplo é mais curto */
const NAME_HINTS: [query: string, hint: string][] = [
  ["(max-width: 359.98px)", "Ex.: Thor"],
  ["(max-width: 639.98px)", "Ex.: Thor, Mel"],
];
const NAME_HINT_DEFAULT = "Ex.: Thor, Mel, Pipoca...";

function subscribeNameHint(onChange: () => void) {
  const queries = NAME_HINTS.map(([q]) => window.matchMedia(q));
  queries.forEach((mq) => mq.addEventListener("change", onChange));
  return () => queries.forEach((mq) => mq.removeEventListener("change", onChange));
}
function getNameHint() {
  return NAME_HINTS.find(([q]) => window.matchMedia(q).matches)?.[1] ?? NAME_HINT_DEFAULT;
}

const STEPS = [
  {
    icon: Dog,
    title: "Escolha o porte",
    text: "Pequeno, médio ou grande: veja o valor na hora. Gatos entram no pequeno.",
  },
  {
    icon: MessageCircleHeart,
    title: "Contrate pelo WhatsApp",
    text: "Em poucos minutos, com uma pessoa de verdade do outro lado.",
  },
  {
    icon: PhoneCall,
    title: "Quando precisar, é só chamar",
    text: "Um contato e nossa equipe cuida de tudo, 24h, em todo o Brasil.",
  },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay },
  } as const;
}

export default function PlanoFunerario() {
  const [porte, setPorte] = useState<PorteId>("pequeno");
  const [petName, setPetName] = useState("");
  const nameHint = useSyncExternalStore(subscribeNameHint, getNameHint);

  const plan = FUNERAL_PLANS.find((p) => p.id === porte)!;
  const name = petName.trim();
  const [reais, centavos] = brl(plan.monthly, false).split(",");

  const message = [
    `Olá! Quero contratar o Plano Funerário Pet${name ? ` para o meu pet, ${name}` : ""}.`,
    `Porte: ${plan.label} — ${brl(plan.monthly)}/mês.`,
  ].join("\n");

  return (
    <section id="plano-funerario" className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-olive-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div {...fadeUp()} className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-700 sm:text-sm">
            Plano Funerário Pet · Todo o Brasil
          </span>
          <h2 className="mt-4 font-display text-3xl text-bronze-700 sm:text-4xl">
            Um plano do tamanho do seu amor
          </h2>
          <p className="mt-4 text-ink/70 sm:text-lg">
            Escolha o tamanho do seu pet e veja quanto custa deixar essa despedida
            protegida. Sem surpresas, sem correria no momento mais difícil.
          </p>
        </motion.div>

        {/* Lista de portes e cartão do plano lado a lado em todas as telas: ao tocar
            num porte, o cartão ao lado muda na hora. No celular tudo é mais compacto
            (classes max-sm / max-lg); no computador (lg) nada muda. */}
        <div className="grid grid-cols-1 items-start gap-6 max-lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] max-sm:gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          {/* Seletor */}
          <motion.div {...fadeUp(0.05)}>
            <p className="mb-3 text-sm font-semibold text-bronze-700 max-sm:mb-2 max-sm:text-[13px]/[1.3]">1. Qual o tamanho do seu pet?</p>
            <div role="radiogroup" aria-label="Porte do pet" className="grid grid-cols-1 gap-3 max-sm:gap-2">
              {FUNERAL_PLANS.map((p) => {
                const active = p.id === porte;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPorte(p.id)}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-3.5 text-left sm:gap-4 sm:p-4 max-lg:grid max-lg:grid-cols-[auto_minmax(0,1fr)] max-sm:gap-x-2 max-sm:gap-y-1 max-sm:rounded-xl max-sm:p-2.5 sm:max-lg:gap-x-3 sm:max-lg:gap-y-1.5 transition-all active:scale-[0.99] ${
                      active
                        ? "border-bronze-600 bg-bronze-50 shadow-md"
                        : "border-sand-200 bg-white hover:border-sand-400"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-end justify-center rounded-xl pb-2 sm:h-14 sm:w-14 max-sm:h-9 max-sm:w-9 max-sm:rounded-lg max-sm:pb-1.5 sm:max-lg:h-11 sm:max-lg:w-11 transition-colors ${
                        active ? "bg-bronze-600 text-cream" : "bg-sand-100 text-bronze-600"
                      }`}
                    >
                      {p.id === "pequeno" ? (
                        <span className="flex items-end gap-0.5">
                          <Dog size={DOG_ICON_SIZE[p.id]} className={DOG_ICON_PHONE[p.id]} />
                          <Cat size={16} className="max-sm:h-3 max-sm:w-3" />
                        </span>
                      ) : (
                        <Dog size={DOG_ICON_SIZE[p.id]} className={DOG_ICON_PHONE[p.id]} />
                      )}
                    </span>
                    <span className="min-w-0 flex-1 max-lg:col-span-2">
                      <span className="block font-semibold text-bronze-700 max-sm:text-[13px]/[1.25]">{p.label}</span>
                      <span className="block text-sm text-ink/70 max-sm:text-[11px]/[1.3]">{p.hint}</span>
                      <span className="block truncate text-xs text-ink/45 max-sm:hidden">{p.example}</span>
                    </span>
                    <span className="text-right max-lg:col-span-2 max-lg:text-left">
                      <span className="block font-display text-lg text-bronze-700 max-lg:inline max-sm:text-[15px]/[1.2]">{brl(p.monthly)}</span>
                      <span className="block text-xs text-ink/50 max-lg:ml-1 max-lg:inline max-sm:text-[10px]">por mês</span>
                    </span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 max-lg:col-start-2 max-lg:row-start-1 max-lg:self-start max-lg:justify-self-end max-sm:h-5 max-sm:w-5 ${
                        active ? "border-bronze-600 bg-bronze-600 text-cream" : "border-sand-300"
                      }`}
                      aria-hidden="true"
                    >
                      {active && <Check size={14} strokeWidth={3} className="max-sm:h-3 max-sm:w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <label className="mt-6 block max-sm:mt-4">
              <span className="mb-2 block text-sm font-semibold text-bronze-700 max-sm:mb-1.5 max-sm:text-[13px]/[1.3]">
                2. Como se chama seu companheiro? <span className="font-normal text-ink/50">(opcional)</span>
              </span>
              <input
                type="text"
                value={petName}
                onChange={(e) => setPetName(e.target.value.slice(0, 24))}
                placeholder={nameHint}
                autoComplete="off"
                enterKeyHint="done"
                className="w-full rounded-2xl border-2 border-sand-200 bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink/35 focus:border-bronze-500 focus:outline-none max-sm:rounded-xl max-sm:px-3 max-sm:py-2.5"
              />
            </label>

            <p className="mt-4 rounded-xl bg-sand-100 px-4 py-3 text-sm text-ink/70 max-sm:mt-3 max-sm:px-2.5 max-sm:py-2 max-sm:text-[11.5px]/[1.45]">
              <Heart size={14} className="mr-1 inline fill-bronze-400 text-bronze-400 max-sm:h-3 max-sm:w-3" />
              <strong className="text-bronze-700">Tem gato?</strong> Ele entra no plano de
              Pequeno porte. Na dúvida sobre o tamanho do seu pet,{" "}
              <a
                href={whatsappLink("Olá! Não sei qual o porte do meu pet, pode me ajudar a escolher o plano?")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-bronze-700 underline underline-offset-2"
              >
                a gente te ajuda
              </a>
              .
            </p>
          </motion.div>

          {/* Cartão do plano escolhido */}
          <motion.div {...fadeUp(0.12)} className="lg:sticky lg:top-36">
            <div className="relative overflow-hidden rounded-3xl bg-bronze-700 p-6 text-cream shadow-2xl sm:p-8 max-sm:rounded-2xl max-sm:p-3 sm:max-lg:p-6">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-bronze-500/40 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-olive-500 px-3 py-1 text-xs font-semibold tracking-wide max-sm:px-2.5 max-sm:text-[11px]">
                    {plan.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-cream/70 max-sm:hidden">
                    <ShieldCheck size={14} /> Cobertura nacional
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl leading-tight sm:text-3xl max-sm:mt-2.5 max-sm:text-[19px]">
                  {name ? (
                    <>
                      Plano Amor Eterno <span className="block text-bronze-200">para {name}</span>
                    </>
                  ) : (
                    "Plano Amor Eterno"
                  )}
                </h3>

                <div className="mt-4 flex items-end gap-1 max-sm:mt-2 max-sm:flex-wrap" aria-live="polite">
                  <span className="mb-2 text-lg text-cream/80 max-sm:mb-1 max-sm:text-sm">R$</span>
                  <motion.span
                    key={plan.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="font-display text-6xl leading-none max-sm:text-[2.6rem]"
                  >
                    {reais}
                    <span className="text-3xl max-sm:text-xl">,{centavos}</span>
                  </motion.span>
                  <span className="mb-2 text-cream/80 max-sm:mb-1 max-sm:text-xs">/mês</span>
                </div>
                <p className="mt-2 text-sm text-cream/75 max-sm:mt-1.5 max-sm:text-[11.5px]/[1.4]">
                  Menos de <strong className="text-cream">{brl(perDay(plan.monthly))} por dia</strong> — menos
                  que um petisco.
                </p>

                <ul className="mt-6 grid gap-2.5 border-t border-cream/15 pt-6 text-sm sm:text-[15px] max-sm:mt-3.5 max-sm:gap-1.5 max-sm:pt-3.5 max-sm:text-[12px]/[1.35]">
                  {FUNERAL_PLAN_BENEFITS.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 max-sm:gap-1.5">
                      <Check size={18} className="mt-0.5 shrink-0 text-olive-300 max-sm:mt-px max-sm:h-3.5 max-sm:w-3.5" />
                      <span className="text-cream/90">{b}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-olive-500 px-6 py-4 text-base font-semibold text-cream shadow-lg transition hover:bg-olive-400 active:scale-[0.98] max-lg:text-center max-sm:mt-4 max-sm:gap-1.5 max-sm:px-2.5 max-sm:py-3 max-sm:text-[13px]/[1.25]"
                >
                  <WhatsAppIcon size={20} className="max-lg:shrink-0 max-sm:h-4 max-sm:w-4" />
                  {name ? (
                    `Proteger ${name} agora`
                  ) : (
                    <>
                      <span className="lg:hidden">Contratar agora</span>
                      <span className="hidden lg:inline">Contratar meu plano agora</span>
                    </>
                  )}
                </a>
                <p className="mt-3 text-center text-xs text-cream/60 max-sm:mt-2 max-sm:text-[10.5px]/[1.35]">
                  Atendimento humano pelo WhatsApp · Resposta rápida
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Âncora de valor: sem plano x com plano */}
        <motion.div {...fadeUp()} className="mx-auto mt-14 max-w-4xl sm:mt-20">
          <h3 className="text-center font-display text-2xl text-bronze-700 sm:text-3xl">
            Planejar hoje é um gesto de amor
          </h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-sand-200 bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-ink/50">Sem plano</p>
              <p className="mt-2 font-display text-2xl text-ink/80">
                {brl(CREMATION_FROM.collective).replace(",00", "")} a {brl(CREMATION_FROM.individual).replace(",00", "")}
              </p>
              <p className="text-sm text-ink/55">de uma só vez, no pior momento</p>
              <ul className="mt-5 grid gap-2 text-sm text-ink/70">
                {[
                  "Decisões e custos inesperados em meio à dor",
                  "Correria para encontrar quem atenda",
                  "Burocracia quando você só queria se despedir",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <X size={16} className="mt-0.5 shrink-0 text-ink/35" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border-2 border-olive-500 bg-olive-50 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-olive-700">Com o Plano Amor Eterno</p>
              <p className="mt-2 font-display text-2xl text-bronze-700">a partir de {brl(PLAN_STARTING_PRICE)}/mês</p>
              <p className="text-sm text-ink/55">cabe no bolso, sem susto</p>
              <ul className="mt-5 grid gap-2 text-sm text-ink/80">
                {[
                  "Tudo já está planejado e resolvido",
                  "Um contato e nossa equipe assume, 24h",
                  "Você vive a despedida com calma e presença",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-olive-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Como funciona */}
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              {...fadeUp(i * 0.08)}
              className="flex gap-4 rounded-2xl bg-sand-50 p-5 sm:flex-col sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bronze-600 text-cream">
                <step.icon size={22} />
              </span>
              <span>
                <span className="text-xs font-semibold uppercase tracking-wider text-olive-700">Passo {i + 1}</span>
                <span className="mt-1 block font-display text-lg text-bronze-700">{step.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink/65">{step.text}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
