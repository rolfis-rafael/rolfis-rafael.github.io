/* ╔══════════════════════════════════════════════════════════════════════╗
   ║  dados.js · TUDO O QUE VOCÊ EDITA NO PORTFÓLIO FICA AQUI             ║
   ║                                                                      ║
   ║  O index.html só desenha o que está neste arquivo. Para mexer no     ║
   ║  conteúdo você não precisa abrir o index.html.                       ║
   ║                                                                      ║
   ║  ÍNDICE (Ctrl+F e procure o nome entre colchetes)                    ║
   ║   [TEMA]      tema que o site abre (claro, escuro ou do aparelho)    ║
   ║   [CONTATOS]  links de WhatsApp, e-mail, GitHub, LinkedIn…           ║
   ║   [LINHAS]    as 3 linhas do menu e quais canais ficam em cada uma   ║
   ║   [CANAIS]    cada quadrado do menu e o texto que abre ao clicar     ║
   ║   [SKILLS]    grupos de habilidades                                  ║
   ║   [CURRICULO] texto do canal Currículo                               ║
   ║   [MATHUNI]   porcentagem da barra do MathUni                        ║
   ║                                                                      ║
   ║  ➕ COMO ADICIONAR UM PROJETO NOVO (2 passos)                        ║
   ║   1) Em [CANAIS], copie um bloco de projeto (ex.: "mario") e cole    ║
   ║      logo abaixo. Troque o id (a palavra antes dos dois pontos),     ║
   ║      o título, o texto, as tags e o botão.                           ║
   ║   2) Em [LINHAS], na linha "Meus projetos", escreva o mesmo id na    ║
   ║      lista "canais". Pronto: o quadrado aparece no menu.             ║
   ║                                                                      ║
   ║  Fotos ficam na pasta img/ (ex.: "img/meu-projeto.jpg").             ║
   ╚══════════════════════════════════════════════════════════════════════╝ */


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [TEMA] — "claro", "escuro" ou "auto" (segue o aparelho) ┃
   ┃ É só o tema da primeira visita: depois o site lembra o botão    ┃
   ┃ de sol/lua que a pessoa escolheu.                               ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const TEMA_PADRAO = "claro";


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [CONTATOS] — links usados no site inteiro              ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const CONTATOS = {
  whatsapp:  "https://wa.me/5519992844331?text=Ol%C3%A1%20Rafael!%20Vi%20seu%20portf%C3%B3lio.",
  email:     "rolfis19@gmail.com",
  github:    "https://github.com/rolfis-rafael",
  linkedin:  "https://www.linkedin.com/in/rafael-simao-carneiro",
  instagram: "https://www.instagram.com/rafaelsimao25",
  duo:       "https://www.instagram.com/duo_gemeos"
};


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [LINHAS] — as linhas do menu                           ┃
   ┃  titulo / sub → cabeçalho da linha                              ┃
   ┃  canais       → ids (de CANAIS) na ordem em que aparecem        ┃
   ┃  colunas: 3   → (opcional) deixa a linha mais estreita, com 3   ┃
   ┃                 quadrados grandes (usada em "Fale comigo")      ┃
   ┃ Cada linha comporta 5 quadrados; se passar disso, o sexto vai   ┃
   ┃ para uma segunda fileira e a página passa a rolar.              ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const LINHAS = [
  { titulo: "Quem sou eu",
    sub:    "Minha história, currículo e habilidades",
    canais: ["sobre", "formacao", "skills", "curriculo", "audiovisual"] },

  { titulo: "Meus projetos",
    sub:    "Jogos e sites que eu criei",
    canais: ["mathuni", "cyberriot", "mathfund", "school", "cifradog", "mario"] },

  { titulo: "Fale comigo",
    sub:    "Escolha por onde conversar",
    colunas: 3,
    canais: ["whatsapp", "linkedin", "github"] }
];


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [SKILLS] — grupos de habilidades                       ┃
   ┃ "onde" diz onde você usou (evita ficar genérico)                ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const SKILLS = [
  { nome: "Web",          onde: "MathUni, MathFund e Cifra-Dog",                 itens: ["JavaScript","PHP","MySQL","HTML","CSS","Responsivo"] },
  { nome: "Jogos",        onde: "Cyber Riot e MathUni",                         itens: ["Blender","Game design","GDScript","Godot","Canvas 2D","Sprites","Controles touch","Otimização"] },
  { nome: "Programação",  onde: "Trabalhos da faculdade e ferramentas próprias", itens: ["Java","Python","C","Estruturas de dados","POO / SOLID"] },
  { nome: "Ferramentas",  onde: "Do código local até o site no ar",              itens: ["Git & GitHub","XAMPP","Hospedagem web","Netlify"] },
  { nome: "Áudio",        onde: "Produção musical e trilhas dos jogos",          itens: ["Reaper","Mixagem","Produção musical","Voz e violão"] },
  { nome: "Visual",       onde: "+6 anos editando vídeo e foto",                 itens: ["Edição de vídeo","Edição de foto","Web design","Anúncios em vídeo"] }
];


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [CURRICULO] — o canal Currículo é montado com isto     ┃
   ┃  pdf → se você colocar o PDF do currículo na pasta do site e    ┃
   ┃        escrever o nome aqui (ex.: "curriculo.pdf"), o botão     ┃
   ┃        do canal vira "Baixar PDF". Vazio = botão do LinkedIn.   ┃
   ┃  Cada seção pode ser apagada ou ganhar itens novos: é só copiar ┃
   ┃  uma linha { titulo, detalhe } e colar.                         ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const CURRICULO = {
  pdf: "",
  resumo: "Estudante de Ciência da Computação e técnico em Informática para Internet. Crio jogos educativos, sites e apps do zero e cuido do projeto inteiro, do visual ao código e à publicação.",
  formacao: [
    { titulo: "Bacharelado em Ciência da Computação", detalhe: "Em andamento" },
    { titulo: "Técnico em Informática para Internet", detalhe: "Concluído" }          // ✏️ EDITE: escola e ano, se quiser
  ],
  experiencia: [
    { titulo: "Desenvolvedor de jogos e sites",        detalhe: "Projetos próprios: MathUni, Cyber Riot, MathFund, MathFund School e Cifra-Dog" },
    { titulo: "Edição de vídeo e foto",                detalhe: "+6 anos, em projetos pessoais e corporativos" },
    { titulo: "Produção musical",                      detalhe: "Mixagem e produção no Reaper, além das trilhas dos jogos" }
  ],
  projetos: [
    { titulo: "MathUni",          detalhe: "Jogo de matemática para o ensino médio (em desenvolvimento)" },
    { titulo: "Cyber Riot",       detalhe: "Jogo 3D de skate, combate e parkour com estética da era PS2 (em desenvolvimento)" },
    { titulo: "Cifra-Dog",        detalhe: "App de cifras e repertórios para quem toca ao vivo" },
    { titulo: "MathFund School",  detalhe: "Versão do MathFund para escolas, com conquistas" },
    { titulo: "Mario & DK Jr.",   detalhe: "Minigame em Java feito na faculdade (Estrutura de Dados)" }
  ],
  tecnologias: ["JavaScript","PHP","Java","Python","C","HTML","CSS","MySQL","Git & GitHub"]
};


