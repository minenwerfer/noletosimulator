/* ==========================================================
   Noleto's Rodízio Simulator — conteúdo do jogo
   ========================================================== */

/* ---------- Fotos do Noleto ----------
   Coloque as 3 fotos em assets/noleto/ com os nomes:
   feliz.jpg, neutro.jpg, bravo.jpg  (também aceita .jpeg/.png/.webp)
   Enquanto não existirem, o jogo usa os placeholders .svg.        */
const NOLETO_FOTOS = {
  feliz:  "assets/noleto/feliz",
  neutro: "assets/noleto/neutro",
  bravo:  "assets/noleto/bravo",
};

const CONFIG = {
  TURNOS: 40,           // 19:00 -> 23:00
  MIN_POR_TURNO: 6,
  HORA_INICIO: 19 * 60,
  TEMPO_ASSUNTO: 10,    // segundos para escolher um assunto
  TURNO_CONTA: 20,      // a partir de quando dá pra pedir a conta
  TURNO_SOBREMESA: 28,
  TURNO_ULTIMA: 36,
};

/* ---------- Cardápio ----------
   en = energia, bar = barriga, enj = enjoo, pts = pontos,
   nol = satisfação do Noleto se ele comer, peso = frequência   */
const CARDAPIO = [
  { id: "picanha", nome: "Picanha", img: "assets/img/picanha.jpg", emoji: "🥩", tipo: "carne",
    en: 22, bar: 13, enj: 2, pts: 60, nol: 8, peso: 5, corte: true,
    fala: ["Olha a picanha, chefe! Ao ponto!", "Picanha saindo da brasa agora!", "A rainha da casa: picanha!"],
    noletoFala: "Picanha é unanimidade, visse!" },
  { id: "fraldinha", nome: "Fraldinha", img: "assets/img/fraldinha.jpg", emoji: "🥩", tipo: "carne",
    en: 16, bar: 12, enj: 2, pts: 35, nol: 5, peso: 4,
    fala: ["Fraldinha suculenta, vai?", "Fraldinha no capricho!"], noletoFala: "Fraldinha é subestimada, rapaz." },
  { id: "alcatra", nome: "Alcatra", img: "assets/img/alcatra.jpg", emoji: "🥩", tipo: "carne",
    en: 15, bar: 12, enj: 2, pts: 30, nol: 4, peso: 4,
    fala: ["Alcatra com alho, senhor?", "Alcatra passando!"], noletoFala: "Alcatra é honesta." },
  { id: "costela", nome: "Costela no bafo", img: "assets/img/costela.jpg", emoji: "🍖", tipo: "carne",
    en: 18, bar: 21, enj: 6, pts: 45, nol: 6, peso: 3, corte: true,
    fala: ["Costela desmanchando, 12 horas no fogo!", "Costelinha, chefe?"], noletoFala: "Costela é abraço em forma de comida." },
  { id: "cordeiro", nome: "Carré de cordeiro", img: "assets/img/cordeiro.jpg", emoji: "🍖", tipo: "carne",
    en: 18, bar: 12, enj: 5, pts: 50, nol: 3, peso: 2, corte: true,
    fala: ["Carré de cordeiro, coisa fina!", "Cordeiro com hortelã?"], noletoFala: "Cordeiro... chique, hein?" },
  { id: "linguica", nome: "Linguiça toscana", img: "assets/img/linguica.jpg", emoji: "🌭", tipo: "carne",
    en: 12, bar: 13, enj: 7, pts: 20, nol: 4, peso: 4,
    fala: ["Linguicinha, vai uma?", "Linguiça artesanal!"], noletoFala: "Linguiça é clássico de churrasco." },
  { id: "coracao", nome: "Coração de frango", img: "assets/img/coracao.jpg", emoji: "❤️", tipo: "carne",
    en: 10, bar: 6, enj: 4, pts: 20, nol: -4, peso: 3,
    fala: ["Coraçãozinho, chefe?", "Coração de frango crocante!"], noletoFala: "Oxe, coração não... me dá agonia." },
  { id: "barriga", nome: "Barriga de porco", img: "assets/img/barriga.jpg", emoji: "🥓", tipo: "carne",
    en: 14, bar: 20, enj: 12, pts: 30, nol: 2, peso: 3,
    fala: ["Barriguinha de porco pururuca!", "Panceta crocante, vai?"], noletoFala: "Isso aí é colesterol com casquinha." },
  { id: "queijo", nome: "Queijo coalho", img: "assets/img/queijo.jpg", emoji: "🧀", tipo: "carne",
    en: 12, bar: 10, enj: 2, pts: 30, nol: 12, peso: 3,
    fala: ["Queijo coalho com melaço!", "Queijinho coalho no espeto!"], noletoFala: "QUEIJO COALHO! Lembrei de Porto de Galinhas, visse!" },
  { id: "frango", nome: "Frango com bacon", img: "assets/img/frango.jpg", emoji: "🥓", tipo: "carne",
    en: 12, bar: 13, enj: 8, pts: 20, nol: 3, peso: 3,
    fala: ["Frango enroladinho no bacon!"], noletoFala: "Frango com bacon é frango com autoestima." },
  { id: "cupim", nome: "Cupim", img: "assets/img/cupim.jpg", emoji: "🥩", tipo: "carne",
    en: 16, bar: 18, enj: 8, pts: 35, nol: 5, peso: 2,
    fala: ["Cupim macio, derretendo!"], noletoFala: "Cupim! Rapaz, que maciez." },
  { id: "polenta", nome: "Polenta frita", img: "assets/img/polenta.jpg", emoji: "🍟", tipo: "acomp",
    en: 4, bar: 18, enj: 4, pts: 5, nol: 2, peso: 3,
    fala: ["Polentinha frita, chefe? Sequinha!"], noletoFala: "Polenta enche e não sustenta, cuidado." },
  { id: "farofa", nome: "Farofa da casa", img: "assets/img/farofa.jpg", emoji: "🥣", tipo: "acomp",
    en: 6, bar: 10, enj: 2, pts: 10, nol: 3, peso: 2,
    fala: ["Mais farofa pra mesa?"], noletoFala: "Farofa é obrigatória, né." },
  { id: "paoalho", nome: "Pão de alho", img: "assets/img/paoalho.jpg", emoji: "🥖", tipo: "acomp",
    en: 8, bar: 13, enj: 3, pts: 15, nol: 6, peso: 3,
    fala: ["Pão de alho quentinho!"], noletoFala: "Pão de alho é patrimônio do churrasco." },
  { id: "abacaxi", nome: "Abacaxi com canela", img: "assets/img/abacaxi.jpg", emoji: "🍍", tipo: "acomp",
    en: 6, bar: 4, enj: -22, pts: 25, nol: 4, peso: 3,
    desc: "Digestivo! Reduz bastante o enjoo.",
    fala: ["Abacaxi assado com canela, pra ajudar a digestão!"], noletoFala: "Abacaxi é o reset do rodízio." },
  { id: "sushi", nome: "Sushi (??)", img: "assets/img/sushi.jpg", emoji: "🍣", tipo: "acomp",
    en: 5, bar: 8, enj: 28, pts: 5, nol: -6, peso: 1,
    desc: "Sushi... numa churrascaria. Confia?",
    fala: ["Sushi do buffet, chefe. Confia."], noletoFala: "Sushi em churrascaria? Nem pensar." },
  { id: "guarana", nome: "Guaraná", img: "assets/img/guarana.jpg", emoji: "🥤", tipo: "bebida",
    en: 12, bar: 8, enj: 0, pts: 15, nol: 6, peso: 2,
    fala: ["Um guaraná geladinho?"], noletoFala: "Guaraná é o refrigerante oficial da amizade." },
  { id: "agua", nome: "Água com gás", img: "assets/img/agua.jpg", emoji: "💧", tipo: "bebida",
    en: 2, bar: -12, enj: -10, pts: 10, nol: 2, peso: 2,
    desc: "Ajuda a digerir: diminui a barriga e o enjoo.",
    fala: ["Água com gás e limão?"], noletoFala: "Água com gás. Escolha de quem sabe o que faz." },
  { id: "caipirinha", nome: "Caipirinha", img: "assets/img/caipirinha.jpg", emoji: "🍹", tipo: "bebida",
    en: 10, bar: 5, enj: 12, pts: 20, nol: 4, peso: 2, buff: "lingua",
    desc: "Língua solta: o próximo assunto vale ×1,5 (pro bem ou pro mal).",
    fala: ["Caipirinha de limão, caprichada!"], noletoFala: "Só uma, que amanhã tem compromisso." },
  { id: "cerveja", nome: "Cerveja", img: "assets/img/cerveja.jpg", emoji: "🍺", tipo: "bebida",
    en: 6, bar: 13, enj: 6, pts: 15, nol: 4, peso: 2,
    fala: ["Cervejinha trincando?"], noletoFala: "Uma gelada vai bem." },
  { id: "cafe", nome: "Cafezinho", img: "assets/img/cafe.jpg", emoji: "☕", tipo: "bebida",
    en: 18, bar: 3, enj: -4, pts: 15, nol: 6, peso: 1,
    desc: "Recarrega a bateria social.",
    fala: ["Um cafezinho pra dar uma animada?"], noletoFala: "Café! O combustível do hacker." },
  // sobremesas (só a partir de CONFIG.TURNO_SOBREMESA)
  { id: "pudim", nome: "Pudim de leite", img: "assets/img/pudim.jpg", emoji: "🍮", tipo: "sobremesa",
    en: 14, bar: 13, enj: 6, pts: 40, nol: 10, peso: 3,
    fala: ["Pudim de leite, sem furinho!"], noletoFala: "Pudim sem furinho é obra de arte." },
  { id: "petit", nome: "Petit gâteau", img: "assets/img/petit.jpg", emoji: "🍫", tipo: "sobremesa",
    en: 15, bar: 13, enj: 10, pts: 40, nol: 8, peso: 3,
    fala: ["Petit gâteau com sorvete!"], noletoFala: "Chocolate quente com sorvete... perigo." },
  { id: "cocada", nome: "Cocada", img: "assets/img/cocada.jpg", emoji: "🥥", tipo: "sobremesa",
    en: 12, bar: 9, enj: 5, pts: 35, nol: 9, peso: 2,
    fala: ["Cocada nordestina, quer?"], noletoFala: "Cocada! Gosto de infância." },
];

