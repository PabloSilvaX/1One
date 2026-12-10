import type { Metadata } from "next";
import { LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Entrar" };

// Tela visual apenas — a autenticação (Supabase Auth + 2FA) entra na próxima etapa.
export default function AccountPage() {
  return (
    <div className="container-x grid min-h-[85vh] place-items-center pt-28 pb-10">
      <div className="glass w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        <div className="flex justify-center"><LogoMark size={64} /></div>
        <h1 className="mt-6 text-center font-display text-3xl font-bold">Entrar</h1>
        <p className="mt-2 text-center text-sm text-mute">Acompanhe seus pedidos e histórico.</p>
        <form className="mt-8 space-y-4">
          <input className="input" type="email" placeholder="E-mail" autoComplete="email" />
          <input className="input" type="password" placeholder="Senha" autoComplete="current-password" />
          <button type="button" disabled className="btn-primary w-full">Em breve</button>
        </form>
      </div>
    </div>
  );
}
