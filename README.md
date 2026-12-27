# Modelo Comercial — Site para Lanchonetes (GitHub Pages)

Site completo, responsivo e funcional, desenvolvido **100% em HTML, CSS e JavaScript puro**, pronto para hospedagem estática no **GitHub Pages**. Sem Node.js, sem backend, sem banco de dados e sem dependências de servidor próprio.

Por padrão, o modelo sai **sem logotipo, sem nome de marca, sem ícones/símbolos, sem endereço de rua e sem horários de funcionamento** — visual neutro para adaptar a qualquer cliente.

---

## Estrutura do projeto

```text
.
├── index.html               # Página inicial
├── cardapio.html            # Cardápio com categorias e busca
├── carrinho.html            # Carrinho, resumo e envio pelo WhatsApp
├── contato.html             # WhatsApp e redes sociais
├── css/styles.css           # Tema, variáveis de cor/tipografia e responsividade
├── js/
│   ├── config.js            # Dados do estabelecimento
│   ├── products.js          # Produtos e categorias (arquivo estático)
│   ├── cart.js              # Carrinho em localStorage + cálculos
│   ├── main.js              # Cabeçalho, menu mobile, rodapé, utilitários
│   ├── home.js              # Destaques e conteúdo da página inicial
│   ├── menu-page.js         # Filtros, busca e URL compartilhável
│   ├── cart-page.js         # Resumo, validação e mensagem do WhatsApp
│   └── contact-page.js      # Redes sociais e mapa opcional
├── assets/
│   └── images/favicon.svg   # Ícone neutro da aba
└── README.md
```

---

## Personalização para cada cliente

### 1. Dados gerais — `js/config.js`

| Campo | Uso |
| --- | --- |
| `siteName` | Nome do estabelecimento (vazio por padrão; se preenchido, aparece no título, rodapé e mensagem do WhatsApp) |
| `whatsapp` | Número em formato internacional, apenas números (ex.: `244927023910`) |
| `whatsappDisplay` | Número formatado para exibição |
| `logo` | Caminho do logotipo, se o cliente fornecer (ex.: `assets/images/logo.png`) — **o HTML não exibe logotipo por padrão** |
| `instagram` / `facebook` / `tiktok` | Links das redes sociais (vazio oculta o botão/cartão) |
| `deliveryFee` | Taxa fixa de entrega (`0` = a combinar no WhatsApp) |
| `deliveryNote` | Observação sobre entrega |
| `paymentMethods` | Formas de pagamento do checkout |
| `hero` / `about` | Textos e imagens da página inicial |
| `address` / `addressFull` / `city` / `mapQuery` | **Opcionais**: vazios por padrão, não exibem endereço nem mapa |
| `hours` / `hoursShort` | **Opcionais**: lista vazia por padrão, não exibem horários |

> Para incluir logotipo, endereço, mapa ou horários de um cliente específico, basta preencher os campos correspondentes e, no caso do logotipo, adicionar o elemento `<img class="brand-logo" data-logo src="assets/images/logo.png" alt="Logo">` no cabeçalho/rodapé dos HTMLs.

### 2. Cores e tipografia — `css/styles.css`

No início do arquivo, em `:root`:

```css
--color-primary: #C45C2C;      /* cor principal */
--color-primary-dark: #A84A22; /* hover */
--color-bg: #FAF8F5;
--color-text: #1F1D1A;
```

Fontes: `DM Serif Display` (títulos) e `DM Sans` (texto), carregadas do Google Fonts com fallback do sistema.

### 3. Produtos — `js/products.js`

Edite `window.PRODUCTS`:

```js
{
  id: "burger-classico",       // único, sem espaços
  name: "Burger Clássico",
  description: "Pão brioche, hambúrguer artesanal, queijo e molho especial.",
  price: 24.90,                // use ponto para centavos
  category: "lanches",         // id presente em PRODUCT_CATEGORIES
  image: "assets/images/burger.jpg",
  featured: true               // aparece na página inicial
}
```

Categorias em `window.PRODUCT_CATEGORIES` no mesmo arquivo.

### 4. Imagens

Use caminhos **relativos** (ex.: `assets/images/foto.jpg`), nunca começando com `/`. As fotos de demonstração vêm do Unsplash; para cada cliente, baixe as imagens para `assets/images/` e atualize `config.js` e `products.js`.

---

## Funcionalidades

- **Página inicial:** banner, apresentação, diferenciais, produtos em destaque e bloco de pedido.
- **Cardápio:** filtros por categoria, busca sem sensibilidade a acentos, contador, estado vazio e URL compartilhável (`cardapio.html?categoria=lanches`).
- **Carrinho:** `localStorage`, controle de quantidades, remoção, limpeza, cálculo automático de subtotal/total, formulário básico e validação.
- **WhatsApp:** mensagem organizada com dados do cliente, tipo de pedido, itens, quantidades, valores, taxa, total, pagamento e observações, aberta via `https://wa.me/...`.
- **Contato:** WhatsApp e redes sociais; mapa e endereço aparecem apenas se configurados.
- **Sem backend:** o site não envia nem armazena pedidos em servidor; a confirmação ocorre no WhatsApp pelo próprio cliente.

---

## Publicação no GitHub Pages

1. Envie os arquivos desta pasta para a raiz de um repositório no GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)` → Save.**
3. Todos os links são relativos, funcionando em `usuario.github.io/repositorio/` ou domínio personalizado.

Teste local:

```bash
python3 -m http.server 8000
# http://localhost:8000
```
