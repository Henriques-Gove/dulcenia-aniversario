/* ============================================================
   DULCÉNIA · CONTEÚDO EDITÁVEL
   ------------------------------------------------------------
   Tudo o que está neste ficheiro é texto que podes mudar.
   Não precisas de mexer no script.js para personalizar o site.
   ============================================================ */

window.DULCENIA_CONTENT = {
  name: "Dulcénia",
  author: "Erick",
  date: "3 de dezembro de 2026",

  /* ---------- Bilhete de abertura ---------- */
  intro: {
    text:
      "Há pessoas que passam por nós e pessoas que ficam. Tu és das que ficam — " +
      "e hoje quero que sintas, em cada detalhe desta página, o quanto a tua vida " +
      "é motivo de alegria. Não é só mais um aniversário: é a minha forma de te " +
      "dizer obrigado por existires.",
    sign: "— Erick"
  },

  /* ---------- Linha do tempo ---------- */
  timeline: [
    {
      when: "O começo",
      title: "O dia em que te conheci",
      text:
        "Havia gente por todo o lado, mas foi a tua forma de estar que ficou. " +
        "Simples, verdadeira, sem precisar de fazer barulho."
    },
    {
      when: "As conversas",
      title: "Aquelas que começam por nada",
      text:
        "E acabam com o tempo a fugir. Onde se fala de tudo e, no fundo, " +
        "se fala do que importa."
    },
    {
      when: "A fé",
      title: "A fé que nos une",
      text:
        "Entre cânticos e silêncios, aprendemos que há coisas maiores do que nós. " +
        "E que caminhar acompanhado faz toda a diferença."
    },
    {
      when: "Os risos",
      title: "Rir até doer a barriga",
      text:
        "Os momentos em que nada era assim tão sério. A leveza de estar contigo " +
        "é um dos melhores presentes que a vida dá."
    },
    {
      when: "Hoje",
      title: "E agora, este dia",
      text:
        "Mais um ano de vida, mais uma página. Que este seja o ano em que acredites " +
        "em ti tanto quanto os outros acreditam."
    }
  ],

  /* ---------- Fotografias ----------
     Se o Supabase tiver fotos em `media` (kind = photo), essas ganham.
     Estas servem de demonstração até lá. Substitui por assets/foto-real.jpg. */
  photos: [
    { src: "assets/foto-1.svg", caption: "Um dia que ficou" },
    { src: "assets/foto-2.svg", caption: "Luz de domingo" },
    { src: "assets/foto-3.svg", caption: "Rir até doer" },
    { src: "assets/foto-4.svg", caption: "Paz" },
    { src: "assets/foto-5.svg", caption: "Juntos" },
    { src: "assets/foto-6.svg", caption: "Sempre" }
  ],

  /* Fotografias novas das amigas. Aparecem no fim da galeria. */
  photosExtra: [
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/02Pa.jpg",
      caption: "Com a Paula"
    },
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/03Pa.jpg",
      caption: "Momentos com a Paula"
    },
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/01Cd.jpg",
      caption: "Com a Candy"
    },
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/02Cd.jpg",
      caption: "Momentos com a Candy"
    },
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/03Cd.jpg",
      caption: "Com a Candy"
    },
    {
      src: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/fotos/04Cd.jpg",
      caption: "Momentos com a Candy"
    }
  ],

  /* ---------- Cartas de demonstração ----------
     Se o Supabase tiver cartas em `letters`, essas aparecem primeiro.
     As cartas locais que ainda não existirem na base também entram. */
  letters: [
    {
      title: "Para a Dulcénia",
      author: "Erick",
      body:
        "Dulcénia,\n\n" +
        "Escrevo-te isto para que fique registado: és uma das pessoas mais bonitas " +
        "que a vida me deu a conhecer. Não pela aparência, mas por aquilo que carregas " +
        "por dentro — a forma como tratas os outros, a tua fé, a tua alegria discreta.\n\n" +
        "Que este novo ano te devolva em dobro tudo o que dás. E que nunca te falte " +
        "motivo para sorrir.\n\n" +
        "Com carinho,\nErick"
    },
    {
      title: "Carta da Larissa",
      author: "Larissa",
      image: "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/cartas/Carta%20da%20Larissa.jpg",
      body: ""
    }
  ],

  /* ---------- Versículos ---------- */
  verses: [
    {
      text: "Eu te louvo porque me fizeste de modo assombroso e maravilhoso.",
      ref: "Salmos 139:14"
    },
    {
      text:
        "Porque eu bem sei os planos que tenho para vós, diz o Senhor: planos de paz " +
        "e não de mal, para vos dar um futuro e uma esperança.",
      ref: "Jeremias 29:11"
    },
    {
      text:
        "Não estejais ansiosos por coisa alguma; antes, em tudo, pela oração e súplica, " +
        "com ação de graças, sejam os vossos pedidos conhecidos diante de Deus.",
      ref: "Filipenses 4:6"
    },
    {
      text:
        "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.",
      ref: "Provérbios 3:5"
    },
    {
      text:
        "O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti " +
        "e tenha misericórdia de ti.",
      ref: "Números 6:24-25"
    },
    {
      text:
        "Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; " +
        "eu te fortaleço, e te ajudo.",
      ref: "Isaías 41:10"
    }
  ],

  /* ---------- Quiz bíblico ----------
     answer = índice da opção correta (começa em 0). */
  quiz: {
    questions: [
      {
        q: "Quem construiu a arca para se salvar do dilúvio?",
        options: ["Moisés", "Noé", "Abraão", "Davi"],
        answer: 1,
        note: "Noé obedeceu a Deus e construiu a arca (Génesis 6)."
      },
      {
        q: "Quantos discípulos escolheu Jesus?",
        options: ["Sete", "Dez", "Doze", "Quarenta"],
        answer: 2,
        note: "Jesus chamou doze apóstolos para andarem com Ele."
      },
      {
        q: "Qual é o primeiro livro da Bíblia?",
        options: ["Génesis", "Êxodo", "Salmos", "Mateus"],
        answer: 0,
        note: "Génesis começa com a criação do mundo."
      },
      {
        q: "Quem venceu o gigante Golias com uma funda e uma pedra?",
        options: ["Sansão", "Saul", "Davi", "Josué"],
        answer: 2,
        note: "Davi confiou em Deus, não na força das armas (1 Samuel 17)."
      },
      {
        q: "Quantos dias e noites choveu sobre a terra no dilúvio?",
        options: ["Sete", "Quarenta", "Cem", "Doze"],
        answer: 1,
        note: "Choveu durante quarenta dias e quarenta noites."
      },
      {
        q: "Quem foi lançado na cova dos leões e saiu ileso?",
        options: ["Daniel", "Elias", "Jonas", "Pedro"],
        answer: 0,
        note: "Daniel orava a Deus todos os dias e foi protegido (Daniel 6)."
      },
      {
        q: "Segundo Jesus, qual é o maior mandamento?",
        options: [
          "Não roubar",
          "Amar a Deus sobre todas as coisas",
          "Guardar o sábado",
          "Honrar os pais"
        ],
        answer: 1,
        note: "Amar a Deus de todo o coração e ao próximo como a nós mesmos (Mateus 22)."
      }
    ],
    result: {
      win: "Parabéns pela vitória! Acertaste tudo — a Palavra está mesmo guardada no teu coração. ✦",
      great: "Parabéns pela vitória! Acertaste tudo — a Palavra está mesmo guardada no teu coração. ✦",
      good: "Impressionante! Estiveste muito perto. Continua a ler e a descobrir — há sempre mais para aprender. ✨",
      low: "Perdeu desta vez, mas o importante é nunca deixar de procurar. Volta a tentar. 🤍"
    }
  },

  /* ---------- Árvore dos desejos ----------
     color = cor da folha e do fundo da mensagem (suave, para o texto ler bem).
     ink   = cor do texto por cima dessa cor. */
  wishes: [
    {
      title: "Mãe",
      color: "#FAD1DC", ink: "#6E1F33",
      text: "Minha filha, que Deus te cubra com a Sua paz todos os dias. ❤️ " +
        "Obrigada por seres essa mulher forte, sensível e cheia de luz. " +
        "Que este novo ano te devolva em dobro o carinho que dás, e que nunca te falte " +
        "saúde, amor e motivos para sorrir. A mãe está sempre aqui."
    },
    {
      title: "Pai",
      color: "#CBE6FB", ink: "#123E5C",
      text: "Filha, tenho orgulho na mulher que te tornaste. 🤍 " +
        "Que caminhes sempre de cabeça erguida, com fé e coragem, e que saibas que tens " +
        "em mim um porto seguro. Que este ano te traga realizações e muita alegria. " +
        "Um beijo do pai."
    },
    {
      title: "Amiga Larissa",
      color: "#EAD3F7", ink: "#4C2066",
      text: "Dulcénia, minha amiga, que sorte a minha ter-te na vida. ✨ " +
        "Obrigada por cada conversa, cada riso e cada palavra nos dias difíceis. " +
        "Que este novo ano te encha de coisas boas e que continuemos a celebrar juntas " +
        "muitos e muitos anos."
    },
    {
      title: "Amiga Paula",
      color: "#FBD9C2", ink: "#6B3218",
      text: "Minha amiga, que este ano seja tão bonito como o teu coração. 💛 " +
        "Que nunca te falte alegria, saúde e pessoas que te amem bem. " +
        "Obrigada por seres essa presença leve e verdadeira. Estou aqui para ti, sempre."
    },
    {
      title: "Amiga Lourena",
      color: "#C7F0F1", ink: "#10474A",
      text: "Dulcénia, que Deus continue a guiar os teus passos como tem feito até aqui. 🕊️ " +
        "Que a tua fé seja a tua força e que nunca te falte esperança. " +
        "Desejo-te um ano de paz, vitórias e surpresas boas. Conta comigo."
    },
    {
      title: "Amiga Michelle",
      color: "#FBEFB6", ink: "#5A4708",
      text: "Para ti, minha amiga, que mereces o mundo inteiro. 🌻 " +
        "Que este novo ano te traga leveza, amor e coragem para seres cada vez mais feliz. " +
        "Obrigada por existires e por tornares tudo mais bonito. " +
        "Que nunca te faltem motivos para rir."
    },
    {
      title: "Amiga Candy",
      color: "#F7C9E4", ink: "#6A1F52",
      text: "Dulcénia, que este ano te abrace com tudo o que há de bom. 💖 " +
        "Que realizes os teus sonhos, que sejas muito feliz e que nunca te esqueças " +
        "do quanto és especial. Estou aqui para celebrar contigo, hoje e sempre."
    },
    {
      title: "Saúde",
      color: "#B9F0D8", ink: "#0E4632",
      text: "Que o teu corpo tenha força e o teu descanso seja verdadeiro. 🌿 " +
        "Que acordes com energia para os dias bonitos e com serenidade para os difíceis, " +
        "e que nunca te falte saúde para viver tudo o que sonhas."
    },
    {
      title: "Paz",
      color: "#DCEBF7", ink: "#1F3D4F",
      text: "Que encontres calma mesmo quando tudo à tua volta pede pressa. 🕊️ " +
        "Que a tua mente descanse, o teu coração abrande e que a paz de Deus, " +
        "essa que ultrapassa o entendimento, guarde os teus dias."
    },
    {
      title: "Fé",
      color: "#DCD4F7", ink: "#3A2A6B",
      text: "Que nunca te falte esperança para acreditar no que ainda não vês. ✨ " +
        "Que a tua fé seja maior do que os medos e que, em cada passo incerto, " +
        "sintas que não caminhas sozinha."
    },
    {
      title: "Gratidão",
      color: "#DCEBC4", ink: "#3A4C18",
      text: "Que consigas ver, todos os dias, o quanto já tens. 🌻 " +
        "Que o teu coração reconheça as coisas boas, mesmo as pequenas, " +
        "e que a gratidão te encha de uma alegria tranquila."
    },
    {
      title: "Luz",
      color: "#FBE7B0", ink: "#5E4506",
      text: "Que sejas luz para quem caminha ao teu lado — como já és para tantos. ☀️ " +
        "Que a tua bondade ilumine sem fazer barulho e que o mundo " +
        "se torne um pouco mais bonito só por tu passares por ele."
    }
  ],

  /* ---------- Finale ---------- */
  finale: {
    title: "Que todos os teus sonhos se realizem.",
    text:
      "Obrigado por seres luz, Dulcénia. Que este ano seja gentil contigo " +
      "e que nunca te falte quem te celebre.",
    /* Coloca aqui o URL do áudio (Supabase Storage ou site_settings.voice_message).
       Deixa vazio para esconder o leitor. */
    voiceUrl: ""
  },

  /* ---------- Música de fundo ----------
     Põe aqui os links das músicas. Cada link entre aspas e separado por vírgula.
     O site toca-as por ordem aleatória e vai trocando sozinho quando uma acaba.

     Exemplo:
       playlist: [
         "https://.../audio/Raridade.mp3",
         "https://.../audio/outra-musica.mp3"
       ],
  */
  music: {
    playlist: [
      "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/audio/Ada_Ehi_-_Congratulations_ft_Buchi___The_Official_Video(128k).mp3",
      "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/audio/CeCe%20Winans%20%20Goodness%20Of%20God%20(Official%20Audio).mp3",
      "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/audio/FAVOR%20DE%20DEUS%20-%20Emylie%20Rodrigues%20(Ao%20Vivo).mp3",
      "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/audio/Infinitamente%20Mais.mp3",
      "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/audio/Raridade.mp3"
    ],
    /* Música única (usada só se a lista acima estiver vazia). */
    url: "",
    title: ""
  }
};