const PICANHA_DOURADA = {
  id: "dourada", nome: "Picanha Dourada do Chef", img: "assets/img/picanha_ouro.jpg", emoji: "✨", tipo: "carne",
  en: 35, bar: 10, enj: -5, pts: 250, nol: 20, corte: true, rara: true,
  desc: "Lendária. Aparece raramente. Não deixe passar!",
  fala: ["Rodada especial do chef! Picanha dourada, só pra essa mesa!"],
  noletoFala: "RAPAZ. Isso aqui é uma experiência religiosa.",
};

/* ---------- Assuntos ----------
   cat: tech | fe | meme | pe | casa | outro
   s = efeito base na satisfação; f = pergunta de acompanhamento
   o: [texto, delta satisfação, resposta do Noleto]          */
const CATEGORIAS = {
  tech: { nome: "Tecnologia", icone: "💻" },
  fe:   { nome: "Fé",          icone: "🙏" },
  meme: { nome: "Clenes",      icone: "😂" },
  pe:   { nome: "Pernambuco",  icone: "🦀" },
  casa: { nome: "Vida caseira", icone: "🛋️" },
};

const ASSUNTOS = [
  // ---- TECNOLOGIA
  { cat: "tech", t: "Perguntar como ele entrou na área de cybersegurança", s: 8,
    r: "Começou com curiosidade... e um Windows XP cheio de vírus, visse?",
    f: { q: "E tu, já pensou em entrar na área?", o: [
      ["Já! Tô estudando pra uma certificação", 10, "Massa demais! Te passo uns labs de CTF pra treinar."],
      ["Não, prefiro ficar no Instagram", -4, "Instagram... onde os dados vazados moram."],
      ["Só se for pra hackear o Wi-Fi do vizinho", 2, "Hahaha, isso é crime, viu? Mas entendo a vontade."] ] } },
  { cat: "tech", t: "Comentar sobre o último vazamento de dados", s: 7,
    r: "Rapaz, nem me fale. Todo mês tem um vazamento novo.",
    f: { q: "E tu? Usa senha diferente em cada site?", o: [
      ["Gerenciador de senhas e 2FA em tudo", 10, "Isso, meu amigo! Que orgulho."],
      ["Uso o nome do meu cachorro com 123", -6, "Oxe... me diz o nome do cachorro aí. Brincadeira. Ou não."],
      ["O que é 2FA?", 4, "Senta que lá vem aula! (ele explica por 4 minutos, radiante)"] ] } },
  { cat: "tech", t: "Pedir pra ele explicar o que é phishing", s: 7,
    r: "É quando o golpista te pesca com uma isca, tipo aquele 'seu CPF foi bloqueado'. Tem até o vishing, por ligação!" },
  { cat: "tech", t: "Confessar que usa a mesma senha em tudo", s: -8,
    r: "Tu tá falando sério? Vou fingir que não ouvi isso. Pelo bem da nossa amizade." },
  { cat: "tech", t: "Perguntar qual distro Linux ele usa", s: 7,
    r: "Rapaz, essa é uma pergunta perigosa de se fazer num rodízio...",
    f: { q: "E tu, usa o quê?", o: [
      ["Arch, by the way", 12, "KKKKKK o clássico! Respeito demais."],
      ["Windows mesmo, sem crise", 0, "Tá perdoado. Por hoje."],
      ["Linux é aquele do pinguim?", 3, "É o Tux! Vou te converter até a sobremesa."] ] } },
  { cat: "tech", t: "Puxar assunto sobre inteligência artificial", s: 5,
    r: "IA é massa, mas tem gente colando senha e dado sensível no chat... dá agonia." },
  { cat: "tech", t: "Contar que achou um pendrive na rua e plugou no PC", s: -5,
    r: "TU FEZ O QUÊ?! Esse é o golpe mais antigo do livro, abestado!" },
  { cat: "tech", t: "Falar de CTFs e desafios de hacking", s: 9,
    r: "Semana passada passei a madrugada num desafio de criptografia. De casa, de pijama. Perfeito." },
  { cat: "tech", t: "Pedir pra ele invadir o Instagram da ex de um amigo", s: -10,
    r: "Não, meu amigo. Hacker ético. É-TI-CO. Escreve aí." },

  // ---- FÉ
  { cat: "fe", t: "Perguntar se ele acompanhou o terço das 4h do Frei Gilson", s: 10,
    r: "Acompanhei! Milhões de pessoas acordando às 4 da manhã pra rezar junto... é arrepiante.",
    f: { q: "Tu já acordou cedinho pra rezar?", o: [
      ["Já, e foi lindo", 10, "Que massa! Da próxima a gente combina, cada um na sua casa."],
      ["4 da manhã é a hora que eu vou dormir", 3, "Hahaha, então reza antes de dormir, que também vale!"],
      ["Prefiro dormir, Deus entende", -2, "Ele entende... mas o Frei Gilson ficaria triste."] ] } },
  { cat: "fe", t: "Pedir uma indicação de santo protetor", s: 7,
    r: "São Miguel Arcanjo! Protege contra o mal... e contra malware, se depender de mim." },
  { cat: "fe", t: "Comentar sobre a missa de domingo", s: 6,
    r: "Missa de domingo é sagrada. Literalmente, né?" },
  { cat: "fe", t: "Elogiar as músicas do Frei Gilson", s: 8,
    r: "Aquela voz grave... me arrepio todo. Já ouvi no repeat várias vezes." },
  { cat: "fe", t: "Fazer uma piada meio pesada com padre", s: -7,
    r: "Hmm. Essa eu não curti, não, visse." },
  { cat: "fe", t: "Perguntar se ele faz a Quaresma de São Miguel", s: 7,
    r: "Faço! Quarenta dias de oração. É disciplina, que nem estudar pra certificação." },
  { cat: "fe", t: "Perguntar qual a padroeira de Recife", s: 6,
    r: "Nossa Senhora do Carmo! Tu fez o dever de casa, hein?" },

  // ---- CLENES (memes), DRENES, FRENES, GLENES (GIFs) e VLENES (vídeos)
  { cat: "meme", t: "Soltar um 'ANIMALIZED DIVINIZED' do nada", s: 6, r: "KKKKKK ANIMALIZED DIVINIZED! Clássico demais!" },
  { cat: "meme", t: "Pedir a picanha pro garçom com um 'MDP!' (Mim dê papai)", s: 7, r: "MDP! KKKKKK o garçom não entendeu nada, mas deixou duas fatias." },
  { cat: "meme", t: "Responder tudo que ele fala com 'Noleto confirmed'", s: 7, r: "Noleto confirmed. ✅ (ele fica visivelmente orgulhoso)" },
  { cat: "meme", t: "Mostrar a foto de alguém do grupo dormindo: 'Pandified in sleep'", s: 7, r: "PANDIFIED IN SLEEP KKKKKK. Manda no grupo agora!" },
  { cat: "meme", t: "Contar um clene de programador", s: 7,
    r: "'Na minha máquina funciona' é a minha vida inteira.",
    f: { q: "Sabe por que o programador confunde Halloween com Natal?", o: [
      ["Porque OCT 31 = DEC 25!", 12, "AAAAA TU SABE! Amizade raiz!"],
      ["Porque ele é doido?", 0, "Não... é porque OCT 31 = DEC 25. Octal, decimal... ninguém?"],
      ["Não sei, mas vou rir mesmo assim", 4, "Riu por educação, eu vi."] ] } },
  { cat: "meme", t: "Explicar um drene de 2012 como se fosse novidade", s: -3,
    r: "Amigo... esse drene já tem idade pra votar." },
  { cat: "meme", t: "Dizer que o cardápio da churrascaria foi 'Hacked by Yuri'", s: 6,
    r: "HACKED BY YURI KKKKKK. Esse Yuri não tem limites, visse." },
  { cat: "meme", t: "Fazer uma figurinha do Noleto ao vivo", s: 9,
    r: "Tu não fez isso. Tu FEZ. Me manda AGORA. Isso vai virar o frene do ano." },
  { cat: "meme", t: "Mandar um glene no grupo enquanto ele tá do seu lado", s: 7,
    r: "KKKKKK tu mandou um GIF pra mim estando a meio metro de distância. Respeito." },
  { cat: "meme", t: "Mostrar um vlene de 3 minutos sem som", s: -2,
    r: "...Era pra ter som, né? (ele assiste até o fim por educação)" },
  { cat: "meme", t: "Perguntar qual o frene favorito dele", s: 6,
    r: "Rapaz, depende do dia. Hoje é qualquer glene com gato.",
    f: { q: "E o teu?", o: [
      ["Qualquer coisa com 'Pandified in sleep'", 8, "Pandified in sleep... Tu tem bom gosto."],
      ["Não curto clene", -6, "...Como assim? Como a gente é amigo, então?"],
      ["Os glenes que tu me manda às 3 da manhã", 10, "Hahaha, que honra!"] ] } },

  // ---- PERNAMBUCO
  { cat: "pe", t: "Perguntar sobre o Carnaval de Recife e Olinda", s: 9,
    r: "Galo da Madrugada, as ladeiras de Olinda, o frevo... não tem igual no mundo!",
    f: { q: "Tu já foi no Galo?", o: [
      ["Ainda não, mas é meu sonho!", 8, "Ano que vem tu vai! Eu assisto pela TV, de casa, hahaha."],
      ["Carnaval bom mesmo é o de Salvador", -12, "...Oxe. A conta hoje vai ser separada, viu?"],
      ["Prefiro ficar em casa no Carnaval", 6, "Eu te entendo mais do que tu imagina."] ] } },
  { cat: "pe", t: "Perguntar se é verdade que tem tubarão em Boa Viagem", s: 6,
    r: "Tem, visse! Tem até placa avisando. Respeita o bicho!" },
  { cat: "pe", t: "Dizer que bolo de rolo é só um rocambole", s: -10,
    r: "RO-CAM-BO-LE?! Bolo de rolo é patrimônio, abestado!" },
  { cat: "pe", t: "Perguntar sobre a comida pernambucana", s: 8,
    r: "Macaxeira, charque, cartola, bolo de rolo, tapioca... já tô com saudade.",
    f: { q: "Qual tu quer provar primeiro?", o: [
      ["Bolo de rolo!", 8, "Escolha de respeito!"],
      ["Cartola, banana com queijo", 10, "Rapaz, tu é dos meus!"],
      ["Nenhuma, eu só como miojo", -4, "Miojo... dentro de um rodízio... tu tá bem?"] ] } },
  { cat: "pe", t: "Elogiar o sotaque dele", s: 6, r: "Oxe, que sotaque? Quem tem sotaque é tu, visse!" },
  { cat: "pe", t: "Perguntar pra qual time ele torce em Pernambuco", s: 3,
    r: "Rapaz, isso aí divide família. Vou deixar no mistério." },
  { cat: "pe", t: "Falar do manguebeat e do Chico Science", s: 8,
    r: "Uma antena parabólica enfiada na lama! Recife é cultura demais." },

  // ---- VIDA CASEIRA
  { cat: "casa", t: "Falar do prazer de um fim de semana em casa", s: 9,
    r: "Sofá, série, celular carregando... o paraíso existe." },
  { cat: "casa", t: "Perguntar qual série ele tá assistindo", s: 6,
    r: "Tô maratonando uma de hacker. Passo o episódio todo corrigindo os erros técnicos." },
  { cat: "casa", t: "Falar de pedir delivery e ficar de pijama", s: 7,
    r: "Tu me entende. Tu realmente me entende." },
  { cat: "casa", t: "Perguntar se ele já cancelou um rolê de última hora", s: 8,
    r: "Cancelar rolê é um dos maiores prazeres da vida adulta." },
  { cat: "casa", t: "Perguntar como é o setup dele em casa", s: 8,
    r: "Dois monitores, cadeira boa, luz de LED... e uma plaquinha de São Miguel do lado." },

  // ---- OUTROS (alguns são armadilhas)
  { cat: "outro", icone: "🪩", t: "Propor esticar numa balada depois daqui", s: -10,
    r: "Balada? Rapaz... fiquei cansado só de ouvir a palavra." },
  { cat: "outro", icone: "🗳️", t: "Começar a falar de política", s: -8,
    r: "Rapaz... bora falar de picanha?" },
  { cat: "outro", icone: "💪", t: "Contar sobre seu treino de crossfit por 10 minutos", s: -6,
    r: "...E aí, o burpee? (ele já tá olhando o celular)" },
  { cat: "outro", icone: "🪙", t: "Oferecer um curso de criptomoeda que rende 30% ao mês", s: -12,
    r: "Isso é pirâmide. Eu sei, tu sabe, até o garçom sabe." },
  { cat: "outro", icone: "☁️", t: "Comentar sobre o tempo", s: 1, r: "É... tá calor, né. (silêncio)" },
  { cat: "outro", icone: "👨", t: "Contar uma história bem longa sobre seu primo", s: -3,
    r: "Hm. Hm. E o primo... hm. (ele perdeu o fio na segunda frase)" },
  { cat: "outro", icone: "🔥", t: "Elogiar o churrasco do lugar", s: 4, r: "Tá massa demais! Tu escolheu bem o lugar." },
  { cat: "outro", icone: "🤝", t: "Falar da amizade de vocês", s: 8,
    r: "É massa finalmente te ver pessoalmente. Na internet tu parecia mais alto, mas tá valendo." },
  { cat: "outro", icone: "⚽", t: "Discutir futebol com muita paixão", s: -2,
    r: "Hm, é... gol... legal. (ele claramente não acompanha)" },
];

