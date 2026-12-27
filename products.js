/**
 * ============================================================
 * PRODUTOS DO CARDÁPIO
 * ============================================================
 * Edite este arquivo para personalizar os produtos.
 *
 * Campos:
 * - id: identificador único (sem espaços, use hífen)
 * - name: nome do produto
 * - description: descrição curta
 * - price: preço (número, use ponto para centavos. Ex: 24.90)
 * - category: categoria (lanches, porcoes, bebidas, sobremesas)
 * - image: URL da imagem (pode ser link externo ou arquivo local em assets/images/)
 * - featured: true para destacar na página inicial
 */
window.PRODUCTS = [
  {
    id: "burger-classico",
    name: "Burger Clássico",
    description: "Pão brioche tostado, hambúrguer artesanal, queijo, alface, tomate e molho especial da casa.",
    price: 24.90,
    category: "lanches",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "burger-duplo",
    name: "Burger Duplo",
    description: "Dois hambúrgueres suculentos, queijo cheddar duplo, cebola caramelizada e molho defumado.",
    price: 32.90,
    category: "lanches",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "burger-bacon",
    name: "Burger Bacon",
    description: "Hambúrguer artesanal, queijo, bacon crocante, picles e maionese da casa no pão brioche.",
    price: 29.90,
    category: "lanches",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "frango-crocante",
    name: "Frango Crocante",
    description: "Filé de frango empanado, alface americana, tomate, queijo e molho leve no pão macio.",
    price: 26.90,
    category: "lanches",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "batata-frita",
    name: "Batata Frita",
    description: "Porção generosa de batatas crocantes por fora e macias por dentro, com sal na medida.",
    price: 18.90,
    category: "porcoes",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "frango-passarinho",
    name: "Frango Crocante em Tiras",
    description: "Tiras de frango empanadas e douradas, acompanhadas de molho especial para mergulhar.",
    price: 28.90,
    category: "porcoes",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "onion-rings",
    name: "Onion Rings",
    description: "Anéis de cebola empanados, sequinhos e crocantes. Perfeitos para compartilhar.",
    price: 22.90,
    category: "porcoes",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "combo-casal",
    name: "Combo para Dois",
    description: "Dois burgers clássicos, uma porção de batata frita e duas bebidas à sua escolha.",
    price: 69.90,
    category: "porcoes",
    image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "refrigerante-lata",
    name: "Refrigerante Lata",
    description: "Lata gelada 350 ml. Consulte os sabores disponíveis no momento do pedido.",
    price: 6.90,
    category: "bebidas",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "suco-natural",
    name: "Suco Natural",
    description: "Suco natural de laranja, feito na hora. Refrescante e cheio de sabor.",
    price: 12.90,
    category: "bebidas",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "milkshake",
    name: "Milkshake Cremoso",
    description: "Milkshake cremoso de chocolate, finalizado com chantilly. Uma sobremesa na medida.",
    price: 19.90,
    category: "bebidas",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
    featured: false
  },
  {
    id: "brownie-chocolate",
    name: "Brownie de Chocolate",
    description: "Brownie macio com chocolate intenso, perfeito para fechar o pedido com chave de ouro.",
    price: 14.90,
    category: "sobremesas",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=80",
    featured: false
  }
];

/**
 * Categorias exibidas no cardápio (ordem de exibição).
 * O "id" deve corresponder ao campo "category" dos produtos.
 */
window.PRODUCT_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "lanches", label: "Lanches" },
  { id: "porcoes", label: "Porções" },
  { id: "bebidas", label: "Bebidas" },
  { id: "sobremesas", label: "Sobremesas" }
];