/* ✏️ EDITE [MATHUNI] — porcentagem da barra (0–100) */
const MATHUNI_PROGRESSO = 97;


/* ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
   ┃ ✏️ EDITE [CANAIS] — cada quadrado do menu e o que abre nele     ┃
   ┃                                                                 ┃
   ┃  O QUADRADO DO MENU  →  arte: { tipo: "…", … }                  ┃
   ┃    tipo "foto"         img · rotulo · anim("respira"|"passeio") ┃
   ┃                        selo("EM BREVE") · logo (img por cima)   ┃
   ┃    tipo "dispositivos" pc · celular · rotulo   (print PC + cel) ┃
   ┃    tipo "texto"        t1 · t2 · num · brilho:true  (branco)    ┃
   ┃    tipo "gravado"      t1 · t2                      (cinza)     ┃
   ┃    tipo "rede"         icone("whats"|"linkedin"|"github"|       ┃
   ┃                        "insta"|"email") · nome                  ┃
   ┃                                                                 ┃
   ┃  O QUE ABRE AO CLICAR                                           ┃
   ┃    selo   → etiqueta laranja em cima do título                  ┃
   ┃    titulo → nome grande                                         ┃
   ┃    texto  → descrição (pode usar <p>, <b>…)                     ┃
   ┃    tags   → tecnologias / destaques                             ┃
   ┃    galeria → capturas com caminho (img) e descrição (alt)       ┃
   ┃    botao  → { texto, link }  abre um site                       ┃
   ┃             { texto, canal } pula para outro canal              ┃
   ┃             { texto, desativado:true } botão apagado ("em breve")┃
   ┃                                                                 ┃
   ┃  Um canal que não estiver em [LINHAS] simplesmente não aparece  ┃
   ┃  (o "duo" e o "instagram" abaixo estão guardados assim).        ┃
   ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ */
