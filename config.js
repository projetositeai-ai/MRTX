/**
 * ============================================================
 * CONFIGURAÇÃO DO SITE
 * ============================================================
 * Edite este arquivo para personalizar o site para cada cliente.
 * Todas as informações principais ficam centralizadas aqui.
 */
window.SITE_CONFIG = {
  // Identidade (deixe siteName em branco para manter o visual sem marca)
  siteName: "",
  tagline: "Sabor de verdade, todo dia.",
  description: "Lanches, porções e bebidas preparados com carinho. Peça pelo cardápio e receba com rapidez e qualidade.",
  logo: "",

  // Contato (WhatsApp no formato internacional, apenas números: 55 + DDD + número)
  whatsapp: "244927023910",
  whatsappDisplay: "+244 927 023 910",
  phoneDisplay: "+244 927 023 910",
  email: "",

  // Endereço e mapa (opcional: vazio = nenhum endereço exibido)
  address: "",
  city: "",
  addressFull: "",
  mapQuery: "",

  // Horários (opcional: lista vazia oculta todos os blocos de horário)
  hours: [],
  hoursShort: "",

  // Redes sociais (deixe em branco "" para ocultar)
  instagram: "https://www.instagram.com/seuusuario",
  facebook: "https://www.facebook.com/seuusuario",
  tiktok: "",

  // Pedidos
  deliveryFee: 0, // taxa de entrega fixa (0 = informar no WhatsApp)
  deliveryNote: "Taxa de entrega e tempo estimado serão confirmados pelo WhatsApp.",
  paymentMethods: ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro"],

  // Textos da página inicial
  hero: {
    badge: "Feito na hora",
    title: "Sabor que dá vontade de voltar.",
    subtitle: "Ingredientes selecionados, preparo caprichado e um cardápio pensado para todos os momentos. Faça seu pedido em poucos cliques.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Hambúrguer artesanal suculento com ingredientes frescos"
  },

  about: {
    eyebrow: "Sobre nós",
    title: "Qualidade que você sente em cada detalhe.",
    text: "Trabalhamos com ingredientes frescos e receitas que combinam sabor, cuidado e consistência. Nosso objetivo é oferecer uma experiência simples e deliciosa, do pedido à primeira mordida.",
    highlights: [
      { title: "Preparo ágil", text: "Pedidos organizados para chegar rápido até você." },
      { title: "Ingredientes selecionados", text: "Qualidade e frescor em cada escolha do cardápio." },
      { title: "Feito com carinho", text: "Receitas preparadas com atenção aos detalhes." }
    ],
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Lanche artesanal preparado com ingredientes frescos"
  }
};