/* ---------- Quizzes ---------- [pergunta, [certa, errada, errada]] */
const QUIZZES = {
  tech: [
    ["Qual a porta padrão do SSH?", ["22", "21", "443"]],
    ["O 'S' do HTTPS significa...", ["Secure", "Super", "Server"]],
    ["Qual desses é um ataque de engenharia social?", ["Phishing", "Overclock", "Firewall"]],
    ["O que um ataque DDoS faz?", ["Derruba um serviço com tráfego", "Rouba senha pelo Wi-Fi", "Formata o HD"]],
    ["Qual dessas senhas é a mais segura?", ["cavalo-correto-bateria-grampo", "Senha123!", "noleto2024"]],
    ["'2FA' significa...", ["Autenticação de dois fatores", "Dois firewalls ativos", "Fibra de 2 giga"]],
    ["Qual linguagem é usada pra consultar bancos de dados?", ["SQL", "HTML", "CSS"]],
  ],
  pe: [
    ["O que é 'macaxeira'?", ["Mandioca", "Um tipo de peixe", "Uma dança"]],
    ["Qual é o bloco gigante do Carnaval do Recife?", ["Galo da Madrugada", "Pato da Meia-Noite", "Bloco da Picanha"]],
    ["'Abestado' quer dizer...", ["Bobo, tolo", "Esperto", "Faminto"]],
    ["Qual ritmo nasceu em Pernambuco?", ["Frevo", "Axé", "Vanerão"]],
    ["'Painho' é...", ["Pai", "Pão pequeno", "Um bairro"]],
    ["Qual cidade fica coladinha no Recife, famosa pelas ladeiras?", ["Olinda", "Natal", "Maceió"]],
  ],
  fe: [
    ["Qual arcanjo é o príncipe da milícia celeste?", ["São Miguel", "São Pedro", "São Francisco"]],
    ["Quantas Ave-Marias tem um terço (as 5 dezenas)?", ["50", "33", "100"]],
    ["O Frei Gilson ficou famoso por rezar ao vivo em que horário?", ["4h da manhã", "Meio-dia", "23h"]],
  ],
};

