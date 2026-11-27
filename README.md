# Gabriela Coelho Arquitetura · LP de apresentação

Landing page de apresentação de layout para a Gabriela Coelho Arquitetura (Brasília | Online · @gabriela.coelho.arq).
Layout baseado na referência enviada (hero escuro com casa e anotações, manifesto, grade com marcadores,
serviços em xadrez, processo em 3 painéis com faixa escura, projetos em grade assimétrica, depoimentos e rodapé escuro),
com a paleta das artes do Instagram: creme, blush, terracota, caramelo, vinho escuro e sálvia.

HTML/CSS/JS estático + GSAP/ScrollTrigger + Lenis (CDN). Preview local: `.claude/launch.json` → "gabriela-coelho" (porta 5198).

No ar (GitHub Pages, branch `main`): https://guleite.github.io/gabriela-coelho/ — cada push na `main` publica de novo.

## Funções
- Todos os botões de contato (topo, hero, cards de serviço, rodapé, botão flutuante) abrem o formulário qualificador em 6 etapas:
  serviço · tipo de imóvel · ambientes · fase do imóvel · prazo · nome/WhatsApp/bairro + presencial/online + LGPD.
  No fim abre `wa.me/<número>` com o resumo pronto.
- O formulário é uma "ficha de briefing" com cara de prancha de arquitetura (layout próprio, diferente dos outros sites):
  papel milimetrado com margem, progresso em linha de cota (dá para voltar clicando nas etapas feitas), cartões com ícone,
  fichas de ambientes, linha do tempo para a fase, cartões numéricos para o prazo. Ao lado, uma planta ilustrativa se desenha
  a cada resposta e o carimbo da prancha vai sendo preenchido. No fim, um carimbo "Briefing recebido".
  No computador dá para responder pelo teclado (letras escolhem, Enter segue). No celular a lateral some e a ficha ocupa a tela.
- Clicar num serviço abre o formulário com o serviço já marcado (começa na etapa 2).
- Selo de Black Friday no hero (condições do post de 23 e 25/11/2026). Some sozinho depois de 30/11/2026 23h59.
- Animações: abertura com a marca, título linha a linha, anotações com pontos pulsando sobre a casa, manifesto que "acende"
  palavra a palavra com a rolagem, imagens com cortina + zoom e parallax, serviços em sequência, processo fixado na tela
  que troca de etapa com a rolagem (desktop), faixa com texto correndo, visualizador de projetos, cursor "Ver",
  comparação Projeto 3D × Resultado da Kitnet CC, depoimentos que se alternam, botões magnéticos.

## Configurar (topo de `assets/js/main.js`)
- `GC_WHATSAPP`: **5561000000000 é provisório**. Não há número público no Instagram: pedir o WhatsApp da Gabriela.
- `GC_LEAD_ENDPOINT`: vazio = só registra no console. Pode apontar para CRM/planilha.
- `privacidade.html`: trocar `[e-mail de contato]`.

## Imagens
- Do Instagram da Gabriela: retrato, reunião de briefing, visita à obra (`gabi-*.webp`), quarto revitalizado (`quarto-01..04`,
  imagens marcadas como conteúdo de IA no post), quarto da Duda (`duda-*`, capas dos reels) e Kitnet CC (`kitnet-*`, 3D e fotos do resultado).
- Unsplash (licença livre): hero (`hero.webp`), `casa-por-do-sol`, `sala-terracota`, `obra-crepusculo`, `terra-casa`, `desenho-planta`,
  `casa-noite` (rodapé) e outras de reserva (`arcos-terracota` era do popup antigo). Ideal trocar por fotos de projetos da Gabriela quando houver.
- Não existe arquivo de logo: a marca foi recriada em texto (Cormorant Garamond + "ARQUITETURA" espaçado), como nas artes. Pedir o arquivo oficial.

## Texto inferido (confirmar com a cliente)
- **Depoimentos são ilustrativos** (há um aviso na própria seção). Substituir por depoimentos reais.
- Descrição dos serviços e o que cada um entrega; etapas do processo; "1:1 · conversa direto com a arquiteta".
- Legendas dos projetos ("Asa Norte" veio da localização do post do quarto revitalizado).
- Opções do formulário (tipos de imóvel, ambientes, fases).
