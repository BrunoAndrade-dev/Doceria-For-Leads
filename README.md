# Forno Âmbar

Landing page conceitual de portfólio para uma doceria fictícia de cookies artesanais. A vitrine interativa apresenta Red Velvet com Ninho, Nutella e Brigadeiro.

## Desenvolvimento local

Use Node.js 20.9 ou superior e npm.

```bash
cd frontend
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Para verificar a compilação de produção, rode `npm run build`. O Next.js exporta o HTML e os arquivos estáticos para `frontend/out/`. O [vercel.json](vercel.json) define a instalação, a compilação e a saída a partir da raiz do repositório. A branch de produção é `main`.

## Estrutura da landing page

| Seção | Comportamento |
| --- | --- |
| Cabeçalho | Símbolo da Forno Âmbar, atalhos para Cookies e Sobre e botão Ver sabores. No celular, a navegação ocupa uma segunda linha. |
| Vitrine | Descrição, foto principal, seletor de sabores, seta para avançar em ciclo e atalho para o seletor. A troca acontece pelos controles da vitrine. |
| Sobre | Apresentação da marca com uma única imagem ilustrativa de cookies de chocolate e uma caixa vinho. |
| Rodapé | Logo, indicação de projeto conceitual e acesso aos sabores. |

| Caminho | Responsabilidade |
| --- | --- |
| [frontend/app/layout.jsx](frontend/app/layout.jsx) | Fontes locais, idioma e metadados do documento. |
| [frontend/app/page.jsx](frontend/app/page.jsx) | Seções, navegação por âncoras e composição da página. |
| [frontend/app/globals.css](frontend/app/globals.css) | Paleta, tipografia, layout responsivo, estados de foco e animações. |
| [frontend/components/tasting.jsx](frontend/components/tasting.jsx) | Seleção do sabor, carregamento da imagem, fragmentos e pausa fora da tela. |
| [frontend/components/reveal.jsx](frontend/components/reveal.jsx) | Entrada dos elementos das seções quando entram na área visível. |
| [frontend/lib/products.js](frontend/lib/products.js) | Nomes, descrições, caminhos das imagens e paletas dos modelos. |
| [frontend/public/vitrine/](frontend/public/vitrine/) | Artes geradas dos cookies, miniaturas e folhas de sprites. |
| [frontend/public/forno-ambar/](frontend/public/forno-ambar/) | Logo, símbolo e imagem da seção Sobre. |
| [frontend/assets/modelos/](frontend/assets/modelos/) e [frontend/tools/](frontend/tools/) | Modelos GLB e ferramentas para edição no Blender. |

## Design system

A identidade combina superfícies em creme e vinho com um fundo de vitrine que muda de cor conforme o sabor. Cormorant Garamond é usada nos títulos e na marca. DM Sans é usada no texto corrido, na navegação e nos botões.

| Uso | Referência |
| --- | --- |
| Superfície clara | Creme `#fbf0e2` e papel `#fff8ed`. |
| Marca e texto | Vinho `#73162d`, vinho escuro `#3c1018` e tinta `#351921`. |
| Fundo Red Velvet | Gradiente radial de `#972a45` a `#370b1a`. |
| Fundo Nutella | Gradiente radial de `#985a39` a `#341612`. |
| Fundo Brigadeiro | Gradiente radial de `#874939` a `#271419`. |
| Controles | Botões arredondados e destaque de foco visível. A seta de sabores tem alvo de 44 × 44 px. |
| Layout | Conteúdo de até 1320 px. Ajuste da grade em 1000 px e empilhamento em 740 px. |

### Animações

