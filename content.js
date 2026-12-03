/* ============================================================
   DULCÉNIA · CONTEÚDO EDITÁVEL
   ------------------------------------------------------------
   Tudo o que está neste ficheiro é texto que podes mudar.
   Não precisas de mexer no script.js para personalizar o site.

   Nota: o nome de quem organizou o site aparece apenas na
   mensagem reservada. Aqui usamos sempre "Administrador".
   ============================================================ */

const MEDIA = "https://uneeyjvzyyvyqnxzwgka.supabase.co/storage/v1/object/public/dulcenia-media/";

const foto = (ficheiro, legenda, extra = {}) => ({
  src: MEDIA + ficheiro,
  caption: legenda,
  ...extra
});

const video = (ficheiro, miniatura, titulo, autor, extra = {}) => ({
  url: MEDIA + "videos/" + ficheiro,
  poster: miniatura.startsWith("fotos/") || miniatura.startsWith("videos/")
    ? MEDIA + miniatura
    : MEDIA + "videos/" + miniatura,
  title: titulo,
  author: autor,
  ...extra
});

window.DULCENIA_CONTENT = {
  name: "Dulcénia",
  author: "Administrador",
  date: "3 de dezembro de 2026",

  /* ---------- Bilhete de abertura ---------- */
  intro: {
    text:
      "Antes de te conhecermos, ninguém imaginava o quanto uma pessoa podia caber " +
      "num coração. Depois vieste tu — a que ora por nós, a que ri até doer a barriga, " +
      "a que aparece quando o mundo pesa. Esta página não é sobre um dia. " +
      "É sobre ti, contada por quem teve a sorte de caminhar ao teu lado.",
    sign: "— As tuas amigas"
  },

  /* ---------- Linha do tempo (na voz das amigas) ---------- */
  timeline: [
    {
      when: "O começo",
      title: "Quando te conhecemos",
      text:
        "Ninguém imagina que um simples encontro vai mudar tanta coisa. " +
        "Chegaste sem fazer barulho, com essa forma simples de estar, e ficaste. " +
        "Aos poucos, sem dar por isso, passaste de conhecida a presença certa."
    },
    {
      when: "As conversas",
      title: "As conversas que viram casa",
      text:
        "Começam por nada e acabam com o tempo a fugir. Falamos de tudo e, no fundo, " +
        "falamos do que importa. Contigo, até o silêncio é um lugar seguro."
    },
    {
      when: "A fé",
      title: "A fé que nos segura",
      text:
        "Entre cânticos e orações, aprendemos que há coisas maiores do que nós. " +
        "Tu lembras-nos de olhar para o céu quando os pés pesam. " +
        "E caminhar contigo faz toda a diferença."
    },
    {
      when: "Os risos",
      title: "Os risos que curam",
      text:
        "Aqueles em que nada era assim tão sério. A tua alegria é contagiosa, " +
        "e a leveza de estar contigo é um dos melhores presentes que a vida nos dá."
    },
    {
      when: "A presença",
      title: "Aquela que aparece",
      text:
        "Nos dias bons, nas notícias difíceis, nas vitórias pequenas: tu apareces. " +
        "Não precisas de palavras grandes — basta estares. " +
        "E isso, para nós, vale mais do que o mundo inteiro."
    },
    {
      when: "Hoje",
      title: "E agora, este dia",
      text:
        "Hoje não celebramos apenas mais um ano. Celebramos a tua vida — " +
        "a mulher que ora, que cuida, que ri e que nunca deixa de acreditar. " +
        "Que este novo ciclo te devolva em dobro tudo o que dás, que os teus sonhos " +
        "encontrem espaço para crescer e que nunca te falte amor a rodear-te. " +
        "Parabéns, nossa querida Dulcénia. O céu também se alegra contigo hoje."
    }
  ],

  /* ---------- Galeria por secções ----------
     01–10  → Dulcénia sozinha
     11–18  → Dulcénia com as amigas
     Pa/Cd/Lr → amigas especiais
     Fm     → família
     Ficheiros Mj ou Lr podem ser ativados no campo probe. */
  photoGroups: [
    {
      id: "dulcenia",
      eyebrow: "RETRATOS",
      title: "Dulcénia",
      subtitle: "Sozinha, mas nunca só. Cada fotografia guarda um pedaço da tua luz.",
      photos: [
        foto("fotos/01.jpg", "Um sorriso que fica"),
        foto("fotos/03.jpg", "Luz de dentro"),
        foto("fotos/04.jpg", "Paz"),
        foto("fotos/05.jpg", "A tua alegria"),
        foto("fotos/06.jpg", "Serena"),
        foto("fotos/07.jpg", "Um dia bonito"),
        foto("fotos/08.jpg", "Sempre tu"),
        foto("fotos/09.jpg", "Detalhes"),
        foto("fotos/10.jpg", "Essa luz")
      ]
    },
    {
      id: "amigas",
      eyebrow: "JUNTAS",
      title: "Dulcénia e as amigas",
      subtitle: "As pessoas que escolheste para caminhar ao teu lado — e que te escolhem todos os dias.",
      photos: [
        foto("fotos/11.jpg", "Com as amigas"),
        foto("fotos/12.jpg", "Momentos nossos"),
        foto("fotos/13.jpg", "Juntas"),
        foto("fotos/14.jpg", "Rir até doer"),
        foto("fotos/15.jpg", "Entre amigas"),
        foto("fotos/16.jpg", "Memórias"),
        foto("fotos/17.jpg", "Sempre juntas"),
        foto("fotos/18.jpg", "Companheiras"),
        foto("fotos/02Pa.jpg", "Com a Paula"),
        foto("fotos/03Pa.jpg", "Momentos com a Paula"),
        foto("fotos/01Cd.jpg", "Com a Candy"),
        foto("fotos/02Cd.jpg", "Momentos com a Candy"),
        foto("fotos/03Cd.jpg", "Com a Candy"),
        foto("fotos/04Cd.jpg", "Rir com a Candy"),
        foto("fotos/Lr01.jpg", "Com a Lourena"),
        foto("videos/Michelle.jpg", "Com a Michelle", { position: "50% 0%" })
      ],
      /* Para ativar a entrada automática de fotografias futuras, acrescenta
         aqui ficheiros que já existam no bucket. Por omissão fica vazio para
         não fazer pedidos desnecessários ao Storage. */
      probe: []
    },
    {
      id: "familia",
      eyebrow: "RAÍZES",
      title: "Dulcénia com a família",
      subtitle: "A casa onde aprendeste a amar, a crer e a nunca desistir.",
      photos: [
        foto("fotos/Fm01.jpg", "Família"),
        foto("fotos/Fm02.jpg", "Raízes"),
        foto("fotos/Fm03.jpg", "Juntos"),
        foto("fotos/Fm04.jpg", "Casa"),
        foto("fotos/Fm05.jpg", "Amor de família")
      ],
      probe: []
    }
  ],

  /* ---------- Cartas públicas ----------
     Só a carta da Larissa fica visível. A carta reservada abre com código. */
  letters: [
    {
      title: "Carta da Larissa",
      author: "Larissa",
      image: MEDIA + "cartas/Carta%20da%20Larissa.jpg",
      /* Miniatura da carta: Larissa com a Dulcénia. */
      thumb: MEDIA + "fotos/14.jpg",
      thumbPosition: "50% 30%",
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
    },
    {
      text:
        "Mas os que esperam no Senhor renovam as suas forças, sobem com asas como águias, " +
        "correm e não se cansam, caminham e não se fatigam.",
      ref: "Isaías 40:31"
    },
    {
      text:
        "Não to mandei eu? Sê forte e corajoso; não temas, nem te atemorizes, " +
        "porque o Senhor, teu Deus, está contigo por onde quer que andares.",
      ref: "Josué 1:9"
    },
    {
      text:
        "Ora, àquele que é poderoso para fazer tudo muito mais abundantemente " +
        "além daquilo que pedimos ou pensamos, segundo o poder que em nós opera.",
      ref: "Efésios 3:20"
    }
  ],

  /* ---------- Quiz bíblico ----------
     100 perguntas. Cada jogo usa 12, escolhidas ao acaso.
     answer = índice da opção correta (começa em 0). */
  quiz: {
    perGame: 12,
    questions: [
      { q: "Quem construiu a arca para se salvar do dilúvio?", options: ["Moisés", "Noé", "Abraão", "Davi"], answer: 1, note: "Noé obedeceu a Deus e construiu a arca (Génesis 6)." },
      { q: "Quantos discípulos escolheu Jesus?", options: ["Sete", "Dez", "Doze", "Quarenta"], answer: 2, note: "Jesus chamou doze apóstolos para andarem com Ele." },
      { q: "Qual é o primeiro livro da Bíblia?", options: ["Génesis", "Êxodo", "Salmos", "Mateus"], answer: 0, note: "Génesis começa com a criação do mundo." },
      { q: "Quem venceu o gigante Golias com uma funda e uma pedra?", options: ["Sansão", "Saul", "Davi", "Josué"], answer: 2, note: "Davi confiou em Deus, não na força das armas (1 Samuel 17)." },
      { q: "Quantos dias e noites choveu sobre a terra no dilúvio?", options: ["Sete", "Quarenta", "Cem", "Doze"], answer: 1, note: "Choveu durante quarenta dias e quarenta noites." },
      { q: "Quem foi lançado na cova dos leões e saiu ileso?", options: ["Daniel", "Elias", "Jonas", "Pedro"], answer: 0, note: "Daniel orava a Deus todos os dias e foi protegido (Daniel 6)." },
      { q: "Segundo Jesus, qual é o maior mandamento?", options: ["Não roubar", "Amar a Deus sobre todas as coisas", "Guardar o sábado", "Honrar os pais"], answer: 1, note: "Amar a Deus de todo o coração e ao próximo como a nós mesmos (Mateus 22)." },
      { q: "Quem recebeu as tábuas da Lei no monte Sinai?", options: ["Josué", "Moisés", "Aarão", "Elias"], answer: 1, note: "Moisés subiu ao Sinai e recebeu os Dez Mandamentos." },
      { q: "Qual mar se abriu para o povo de Israel atravessar?", options: ["Mar da Galileia", "Mar Morto", "Mar Vermelho", "Mar Mediterrâneo"], answer: 2, note: "Deus abriu o Mar Vermelho para o povo passar (Êxodo 14)." },
      { q: "Quem foi a mãe de Jesus?", options: ["Maria", "Isabel", "Ana", "Marta"], answer: 0, note: "Maria recebeu com fé o anúncio do anjo Gabriel." },
      { q: "Quem batizou Jesus no rio Jordão?", options: ["Pedro", "João Batista", "Tiago", "André"], answer: 1, note: "João Batista preparou o caminho do Senhor." },
      { q: "Em que cidade nasceu Jesus?", options: ["Nazaré", "Belém", "Jerusalém", "Cafarnaum"], answer: 1, note: "Jesus nasceu em Belém da Judeia (Mateus 2)." },
      { q: "Quem era o pai adotivo de Jesus?", options: ["José", "Zacarias", "Simão", "João"], answer: 0, note: "José cuidou de Jesus como seu filho." },
      { q: "Qual rei construiu o primeiro templo em Jerusalém?", options: ["Davi", "Saul", "Salomão", "Ezequias"], answer: 2, note: "Salomão construiu o templo que Davi sonhou (1 Reis 6)." },
      { q: "Quem traiu Jesus por trinta moedas de prata?", options: ["Judas Iscariotes", "Pedro", "Tomé", "Bartolomeu"], answer: 0, note: "Judas entregou Jesus aos chefes dos sacerdotes." },
      { q: "Quantas vezes Pedro negou Jesus?", options: ["Uma", "Três", "Cinco", "Sete"], answer: 1, note: "Antes do galo cantar, Pedro negou Jesus três vezes." },
      { q: "Qual apóstolo duvidou da ressurreição até ver as marcas?", options: ["João", "Tomé", "Filipe", "Mateus"], answer: 1, note: "Tomé disse: «Meu Senhor e meu Deus!» (João 20)." },
      { q: "Quem andou sobre as águas com Jesus?", options: ["Pedro", "João", "Tiago", "André"], answer: 0, note: "Pedro andou sobre as águas enquanto manteve os olhos em Jesus." },
      { q: "Quem foi engolido por um grande peixe?", options: ["Elias", "Jonas", "Amós", "Oseias"], answer: 1, note: "Jonas esteve três dias no ventre do peixe." },
      { q: "Qual profeta subiu ao céu num carro de fogo?", options: ["Eliseu", "Elias", "Enoc", "Isaías"], answer: 1, note: "Elias foi levado ao céu num redemoinho (2 Reis 2)." },
      { q: "Quem era o irmão de Moisés?", options: ["Aarão", "Josué", "Calebe", "Gideão"], answer: 0, note: "Aarão foi o porta-voz de Moisés diante do faraó." },
      { q: "Qual foi o primeiro milagre de Jesus?", options: ["Curar um cego", "Ressuscitar Lázaro", "Transformar água em vinho", "Acalmar a tempestade"], answer: 2, note: "Nas bodas de Caná, Jesus transformou água em vinho." },
      { q: "Em que cidade Jesus transformou água em vinho?", options: ["Caná", "Nazaré", "Betânia", "Jericó"], answer: 0, note: "O primeiro sinal aconteceu em Caná da Galileia." },
      { q: "Quantos pães e peixes alimentaram cinco mil pessoas?", options: ["Cinco pães e dois peixes", "Sete pães e três peixes", "Dois pães e cinco peixes", "Três pães e dois peixes"], answer: 0, note: "Cinco pães e dois peixes bastaram nas mãos de Jesus." },
      { q: "Qual instrumento Davi tocava?", options: ["Flauta", "Harpa", "Trombeta", "Tambor"], answer: 1, note: "Davi tocava harpa para acalmar o rei Saul." },
      { q: "Quem foi a esposa de Abraão?", options: ["Sara", "Rebeca", "Raquel", "Leia"], answer: 0, note: "Sara deu à luz Isaac na velhice, como Deus prometeu." },
      { q: "Qual era o nome do filho prometido a Abraão?", options: ["Jacob", "Ismael", "Isaac", "José"], answer: 2, note: "Isaac foi o filho da promessa." },
      { q: "Qual era o nome do filho de Isaac que recebeu a bênção?", options: ["José", "Jacob", "Esaú", "Benjamim"], answer: 1, note: "Jacob recebeu a bênção e tornou-se pai das tribos." },
      { q: "Qual nome Deus deu a Jacob?", options: ["Israel", "Judá", "Efraim", "Simeão"], answer: 0, note: "Jacob lutou com Deus e recebeu o nome de Israel." },
      { q: "Quantos filhos de Jacob deram origem às tribos de Israel?", options: ["Dez", "Onze", "Doze", "Treze"], answer: 2, note: "As doze tribos vêm dos doze filhos de Jacob." },
      { q: "Quem foi vendido como escravo pelos próprios irmãos?", options: ["Benjamim", "José", "Judá", "Rúben"], answer: 1, note: "José foi vendido, mas Deus transformou o mal em bem." },
      { q: "Quem interpretou os sonhos do faraó no Egito?", options: ["José", "Daniel", "Moisés", "Aarão"], answer: 0, note: "José interpretou os sonhos e salvou o Egito da fome." },
      { q: "Quem era a sogra de Rute?", options: ["Ester", "Noemi", "Ana", "Débora"], answer: 1, note: "Rute disse a Noemi: «O teu Deus será o meu Deus»." },
      { q: "Quem era o marido de Rute?", options: ["Boaz", "Salomão", "Jessé", "Obede"], answer: 0, note: "Boaz resgatou Rute e foi bisavô de Davi." },
      { q: "Qual rainha salvou o povo judeu da destruição?", options: ["Ester", "Vasti", "Jezabel", "Atalia"], answer: 0, note: "Ester arriscou a vida para salvar o seu povo." },
      { q: "Quem era o primo e tutor de Ester?", options: ["Mardoqueu", "Neemias", "Esdras", "Haman"], answer: 0, note: "Mardoqueu criou Ester como sua filha." },
      { q: "Qual profeta teve os lábios tocados por uma brasa viva?", options: ["Jeremias", "Ezequiel", "Isaías", "Daniel"], answer: 2, note: "Isaías foi purificado e respondeu: «Eis-me aqui»." },
      { q: "Qual profeta casou com uma mulher infiel como sinal de Deus?", options: ["Oseias", "Amós", "Miqueias", "Habacuc"], answer: 0, note: "Oseias mostrou o amor fiel de Deus por Israel." },
      { q: "Quantos livros tem o Novo Testamento?", options: ["39", "27", "66", "12"], answer: 1, note: "O Novo Testamento tem 27 livros." },
      { q: "Quantos livros tem o Antigo Testamento?", options: ["39", "27", "50", "7"], answer: 0, note: "O Antigo Testamento tem 39 livros." },
      { q: "Qual é o último livro da Bíblia?", options: ["Apocalipse", "Malaquias", "Judas", "Hebreus"], answer: 0, note: "O Apocalipse encerra a Bíblia com a esperança da vitória." },
      { q: "Qual é o primeiro livro do Novo Testamento?", options: ["Marcos", "Mateus", "Lucas", "João"], answer: 1, note: "Mateus abre o Novo Testamento com a genealogia de Jesus." },
      { q: "Quantos evangelhos há no Novo Testamento?", options: ["Quatro", "Dois", "Três", "Cinco"], answer: 0, note: "Mateus, Marcos, Lucas e João." },
      { q: "Quem escreveu o livro de Atos dos Apóstolos?", options: ["Paulo", "Marcos", "Lucas", "João"], answer: 2, note: "Lucas escreveu o evangelho e os Atos." },
      { q: "Quem foi o primeiro mártir cristão?", options: ["Tiago", "Estêvão", "Pedro", "Barnabé"], answer: 1, note: "Estêvão morreu a perdoar, como Jesus (Atos 7)." },
      { q: "Quem perseguiu a Igreja e depois se converteu?", options: ["Saulo", "Simão", "Cornélio", "Nicodemos"], answer: 0, note: "Saulo tornou-se Paulo, apóstolo das nações." },
      { q: "Em que estrada Saulo teve o encontro com Jesus?", options: ["Roma", "Damasco", "Antioquia", "Éfeso"], answer: 1, note: "No caminho de Damasco, uma luz o fez cair por terra." },
      { q: "A quantas igrejas foram dirigidas as cartas do Apocalipse?", options: ["Três", "Cinco", "Sete", "Doze"], answer: 2, note: "Sete igrejas da Ásia Menor receberam as cartas." },
      { q: "Qual apóstolo ficou conhecido como o discípulo amado?", options: ["Pedro", "João", "Tiago", "André"], answer: 1, note: "João escreveu o evangelho, as cartas e o Apocalipse." },
      { q: "Em que ilha João estava quando escreveu o Apocalipse?", options: ["Patmos", "Chipre", "Creta", "Malta"], answer: 0, note: "João estava exilado em Patmos por causa da Palavra." },
      { q: "Quem tentou Jesus no deserto?", options: ["Herodes", "Pilatos", "O diabo", "Caifás"], answer: 2, note: "Jesus venceu a tentação com a Palavra de Deus." },
      { q: "Quantos dias Jesus jejuou no deserto?", options: ["Sete", "Quarenta", "Trinta", "Doze"], answer: 1, note: "Jesus jejuou quarenta dias antes de ser tentado." },
      { q: "Qual governador romano condenou Jesus à cruz?", options: ["Pilatos", "Herodes", "César", "Félix"], answer: 0, note: "Pilatos lavou as mãos, mas entregou Jesus." },
      { q: "Qual discípulo foi escolhido para substituir Judas?", options: ["Barnabé", "Matias", "Estêvão", "Silas"], answer: 1, note: "Matias foi escolhido entre os que testemunharam a ressurreição." },
      { q: "Quem foi a primeira pessoa a ver Jesus ressuscitado?", options: ["Maria, mãe de Jesus", "Maria Madalena", "Pedro", "João"], answer: 1, note: "Maria Madalena anunciou: «Vi o Senhor!» (João 20)." },
      { q: "Quem ajudou Jesus a carregar a cruz?", options: ["Simão Cireneu", "José de Arimateia", "Nicodemos", "Barrabás"], answer: 0, note: "Simão de Cirene foi obrigado a levar a cruz." },
      { q: "Qual era o nome do jardim onde Jesus orou antes de ser preso?", options: ["Éden", "Getsémani", "Betânia", "Siloé"], answer: 1, note: "No Getsémani, Jesus orou: «Não se faça a minha vontade»." },
      { q: "Qual apóstolo cortou a orelha do servo do sumo sacerdote?", options: ["Pedro", "João", "Tiago", "Tomé"], answer: 0, note: "Pedro defendeu Jesus com a espada." },
      { q: "Qual era o nome do servo que teve a orelha cortada?", options: ["Malco", "Barrabás", "Simão", "Cleofas"], answer: 0, note: "Jesus curou Malco naquele mesmo instante." },
      { q: "Quem pediu o corpo de Jesus para o sepultar?", options: ["Nicodemos", "José de Arimateia", "Simão Pedro", "João"], answer: 1, note: "José de Arimateia colocou Jesus no seu próprio sepulcro." },
      { q: "Quem foi ressuscitado por Jesus ao quarto dia?", options: ["Lázaro", "Jairo", "O filho da viúva", "Bartimeu"], answer: 0, note: "«Lázaro, sai para fora!» — e ele saiu (João 11)." },
      { q: "Quem eram as irmãs de Lázaro?", options: ["Marta e Maria", "Maria e Salomé", "Ana e Isabel", "Joana e Susana"], answer: 0, note: "Marta servia e Maria sentava-se aos pés de Jesus." },
      { q: "Quantos maridos tinha tido a mulher samaritana?", options: ["Três", "Quatro", "Cinco", "Sete"], answer: 2, note: "Jesus falou-lhe da água viva que mata a sede para sempre." },
      { q: "Qual homem subiu a um sicómoro para ver Jesus?", options: ["Bartimeu", "Zaqueu", "Nicodemos", "Jairo"], answer: 1, note: "Zaqueu era baixo e subiu à árvore; Jesus foi a sua casa." },
      { q: "Em que cidade vivia Zaqueu?", options: ["Jericó", "Jerusalém", "Nazaré", "Betânia"], answer: 0, note: "Jericó foi onde Zaqueu encontrou Jesus." },
      { q: "Qual cego foi curado por Jesus em Jericó?", options: ["Bartimeu", "Zaqueu", "Simão", "Lázaro"], answer: 0, note: "Bartimeu gritou: «Jesus, tem compaixão de mim!»" },
      { q: "Quantos anos tinha Jesus quando começou o seu ministério?", options: ["Trinta", "Vinte", "Quarenta", "Trinta e três"], answer: 0, note: "Jesus tinha cerca de trinta anos (Lucas 3:23)." },
      { q: "Qual rei mandou matar as crianças de Belém?", options: ["Herodes", "Pilatos", "César", "Salomão"], answer: 0, note: "Herodes temeu o menino que nascera rei." },
      { q: "Qual anjo anunciou a Maria o nascimento de Jesus?", options: ["Gabriel", "Miguel", "Rafael", "Uriel"], answer: 0, note: "Gabriel saudou Maria: «Cheia de graça»." },
      { q: "Quantos presentes os magos ofereceram a Jesus?", options: ["Dois", "Três", "Quatro", "Sete"], answer: 1, note: "Ouro, incenso e mirra." },
      { q: "Quem mandou matar João Batista?", options: ["Herodes Antipas", "Pilatos", "Caifás", "Herodes, o Grande"], answer: 0, note: "Herodes cedeu ao pedido de Salomé." },
      { q: "Que dançarina pediu a cabeça de João Batista?", options: ["Salomé", "Herodíades", "Maria", "Joana"], answer: 0, note: "Salomé dançou e pediu a cabeça do profeta." },
      { q: "Quem era o pai de João Batista?", options: ["Zacarias", "Simeão", "José", "Elias"], answer: 0, note: "Zacarias ficou mudo até o nascimento do filho." },
      { q: "Quem era a mãe de João Batista?", options: ["Isabel", "Ana", "Maria", "Sara"], answer: 0, note: "Isabel era prima de Maria." },
      { q: "Qual discípulo era cobrador de impostos?", options: ["Mateus", "Pedro", "João", "Tomé"], answer: 0, note: "Mateus deixou a mesa de impostos para seguir Jesus." },
      { q: "Qual era o nome de Pedro antes de Jesus o chamar?", options: ["Saulo", "Simão", "Tiago", "André"], answer: 1, note: "Jesus chamou Simão de Pedro, a pedra." },
      { q: "Qual era o nome de Paulo antes da conversão?", options: ["Saulo", "Silas", "Estêvão", "Barnabé"], answer: 0, note: "Saulo de Tarso tornou-se o apóstolo Paulo." },
      { q: "Qual casal mentiu ao Espírito Santo?", options: ["Ananias e Safira", "Aquila e Priscila", "Zacarias e Isabel", "José e Maria"], answer: 0, note: "Ananias e Safira esconderam parte do dinheiro (Atos 5)." },
      { q: "Quantos diáconos foram escolhidos em Atos 6?", options: ["Cinco", "Sete", "Doze", "Três"], answer: 1, note: "Sete homens cheios do Espírito foram escolhidos para servir." },
      { q: "Qual apóstolo foi libertado da prisão por um anjo?", options: ["Pedro", "Paulo", "Silas", "Tiago"], answer: 0, note: "Um anjo abriu as portas e as correntes caíram (Atos 12)." },
      { q: "Quem escreveu a carta aos Romanos?", options: ["Pedro", "Paulo", "João", "Tiago"], answer: 1, note: "Paulo escreveu aos Romanos sobre a justiça de Deus." },
      { q: "A quem Paulo escreveu «Alegrai-vos sempre no Senhor»?", options: ["Filipenses", "Romanos", "Gálatas", "Efésios"], answer: 0, note: "A alegria cristã nasce da presença de Deus." },
      { q: "Qual é o primeiro fruto do Espírito listado em Gálatas 5?", options: ["Amor", "Alegria", "Paz", "Paciência"], answer: 0, note: "«Mas o fruto do Espírito é: amor, alegria, paz…»" },
      { q: "Qual é a última palavra da Bíblia?", options: ["Aleluia", "Amém", "Glória", "Fim"], answer: 1, note: "A Bíblia termina com «Amém»." },
      { q: "Quem era a mãe de Samuel?", options: ["Ana", "Isabel", "Sara", "Noemi"], answer: 0, note: "Ana orou com lágrimas e Deus ouviu-a." },
      { q: "Quem ungiu Davi como rei?", options: ["Samuel", "Elias", "Natã", "Saul"], answer: 0, note: "Samuel ungiu Davi quando ele ainda era pastor." },
      { q: "Quantos salmos tem o livro dos Salmos?", options: ["100", "150", "120", "90"], answer: 1, note: "O livro dos Salmos reúne 150 cânticos." },
      { q: "Quem escreveu a maior parte dos Salmos?", options: ["Davi", "Salomão", "Moisés", "Asafe"], answer: 0, note: "Davi, o homem segundo o coração de Deus, compôs muitos salmos." },
      { q: "Qual rei pediu sabedoria a Deus?", options: ["Salomão", "Davi", "Ezequias", "Josias"], answer: 0, note: "Salomão pediu um coração sábio para governar." },
      { q: "Qual rainha visitou Salomão para testar a sua sabedoria?", options: ["Rainha de Sabá", "Rainha Ester", "Rainha Vasti", "Rainha Jezabel"], answer: 0, note: "A rainha de Sabá ficou admirada com a sabedoria de Salomão." },
      { q: "Qual profeta desafiou os profetas de Baal no monte Carmelo?", options: ["Elias", "Eliseu", "Isaías", "Jeremias"], answer: 0, note: "Deus respondeu com fogo do céu (1 Reis 18)." },
      { q: "Quem sucedeu Elias como profeta?", options: ["Eliseu", "Isaías", "Ezequiel", "Amós"], answer: 0, note: "Eliseu pediu porção dobrada do espírito de Elias." },
      { q: "Qual profeta viu o vale de ossos secos voltarem à vida?", options: ["Ezequiel", "Daniel", "Jeremias", "Zacarias"], answer: 0, note: "Deus mostrou que pode dar vida até ao que parece morto." },
      { q: "Qual profeta foi lançado numa cisterna e salvo por Ebed-Meleque?", options: ["Jeremias", "Isaías", "Ezequiel", "Habacuc"], answer: 0, note: "Jeremias sofreu por anunciar a Palavra de Deus." },
      { q: "Qual homem justo foi provado por Deus e perdeu tudo?", options: ["Jó", "Noé", "Abraão", "José"], answer: 0, note: "Jó manteve a fé mesmo no sofrimento." },
      { q: "Qual livro da Bíblia fala da paciência de Jó?", options: ["Tiago", "Jó", "Salmos", "Provérbios"], answer: 0, note: "«Ouvistes da paciência de Jó e vistes o fim que o Senhor lhe deu»." },
      { q: "Qual apóstolo era irmão de Pedro?", options: ["André", "Tiago", "João", "Filipe"], answer: 0, note: "André apresentou Pedro a Jesus." },
      { q: "Qual apóstolo era irmão de João?", options: ["Tiago", "Pedro", "André", "Mateus"], answer: 0, note: "Tiago e João eram filhos de Zebedeu." },
      { q: "Quantos anos viveu Matusalém?", options: ["969", "900", "800", "1000"], answer: 0, note: "Matusalém é o homem mais velho citado na Bíblia." },
      { q: "Qual é o nome do primeiro homem?", options: ["Adão", "Caim", "Sete", "Abel"], answer: 0, note: "Adão foi formado por Deus do pó da terra." },
      { q: "Qual é o nome da primeira mulher?", options: ["Eva", "Sara", "Maria", "Ana"], answer: 0, note: "Eva foi criada para ser companheira de Adão." },
      { q: "Quem matou o irmão Abel?", options: ["Caim", "Sete", "Lameque", "Noé"], answer: 0, note: "Caim matou Abel por inveja (Génesis 4)." },
      { q: "Qual cidade foi destruída com fogo e enxofre?", options: ["Sodoma", "Nínive", "Jericó", "Babilónia"], answer: 0, note: "Sodoma e Gomorra foram destruídas pela maldade." },
      { q: "Quem foi transformada em estátua de sal ao olhar para trás?", options: ["A mulher de Lot", "Sara", "Rebeca", "Eva"], answer: 0, note: "Ela olhou para trás e não chegou a Zoar." },
      { q: "Qual profeta pregou em Nínive e o povo se arrependeu?", options: ["Jonas", "Naum", "Amós", "Oseias"], answer: 0, note: "Nínive arrependeu-se e Deus teve compaixão." },
      { q: "Quem foi o homem que lutou com Deus até ser abençoado?", options: ["Jacob", "Abraão", "Moisés", "Davi"], answer: 0, note: "Jacob lutou a noite toda e recebeu um novo nome." }
    ],
    result: {
      win: "Parabéns pela vitória! Acertaste tudo — a Palavra está mesmo guardada no teu coração. ✦",
      great: "Parabéns pela vitória! Estiveste muito perto do pleno — a Palavra está mesmo guardada no teu coração. ✦",
      good: "Impressionante! Estiveste muito perto. Continua a ler e a descobrir — há sempre mais para aprender. ✨",
      low: "Perdeste desta vez, mas o importante é nunca deixar de procurar. Volta a tentar. 🤍"
    }
  },

  /* ---------- Árvore dos desejos (15 folhas) ---------- */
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
      title: "Mãe na fé",
      color: "#C7F0F1", ink: "#10474A",
      text: "Dulcénia, que Deus continue a guiar os teus passos como tem feito até aqui. 🕊️ " +
        "Que a tua fé seja a tua força e que nunca te falte esperança. " +
        "Desejo-te um ano de paz, vitórias e surpresas boas. Conta comigo, minha filha na fé."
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
    },
    {
      title: "Amor",
      color: "#F9D6CF", ink: "#6B2419",
      text: "Que o amor te encontre de todas as formas: em casa, nas amizades, " +
        "na família e nos gestos pequenos. ❤️ Que te sintas amada sem precisares de provar nada, " +
        "e que aprendas a receber com a mesma generosidade com que dás."
    },
    {
      title: "Sonhos",
      color: "#D6E4FB", ink: "#1B3466",
      text: "Que nenhum sonho fique pequeno por causa do medo. 🌙 " +
        "Que este ano te dê coragem para começar, paciência para continuar " +
        "e alegria para celebrar cada passo. O céu é o limite quando Deus vai contigo."
    },
    {
      title: "Alegria",
      color: "#FBE0B8", ink: "#5E3A06",
      text: "Que a alegria não seja só um dia bonito, mas uma companheira de caminho. 🌸 " +
        "Que rias muito, que cantes alto e que encontres motivos para sorrir " +
        "até nos dias simples. A tua alegria faz bem ao mundo."
    }
  ],

  /* ---------- Finale ---------- */
  finale: {
    title: "Que todos os teus sonhos se realizem.",
    text:
      "Obrigado por seres luz, Dulcénia. Que este ano seja gentil contigo " +
      "e que nunca te falte quem te celebre.",
    thanksTitle: "Uma palavra de gratidão",
    thanks:
      "Quero agradecer de coração a todos os que tornaram este pequeno gesto possível. " +
      "Cada palavra, cada fotografia, cada vídeo e cada detalhe foi pensado na nossa irmã Dulcénia, " +
      "como prova do quanto a amamos.\n\n" +
      "Em especial, à Michelle, que reuniu com paciência toda a informação, e a todos os amigos, " +
      "irmãos e familiares que colaboraram neste trabalho.\n\n" +
      "Dulcénia, que o Senhor te abençoe grandemente. Que continues a ser esta menina diferente, " +
      "que tem marcado as nossas vidas. Desejamos-te um novo ano cheio de Deus e na companhia do " +
      "Espírito Santo. Que os teus anseios alcancem o céu e que as respostas desçam à terra.\n\n" +
      "Parabéns e feliz aniversário.",
    thanksSign: "— Administrador",
    voiceUrl: ""
  },

  /* ---------- Vídeos ----------
     A miniatura mostra sempre a dona do vídeo com a Dulcénia.
     trimStart corta o início (em segundos). */
  videoList: [
    video(
      "Michelle.mp4", "videos/Michelle.jpg",
      "Uma mensagem da Michelle", "Michelle · a amiga",
      { posterPosition: "50% 0%" }
    ),
    video(
      "Lourena.mp4", "videos/Lourena.jpg",
      "Uma bênção da Lourena", "Lourena · mãe na fé",
      { trimStart: 2.4 }
    ),
    video(
      "Paula.mp4", "videos/Paula.jpg",
      "Uma mensagem da Paula", "Paula · a amiga"
    ),
    video(
      "Candy.mp4", "videos/candy.jpg",
      "Uma mensagem da Candy", "Candy · a amiga"
    ),
    video(
      "Familia.mp4", "Fm01.jpg",
      "Uma mensagem da família", "Família · com carinho",
      { posterPosition: "50% 25%" }
    ),
    video(
      "Dulcenia01.mp4", "fotos/01.jpg",
      "Dulcénia a cantar", "Dulcénia · levita"
    ),
    video(
      "Dulcenia02.mp4", "fotos/03.jpg",
      "Dulcénia a louvar", "Dulcénia · levita"
    )
  ],

  /* ---------- Música de fundo ----------
     O site toca as músicas por ordem aleatória e troca sozinho.
     startAt: fração da música onde começa (0.5 = meio). */
  music: {
    playlist: [
      {
        url: MEDIA + "audio/Ada_Ehi_-_Congratulations_ft_Buchi___The_Official_Video(128k).mp3",
        title: "Congratulations — Ada Ehi"
      },
      {
        url: MEDIA + "audio/CeCe%20Winans%20%20Goodness%20Of%20God%20(Official%20Audio).mp3",
        title: "Goodness of God — CeCe Winans"
      },
      {
        url: MEDIA + "audio/FAVOR%20DE%20DEUS%20-%20Emylie%20Rodrigues%20(Ao%20Vivo).mp3",
        title: "Favor de Deus — Emylie Rodrigues"
      },
      {
        url: MEDIA + "audio/Infinitamente%20Mais.mp3",
        title: "Infinitamente Mais",
        startAt: 0.5
      },
      {
        url: MEDIA + "audio/Raridade.mp3",
        title: "Raridade"
      }
    ],
    /* Qualquer música com "I Love Lord" no nome começa também a meio. */
    startAtRules: [
      { match: "infinitamente mais", at: 0.5 },
      { match: "i love lord", at: 0.5 },
      { match: "i_love_lord", at: 0.5 }
    ],
    /* Música única (usada só se a lista acima estiver vazia). */
    url: "",
    title: ""
  }
};
