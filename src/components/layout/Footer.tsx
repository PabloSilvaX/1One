import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer id="contato" className="glass relative mt-10 border-x-0 border-b-0">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <Link href="/" className="flex items-center gap-3">
          <LogoMark size={32} />
          <Wordmark />
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-white/70">
          <Link href="/quem-somos" className="hover:text-white">
            Quem somos
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            WhatsApp
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
            E-mail
          </a>
          <Link href="/trocas" className="hover:text-white">
            Trocas e devoluções
          </Link>
          <Link href="/termos" className="hover:text-white">
            Termos de uso
          </Link>
          <Link href="/privacidade" className="hover:text-white">
            Privacidade
          </Link>
        </nav>
        <p className="text-xs text-mute">© 2026 1ONE Premium</p>
      </div>
    </footer>
  );
}