/* ---------- Eventos aleatórios ----------
   efeitos: sat, en, bar, enj, pts. chance + alt = resultado alternativo */
const EVENTOS = [
  { id: "aniversario", titulo: "🎂 Aniversário na mesa ao lado!", sfx: "applause",
    texto: "Os garçons batem panela e começam o 'Parabéns'. A mesa inteira olha pra vocês esperando participação.",
    opcoes: [
      { t: "Cantar junto, BEM ALTO", e: { sat: -5 }, r: "Noleto afunda na cadeira. Ele é caseiro, lembra?" },
      { t: "Filmar pra virar vlene", e: { sat: 8, pts: 40 }, sfx: "shutter", r: "KKKKK manda no grupo!" },
      { t: "Bater palminha discreta", e: { sat: 3 }, r: "Discreto. Elegante. Aprovado." } ] },
  { id: "wifi", titulo: "📶 Wi-Fi aberto!", sfx: "dialup",
    texto: "Aparece uma rede 'CHURRASCARIA_WIFI_GRATIS' sem senha. Noleto olha pra você com desconfiança.",
    opcoes: [
      { t: "Conectar e abrir o app do banco", e: { sat: -6 }, r: "NÃO! Rede aberta mais app do banco é presente pra golpista!" },
      { t: "Ligar a VPN antes de tudo", e: { sat: 9, pts: 50 }, flag: "opsec", r: "Isso que é consciência! Senão amanhã tava 'Hacked by Yuri'." },
      { t: "Ficar no 4G mesmo", e: { sat: 4 }, r: "Prudente. Gostei." } ] },
  { id: "sms", titulo: "📱 SMS suspeito", sfx: "clink",
    texto: "Chega no seu celular: 'URGENTE: seu CPF será bloqueado. Regularize em bit.ly/cpf-urgente'.",
    opcoes: [
      { t: "Mostrar pro Noleto analisar", e: { sat: 10, pts: 60 }, flag: "opsec",
        r: "Phishing clássico! Olha esse link encurtado... vou denunciar agora." },
      { t: "Clicar só pra ver o que é", e: { sat: -8, enj: 5 }, r: "ME DÁ ESSE CELULAR AGORA." },
      { t: "Apagar e bloquear", e: { sat: 4 }, r: "Fez certo. Pena que eu não pude analisar." } ] },
  { id: "mainha", titulo: "☎️ Telefone tocando", sfx: "phone",
    texto: "O celular do Noleto toca. Na tela: 'MAINHA ❤️'.",
    opcoes: [
      { t: "Fazer sinal pra ele atender, de boa", e: { sat: 6 }, r: "Ele atende: 'Tô bem, mainha, tô comendo, sim!'" },
      { t: "Gritar 'MANDA UM BEIJO PRA ELA!'", e: { sat: 12 }, chance: 0.6,
        alt: { e: { sat: -4 }, r: "Mainha perguntou quem é esse doido gritando." },
        r: "Mainha mandou outro beijo e disse que tu é muito educado!" },
      { t: "Atender você mesmo", e: { sat: -6 }, r: "Oxe! Me dá isso aqui, rapaz!" } ] },
  { id: "conterraneo", titulo: "🦀 Um conterrâneo!", sfx: "laugh",
    texto: "Na mesa ao lado, alguém solta um sonoro 'OXE, VISSE!'. É pernambucano!",
    opcoes: [
      { t: "Chamar ele pra conversar", e: { sat: 9, en: -5 }, r: "Eles descobrem que são do mesmo bairro. Noleto tá radiante!" },
      { t: "Imitar o sotaque", e: { sat: -6 }, r: "Oxe, isso foi o quê? Um paulista gripado?" },
      { t: "Deixar quieto", e: {}, r: "Noleto dá um sorrisinho de reconhecimento pro conterrâneo." } ] },
  { id: "tropeco", titulo: "💥 Garçom tropeçou!", sfx: "whoosh",
    texto: "Um garçom tropeça e um espeto de linguiça cai do lado da mesa de vocês.",
    opcoes: [
      { t: "Ajudar o garçom", e: { sat: 4, pts: 30 }, flag: "amigoGarcom",
        r: "O garçom agradece e promete voltar com a melhor picanha da casa." },
      { t: "Gritar 'ÊÊÊÊÊ!' igual em festa", e: { sat: 5 }, r: "O salão inteiro grita junto. Noleto ri, o garçom não." },
      { t: "Pegar a linguiça do chão (regra dos 5 segundos)", e: { sat: 3, enj: 25, en: 6 },
        r: "Noleto: 'Tu é corajoso ou doido?'" } ] },
  { id: "freigilson", titulo: "🎶 Momento de fé", sfx: null,
    texto: "Noleto começa a cantarolar baixinho uma música do Frei Gilson.",
    opcoes: [
      { t: "Cantar junto", e: { sat: 10 }, r: "Por um minuto, a churrascaria virou um retiro espiritual." },
      { t: "Perguntar que música é", e: { sat: 6, en: -3 }, r: "Ele explica empolgado por 5 minutos." },
      { t: "Pedir pra ele parar", e: { sat: -8 }, r: "Ele para. E fica triste. Muito triste." } ] },
  { id: "meme", titulo: "😂 Olha esse vlene!", sfx: "laugh",
    texto: "Noleto vira o celular pra você, já rindo: 'Rapaz, olha isso aqui!'",
    opcoes: [
      { t: "KKKKKKKKKKKK", e: { sat: 7 }, r: "Vocês riem tanto que a mesa do lado olha." },
      { t: "Mandar um glene ainda melhor", e: { sat: 14, pts: 40 }, chance: 0.5,
        alt: { e: { sat: -5 }, r: "Esse glene é de 2014, amigo. Eu que te mandei." }, r: "PERA. Esse é muito bom. Salvei." },
      { t: "Não entendi...", e: { sat: -4 }, r: "Ele explica o vlene. O vlene morre." } ] },
  { id: "bocejo", titulo: "🥱 Um bocejo...", sfx: null,
    texto: "Noleto dá um bocejo discreto. A saudade do sofá está batendo.",
    opcoes: [
      { t: "Pedir dois cafezinhos", e: { sat: 6, en: 12, bar: 2 }, sfx: "pour", r: "Cafeína! Bateria recarregada." },
      { t: "Dizer 'ainda é cedo, bora!'", e: { sat: -5 }, r: "'Cedo pra quem?' — ele pergunta, sério." },
      { t: "Prometer que a próxima é em casa, com pizza", e: { sat: 9 }, r: "Agora sim tu falou a língua dele!" } ] },
  { id: "selfie", titulo: "📸 Registro histórico", sfx: "shutter",
    texto: "Primeiro encontro pessoalmente! Hora de registrar o momento?",
    opcoes: [
      { t: "Selfie com a picanha de fundo", e: { sat: 6, pts: 30 }, r: "Ficou ótima. A picanha saiu melhor que vocês." },
      { t: "Postar agora com localização em tempo real", e: { sat: -6 }, r: "Opsec, meu amigo! Agora todo mundo sabe onde a gente tá." },
      { t: "Postar só amanhã, sem marcar o lugar", e: { sat: 10, pts: 50 }, flag: "opsec", r: "ISSO! Posta depois. Segurança em primeiro lugar." } ] },
  { id: "buffet", titulo: "🥗 Buffet de saladas", sfx: null,
    texto: "Vocês passam pelo buffet. Tem salada, arroz, maionese... e um sushi meio suspeito.",
    opcoes: [
      { t: "Pegar uma salada leve", e: { bar: 3, enj: -12, en: 4 }, r: "Leve e digestiva. Seu estômago agradece." },
      { t: "Encarar o sushi do buffet", e: { enj: 20, en: 4, pts: 10 }, r: "Sushi em churrascaria. Corajoso." },
      { t: "Voltar pra mesa", e: {}, r: "Foco na carne." } ] },
  { id: "crianca", titulo: "🧒 Pequeno caos", sfx: "whoosh",
    texto: "Uma criança da mesa ao lado vira a sua fichinha pro vermelho e sai correndo.",
    opcoes: [
      { t: "Rir da situação", e: { sat: 3 }, ficha: "vermelha", r: "Noleto: 'Hacker em formação, essa criança.'" },
      { t: "Desvirar a ficha, com cara séria", e: {}, r: "A ordem foi restaurada." } ] },
  { id: "aula", titulo: "🧑‍🏫 Aula improvisada", sfx: null,
    texto: "Noleto pega um guardanapo e começa a desenhar como funciona uma criptografia de chave pública.",
    opcoes: [
      { t: "Prestar atenção e fazer perguntas", e: { sat: 10, en: -6 }, r: "Ele tá feliz demais. Tu aprendeu alguma coisa até." },
      { t: "Fingir que entendeu", e: { sat: 4 }, chance: 0.5, alt: { e: { sat: -5 }, r: "'Então me explica de volta.' ...Silêncio." },
        r: "Ele acredita. Por enquanto." },
      { t: "Usar o guardanapo pra limpar a boca", e: { sat: -6 }, r: "Era a chave privada! Agora tá suja de farofa." } ] },
];