| Efeito | Duração e aplicação |
| --- | --- |
| Entrada da página | `reveal-enter` anima opacidade e deslocamento vertical de 14 px em 650 ms, com atrasos de até 600 ms. A sequência começa no cabeçalho e segue pelos elementos da vitrine. |
| Entrada das seções | `IntersectionObserver` acompanha os grupos da seção Sobre e do rodapé. O CSS aplica os atrasos de cada item ao entrar na área visível. |
| Troca de sabor | O cookie atual permanece visível até a próxima imagem carregar. A nova imagem entra em 780 ms, o texto em 440 ms e a cor de fundo muda em 550 ms. |
| Flutuação do cookie | Ciclo de 7 s, com movimento vertical de até 10 px e rotação leve. |
| Fragmentos | Cada pedaço tem posição, ângulo e atraso próprios. A entrada dura 830 ms e os ciclos de flutuação alternam entre 6,8 s e 8,2 s. |
| Celular | Oito fragmentos menores com posições próprias e sombras animadas removidas. O desktop exibe doze fragmentos. |
| Acessibilidade e desempenho | A página respeita `prefers-reduced-motion`. Um observador pausa o cookie e os fragmentos enquanto a vitrine está fora da tela. |

## Geração e preparo das imagens dos cookies

As composições da vitrine foram geradas com base nas referências dos três sabores. A identidade da doceria fictícia usa uma logo própria e uma única imagem gerada para a seção Sobre. A vitrine usa artes geradas dos cookies e suas variações. O vídeo do Gemini serviu como referência para a apresentação do cookie partido com o recheio à mostra e os pedaços em suspensão.

1. Parta da foto do sabor e descreva a cor da massa, o tipo de chocolate e a consistência do recheio. Peça uma fotografia de produto com fundo transparente, luz suave e textura nítida.
2. Gere uma composição principal com duas metades suspensas na diagonal e o recheio visível entre elas. Reserve uma faixa separada na base da imagem para seis pedaços isolados de massa e chocolate, com espaços transparentes para recorte.
3. Recorte o cookie e exporte como `<sabor>.webp` em [frontend/public/vitrine/](frontend/public/vitrine/). Gere também `<sabor>-420.webp` e `<sabor>-720.webp` para telas de até 740 px. Mantenha a transparência nas três versões.
4. Recorte os seis pedaços e centralize cada um em uma célula de 96 × 96 px. Reúna-os em uma folha WebP transparente de 576 × 96 px chamada `<sabor>-pedacos.webp`. O CSS escolhe a célula pela posição de fundo e anima cada instância separadamente.
5. Gere uma miniatura `<sabor>-thumb.webp` com até 156 px a partir da arte gerada, na mesma pasta. Cadastre os caminhos da composição, da folha de sprites e da miniatura em [frontend/lib/products.js](frontend/lib/products.js). As versões responsivas seguem o nome do `slug`.

| Sabor | Aparência da imagem |
| --- | --- |
| Red Velvet com Ninho | Massa de cacau em tom bordô, gotas claras e recheio cremoso de leite em pó. |
| Nutella | Massa dourada, gotas de chocolate belga e recheio de avelã com brilho. |
| Brigadeiro | Massa dourada com gotas ao leite e meio amargas, acompanhada de recheio mais escuro e espesso. |

No primeiro carregamento, a vitrine solicita a composição e os fragmentos do Red Velvet, além das três miniaturas. As demais composições são carregadas ao selecionar o sabor. Na revisão de desempenho, essa mídia inicial para celular caiu de aproximadamente 1,6 MB para 84–146 KB, conforme a resolução escolhida pelo navegador. Essa medição cobre os arquivos da vitrine, incluindo as miniaturas.

## Modelos 3D e Blender

Os modelos GLB podem ser editados separadamente da vitrine fotográfica. Na pasta `frontend/`, importe o GLB no Blender 4 ou superior ou crie um arquivo `.blend` com câmeras frontal, lateral e traseira, iluminação e animação.

```bash
npm run models:export
blender --background --python tools/blender_scene.py -- \
  assets/modelos/red-velvet.glb /tmp/FornoAmbar-RedVelvet.blend
```

Use o frame 1 para o cookie inteiro e o frame 46 para o recheio à mostra.
