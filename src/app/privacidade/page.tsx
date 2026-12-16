import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { CONTACT_EMAIL } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Política de privacidade" };

const link = "text-brand-2 underline-offset-4 hover:underline";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Política de privacidade"
      updated="[DATA DE PUBLICAÇÃO]"
      intro={
        <p>
          Esta política explica quais dados a 1ONE Premium coleta, por que coleta e o que você pode pedir sobre eles. A
          responsável pelos dados é [RAZÃO SOCIAL], [ENDEREÇO]. [CONFIRMAR com advogado qual lei se aplica: LGPD
          (Brasil), leis dos EUA como a CCPA, ou ambas, conforme onde estão os clientes.]
        </p>
      }
      sections={[
        {
          title: "Dados que coletamos",
          body: (
            <>
              <p>
                <strong className="text-white">No pedido:</strong> nome, e-mail, telefone/WhatsApp e endereço de
                entrega, além dos produtos escolhidos e do cupom, se houver.
              </p>
              <p>
                <strong className="text-white">Na conversa pelo WhatsApp:</strong> as mensagens trocadas com o nosso
                time sobre o pedido.
              </p>
              <p>
                <strong className="text-white">No navegador:</strong> o carrinho e a sua escolha sobre cookies ficam
                salvos no próprio aparelho (armazenamento local), para o site funcionar. Não usamos cookies de
                publicidade. [CONFIRMAR se haverá Google Analytics, Meta Pixel ou similar; se sim, listar aqui.]
              </p>
            </>
          ),
        },
        {
          title: "Para que usamos",
          body: (
            <p>
              Para confirmar e entregar o pedido, falar com você sobre ele, emitir documentos fiscais quando exigido e
              cumprir obrigações legais. Não vendemos nem alugamos seus dados.
            </p>
          ),
        },
        {
          title: "Com quem compartilhamos",
          body: (
            <p>
              Só com quem precisa deles para o pedido acontecer: transportadora (para entregar), meio de pagamento
              (para cobrar), o WhatsApp/Meta (onde a conversa acontece) e o provedor que hospeda o site e o banco de
              dados [CONFIRMAR: ex.: Vercel e Supabase]. Também podemos compartilhar se uma autoridade exigir por lei.
            </p>
          ),
        },
        {
          title: "Por quanto tempo guardamos",
          body: (
            <p>
              Pelo tempo necessário para o pedido e para cumprir prazos legais e fiscais. Depois disso os dados são
              apagados ou anonimizados. [CONFIRMAR prazo de retenção.]
            </p>
          ),
        },
        {
          title: "Segurança",
          body: (
            <p>
              O site usa conexão criptografada (HTTPS) e o acesso aos pedidos é restrito à equipe. Nenhum dado de
              cartão é digitado ou guardado no site.
            </p>
          ),
        },
        {
          title: "Seus direitos",
          body: (
            <p>
              Você pode pedir para ver, corrigir, receber uma cópia ou apagar os seus dados, e retirar consentimentos
              que tenha dado. Basta escrever para{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                {CONTACT_EMAIL}
              </a>
              . Respondemos em até [PRAZO – ex.: 15 dias].
            </p>
          ),
        },
        {
          title: "Cookies",
          body: (
            <p>
              Hoje o site usa apenas armazenamento essencial: o carrinho e a sua escolha no aviso de cookies. Você pode
              apagar esses dados a qualquer momento nas configurações do navegador. Se no futuro usarmos cookies de
              medição ou marketing, eles só serão ativados com a sua permissão no aviso.
            </p>
          ),
        },
        {
          title: "Mudanças",
          body: <p>Se esta política mudar, a data no topo é atualizada e, se a mudança for relevante, avisamos no site.</p>,
        },
      ]}
    />
  );
}