/* eventos especiais (lógica própria) */
const EVENTOS_ESPECIAIS = ["quiz", "quiz", "quiz", "desafio"];

/* ---------- Israel Zanirati (personagem secundário) ----------
   Aparece aleatoriamente: às vezes só passa pela mesa (cameo),
   às vezes puxa um evento com escolhas. Se você convidar, ele senta
   por alguns turnos: segura o clima (a satisfação cai mais devagar)
   e solta comentários. Especialista em glenes (GIFs) e vlenes (vídeos):
   com ele na mesa, assuntos de Clenes valem ×1,5.                 */
const CONVIDADOS = {};
CONVIDADOS.israel = {
  id: "israel", nome: "Israel Zanirati", apelido: "Israel", cor: "#4aa8ff",
  perk: "Clenes valem ×1,5", catBonus: "meme",
  saudacoes: ["E aí, galera!", "Cheguei!", "Opa, opa!"], reacoesNoleto: ["Oxe, Israel?!", "Rapaz, o Israel!", "KKKK esse Israel..."],
  cameoOi: ["Ô, galera!", "Passando!", "ANIMALIZED DIVINIZED!", "Oi, Noleto!"],
  foto: "assets/personagens/israel.jpg",
  turnosNaMesa: 5,
  chegada: {
    id: "israel_chegada", titulo: "🙋 Olha quem apareceu!", sfx: "whoosh",
    texto: "Israel Zanirati surge do nada na porta da churrascaria, acenando: 'Rodízio sem me chamar, é?'",
    opcoes: [
      { t: "Puxar uma cadeira pra ele", e: { sat: 5 }, convidado: "senta", r: "Israel senta e já pega um pão de alho da mesa." },
      { t: "Fingir que não conhece", e: { sat: -3 }, r: "Noleto: 'Oxe, aquele não era o Israel?'" },
      { t: "Acenar e combinar outro dia", e: { sat: 2 }, r: "Israel faz um joinha e vai pra outra mesa." } ] },
  eventos: [
    { id: "israel_roubo", titulo: "🥷 Assalto à mão armada (de garfo)", sfx: "whoosh", precisaPrato: true,
      texto: "Israel passa pela mesa e rouba um pedaço de carne do seu prato, na maior cara de pau.",
      opcoes: [
        { t: "Deixar, é o Israel", e: { bar: -6, sat: 4 }, r: "Noleto ri da cena. 'Esse Israel não tem jeito.'" },
        { t: "Roubar um pão de alho dele de volta", e: { sat: 6, en: -3 }, r: "Vira uma guerra de talheres. O garçom finge que não viu." },
        { t: "Reclamar com o garçom", e: { sat: -3 }, r: "O garçom só ri. Ninguém te leva a sério." } ] },
    { id: "israel_brinde", titulo: "🍻 Um brinde!", sfx: "clink",
      texto: "Israel ergue um copo: 'Um brinde à amizade de internet que virou real!'",
      opcoes: [
        { t: "Brindar!", e: { sat: 7, en: 4 }, r: "Tim-tim! Até a mesa do lado brindou junto." },
        { t: "Fazer um discurso emocionado", e: { sat: 12, pts: 50 }, chance: 0.6,
          alt: { e: { sat: -3 }, r: "Ficou longo demais. Israel já tava no terceiro pão de alho." },
          r: "Noleto ficou com os olhos marejados. 'Rapaz... para com isso.'" },
        { t: "Brindar com água com gás", e: { sat: 3, enj: -5 }, r: "Responsável. Israel acha estranho, mas respeita." } ] },
    { id: "israel_historia", titulo: "📖 Israel e suas histórias", sfx: "laugh",
      texto: "Israel começa a contar uma história completamente absurda sobre o fim de semana dele.",
      opcoes: [
        { t: "Pedir mais detalhes", e: { sat: 6, en: -4 }, r: "A história fica cada vez mais absurda. Noleto chora de rir." },
        { t: "Rir alto", e: { sat: 4 }, r: "Israel se empolga e repete o final duas vezes." },
        { t: "Dizer que é mentira", e: { sat: -2 }, chance: 0.5, alt: { e: { sat: 6 }, r: "Israel mostra o vlene como prova. Era tudo verdade!" },
          r: "Israel fica ofendido por uns 4 segundos." } ] },
    { id: "israel_curadoria", titulo: "🎞️ O curador de glenes", sfx: "laugh",
      texto: "Israel, especialista mundial em glenes e vlenes, abre a galeria do celular: 'Escolhe um, que eu tenho um pra cada situação.'",
      opcoes: [
        { t: "Pedir o glene perfeito pra este momento", e: { sat: 8, pts: 40 }, r: "Ele acha em 2 segundos. É exatamente esta cena. Noleto fica impressionado." },
        { t: "Pedir o vlene mais antigo da coleção", e: { sat: 6, en: -3 }, r: "Um vlene de 2009 em 144p. Arqueologia pura. Noleto gargalha." },
        { t: "Desafiar: 'Duvido tu ter um glene de picanha'", e: { sat: 10, pts: 60 }, chance: 0.7,
          alt: { e: { sat: 2 }, r: "Pela primeira vez na vida, Israel não tem o glene. Ele fica abalado." },
          r: "Ele tem TRÊS. Um deles tá em câmera lenta. Lendário." } ] },
    { id: "israel_selfie", titulo: "🤳 Selfie do trio", sfx: "shutter",
      texto: "Israel saca o celular: 'Bora uma selfie dos três pra registrar!'",
      opcoes: [
        { t: "Selfie do trio, com careta", e: { sat: 6, pts: 40 }, r: "Ficou horrível. Ficou perfeita. Já virou clene." },
        { t: "Pode tirar, mas posta sem marcar o local", e: { sat: 8, pts: 40 }, flag: "opsec", r: "Noleto aprova: 'Isso! Opsec em primeiro lugar.'" },
        { t: "Fugir da foto", e: { sat: -2 }, r: "Você aparece borrado no fundo. Virou drene." } ] },
  ],
  cameos: [
    { t: "Israel passa correndo atrás do garçom da picanha: 'Ô, volta aqui!'", e: { sat: 2 } },
    { t: "Israel acena de longe, do outro lado do salão.", e: { sat: 1 } },
    { t: "Israel aparece, belisca a farofa da mesa e some.", e: { bar: -2 } },
    { t: "Israel grita 'NOLETOOO!' do outro lado do salão. Noleto se esconde atrás do cardápio.", e: { sat: 3 } },
    { t: "Israel manda um glene no grupo marcando vocês dois. Timing perfeito, como sempre.", e: { sat: 2 } },
    { t: "Israel passa e mostra um vlene no celular sem parar de andar. Noleto ri por 30 segundos.", e: { sat: 3 } },
  ],
  falasNaMesa: [
    "Concordo com tudo, mas cadê a picanha?",
    "Noleto, explica de novo esse negócio de hacker aí.",
    "Garçom! Mais pão de alho aqui, por favor!",
    "Rapaz, esse rodízio tá melhor que casamento.",
    "Eu só vim pela sobremesa, viu?",
    "Garçom! MDP! Mim dê papai essa picanha!",
    "Peraí que eu tenho um glene exatamente pra isso.",
    "Isso aí já virou vlene, pode ter certeza.",
    "Esse papo merece um glene. Mandando no grupo.",
  ],
  saida: "Bom, fui, galera! Juízo, vocês dois.",
};

