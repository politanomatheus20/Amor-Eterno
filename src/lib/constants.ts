export const CONTACT = {
  phone: "+55 11 94490-6565",
  whatsappNumber: "5511944906565",
  email: "amoreternopetss@gmail.com",
  address: "Rua Tenente Azevedo, 199, sala 04 - Aclimação, São Paulo - SP, CEP 01528-000",
  hours: "Atendimento 24h, todos os dias",
};

export const NAV_LINKS = [
  { label: "Plano Funerário", href: "#plano-funerario" },
  { label: "Cremação", href: "#cremacao" },
  { label: "Quem Somos", href: "#sobre" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${text}`;
}

/* ------------------------------------------------------------------ */
/* Plano Funerário Pet — produto principal, atende todo o Brasil       */
/* ------------------------------------------------------------------ */

export type PorteId = "pequeno" | "medio" | "grande";

export type FuneralPlan = {
  id: PorteId;
  label: string;
  /** Referência visual fácil — o tutor não precisa saber o peso. */
  hint: string;
  example: string;
  /** Mensalidade em reais. */
  monthly: number;
};

export const FUNERAL_PLANS: FuneralPlan[] = [
  { id: "pequeno", label: "Pequeno porte", hint: "Cabe no colo · e gatos", example: "Shih-tzu, Yorkshire, Pinscher, Lhasa", monthly: 14.8 },
  { id: "medio", label: "Médio porte", hint: "Chega até o seu joelho", example: "Beagle, Cocker, Border Collie, vira-lata", monthly: 17.99 },
  { id: "grande", label: "Grande porte", hint: "Acima do seu joelho", example: "Labrador, Golden, Pastor, Rottweiler", monthly: 21.99 },
];

export const PLAN_STARTING_PRICE = Math.min(...FUNERAL_PLANS.map((p) => p.monthly));

/** O que o plano cobre. CONFIRMAR itens com a operação antes de publicar. */
export const FUNERAL_PLAN_BENEFITS = [
  "Remoção do pet onde ele estiver",
  "Cremação com dignidade e respeito",
  "Certificado de cremação",
  "Atendimento humanizado 24h, todos os dias",
  "Cobertura em todo o Brasil",
  "Sem nenhum custo extra na hora da despedida",
];

/** Preço da cremação avulsa — usado como âncora de comparação. */
export const CREMATION_FROM = { collective: 860, individual: 1220 };

export function brl(value: number, withSymbol = true) {
  const s = value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return withSymbol ? `R$ ${s}` : s;
}

export function perDay(monthly: number) {
  return monthly / 30;
}