const CANAIS = {

  /* ───── LINHA 1 · QUEM SOU EU ───── */
  sobre: {
    arte:   { tipo: "foto", img: "img/rafael.jpg", rotulo: "Sobre mim", anim: "respira" },
    selo:   "Quem sou eu",
    titulo: "Rafael Simão Carneiro",
    texto: `<p><b>Sou criativo e gosto de criar as coisas do zero.</b></p>
            <p>Estudo Ciência da Computação e sou técnico em Informática para Internet. Pego uma ideia e transformo em jogo educativo, site ou app,
            e toco o projeto inteiro sozinho, do visual e do código até o celular e a publicação.</p>
            <p>A criatividade não fica só no código: há mais de 6 anos eu edito vídeo e foto, e também produzo música e áudio.
            Com os jogos, quero fazer o aluno gostar de estudar.</p>`,
    tags:  ["Criativo", "Cria do zero", "Front, back e mobile", "Foco no aluno"],
    botao: { texto: "Ver meus projetos", canal: "mathuni" }
  },

  formacao: {
    arte:   { tipo: "gravado", t1: "Formação", t2: "INFORMÁTICA" },
    selo:   "Formação",
    titulo: "Formação",
    texto: `<p>Técnico em Informática para Internet.</p>
            <p>Na faculdade, estudo sistemas operacionais, algoritmos, estruturas de dados e orientação a objetos, com trabalhos em Java, C e Python.</p>`, // ✏️ EDITE: curso/instituição, se quiser
    tags:  ["Java", "C", "Python", "Algoritmos", "POO / SOLID"],
    botao: { texto: "Ver o Mario & DK Jr.", canal: "mario" }
  },

  skills: {
    arte:   { tipo: "texto", t1: "Skills", t2: "habilidades", brilho: true },
    selo:   "Inventário",
    titulo: "Skills",
    texto:  "",            // montado sozinho a partir de [SKILLS]
    tags:   [],
    botao: { texto: "Ver meus projetos", canal: "mathuni" }
  },

  curriculo: {
    arte:   { tipo: "gravado", t1: "Currículo", t2: "RESUMO" },
    selo:   "Currículo",
    titulo: "Currículo",
    texto:  "",            // montado sozinho a partir de [CURRICULO]
    tags:   [],
    botao:  CURRICULO.pdf ? { texto: "Baixar PDF", link: CURRICULO.pdf }
                          : { texto: "Ver no LinkedIn", link: CONTATOS.linkedin }
  },

  audiovisual: {
    arte:   { tipo: "texto", t1: "Audiovisual", t2: "vídeo &amp; foto" },
    selo:   "Visual",
    titulo: "Audiovisual",
    texto: `<p>Mais de 6 anos editando fotos e vídeos, criando conteúdo para projetos pessoais e corporativos.</p>`,
    tags:  ["Edição de vídeo", "Edição de foto", "Web design"],
    botao: { texto: "Ver skills", canal: "skills" }
  },

  /* guardado: para voltar ao menu, ponha "duo" na lista de uma linha em [LINHAS] */
  duo: {
    arte:   { tipo: "gravado", t1: "Duo<br>Gêmeos", t2: "MÚSICA" },
    selo:   "Música",
    titulo: "Duo Gêmeos",
    texto: `<p>Fora do código, eu faço música: tenho uma dupla musical com o meu irmão gêmeo. Acompanhe no Instagram.</p>`,
    tags:  ["Música", "Dupla"],
    botao: { texto: "Abrir Instagram", link: CONTATOS.duo }
  },


  /* ───── LINHA 2 · MEUS PROJETOS ───── */
  mathuni: {
    arte:   { tipo: "foto", img: "img/mathuni.jpg", rotulo: "MathUni", selo: "EM BREVE", anim: "passeio" },
    selo:   "Em breve · em desenvolvimento",
    titulo: "MathUni",
    texto: `<p>Meu maior projeto. Um jogo de navegador em que o aluno explora a Ilha do Farol, enfrenta chefes do folclore brasileiro
            (Cuca, Saci, Iara, Mula…) e pratica matemática do ensino médio em minigames, sem a matéria "na cara".</p>
            <p>Tem dificuldade adaptativa, missões, inventário, controles pensados para o polegar no celular e guia para professores alinhado à BNCC.</p>
            <p>Futuramente, o MathUni também será apresentado em escolas de ensino médio.</p>`,
    tags:  ["PHP", "JavaScript", "Canvas", "Mobile-first", "Game design"],
    progresso: MATHUNI_PROGRESSO,
    botao: { texto: "Em breve", desativado: true }   // ✏️ EDITE: quando lançar → { texto:"Jogar agora", link:"https://mathuni.com" }
  },

  cyberriot: {
    arte:   { tipo: "foto", img: "img/cyber-riot-banner.webp", ajuste: "conter", rotulo: "CYbEr_RiOt" },
    selo:   "Jogo 3D independente · em desenvolvimento",
    titulo: "CYbEr_RiOt",
    texto: `<p>Cyber Riot é um jogo de ação em 3D que mistura <b>skate, combate e parkour</b>. Você joga como Riot, uma skatista que emenda manobras e saltos para atravessar rampas, corrimãos e obstáculos e encara inimigos em fases urbanas inspiradas na era do PlayStation 2.</p>
            <p>No projeto, trabalho na programação das mecânicas em Godot e na direção artística. Uso Blender para a modelagem e a animação low-poly e levo a estética Webcore e Y2K para os personagens, cenários e interface.</p>`,
    tags:  ["Godot", "GDScript", "Blender", "Modelagem low-poly", "Animação 3D", "Game design", "Level design", "Direção artística"],
    progresso: 17,
    galeria: [
      { img: "img/cyber-riot-cidade.webp", alt: "Vista da Pista do Anúncio com o viaduto e os prédios altos ao fundo" },
      { img: "img/cyber-riot-skate.webp", alt: "Riot com o skate ao lado dos corrimãos e rampas da pista" },
      { img: "img/cyber-riot-personagens.webp", alt: "Riot e Trombadinha na pista de testes, cercada pelos prédios da cidade" }
    ],
    botao: { texto: "Abrir pôster", link: "img/cyber-riot-banner.webp" }
  },

  mathfund: {
    arte:   { tipo: "foto", img: "img/mathfund.jpg", rotulo: "MathFund" },
    selo:   "Primeira versão",
    titulo: "MathFund",
    texto: `<p>Onde tudo começou: o primeiro jogo de matemática no navegador, com unidades de fases numeradas, a raposa como mascote e cenário de praia.</p>
            <p>Foi a base que evoluiu para o MathFund School e depois para o MathUni.</p>`,
    tags:  ["PHP", "JavaScript", "HTML/CSS"],
    botao: { texto: "Abrir site", link: "https://mathfund.rf.gd" }
  },

  school: {
    arte:   { tipo: "foto", img: "img/mathfund-school.webp", logo: "img/mathfund-school-logo.webp", rotulo: "MathFund School" },
    selo:   "MathFund 1.5 · para escolas",
    titulo: "MathFund School",
    texto: `<p>Evolução do MathFund pensada para a escola: sistema de conquistas, notas, troféus e ranking, com interface renovada.</p>
            <p>São 50 fases em 5 unidades, 99 questões e chefes nas fases 5 e 10. Roda no XAMPP, com MySQL opcional.</p>`,
    tags:  ["PHP", "MySQL", "JavaScript", "CSS"],
    botao: { texto: "Repositório", link: "https://github.com/rolfis-rafael/MATHFUND-School" }
  },

  cifradog: {
    arte:   { tipo: "dispositivos", pc: "img/cifradog-pc.jpg", celular: "img/cifradog-celular.jpg", rotulo: "Cifra-Dog" },
    selo:   "App · celular e computador",
    titulo: "Cifra-Dog",
    texto: `<p>App de cifras e repertórios para quem toca ao vivo, com visual de pub e navegação parecida com a do Spotify.
            Roda no navegador, funciona sem internet e dá para instalar tanto no celular quanto no computador.</p>
            <p>Transpõe o tom, rola a cifra por BPM, aceita pedal MIDI e guarda tudo no próprio aparelho, sem servidor nem conta.
            Eu uso nos meus shows, com o celular em pé no palco.</p>`,
    tags:  ["JavaScript", "PWA", "IndexedDB", "Web MIDI", "Mobile-first"],
    botao: { texto: "Repositório", link: "https://github.com/rolfis-rafael/Cifra-Dog" }
  },

  mario: {
    arte:   { tipo: "gravado", t1: "Mario &amp;<br>DK Jr.", t2: "ESTRUTURA DE DADOS" },
    selo:   "Faculdade · Estrutura de Dados",
    titulo: "Mario & DK Jr.",
    texto: `<p>Minigame inspirado em Super Mario Bros e DK Jr., feito para o trabalho de Estrutura de Dados sobre pilha de execução,
            usando a engine JSGE do professor David Buzatto.</p>`,
    tags:  ["Java", "Pilha de execução", "JSGE"],
    botao: { texto: "Repositório", link: "https://github.com/rolfis-rafael/Mario-e-DK-Jr.-JOGO-ESTRUTURA-DE-DADOS-" }
  },

  /* ➕ MODELO PARA UM PROJETO NOVO — copie, cole acima desta linha e tire as barras:
  meuprojeto: {
    arte:   { tipo: "foto", img: "img/meuprojeto.jpg", rotulo: "Meu Projeto" },
    selo:   "Etiqueta curta",
    titulo: "Meu Projeto",
    texto: `<p>O que é, para quem é e o que tem de legal.</p>`,
    tags:  ["Tecnologia 1", "Tecnologia 2"],
    botao: { texto: "Abrir site", link: "https://..." }
  },
  */


  /* ───── LINHA 3 · FALE COMIGO ───── */
  whatsapp: {
    arte:   { tipo: "rede", icone: "whats", nome: "WhatsApp" },
    selo:   "Contato · o mais rápido",
    titulo: "WhatsApp",
    texto: `<p>Mensagem direta: o jeito mais rápido de falar comigo.</p>
            <p>Aberto a estágio, freelas de sites e parcerias em jogos educativos ou música.</p>`, // ✏️ EDITE: o que você procura
    tags:  [],
    botao: { texto: "Abrir WhatsApp", link: CONTATOS.whatsapp }
  },

  linkedin: {
    arte:   { tipo: "rede", icone: "linkedin", nome: "LinkedIn" },
    selo:   "Rede profissional",
    titulo: "LinkedIn",
    texto: `<p>Meu currículo e minhas experiências. Bora conectar!</p>`,
    tags:  [],
    botao: { texto: "Abrir LinkedIn", link: CONTATOS.linkedin }
  },

  github: {
    arte:   { tipo: "rede", icone: "github", nome: "GitHub" },
    selo:   "Código",
    titulo: "GitHub",
    texto: `<p>Onde fica o código dos meus projetos:</p>
            <ul class="lista-links">
              <li><a href="https://github.com/rolfis-rafael/MATHFUND-School" target="_blank" rel="noopener">MATHFUND-School <span>↗</span></a></li>
              <li><a href="https://github.com/rolfis-rafael/Cifra-Dog" target="_blank" rel="noopener">Cifra-Dog <span>↗</span></a></li>
              <li><a href="https://github.com/rolfis-rafael/Mario-e-DK-Jr.-JOGO-ESTRUTURA-DE-DADOS-" target="_blank" rel="noopener">Mario e DK Jr. <span>↗</span></a></li>
            </ul>`,
    tags:  [],
    botao: { texto: "Abrir GitHub", link: CONTATOS.github }
  },

  /* guardado: para voltar ao menu, ponha "email" ou "instagram" na lista de uma linha em [LINHAS] */
  email: {
    arte:   { tipo: "rede", icone: "email", nome: "E-mail" },
    selo:   "Contato · formal",
    titulo: "E-mail",
    texto: `<p>Para propostas e assuntos mais formais.</p><p class="email-grande">${CONTATOS.email}</p>`,
    tags:  [],
    botao: { texto: "Enviar e-mail", link: "mailto:" + CONTATOS.email }
  },

  instagram: {
    arte:   { tipo: "rede", icone: "insta", nome: "Instagram" },
    selo:   "Perfil pessoal",
    titulo: "Instagram",
    texto: `<p>Meu perfil pessoal, com bastidores e música.</p>`,
    tags:  [],
    botao: { texto: "Abrir Instagram", link: CONTATOS.instagram }
  }
};