/* ---------- André Jampa (personagem secundário) ----------
   Vlogueiro. Filma tudo. Com ele na mesa, conversa e eventos
   rendem ×1,3 de pontos (tá tudo indo pro vlog).                */
CONVIDADOS.jampa = {
  id: "jampa", nome: "André Jampa", apelido: "Jampa", cor: "#ff5fa2",
  foto: "assets/personagens/jampa.jpg", turnosNaMesa: 4,
  perk: "Pontos de conversa e eventos ×1,3 (vai tudo pro vlog)", ptsBonus: 1.3,
  saudacoes: ["OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ!", "#FIKAADIKA!", "SOU VLOGUEIRO JEQUITI BELEZA!"],
  reacoesNoleto: ["Rapaz... é o André Jampa?!", "Oxe, tem câmera ligada?", "KKKKK o Jampa!"],
  cameoOi: ["OLÁ OLÁ OLÁ!", "#FIKAADIKA!", "POSESEX!"],
  chegada: {
    id: "jampa_chegada", titulo: "📹 Gravando!", sfx: "applause",
    texto: "André Jampa entra na churrascaria filmando tudo com o celular: 'OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ, SOU VLOGUEIRO JEQUITI BELEZA #FIKAADIKA'",
    opcoes: [
      { t: "Chamar ele pra mesa (e pro vlog)", e: { sat: 4 }, convidado: "senta", r: "Jampa senta, ajeita o cabelo e vira a câmera pra vocês: '#FIKAADIKA: esse rodízio!'" },
      { t: "Pedir pra não filmar o Noleto (opsec!)", e: { sat: 7 }, flag: "opsec", r: "Noleto, aliviado: 'Valeu. Rosto em vlog é dado biométrico, visse.'" },
      { t: "Se esconder atrás do cardápio", e: { sat: -2 }, r: "Não funcionou. Você aparece no vlog como 'covarde'." } ] },
  eventos: [
    { id: "jampa_salve", titulo: "📣 Manda um salve!", sfx: "laugh",
      texto: "Jampa aponta a câmera pra você: 'UM SALVE PROS COVARDES E COVARDAS #FIKAADIKA POSESEX!' Agora é sua vez de mandar um salve.",
      opcoes: [
        { t: "Mandar um salve pros covardes e covardas", e: { sat: 6, pts: 40 }, r: "A churrascaria inteira aplaude. Noleto ri de nervoso." },
        { t: "Mandar um salve pro Frei Gilson", e: { sat: 9, pts: 40 }, r: "Noleto: 'Esse sim é um salve de respeito!'" },
        { t: "Fazer o #FIKAADIKA com a mão, em silêncio", e: { sat: 4 }, r: "Jampa aprova: 'Isso aí, low profile. #FIKAADIKA'" } ] },
    { id: "jampa_esporte", titulo: "💪 Diga sim ao esporte!", sfx: "whoosh",
      texto: "Jampa se levanta: 'DIGA SIM AO ESPORTE E NÃO ÀS DROGAS #FIKAADIKA! Bora 10 flexões no meio do salão?'",
      opcoes: [
        { t: "Fazer as 10 flexões", e: { en: -8, bar: -8, sat: 8, pts: 50 }, r: "O garçom para pra ver. Ajudou na digestão, pelo menos." },
        { t: "Dizer sim ao esporte... de assistir", e: { sat: 4 }, r: "Jampa: 'Também vale! Sentado, mas no esporte. #FIKAADIKA'" },
        { t: "Desafiar o Noleto a fazer junto", e: { sat: 6, en: -4 }, chance: 0.5,
          alt: { e: { sat: -4 }, r: "Noleto: 'Eu sou caseiro, rapaz. Meu esporte é o sofá.'" },
          r: "Noleto faz 3 flexões e declara vitória. Foi pro vlog." } ] },
    { id: "jampa_publi", titulo: "🧴 Publi no rodízio", sfx: "cash",
      texto: "Jampa tira um perfume da mochila: 'Essa publi é oferecimento JEQUITI BELEZA! Bora participar?'",
      opcoes: [
        { t: "Cheirar o perfume ao vivo", e: { enj: 8, sat: 4 }, r: "Perfume e picanha ao mesmo tempo. Seu estômago não curtiu." },
        { t: "Fazer a publi segurando a picanha", e: { sat: 6, pts: 60 }, r: "'Picanha e Jequiti: combinação #FIKAADIKA'. Virou vlene." },
        { t: "Perguntar se tem cupom de desconto", e: { sat: 7 }, chance: 0.5,
          alt: { e: { sat: 1 }, r: "'Cupom é pros fortes, não pros covardes.' Jampa desconversa." },
          r: "Ele te dá o cupom POSESEX10. Noleto chora de rir." } ] },
  ],
  cameos: [
    { t: "André Jampa passa filmando: 'OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ!' e some.", e: { sat: 2 } },
    { t: "Jampa grita do outro lado do salão: '#FIKAADIKA: PICANHA MAL PASSADA!'", e: { sat: 2 } },
    { t: "Jampa faz uma live da picanha passando. Você aparece no fundo, mastigando.", e: { sat: 1, pts: 20 } },
    { t: "Jampa: 'UM SALVE PROS COVARDES E COVARDAS!' A churrascaria inteira olha pra vocês.", e: { sat: 3 } },
  ],
  falasNaMesa: [
    "OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ, SOU VLOGUEIRO JEQUITI BELEZA #FIKAADIKA",
    "DIGA SIM AO ESPORTE E NÃO ÀS DROGAS #FIKAADIKA",
    "UM SALVE PROS COVARDES E COVARDAS #FIKAADIKA POSESEX",
    "Isso aqui vai pro vlog, hein!",
    "Dá um joinha pra câmera, Noleto!",
  ],
  saida: "FALOU, COVARDES E COVARDAS! #FIKAADIKA POSESEX",
};

