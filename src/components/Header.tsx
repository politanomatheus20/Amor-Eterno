import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import logoHeader from "../assets/logo-header.webp";
import { WhatsAppIcon } from "./icons/SocialIcons";
import { NAV_LINKS, whatsappLink } from "../lib/constants";


export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="border-b border-sand-200 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:h-24 sm:px-6 lg:grid-cols-[auto_1fr_auto]">
          <a href="#inicio" className="flex shrink-0 items-center justify-self-start">
            <img
              src={logoHeader}
              alt="Amor Eterno Pets"
              width={373}
              height={142}
              className="h-10 w-auto object-contain sm:h-12"
            />
          </a>

          <nav className="hidden items-center justify-center gap-7 justify-self-center lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-semibold text-ink/80 transition-colors hover:text-bronze-600"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#plano-funerario"
            className="hidden items-center gap-2 justify-self-end rounded-full bg-bronze-600 px-6 py-3 text-[15px] font-semibold text-cream shadow-sm transition-colors hover:bg-bronze-700 lg:inline-flex"
          >
            <ShieldCheck size={18} />
            Proteger meu pet
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="justify-self-end p-2 text-bronze-700 lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {open && (
          <div className="flex max-h-[calc(100svh-64px)] flex-col gap-1 overflow-y-auto border-t border-sand-200 bg-cream px-4 py-4 sm:px-6 lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-2 py-3 text-lg font-semibold text-ink/80 active:bg-sand-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#plano-funerario"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-bronze-600 px-6 py-3.5 text-base font-semibold text-cream"
            >
              <ShieldCheck size={20} />
              Proteger meu pet
            </a>
            <a
              href={whatsappLink("Olá! Gostaria de saber mais sobre os serviços da Amor Eterno Pets.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-olive-600 px-6 py-3.5 text-base font-semibold text-cream"
            >
              <WhatsAppIcon size={20} />
              Fale conosco
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
