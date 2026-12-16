import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/layout/LegalPage";
import { CONTACT_EMAIL } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Termos de uso" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Termos de uso"
      updated="[DATA DE PUBLICAÇÃO]"
      intro={
        <p>
          Estes termos valem para quem navega no site da 1ONE Premium e para os pedidos feitos por ele. Ao usar o site
          ou enviar um pedido, você concorda com o que está aqui. A empresa responsável é [RAZÃO SOCIAL], [NÚMERO DE
          REGISTRO / EIN], com sede em [ENDEREÇO].
        </p>
      }
      sections={[
        {
          title: "Quem pode comprar",
          body: (
            <p>
              Os pedidos são aceitos apenas de pessoas maiores de 18 anos [CONFIRMAR idade mínima], capazes de assumir
              compromissos legais. Podemos recusar ou cancelar um pedido se houver indício de dados falsos ou de uso
              em desacordo com estes termos.
            </p>
          ),
        },
        {
          title: "Como funciona o pedido",
          body: (
            <>
              <p>
                O site serve para montar o pedido. Nenhum pagamento é feito aqui. Ao finalizar, o pedido é enviado para o
                nosso WhatsApp, onde o time confirma disponibilidade, valores, frete e forma de pagamento.
              </p>
              <p>
                O pedido só passa a valer depois dessa confirmação. Pedidos não confirmados expiram automaticamente em
                24 horas.
              </p>
            </>
          ),
        },
        {
          title: "Preços e disponibilidade",
          body: (
            <p>
              Valores e estoque podem mudar sem aviso até a confirmação do pedido no WhatsApp. Se houver erro evidente
              de preço ou falta de estoque, avisamos antes de cobrar e você decide se segue ou cancela.
            </p>
          ),
        },
        {
          title: "Uso dos produtos",
          body: (
            <p>
              As informações do site têm caráter descritivo e não substituem orientação profissional. [CONFIRMAR com
              advogado: finalidade de uso declarada dos produtos, restrições de venda e avisos exigidos pela
              regulamentação aplicável no país de venda.]
            </p>
          ),
        },
        {
          title: "Envio e entrega",
          body: (
            <p>
              A postagem acontece em até [PRAZO] após a confirmação do pagamento, com código de rastreio enviado por
              e-mail e WhatsApp. Prazos de entrega são estimativas da transportadora. [CONFIRMAR países e regiões
              atendidos.]
            </p>
          ),
        },
        {
          title: "Trocas e ressarcimento",
          body: (
            <p>
              Ressarcimento somente mediante vídeo de abertura da caixa, gravado do lacre até a conferência dos
              produtos. As regras completas estão em{" "}
              <Link href="/trocas" className="text-brand-2 underline-offset-4 hover:underline">
                Trocas e devoluções
              </Link>
              .
            </p>
          ),
        },
        {
          title: "Conteúdo do site",
          body: (
            <p>
              A marca 1ONE Premium, a logo, as fotos e os textos deste site pertencem à [RAZÃO SOCIAL] e não podem ser
              copiados ou usados sem autorização.
            </p>
          ),
        },
        {
          title: "Responsabilidade",
          body: (
            <p>
              Fazemos o possível para manter o site no ar e as informações corretas, mas não garantimos que ele estará
              livre de falhas o tempo todo. [CONFIRMAR com advogado os limites de responsabilidade aplicáveis.]
            </p>
          ),
        },
        {
          title: "Mudanças e contato",
          body: (
            <p>
              Podemos atualizar estes termos. A data no topo mostra a versão em vigor. Dúvidas? Escreva para{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-2 underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>
              . Estes termos seguem as leis de [JURISDIÇÃO – ex.: Estado da Flórida, EUA / Brasil].
            </p>
          ),
        },
      ]}
    />
  );
}