/* ---------- Histórias ---------- */
const HISTORIA_ABERTURA = [
  { emoji: "💬", texto: "Anos de amizade pela internet. Clenes, drenes e frenes trocados às 3 da manhã. Glenes. Vlenes. Debates sobre criptografia. Áudios de 7 minutos." },
  { emoji: "📍", texto: "Hoje, finalmente, você vai conhecer o Lucas Noleto pessoalmente." },
  { emoji: "🔥", texto: "O lugar escolhido? Uma churrascaria rodízio. Carne infinita. Conversa infinita. ...Ou quase." },
  { emoji: "🛋️", texto: "O Noleto é caseiro. Se a conversa ficar chata, ele vai lembrar do sofá. E se você comer demais, quem vai embora é você." },
  { emoji: "⏰", texto: "Missão: manter o Noleto entretido, comer com sabedoria e aguentar firme até o restaurante fechar, às 23h." },
];

const VIBES = {
  tech: "Noleto chegou contando de um sistema que ele invadiu (com autorização, claro). Hoje ele tá na vibe tecnologia 💻.",
  fe:   "Noleto chegou com um terço no pulso e cantarolando. Hoje ele tá na vibe espiritual 🙏.",
  meme: "Noleto chegou mostrando clenes, glenes e vlenes no celular antes mesmo de sentar. Hoje ele tá na vibe clene 😂.",
  pe:   "Noleto chegou falando 'visse' a cada três palavras e com saudade de casa. Hoje ele tá na vibe Pernambuco 🦀.",
  casa: "Noleto chegou de moletom, falando que só saiu de casa por você. Hoje ele tá na vibe caseira 🛋️.",
};

