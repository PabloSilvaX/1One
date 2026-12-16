import type { Metadata } from "next";
import { LogoMark } from "@/components/ui/Logo";
import AccountForms from "./AccountForms";

export const metadata: Metadata = { title: "Minha conta" };

// Tela visual apenas — a autenticação (Supabase Auth + 2FA) entra na próxima etapa.
export default async function AccountPage({ searchParams }: { searchParams: Promise<{ modo?: string }> }) {
  const { modo } = await searchParams;

  return (
    <div className="container-x grid min-h-[85vh] place-items-center pt-28 pb-10">
      <div className="glass w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <div className="flex justify-center"><LogoMark size={64} /></div>
        <h1 className="mt-6 text-center font-display text-3xl font-bold">Minha conta</h1>
        <p className="mt-2 text-center text-sm text-mute">Acompanhe seus pedidos e salve seus dados para comprar mais rápido.</p>
        <AccountForms initialMode={modo === "cadastro" ? "cadastro" : "entrar"} />
      </div>
    </div>
  );
}