const FINAIS = {
  fechou: {
    titulo: "🌙 O restaurante fechou!",
    sfx: "applause",
    alto: ["As luzes começam a apagar. Vocês são os últimos a sair.", "Na porta, Noleto te dá um abraço apertado.", "\"Rapaz, foi massa demais. Mas olha... da próxima é lá em casa, visse?\""],
    medio: ["O garçom começa a empilhar as cadeiras.", "Noleto se despede com um abraço meio desajeitado.", "\"Foi bom, viu? A gente se fala no Discord.\""],
    baixo: ["O restaurante fecha. Noleto já tava com o Uber chamado desde as 22h.", "\"Valeu pelo rodízio... a gente marca outro. Algum dia.\""],
  },
  conta: {
    titulo: "🧾 A conta, por favor!",
    sfx: "cash",
    alto: ["Você pede a conta no auge da noite. Saída de mestre.", "Noleto: \"Rapaz, saiu na hora certa! Ainda dá pra pegar o terço das 4h descansado.\""],
    medio: ["Vocês dividem a conta e saem pro estacionamento.", "\"Foi massa! Bora repetir... daqui a uns meses, que eu preciso recarregar.\""],
    baixo: ["Noleto quase pula da cadeira quando você pede a conta.", "\"Ah, que pena, já? (alívio visível)\""],
  },
  noleto: {
    titulo: "🏃 O Noleto foi embora...",
    sfx: "trombone",
    texto: ["Noleto olha o relógio de repente.", "\"Rapaz, lembrei que deixei o ferro ligado em casa.\"", "...Ele não tem ferro de passar.", "No grupo, minutos depois: \"Repúdio #FIKAADIKA.\""],
  },
  barriga: {
    titulo: "🤰 Você passou mal!",
    sfx: "trombone",
    texto: ["Aquele último pedaço foi o golpe final.", "Você se encosta na cadeira, sem conseguir respirar.", "Noleto chama um Uber pra você e manda: \"Te cuida, abestado.\""],
  },
  enjoo: {
    titulo: "🤢 Corrida pro banheiro!",
    sfx: "trombone",
    texto: ["Seu estômago declara guerra.", "Você sai correndo pro banheiro e não volta mais.", "Noleto paga a conta sozinho e manda áudio: \"Melhorou? (risos)\""],
  },
  energia: {
    titulo: "😴 Bateria social: 0%",
    sfx: "trombone",
    texto: ["Sem energia, você apoia o rosto na mão... e apaga.", "Noleto tira uma foto sua dormindo.", "No dia seguinte, no grupo: \"PANDIFIED IN SLEEP\"."],
  },
};

const TITULOS = [
  [0,    "Desconhecido do Twitter", "🥲"],
  [1200, "Colega de Discord", "🙂"],
  [2400, "Amigo de Verdade", "😄"],
  [3800, "Parça de Rodízio", "🤩"],
  [5200, "Melhor Amigo do Noleto", "🏆"],
];

const CONQUISTAS = [
  { id: "picanha",   nome: "Rei da Picanha",        desc: "Comeu 4+ picanhas",               pts: 200, teste: s => s.cont.picanha >= 4 },
  { id: "quiz",      nome: "Sabichão",              desc: "Acertou 2+ quizzes do Noleto",    pts: 200, teste: s => s.cont.quizOk >= 2 },
  { id: "opsec",     nome: "Opsec Nível Máximo",    desc: "Tomou 2+ decisões seguras",       pts: 150, teste: s => s.cont.opsec >= 2 },
  { id: "garcom",    nome: "Garçom Honorário",      desc: "Serviu o Noleto 4+ vezes",        pts: 150, teste: s => s.cont.serviu >= 4 },
  { id: "corte",     nome: "Fatia Perfeita",        desc: "3+ cortes perfeitos",             pts: 150, teste: s => s.cont.perfeito >= 3 },
  { id: "dourada",   nome: "Lenda Dourada",         desc: "Comeu a Picanha Dourada",         pts: 200, teste: s => s.cont.dourada >= 1 },
  { id: "aco",       nome: "Estômago de Aço",       desc: "Chegou a 90 de barriga e sobreviveu", pts: 200, teste: s => s.cont.barrigaMax >= 90 && s.fimTipo === "fechou" },
  { id: "combo",     nome: "Papo Afiado",           desc: "Combo de conversa ×2,5 ou mais",  pts: 200, teste: s => s.cont.comboMax >= 2.5 },
  { id: "lendaria",  nome: "Amizade Lendária",      desc: "Terminou com 90+ de satisfação",  pts: 300, teste: s => s.sat >= 90 && (s.fimTipo === "fechou" || s.fimTipo === "conta") },
  { id: "israel",    nome: "Amigo do Israel",       desc: "Dividiu a mesa com o Israel Zanirati", pts: 150, teste: s => s.cont.mesa.israel >= 1 },
  { id: "jampa",     nome: "Participação no Vlog",  desc: "Dividiu a mesa com o André Jampa",     pts: 150, teste: s => s.cont.mesa.jampa >= 1 },
  { id: "desafio",   nome: "Campeão do Coração",    desc: "Venceu o Desafio do Coração",     pts: 150, teste: s => s.cont.desafio >= 1 },
];
