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
  TURNOS: 50,           // 19:00 -> 00:00
  MIN_POR_TURNO: 6,
  HORA_INICIO: 19 * 60,
  TEMPO_ASSUNTO: 8,    // segundos para escolher um assunto
  TURNO_CONTA: 25,      // a partir de quando dá pra pedir a conta
  TURNO_SOBREMESA: 36,
  TURNO_ULTIMA: 46,
};

/* ---------- Cardápio ----------
   en = energia, bar = barriga, enj = enjoo, pts = pontos,
   nol = satisfação do Noleto se ele comer, peso = frequência   */
const CARDAPIO = [
  { id: "picanha", nome: "Picanha", img: "assets/img/picanha.jpg", emoji: "🥩", tipo: "carne",
    en: 22, bar: 14, pts: 60, nol: 8, peso: 5, corte: true,
    fala: ["Olha a picanha, chefe! Ao ponto!", "Picanha saindo da brasa agora!", "A rainha da casa: picanha!"],
    noletoFala: "Picanha é unanimidade, visse!" },
  { id: "fraldinha", nome: "Fraldinha", img: "assets/img/fraldinha.jpg", emoji: "🥩", tipo: "carne",
    en: 16, bar: 13, pts: 35, nol: 5, peso: 4,
    fala: ["Fraldinha suculenta, vai?", "Fraldinha no capricho!"], noletoFala: "Fraldinha é subestimada, rapaz." },
  { id: "alcatra", nome: "Alcatra", img: "assets/img/alcatra.jpg", emoji: "🥩", tipo: "carne",
    en: 15, bar: 13, pts: 30, nol: 4, peso: 4,
    fala: ["Alcatra com alho, senhor?", "Alcatra passando!"], noletoFala: "Alcatra é honesta." },
  { id: "costela", nome: "Costela no bafo", img: "assets/img/costela.jpg", emoji: "🍖", tipo: "carne",
    en: 18, bar: 25, pts: 45, nol: 6, peso: 3, corte: true,
    fala: ["Costela desmanchando, 12 horas no fogo!", "Costelinha, chefe?"], noletoFala: "Costela é abraço em forma de comida." },
  { id: "cordeiro", nome: "Carré de cordeiro", img: "assets/img/cordeiro.jpg", emoji: "🍖", tipo: "carne",
    en: 18, bar: 15, pts: 50, nol: 3, peso: 2, corte: true,
    fala: ["Carré de cordeiro, coisa fina!", "Cordeiro com hortelã?"], noletoFala: "Cordeiro... chique, hein?" },
  { id: "linguica", nome: "Linguiça toscana", img: "assets/img/linguica.jpg", emoji: "🌭", tipo: "carne",
    en: 12, bar: 17, pts: 20, nol: 4, peso: 4,
    fala: ["Linguicinha, vai uma?", "Linguiça artesanal!"], noletoFala: "Linguiça é clássico de churrasco." },
  { id: "coracao", nome: "Coração de frango", img: "assets/img/coracao.jpg", emoji: "❤️", tipo: "carne",
    en: 10, bar: 8, pts: 20, nol: -4, peso: 3,
    fala: ["Coraçãozinho, chefe?", "Coração de frango crocante!"], noletoFala: "Oxe, coração não... me dá agonia." },
  { id: "barriga", nome: "Barriga de porco", img: "assets/img/barriga.jpg", emoji: "🥓", tipo: "carne",
    en: 14, bar: 27, pts: 30, nol: 2, peso: 3,
    fala: ["Barriguinha de porco pururuca!", "Panceta crocante, vai?"], noletoFala: "Isso aí é colesterol com casquinha." },
  { id: "queijo", nome: "Queijo coalho", img: "assets/img/queijo.jpg", emoji: "🧀", tipo: "carne",
    en: 12, bar: 11, pts: 30, nol: 12, peso: 3,
    fala: ["Queijo coalho com melaço!", "Queijinho coalho no espeto!"], noletoFala: "QUEIJO COALHO! Lembrei de Porto de Galinhas, visse!" },
  { id: "frango", nome: "Frango com bacon", img: "assets/img/frango.jpg", emoji: "🥓", tipo: "carne",
    en: 12, bar: 18, pts: 20, nol: 3, peso: 3,
    fala: ["Frango enroladinho no bacon!"], noletoFala: "Frango com bacon é frango com autoestima." },
  { id: "cupim", nome: "Cupim", img: "assets/img/cupim.jpg", emoji: "🥩", tipo: "carne",
    en: 16, bar: 23, pts: 35, nol: 5, peso: 2,
    fala: ["Cupim macio, derretendo!"], noletoFala: "Cupim! Rapaz, que maciez." },
  { id: "polenta", nome: "Polenta frita", img: "assets/img/polenta.jpg", emoji: "🍟", tipo: "acomp",
    en: 4, bar: 20, pts: 5, nol: 2, peso: 3,
    fala: ["Polentinha frita, chefe? Sequinha!"], noletoFala: "Polenta enche e não sustenta, cuidado." },
  { id: "farofa", nome: "Farofa da casa", img: "assets/img/farofa.jpg", emoji: "🥣", tipo: "acomp",
    en: 6, bar: 11, pts: 10, nol: 3, peso: 2,
    fala: ["Mais farofa pra mesa?"], noletoFala: "Farofa é obrigatória, né." },
  { id: "paoalho", nome: "Pão de alho", img: "assets/img/paoalho.jpg", emoji: "🥖", tipo: "acomp",
    en: 8, bar: 15, pts: 15, nol: 6, peso: 3,
    fala: ["Pão de alho quentinho!"], noletoFala: "Pão de alho é patrimônio do churrasco." },
  { id: "abacaxi", fruta: true, nome: "Abacaxi com canela", img: "assets/img/abacaxi.jpg", emoji: "🍍", tipo: "acomp",
    en: 6, bar: -9, pts: 25, nol: 4, peso: 3,
    desc: "Digestivo! Esvazia um pouco a barriga.",
    fala: ["Abacaxi assado com canela, pra ajudar a digestão!"], noletoFala: "Abacaxi! Hora da frutificação." },
  { id: "sushi", nome: "Sushi (??)", img: "assets/img/sushi.jpg", emoji: "🍣", tipo: "acomp",
    en: 5, bar: 25, pts: 5, nol: -6, peso: 1,
    desc: "Sushi... numa churrascaria. Pesa MUITO no estômago.",
    fala: ["Sushi do buffet, chefe. Confia."], noletoFala: "Sushi em churrascaria? Nem pensar." },
  { id: "guarana", nome: "Guaraná", img: "assets/img/guarana.jpg", emoji: "🥤", tipo: "bebida",
    en: 12, bar: 8, pts: 15, nol: 6, peso: 2,
    fala: ["Um guaraná geladinho?"], noletoFala: "Guaraná é o refrigerante oficial da amizade." },
  { id: "agua", nome: "Água com gás", img: "assets/img/agua.jpg", emoji: "💧", tipo: "bebida",
    en: 2, bar: -18, pts: 10, nol: 2, peso: 2,
    desc: "Ajuda a digerir: esvazia a barriga.",
    fala: ["Água com gás e limão?"], noletoFala: "Água com gás. Escolha de quem sabe o que faz." },
  { id: "caipirinha", nome: "Caipirinha", img: "assets/img/caipirinha.jpg", emoji: "🍹", tipo: "bebida",
    en: 10, bar: 12, pts: 20, nol: 4, peso: 2,
    fala: ["Caipirinha de limão, caprichada!"], noletoFala: "Só uma, que amanhã tem compromisso." },
  { id: "cerveja", nome: "Cerveja", img: "assets/img/cerveja.jpg", emoji: "🍺", tipo: "bebida",
    en: 6, bar: 17, pts: 15, nol: 4, peso: 2,
    fala: ["Cervejinha trincando?"], noletoFala: "Uma gelada vai bem." },
  { id: "cafe", nome: "Cafezinho", img: "assets/img/cafe.jpg", emoji: "☕", tipo: "bebida",
    en: 18, bar: 1, pts: 15, nol: 6, peso: 1,
    desc: "Recarrega bastante a energia.",
    fala: ["Um cafezinho pra dar uma animada?"], noletoFala: "Café! O combustível do hacker." },
  // sobremesas (só a partir de CONFIG.TURNO_SOBREMESA)
  { id: "frutas", fruta: true, nome: "Salada de frutas", img: "assets/img/frutas.jpg", emoji: "🍉", tipo: "sobremesa",
    en: 10, bar: -4, pts: 35, nol: 9, peso: 3,
    desc: "Frutificação! Leve: dá energia e ainda esvazia um pouco a barriga.",
    fala: ["Salada de frutas fresquinha, quer frutificar?"], noletoFala: "Frutificação na sobremesa? Agora sim." },
  { id: "pudim", nome: "Pudim de leite", img: "assets/img/pudim.jpg", emoji: "🍮", tipo: "sobremesa",
    en: 14, bar: 17, pts: 40, nol: 10, peso: 3,
    fala: ["Pudim de leite, sem furinho!"], noletoFala: "Pudim sem furinho é obra de arte." },
  { id: "petit", nome: "Petit gâteau", img: "assets/img/petit.jpg", emoji: "🍫", tipo: "sobremesa",
    en: 15, bar: 19, pts: 40, nol: 8, peso: 3,
    fala: ["Petit gâteau com sorvete!"], noletoFala: "Chocolate quente com sorvete... perigo." },
  { id: "cocada", nome: "Cocada", img: "assets/img/cocada.jpg", emoji: "🥥", tipo: "sobremesa",
    en: 12, bar: 12, pts: 35, nol: 9, peso: 2,
    fala: ["Cocada nordestina, quer?"], noletoFala: "Cocada! Gosto de infância." },
];

const PICANHA_DOURADA = {
  id: "dourada", nome: "Picanha Dourada do Chef", img: "assets/img/picanha_ouro.jpg", emoji: "✨", tipo: "carne",
  en: 35, bar: 7, pts: 250, nol: 20, corte: true, rara: true,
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
  { cat: "tech", t: "Relembrar a era de ouro dos defacements no Zone-H", s: 9,
    r: "Rapaz, o Zone-H era a vitrine da época! Ficava horas vendo os mirrors. Pura arqueologia da internet.",
    f: { q: "E tu acompanhava o Zone-H também?", o: [
      ["Sim! Ficava vendo os mirrors dos defaces", 9, "Outro arqueólogo da internet! Respeito."],
      ["O que é Zone-H? Uma balada?", -6, "...Balada? Rapaz, tu tem muito a aprender."],
      ["Só via pelos glenes do Israel", 5, "KKKK o Israel salvava tudo, é verdade."] ] } },
  { cat: "tech", t: "Perguntar sobre a lenda do grupo hacker Protowave", s: 10,
    r: "PROTOWAVE! Rapaz, tu sabe das coisas. Essa história é longa, pede mais uma picanha aí.",
    f: { q: "E qual tua lembrança favorita do Protowave?", o: [
      ["As index pretas com letra verde neon", 10, "AS INDEX! Estética imortal. Protowave confirmed."],
      ["A trilha sonora em MIDI tocando no fundo", 9, "Aquele MIDI ainda toca na minha cabeça, visse."],
      ["Protowave? É marca de protetor solar?", -8, "...Repúdio #FIKAADIKA."] ] } },
  { cat: "tech", t: "Sugerir defacear o site da churrascaria pra ganhar picanha", s: -10,
    r: "OXE! Eu sou hacker ÉTICO, rapaz! Deface é crime. Fala baixo que o garçom tá ouvindo." },
  { cat: "tech", t: "Perguntar a diferença entre pentest e invasão", s: 8,
    r: "Autorização! Pentest tem contrato, escopo e relatório. Sem isso, é crime. Simples assim." },
  { cat: "tech", t: "Contar que tua senha é 'picanha123'", s: -7,
    r: "Rapaz... troca isso AGORA. E liga o 2FA. Tô falando sério." },
  { cat: "tech", t: "Pedir dicas de segurança da informação pra família", s: 7,
    r: "Gerenciador de senhas, 2FA e desconfiar de link no zap. Resolve 90% dos problemas da tua tia." },
  { cat: "tech", t: "Perguntar se ele já achou falha em algum site grande", s: 8,
    r: "Já reportei umas por bug bounty. Divulgação responsável, visse? Mas os detalhes ficam no NDA." },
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
  { cat: "meme", t: "Mandar um clene de idoso no grupo da família", s: 7,
    r: "Clene de idoso é patrimônio: rosa animada, fonte dourada e 'BOM DIA' com glitter. Perfeito." },
  { cat: "meme", t: "Mostrar um clene do anão Marquinhos", s: 8,
    r: "O anão Marquinhos é lenda! Esse eu ainda não tinha visto. Salvei." },
  { cat: "meme", t: "Relembrar um clene da Regina Casé", s: 7,
    r: "KKKKKK a Regina Casé rende clene pra uma vida inteira, visse." },
  { cat: "meme", t: "Resgatar um clene clássico do Tri Clenes", s: 9,
    r: "O Tri Clenes! Os clássicos não envelhecem.",
    f: { q: "E qual tua subcategoria de clene favorita?", o: [
      ["Clenes do anão Marquinhos", 10, "Escolha de quem entende do assunto!"],
      ["Clenes de idosos", 8, "Bom dia, flores do dia! Respeito."],
      ["Clenes da Regina Casé", 8, "Clássico. Não tem como errar."],
      ["Clene é coisa de criança", -8, "...Tu tá falando com o Noleto, rapaz."] ] } },
  { cat: "meme", t: "Mostrar um vlene de 3 minutos sem som", s: -2,
    r: "...Era pra ter som, né? (ele assiste até o fim por educação)" },
  { cat: "meme", t: "Perguntar qual o frene favorito dele", s: 6,
    r: "Rapaz, depende do dia. Hoje é qualquer glene com gato.",
    f: { q: "E o teu?", o: [
      ["Qualquer coisa com 'Pandified in sleep'", 8, "Pandified in sleep... Tu tem bom gosto."],
      ["Não curto clene", -6, "...Como assim? Como a gente é amigo, então?"],
      ["Os glenes que tu me manda às 3 da manhã", 10, "Hahaha, que honra!"] ] } },

  { cat: "meme", t: "Anunciar o Clene Awards 2026", s: 9,
    r: "CLENE AWARDS! Rapaz, eu já tenho discurso pronto.",
    f: { q: "E qual categoria tu vota primeiro?", o: [
      ["Pandified in sleep do ano", 10, "A categoria mais disputada! Tem foto de todo mundo."],
      ["Melhor vlene sem som", 6, "Categoria polêmica. Respeito a coragem."],
      ["Clene de idoso revelação", 8, "BOM DIA COM GLITTER CONCORRENDO! Amo."],
      ["Prefiro não premiar ninguém", -6, "Sem premiação? Aí não tem graça, rapaz."] ] } },
  { cat: "meme", t: "Mandar um drene tão antigo que tem marca d'água do Orkut", s: 5,
    r: "MARCA D'ÁGUA DO ORKUT KKKKK. Isso é peça de museu." },
  { cat: "meme", t: "Confessar que nunca entendeu a diferença entre drene e frene", s: -4,
    r: "Rapaz... a diferença é óbvia. ÓBVIA. (ele não explica)",
    f: { q: "Tá bom, então me diz: isso aqui é drene ou frene?", o: [
      ["Frene, claramente", 6, "Isso! Viu como tu sabia?"],
      ["Drene, com certeza", 6, "Isso! Viu como tu sabia?"],
      ["É um glene disfarçado", 9, "...Rapaz. Tu entendeu o sistema."] ] } },
  { cat: "meme", t: "Mandar um glene em 240p que pesa 9 MB", s: 4,
    r: "Carregou em 2 minutos e valeu cada segundo." },
  { cat: "meme", t: "Propor gravar um vlene da picanha caindo em câmera lenta", s: 7,
    r: "Câmera lenta + trilha épica = vlene do ano. Bora!" },
  { cat: "meme", t: "Dizer que glene se pronuncia 'jlene'", s: -5,
    r: "JLENE?! Rapaz, isso é pior que a discussão do GIF/JIF.",
    f: { q: "Então tu acha que se fala como?", o: [
      ["Glene, com G de glória", 9, "Exato. Com G de glória e de guaraná."],
      ["Jlene, e não volto atrás", -8, "Repúdio #FIKAADIKA. Formalmente."],
      ["Tanto faz, o importante é mandar", 5, "Resposta diplomática. Aceito."] ] } },
  { cat: "meme", t: "Revelar que tem 4 mil glenes salvos no celular", s: 7,
    r: "4 MIL? Tu é praticamente o Israel. Faz backup disso, pelo amor." },
  { cat: "meme", t: "Pedir pra fazer um frene com a foto do garçom", s: -4,
    r: "Foto do garçom sem consentimento? LGPD, rapaz! Pede pra ele primeiro." },
  { cat: "meme", t: "Mandar 'Noleto confirmed' em formato de glene", s: 8,
    r: "UM GLENE DE MIM MESMO?! Tô lisonjeado e assustado ao mesmo tempo." },
  { cat: "meme", t: "Perguntar se o 'Hacked by Yuri' já virou vlene", s: 6,
    r: "Já tem três versões. Uma com trilha de Matrix." },
  { cat: "meme", t: "Organizar o acervo de clenes do grupo em pastas", s: 8,
    r: "Pastas?! Glenes, Vlenes, Drenes, Frenes... Tu é o bibliotecário que esse grupo precisava.",
    f: { q: "E onde fica a pasta 'Tri Clenes'?", o: [
      ["Na raiz, em destaque, com estrela", 10, "Como deve ser. Patrimônio histórico."],
      ["Dentro de 'Diversos'", -5, "DIVERSOS?! O Tri Clenes em DIVERSOS?!"],
      ["Criptografada, com backup em 3 lugares", 9, "Opsec de clene. Tu me entende."] ] } },
  { cat: "meme", t: "Mandar o mesmo clene que ele te mandou ontem", s: -3,
    r: "...Amigo. Fui EU que te mandei esse. Ontem. Às 3 da manhã." },
  { cat: "meme", t: "Ensinar o 'ANIMALIZED DIVINIZED' pra mesa do lado", s: 6,
    r: "A mesa do lado agora grita ANIMALIZED DIVINIZED a cada picanha. Missão cumprida." },
  { cat: "pe", t: "Dizer que o melhor São João é o de Caruaru", s: 9,
    r: "CARUARU! A capital do forró! Tu tem bom gosto, visse.",
    f: { q: "E o de Campina Grande, então?", o: [
      ["Bonito, mas Caruaru é Caruaru", 9, "Resposta de pernambucano honorário!"],
      ["Campina Grande é melhor", -7, "Oxe... (ele fica em silêncio por 10 segundos)"],
      ["Bora nos dois esse ano?", 7, "Maratona junina! Gostei."] ] } },
  { cat: "outro", icone: "🌿", t: "Falar mal de coentro", s: -7,
    r: "Falar mal de coentro na frente de um nordestino? Corajoso. Errado, mas corajoso." },
  { cat: "casa", t: "Perguntar quantas horas por dia ele fica no Discord", s: 7,
    r: "Contando com o tempo em call mutado? Melhor nem calcular." },
  { cat: "tech", t: "Perguntar se ele usa gerenciador de senhas pros glenes", s: 6,
    r: "Os glenes ficam num cofre criptografado. Prioridades, né?" },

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
  { cat: "casa", t: "Propor uma frutificação coletiva na hora da sobremesa", s: 8,
    r: "Frutificação coletiva! Rapaz, tu sabe agradar um amigo." },
  { cat: "outro", icone: "🍌", t: "Confessar que não frutifica desde 2019", s: -6,
    r: "Desde 2019?! Rapaz... isso é um pedido de socorro. Frutifica, criatura!" },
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
      { t: "Clicar só pra ver o que é", e: { sat: -8, bar: 3 }, r: "ME DÁ ESSE CELULAR AGORA." },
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
      { t: "Pegar a linguiça do chão (regra dos 5 segundos)", e: { sat: 3, en: 6, bar: 15 },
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
  { id: "batalha", titulo: "⚔️ Batalha de clenes!", sfx: "whoosh",
    texto: "Noleto estala os dedos: 'Batalha de clenes, melhor de 3. Rodada 1: me mostra teu melhor glene.'",
    opcoes: [
      { t: "Glene de gato caindo do sofá", e: { sat: 3 }, seguir: "batalha2", r: "Clássico. Mas eu tenho um de gato caindo de DOIS sofás." },
      { t: "Glene do Israel dançando", e: { sat: 5 }, seguir: "batalha2", r: "KKKKKK covardia, esse é imbatível. Ponto teu!" },
      { t: "Desistir antes de começar", e: { sat: -4 }, r: "Arregou na batalha de clenes? Tá bom..." } ] },
  { id: "grupo", titulo: "📱 O grupo tá pegando fogo", sfx: "phone",
    texto: "O celular de vocês dois vibra sem parar: 300 mensagens novas no grupo, quase todas glenes.",
    opcoes: [
      { t: "Ler tudo agora", e: { sat: 6, en: -4 }, r: "Tinha um vlene do Pandified in sleep. Valeu cada mensagem." },
      { t: "Responder com um glene de 'acabei de chegar'", e: { sat: 8, pts: 30 }, r: "Timing perfeito. O grupo responde com 40 glenes." },
      { t: "Silenciar o grupo", e: { sat: -5 }, r: "Silenciar o grupo é traição, rapaz." } ] },
  { id: "viral", titulo: "📈 Seu vlene viralizou!", sfx: "applause",
    texto: "Aquele vlene que você mandou semana passada tá com 10 mil visualizações. Noleto aparece no fundo.",
    opcoes: [
      { t: "Comemorar com o Noleto", e: { sat: 6 }, r: "Noleto: 'Fama, finalmente. Só não marca meu @.'" },
      { t: "Borrar o rosto do Noleto no vídeo", e: { sat: 10 }, flag: "opsec", r: "Noleto, emocionado: 'Isso é amizade de verdade.'" },
      { t: "Pedir pra ele assinar um autógrafo", e: { sat: 2, pts: 40 }, r: "Ele assina 'Noleto confirmed' no guardanapo." } ] },
  { id: "telao", titulo: "📺 A TV do salão", sfx: "laugh",
    texto: "A TV da churrascaria trava no meio de um comercial, com o apresentador fazendo uma careta perfeita.",
    opcoes: [
      { t: "Tirar print: nasceu um clene", e: { sat: 8, pts: 30 }, r: "Clene fresquinho, direto da fonte. Noleto salva na hora." },
      { t: "Gritar 'ANIMALIZED DIVINIZED' pra TV", e: { sat: 5 }, r: "Metade do salão grita junto. A outra metade pede a conta." },
      { t: "Chamar o garçom pra arrumar", e: { sat: -2 }, r: "Ele arruma. O clene se perdeu pra sempre." } ] },
  { id: "garcom_clene", titulo: "🧑‍🍳 O garçom também manda clene", sfx: "laugh",
    texto: "O garçom vê vocês rindo e mostra o celular: 'Vocês já viram esse?' É um clene de idoso.",
    opcoes: [
      { t: "Trocar contatos pra trocar clenes", e: { sat: 5 }, flag: "amigoGarcom", r: "Amizade selada. A próxima picanha é por conta da casa." },
      { t: "Mostrar um do Tri Clenes de volta", e: { sat: 7, pts: 30 }, r: "O garçom gargalha tanto que derruba a farofa." },
      { t: "Fingir que já viu", e: { sat: -2 }, r: "Ele percebe. Fica um clima." } ] },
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
      { t: "Frutificar no buffet de frutas", e: { bar: -6, en: 6, sat: 4 }, fruta: true, r: "Frutificação concluída! Noleto aprova com um joinha." },
      { t: "Encarar o sushi do buffet", e: { en: 4, pts: 10, bar: 12 }, r: "Sushi em churrascaria. Corajoso." },
      { t: "Voltar pra mesa", e: {}, r: "Foco na carne." } ] },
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
   e solta comentários. Especialista em glenes (GIFs) e vlenes (vídeos). */
const CONVIDADOS = {};
CONVIDADOS.israel = {
  id: "israel", nome: "Israel Zanirati", apelido: "Israel", cor: "#4aa8ff",
  perk: "Enquanto ele estiver na mesa, o humor do Noleto cai bem mais devagar",
  saudacoes: ["E aí, galera!", "Cheguei!", "ANDRÉ JAMPA ANIMALIZED!"], reacoesNoleto: ["Oxe, Israel?!", "Rapaz, o Israel!", "KKKK esse Israel..."],
  cameoOi: ["Ô, galera!", "ANDRÉ JAMPA ANIMALIZED!", "ANIMALIZED DIVINIZED!", "Oi, Noleto!"],
  foto: "assets/personagens/israel.jpg",
  turnosNaMesa: 5,
  // dinâmicas: categoria de assunto que ele curte e reação quando ganha comida
  curte: "meme", curteTag: "Israel curte",
  curteFala: ["ISSO! Esse dá glene!", "Esse vira vlene, certeza.", "ANIMALIZED! Puxa mais desse!"],
  ganhouComida: ["Obrigado, {nome}! Fico mais um pouco então.", "Picanha grátis? Vou ficar até fechar!", "Tu é dos meus, {nome}."],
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
        { t: "Brindar com água com gás", e: { sat: 3, bar: -3 }, r: "Responsável. Israel acha estranho, mas respeita." } ] },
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
        { t: "Pedir um clássico do Tri Clenes", e: { sat: 9, pts: 40 }, r: "Israel abre a pasta 'TRI CLENES - NÃO APAGAR'. Noleto aplaude de pé." },
        { t: "Pedir o glene perfeito pra este momento", e: { sat: 8, pts: 40 }, r: "Ele acha em 2 segundos. É exatamente esta cena. Noleto fica impressionado." },
        { t: "Desafiar: 'Duvido tu ter um glene de picanha'", e: { sat: 10, pts: 60 }, chance: 0.7,
          alt: { e: { sat: 2 }, r: "Pela primeira vez na vida, Israel não tem o glene. Ele fica abalado." },
          r: "Ele tem TRÊS. Um deles tá em câmera lenta. Lendário." } ] },
    { id: "israel_parimpar", titulo: "✊ Par ou ímpar", sfx: "whoosh",
      texto: "Israel estica a mão pra você: 'Par ou ímpar valendo quem paga a sobremesa, {nome}!'",
      opcoes: [
        { t: "Par!", e: { sat: 6, pts: 50 }, chance: 0.5, alt: { e: { sat: -2 }, r: "Deu ímpar. Israel comemora como gol em final de Copa." },
          r: "Deu par! Israel paga a sobremesa resmungando. Noleto ri." },
        { t: "Ímpar!", e: { sat: 6, pts: 50 }, chance: 0.5, alt: { e: { sat: -2 }, r: "Deu par. Israel dança no meio do salão." },
          r: "Deu ímpar! Israel jura que foi roubado." },
        { t: "Propor que o perdedor frutifique um abacaxi inteiro", e: { sat: 8 }, r: "Israel perde e frutifica o abacaxi. Vira vlene na hora." } ] },
    { id: "israel_wifi", titulo: "📶 Israel quer Wi-Fi", sfx: "dialup",
      texto: "Israel cutuca o Noleto: 'Tu que é hacker, descobre a senha do Wi-Fi daqui pra mim? Preciso mandar um glene.'",
      opcoes: [
        { t: "Defender o Noleto: 'Ele é hacker ÉTICO!'", e: { sat: 9 }, flag: "opsec", r: "Noleto: 'Obrigado, {nome}. Alguém me entende nesta mesa.'" },
        { t: "Incentivar: 'Bora, Noleto, rapidinho!'", e: { sat: -7 }, r: "Noleto cruza os braços. Israel finge que não pediu nada." },
        { t: "Perguntar a senha pro garçom", e: { sat: 5 }, r: "A senha é 'picanha123'. Noleto fica em choque com a segurança." } ] },
    { id: "israel_debate", titulo: "🥊 Israel × Noleto", sfx: "laugh",
      texto: "Israel e Noleto começam a discutir qual foi o melhor glene do ano. Os dois olham pra você esperando o voto de minerva.",
      opcoes: [
        { t: "Votar no glene do Noleto", e: { sat: 8 }, r: "Noleto ergue os braços. Israel promete vingança em forma de vlene." },
        { t: "Votar no glene do Israel", e: { sat: -3 }, r: "Israel comemora. Noleto: 'Tá bom... tá bom.'" },
        { t: "Declarar empate e pedir um clene do Tri Clenes", e: { sat: 6, pts: 40 }, r: "Diplomacia de mestre. Os dois aceitam, contrariados." } ] },
    { id: "israel_passador", titulo: "🍢 Amigo do passador", sfx: "sizzle",
      texto: "Israel fica amigo do passador e volta com um espeto INTEIRO de picanha: 'Falei que era aniversário do Noleto.'",
      opcoes: [
        { t: "Atacar a picanha", e: { en: 18, bar: 16, pts: 60 }, r: "Picanha infinita. Seu estômago pede calma." },
        { t: "Oferecer pro Noleto primeiro", e: { sat: 10 }, r: "Noleto: 'Nem é meu aniversário... mas aceito, visse.'" },
        { t: "Dividir entre os três", e: { en: 9, bar: 8, sat: 5 }, r: "Justiça e picanha. Israel ainda rouba a melhor fatia." } ] },
    { id: "israel_microfone", titulo: "🎤 Israel no microfone", sfx: "applause",
      texto: "A mesa ao lado tem um aniversário com microfone. Israel pega o microfone e aponta pra vocês.",
      opcoes: [
        { t: "Filmar tudo (vai virar vlene)", e: { sat: 7, pts: 30 }, r: "O vlene já tem 40 visualizações no grupo." },
        { t: "Subir no palco junto", e: { sat: -4, en: -4 }, r: "Noleto, caseiro, quer sumir debaixo da mesa." },
        { t: "Gritar 'ANDRÉ JAMPA ANIMALIZED!'", e: { sat: 6 }, r: "Israel repete no microfone. O salão inteiro grita junto. Ninguém sabe por quê." } ] },
    { id: "israel_tribunal", titulo: "⚖️ Tribunal dos Glenes", sfx: "laugh",
      texto: "Israel declara aberta a sessão: 'Réu: um glene de gato tocando teclado. Acusação: foi repostado 40 vezes no grupo.'",
      opcoes: [
        { t: "Pedir a palavra pela defesa", e: { sat: 3 }, seguir: "tribunal2", r: "Israel: 'Concedido. Capriche.'" },
        { t: "Culpado! Repost é crime", e: { sat: 4 }, r: "Israel arquiva o glene numa pasta chamada 'PRESÍDIO'." },
        { t: "Pedir que o Noleto seja o juiz", e: { sat: 8 }, r: "Noleto ajeita os óculos: 'Inocente. Glene de gato é sagrado.'" } ] },
    { id: "israel_pao", titulo: "🥖 Israel e os pães de alho", sfx: "whoosh",
      texto: "Você percebe que o bolso da jaqueta do Israel está estranhamente cheio... e cheira a alho.",
      opcoes: [
        { t: "Perguntar o que tem no bolso", e: { sat: 3 }, seguir: "pao2", r: "Israel olha pros lados: 'Senta mais perto.'" },
        { t: "Fingir que não viu", e: { sat: 2 }, r: "Israel pisca pra você. Agora você é cúmplice, querendo ou não." },
        { t: "Pegar um pão do bolso dele", e: { en: 6, bar: 4, sat: 4 }, r: "Israel: 'Taxa de silêncio. Justo.'" } ] },
    { id: "israel_glene_fisico", titulo: "🖨️ O glene físico", sfx: "laugh",
      texto: "Israel tira da mochila uma folha A4: um glene IMPRESSO. 'Edição de colecionador. Só existem duas.'",
      opcoes: [
        { t: "Pedir um autógrafo no glene", e: { sat: 6, pts: 30 }, r: "Israel assina 'ANDRÉ JAMPA ANIMALIZED'. Ninguém sabe por quê." },
        { t: "Explicar que GIF impresso não mexe", e: { sat: -3 }, r: "Israel: 'Mexe sim, se tu balançar o papel.' Ele balança. Mexe." },
        { t: "Fazer um vlene do glene físico", e: { sat: 8 }, r: "Um vlene de um glene impresso. Metalinguagem pura. Noleto aplaude." } ] },
    { id: "israel_passador_dia", titulo: "🍢 Passador por um dia", sfx: "sizzle",
      texto: "Israel some e volta com um avental e um espeto: 'Convenci o passador a me deixar servir uma mesa. Qual vai ser?'",
      opcoes: [
        { t: "Servir a nossa mesa, óbvio", e: { en: 10, bar: 10, sat: 5 }, r: "Israel corta a picanha com a precisão de um cirurgião. Dos ruins, mas corta." },
        { t: "Servir a mesa do aniversário", e: { sat: 8 }, chance: 0.6, alt: { e: { sat: -3 }, r: "Israel derruba um coração de frango no bolo. Corre de volta pra mesa." },
          r: "A mesa do aniversário aplaude. Israel recebe gorjeta." },
        { t: "Pedir pra ele devolver o espeto", e: { sat: -2 }, r: "Israel devolve, mas leva o avental de lembrança." } ] },
    { id: "israel_previsao", titulo: "🔮 Israel, o vidente", sfx: "whoosh",
      texto: "Israel fecha os olhos e encosta dois dedos na testa: 'Estou vendo... o próximo glene que o Noleto vai mandar no grupo.'",
      opcoes: [
        { t: "'E qual é?'", e: { sat: 5 }, r: "'Um gato. Às 3 da manhã.' Noleto, assustado: 'Como ele sabe?!'" },
        { t: "Pedir pra prever o fim da noite", e: { sat: 4, pts: 30 }, r: "'Vejo... picanha. E um Pandified in sleep no Uber.' Provável." },
        { t: "Desmascarar o vidente", e: { sat: -2 }, r: "Israel: 'O ceticismo bloqueia minhas energias.'" } ] },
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
    { t: "Israel sobe numa cadeira e grita: 'ANDRÉ JAMPA ANIMALIZED!'. Ninguém entende. Noleto chora de rir.", e: { sat: 3 } },
    { t: "Israel aparece, belisca a farofa da mesa e some.", e: { bar: -2 } },
    { t: "Israel pergunta pro garçom se o coração de frango é 'animalized'. O garçom não responde.", e: { sat: 2 } },
    { t: "Israel passa frutificando um abacaxi inteiro, como se fosse normal.", e: { sat: 3 } },
    { t: "Israel tira uma foto do Noleto piscando: 'PANDIFIED IN SLEEP!'. Noleto protesta.", e: { sat: 2 } },
    { t: "Israel passa com o guardanapo amarrado como capa: 'GLENE MAN!'. Some no banheiro.", e: { sat: 3 } },
    { t: "Israel tenta pagar uma caipirinha com um glene. O caixa não aceita.", e: { sat: 2 } },
    { t: "Israel ensina o garçom a dizer 'ANIMALIZED DIVINIZED'. O garçom repete, inseguro.", e: { sat: 3 } },
    { t: "Israel grava um vlene da farofa caindo em câmera lenta. Narra como documentário.", e: { sat: 2 } },
    { t: "Israel aparece com um abacaxi inteiro debaixo do braço: 'Frutificação em andamento.'", e: { sat: 2 } },
    { t: "Israel mostra pra mesa do lado um clene do anão Marquinhos. A mesa do lado adota o Israel.", e: { sat: 2 } },
    { t: "Israel grita 'NOLETOOO!' do outro lado do salão. Noleto se esconde atrás do cardápio.", e: { sat: 3 } },
    { t: "Israel manda um glene no grupo marcando vocês dois. Timing perfeito, como sempre.", e: { sat: 2 } },
    { t: "Israel passa e mostra um vlene no celular sem parar de andar. Noleto ri por 30 segundos.", e: { sat: 3 } },
  ],
  falasNaMesa: [
    "Concordo com tudo, mas cadê a picanha?",
    "Noleto, explica de novo esse negócio de hacker aí.",
    "Garçom! Mais pão de alho aqui, por favor!",
    "Rapaz, esse rodízio tá melhor que casamento.",
    "{nome}, tu tá comendo pouco, hein! Frutifica pelo menos.",
    "Noleto, tu já hackeou alguém hoje? Brincadeira, hacker ético, eu sei.",
    "Noleto, conta pro {nome} a história do Protowave! Tenho o glene salvo.",
    "Achei um mirror antigo no Zone-H. Vou mandar no grupo, aguardem.",
    "Olha o passador da picanha vindo! Disfarça, disfarça.",
    "Esse garçom tem cara de quem curte clene de idoso.",
    "Gente, achei um drene de 2011 no backup. Preparem-se.",
    "Noleto, posso fazer um frene teu? Prometo que é respeitoso. Quase.",
    "Esse momento merece um glene. Pera, tô procurando.",
    "Quem pegou meu pão de alho? Tinha 14, agora tem 13.",
    "Tri Clenes nunca morre. Só vira backup.",
    "{nome}, me manda teus glenes depois. Preciso atualizar o acervo.",
    "Eu só vim pela sobremesa, viu? Quero frutificar.",
    "Garçom! MDP! Mim dê papai essa picanha!",
    "ANDRÉ JAMPA ANIMALIZED!",
    "Cadê o Jampa? ANDRÉ JAMPA ANIMALIZED!",
    "Peraí que eu tenho um glene exatamente pra isso.",
    "Isso aí já virou vlene, pode ter certeza.",
    "Esse papo merece um glene. Mandando no grupo.",
  ],
  saida: "Bom, fui, galera! Juízo, vocês dois.",
};

/* ---------- André Jampa (personagem secundário) ----------
   Vlogueiro. Filma tudo. Sentado, também segura o clima da mesa. */
CONVIDADOS.jampa = {
  id: "jampa", nome: "André Jampa", apelido: "Jampa", cor: "#ff5fa2",
  foto: "assets/personagens/jampa.jpg", turnosNaMesa: 4,
  curte: "pe", curteTag: "Jampa curte",
  curteFala: ["NORDESTE REPRESENTA! #FIKAADIKA", "Isso vai pro vlog! #FIKAADIKA", "UM SALVE PRO NORDESTE!"],
  ganhouComida: ["Comida de graça no vlog! #FIKAADIKA", "Valeu, {nome}! Fico mais um pouco. POSESEX!", "DIGA SIM À PICANHA! #FIKAADIKA"],
  perk: "Enquanto ele estiver na mesa, o humor do Noleto cai bem mais devagar",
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
        { t: "Cheirar o perfume ao vivo", e: { sat: 4, bar: 5 }, r: "Perfume e picanha ao mesmo tempo. Seu estômago não curtiu." },
        { t: "Fazer a publi segurando a picanha", e: { sat: 6, pts: 60 }, r: "'Picanha e Jequiti: combinação #FIKAADIKA'. Virou vlene." },
        { t: "Perguntar se tem cupom de desconto", e: { sat: 7 }, chance: 0.5,
          alt: { e: { sat: 1 }, r: "'Cupom é pros fortes, não pros covardes.' Jampa desconversa." },
          r: "Ele te dá o cupom POSESEX10. Noleto chora de rir." } ] },
    { id: "jampa_entrevista", titulo: "🎙️ Entrevista no vlog", sfx: "applause",
      texto: "Jampa monta um tripé em cima do vinagrete: 'Entrevista exclusiva! Noleto, como é ser o maior hacker ético do Nordeste?'",
      opcoes: [
        { t: "Deixar o Noleto responder", e: { sat: 5 }, seguir: "entrevista2", r: "Noleto: 'É... responsabilidade. E muita picanha.' Jampa: 'PRÓXIMA!'" },
        { t: "Responder no lugar dele", e: { sat: -3 }, seguir: "entrevista2", r: "Noleto: 'Ele fala como se fosse meu assessor.' Jampa ri e continua." },
        { t: "Pedir pra desligar a câmera (opsec)", e: { sat: 7 }, flag: "opsec", r: "Noleto: 'Obrigado. Cara de hacker em vlog não dá.'" } ] },
    { id: "jampa_unboxing", titulo: "📦 Unboxing da picanha", sfx: "sizzle",
      texto: "Jampa pede uma picanha embrulhada no papel-alumínio só pra fazer um unboxing: 'O QUE SERÁ QUE TEM AQUI? #FIKAADIKA'",
      opcoes: [
        { t: "Fazer a narração dramática", e: { sat: 6, pts: 40 }, r: "'É... uma PICANHA.' Jampa finge surpresa. Vlene do ano." },
        { t: "Comer a picanha do unboxing", e: { en: 10, bar: 8, sat: 3 }, r: "Jampa: 'Ele comeu o conteúdo, galera. Repúdio #FIKAADIKA.'" },
        { t: "Dar 5 estrelas pro produto", e: { sat: 4 }, r: "'Avaliação 5 estrelas. Embalagem: alumínio. Sabor: animalized.'" } ] },
    { id: "jampa_react", titulo: "🎬 React no rodízio", sfx: "laugh",
      texto: "Jampa decide fazer um react de vlenes antigos do grupo ali mesmo, com o celular apoiado na jarra de suco.",
      opcoes: [
        { t: "Reagir exageradamente a tudo", e: { sat: 7, en: -3 }, r: "Você grita até num vlene de 3 minutos sem som. Jampa: 'PROFISSIONAL!'" },
        { t: "Pedir o react do Pandified in sleep", e: { sat: 9 }, r: "Noleto aparece dormindo no vlene. Ele fica vermelho e ri." },
        { t: "Ficar sério, julgando", e: { sat: -2 }, r: "Jampa: 'Temos um crítico na mesa. Covarde, mas crítico.'" } ] },
    { id: "jampa_patrocinio", titulo: "🤝 Patrocínio", sfx: "cash",
      texto: "Jampa chama o gerente: 'Vamos fechar parceria? Rodízio grátis em troca de um salve pros covardes e covardas!'",
      opcoes: [
        { t: "Ajudar na negociação", e: { sat: 6 }, chance: 0.5, alt: { e: { sat: -2 }, r: "O gerente recusa. Jampa: 'Covarde. Mas respeito.'" },
          r: "O gerente topa um pudim grátis. Jampa comemora como contrato milionário." },
        { t: "Fingir que não conhece o Jampa", e: { sat: 3 }, r: "Não funciona. Ele te marca no vlog como 'sócio'." },
        { t: "Oferecer o Noleto como garoto-propaganda", e: { sat: -5 }, r: "Noleto: 'NEM PENSAR. Meu rosto é dado sensível.'" } ] },
    { id: "jampa_coreografia", titulo: "💃 A coreografia do #FIKAADIKA", sfx: "applause",
      texto: "Jampa inventou uma coreografia pro #FIKAADIKA e quer gravar com a mesa inteira. Já está contando: '5, 6, 7, 8!'",
      opcoes: [
        { t: "Dançar com tudo", e: { sat: 7, en: -5, bar: -5 }, r: "A mesa do lado entra na dança. Ajudou na digestão." },
        { t: "Fazer só o gesto com a mão", e: { sat: 4 }, r: "Jampa: 'Versão low profile. Aprovada.'" },
        { t: "Puxar o Noleto pra dançar", e: { sat: 5 }, chance: 0.5, alt: { e: { sat: -4 }, r: "Noleto se esconde atrás do cardápio. Caseiro não dança." },
          r: "Noleto faz um passinho tímido. Vai ser o vlene mais visto do mês." } ] },
  ],
  cameos: [
    { t: "André Jampa passa filmando: 'OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ!' e some.", e: { sat: 2 } },
    { t: "Jampa grita do outro lado do salão: '#FIKAADIKA: PICANHA MAL PASSADA!'", e: { sat: 2 } },
    { t: "Do fundo do salão, alguém responde ao Jampa: 'ANDRÉ JAMPA ANIMALIZED!'. É o Israel, claro.", e: { sat: 3 } },
    { t: "Jampa faz uma live da picanha passando. Você aparece no fundo, mastigando.", e: { sat: 1, pts: 20 } },
    { t: "Jampa: 'UM SALVE PROS COVARDES E COVARDAS!' A churrascaria inteira olha pra vocês.", e: { sat: 3 } },
    { t: "Jampa passa filmando o próprio reflexo na jarra de suco: 'O ângulo perfeito existe.'", e: { sat: 2 } },
    { t: "Jampa grita 'DIGA SIM AO ESPORTE!' e sai correndo pelo salão. Volta ofegante.", e: { sat: 3 } },
    { t: "Jampa faz um unboxing do pão de queijo na mesa do lado. Ninguém pediu.", e: { sat: 2 } },
    { t: "Jampa passa e cola um adesivo #FIKAADIKA no seu copo.", e: { sat: 2, pts: 20 } },
    { t: "Jampa entrevista o passador: 'Qual o segredo da picanha?' O passador responde 'sal'.", e: { sat: 3 } },
  ],
  falasNaMesa: [
    "OLÁ OLÁ OLÁ OLÁ OLÁ OLÁ, SOU VLOGUEIRO JEQUITI BELEZA #FIKAADIKA",
    "DIGA SIM AO ESPORTE E NÃO ÀS DROGAS #FIKAADIKA",
    "UM SALVE PROS COVARDES E COVARDAS #FIKAADIKA POSESEX",
    "Isso aqui vai pro vlog, hein!",
    "Dá um joinha pra câmera, Noleto!",
    "Galera do vlog: isso aqui é um rodízio RAIZ. #FIKAADIKA",
    "Noleto, faz o #FIKAADIKA com a mão, só uma vez!",
    "{nome}, tu tem cara de quem dá bom no vlog.",
    "Esse coração de frango merece um unboxing.",
    "Próximo vlog: '24 horas dentro de um rodízio'. Quem topa?",
    "UM SALVE PRO GARÇOM, O VERDADEIRO ATLETA! #FIKAADIKA",
  ],
  saida: "FALOU, COVARDES E COVARDAS! #FIKAADIKA POSESEX",
};

/* ---------- Histórias ---------- */
const HISTORIA_ABERTURA = [
  { emoji: "💬", texto: "Anos de amizade pela internet. Clenes, drenes e frenes trocados às 3 da manhã. Glenes. Vlenes. Debates sobre criptografia. Áudios de 7 minutos." },
  { emoji: "📍", texto: "Hoje, finalmente, você vai conhecer o Lucas Noleto pessoalmente." },
  { emoji: "🔥", texto: "O lugar escolhido? Uma churrascaria rodízio. Carne infinita. Conversa infinita. ...Ou quase." },
  { emoji: "🛋️", texto: "O Noleto é caseiro. Se a conversa ficar chata, ele vai lembrar do sofá. E se você comer demais, quem vai embora é você." },
  { emoji: "⏰", texto: "Missão: manter o Noleto entretido, comer com sabedoria e aguentar firme até o restaurante fechar, à meia-noite." },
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
    alto: ["Meia-noite. As luzes começam a apagar. Vocês são os últimos a sair.", "Na porta, Noleto te dá um abraço apertado.", "\"Rapaz, foi massa demais. Mas olha... da próxima é lá em casa, visse?\""],
    medio: ["O garçom começa a empilhar as cadeiras.", "Noleto se despede com um abraço meio desajeitado.", "\"Foi bom, viu? A gente se fala no Discord.\""],
    baixo: ["O restaurante fecha. Noleto já tava com o Uber chamado desde as 23h.", "\"Valeu pelo rodízio... a gente marca outro. Algum dia.\""],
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

// [pontos mínimos, título, emoji, frase]
const TITULOS = [
  [0,    "Desconhecido do Twitter",  "🥲", "Noleto ainda tá tentando lembrar de onde te conhece."],
  [600,  "Seguidor Silencioso",      "👀", "Você curte tudo, mas nunca comenta."],
  [1200, "Colega de Discord",        "🙂", "Call de vez em quando, sempre mutado."],
  [1800, "Membro do Grupo do Zap",   "📱", "Finalmente adicionado. Agora aguenta os 300 glenes por dia."],
  [2500, "Amigo de Verdade",         "😄", "Já recebe áudio de 7 minutos. É oficial."],
  [3200, "Parça de Rodízio",         "🤩", "O garçom já sabe teu nome e teu ponto da carne."],
  [3900, "Curador de Clenes",        "😂", "Teus glenes têm a curadoria aprovada pelo Israel."],
  [4600, "Cúmplice do Pão de Alho",  "🥖", "Israel confia em você pras missões mais delicadas."],
  [5300, "Melhor Amigo do Noleto",   "🏆", "Ele te liga. Por voz. Voluntariamente."],
  [6000, "Irmão de Outra Mãe",       "🫂", "A mainha do Noleto já pergunta por você."],
  [6800, "Lenda do Tri Clenes",      "👑", "Teu nome vai pra pasta 'TRI CLENES - NÃO APAGAR'."],
  [7600, "NOLETO CONFIRMED",         "✅", "Não existe nível acima. Você zerou a amizade."],
];

/* ---------- finais especiais ----------
   Substituem o final comum quando a condição bate (o primeiro da lista vence).
   Cada final novo descoberto dá bônus e entra na coleção (localStorage). */
const BONUS_FINAL_NOVO = 200;
const FINAIS_ESPECIAIS = [
  { id: "lendario", tipos: ["fechou"], cond: s => s.sat >= 90,
    titulo: "🏡 O convite impossível", sfx: "applause", humor: "feliz",
    texto: ["Meia-noite. Na porta da churrascaria, Noleto para e respira fundo.", "\"Rapaz... semana que vem, lá em casa. Eu cozinho.\"", "O Noleto. Caseiro. Te convidando pra casa dele.", "No grupo: \"NOLETO CONFIRMED\". Israel responde com 14 glenes."] },
  { id: "israel_fecha", tipos: ["fechou", "conta"], cond: s => s.conv.turnos > 0 && s.conv.atual === "israel",
    titulo: "🥖 Saída com o Israel", sfx: "laugh",
    texto: ["Vocês três saem juntos. Israel caminha estranhamente devagar.", "Do bolso da jaqueta dele caem 11 pães de alho.", "\"Pra viagem\", ele diz, sem quebrar o contato visual.", "Noleto ri até o estacionamento. ANDRÉ JAMPA ANIMALIZED."] },
  { id: "jampa_fecha", tipos: ["fechou", "conta"], cond: s => s.conv.turnos > 0 && s.conv.atual === "jampa",
    titulo: "📹 Fim do vlog", sfx: "applause",
    texto: ["Jampa vira a câmera pra vocês na saída:", "\"E ESSE FOI O RODÍZIO MAIS #FIKAADIKA DA HISTÓRIA!\"", "O vlog sai no dia seguinte: 'NOLETO SAIU DE CASA (NÃO É CLICKBAIT)'.", "Um salve pros covardes e covardas. POSESEX."] },
  { id: "aco", tipos: ["fechou"], cond: s => s.cont.barrigaMax >= 95,
    titulo: "🦾 Estômago de titânio", sfx: "applause",
    texto: ["Você chegou a 95 de barriga e não caiu.", "O passador vem pessoalmente apertar sua mão.", "Sua foto vai pro mural da churrascaria: 'NÃO SERVIR MAIS'.", "Noleto: \"Tu é uma lenda. Uma lenda doente, mas uma lenda.\""] },
  { id: "dourado", tipos: ["fechou", "conta"], cond: s => s.cont.dourada >= 1 && s.sat >= 60,
    titulo: "✨ A noite dourada", sfx: "success",
    texto: ["Ninguém esquece a noite da Picanha Dourada.", "Noleto ainda fala nela: \"Tu viu aquele brilho, rapaz?\"", "Vira clene no grupo. Depois glene. Depois vlene. Depois lenda."] },
  { id: "frutificador", tipos: ["fechou", "conta"], cond: s => s.cont.fruta >= 3,
    titulo: "🍍 O Grande Frutificador", sfx: "success",
    texto: ["Três frutificações numa noite de rodízio.", "O garçom te entrega um abacaxi inteiro na saída, como troféu.", "Noleto: \"Equilíbrio. Picanha e frutificação. Tu entendeu a vida.\""] },
  { id: "hacker", tipos: ["fechou", "conta"], cond: s => s.cont.opsec >= 3 && s.sat >= 60,
    titulo: "🛡️ Opsec de respeito", sfx: "success",
    texto: ["Na saída, Noleto confere: nenhuma foto dele vazou a noite toda.", "\"Rapaz, tu protegeu meus dados melhor que muita empresa.\"", "Ele te adiciona na lista de contatos confiáveis. Com chave PGP e tudo."] },
  { id: "por_um_fio", tipos: ["fechou"], cond: s => s.en <= 8,
    titulo: "🪫 Por um fio", sfx: "applause",
    texto: ["Você chega à meia-noite com 1% de bateria social.", "Dorme no Uber antes do motorista dar partida.", "No grupo, Noleto manda a foto: \"Quase pandified in sleep. Quase.\""] },
  { id: "saida_cedo", tipos: ["conta"], cond: s => s.turno < 30,
    titulo: "🏃‍♂️ Saída à francesa", sfx: "cash",
    texto: ["Você pede a conta antes das 22h.", "Noleto, aliviado e um pouco ofendido ao mesmo tempo:", "\"Já? Tá bom... dá tempo de eu ver um vlene no sofá.\""] },
  { id: "noleto_israel", tipos: ["noleto"], cond: s => s.cont.mesa.israel > 0,
    titulo: "📞 O Noleto foi embora... e o Israel ficou", sfx: "trombone",
    texto: ["Noleto vai embora com a desculpa do ferro ligado.", "Israel senta na cadeira dele: \"Bom... sobrou mais pão de alho.\"", "Vocês dois fecham o rodízio em silêncio. Um silêncio cheio de glenes."] },
  { id: "pandified_live", tipos: ["energia"], cond: s => s.cont.mesa.jampa > 0,
    titulo: "🔴 Pandified AO VIVO", sfx: "trombone",
    texto: ["Você apaga na mesa.", "O Jampa, claro, estava gravando.", "\"PANDIFIED IN SLEEP, AO VIVO! #FIKAADIKA\"", "O vlene tem 40 mil views até o meio-dia."] },
  { id: "barriga_frango", tipos: ["barriga"], cond: s => s.cont.desafio >= 1,
    titulo: "❤️ O preço da glória", sfx: "trombone",
    texto: ["Você venceu o desafio do coração. E perdeu pro próprio estômago.", "Noleto, chamando o Uber: \"Valeu a pena? ... Valeu, né?\""] },
];

/* ---------- cenas em cadeia ----------
   Uma opção com `seguir: "id"` leva para a próxima cena desta lista
   (o resultado só aparece no final). */
const CADEIAS = {
  batalha2: { id: "batalha2", titulo: "⚔️ Batalha de clenes: rodada 2", sfx: "whoosh",
    texto: "'Rodada 2: vlene. Valendo a honra da família.'",
    opcoes: [
      { t: "Vlene do Jampa fazendo flexão no rodízio", e: { sat: 4 }, seguir: "batalha3", r: "KKKKK esse vai pro Clene Awards. Empatou!" },
      { t: "Vlene de 3 minutos sem som", e: { sat: -3 }, seguir: "batalha3", r: "...Sem som de novo? Ponto meu." },
      { t: "Um vlene do próprio Noleto rindo", e: { sat: 6 }, seguir: "batalha3", r: "Golpe baixo! Mas eu ri. Ponto teu." } ] },
  batalha3: { id: "batalha3", titulo: "⚔️ Rodada final!", sfx: "applause",
    texto: "'Rodada final: clene clássico. Quem ganhar escolhe a sobremesa.'",
    opcoes: [
      { t: "Um clássico do Tri Clenes", e: { sat: 7, pts: 80 }, r: "Não tem como competir com o Tri Clenes. Vitória tua, campeão." },
      { t: "Clene do anão Marquinhos", e: { sat: 6, pts: 60 }, r: "Lendário. Te declaro vencedor por aclamação." },
      { t: "Deixar ele ganhar", e: { sat: 4 }, r: "Eu percebi que tu deixou. Mas aceito a vitória, visse." } ] },
  tribunal2: { id: "tribunal2", titulo: "⚖️ Tribunal dos Glenes: a defesa", sfx: "whoosh",
    texto: "Israel bate o garfo na mesa como um martelo: 'A defesa tem a palavra. Por que esse glene merece viver?'",
    opcoes: [
      { t: "'Porque é de 2009 e sobreviveu a 4 celulares'", e: { sat: 6, pts: 40 }, r: "Israel: 'Argumento histórico. Absolvido!' Noleto aplaude." },
      { t: "'Porque o Noleto riu'", e: { sat: 8 }, r: "Noleto: 'É verdade, eu ri.' Israel: 'Caso encerrado.'" },
      { t: "'Não merece, pode apagar'", e: { sat: -5 }, r: "Israel, horrorizado: 'NINGUÉM apaga glene neste tribunal!'" } ] },
  entrevista2: { id: "entrevista2", titulo: "🎙️ Entrevista no vlog: pergunta 2", sfx: "whoosh",
    texto: "Jampa vira a câmera pra você: 'E você, {nome}? Qual o segredo pra ser amigo do Noleto?'",
    opcoes: [
      { t: "'Mandar glene às 3 da manhã'", e: { sat: 7 }, r: "Noleto confirma com a cabeça. Jampa: '#FIKAADIKA, anotem!'" },
      { t: "'Nunca falar mal de bolo de rolo'", e: { sat: 9 }, r: "Noleto: 'Esse entendeu TUDO.'" },
      { t: "'Paciência'", e: { sat: -4 }, r: "Noleto: 'Paciência?! Eu sou um amor de pessoa!'" } ] },
  pao2: { id: "pao2", titulo: "🥖 O plano do pão de alho", sfx: "whoosh",
    texto: "Israel cochicha: 'Tenho 14 pães de alho no bolso. Agora preciso de um cúmplice pra levar o vinagrete.'",
    opcoes: [
      { t: "Topar ser cúmplice", e: { sat: 5, bar: 4 }, r: "O garçom vê tudo e só balança a cabeça. Você come dois no caminho." },
      { t: "Delatar o Israel pro Noleto", e: { sat: 7 }, r: "Noleto: 'ISRAEL!' Israel devolve 3 pães. Fica com 11." },
      { t: "Propor frutificar em vez disso", e: { sat: 6, en: 4 }, fruta: true, r: "Israel troca os pães por um abacaxi. Frutificação clandestina." } ] },
};

/* ---------- dinâmicas entre convidados ---------- */
// Encontro: um convidado está sentado e o outro aparece. {sentado} e {chegou} = apelidos.
const ENCONTRO_CONVIDADOS = {
  titulo: "⚡ Israel × Jampa",
  texto: {
    israel: "Com o Israel na mesa, André Jampa entra filmando: 'OLÁ OLÁ OLÁ!'. Israel levanta e grita: 'ANDRÉ JAMPA ANIMALIZED!'",
    jampa: "Com o Jampa na mesa, Israel aparece na porta e grita: 'ANDRÉ JAMPA ANIMALIZED!'. Jampa vira a câmera pra ele: '#FIKAADIKA!'",
  },
  opcoes: [
    { t: "Trocar: {chegou} senta, {sentado} vai circular", troca: true, e: { sat: 4 }, r: "{sentado} sai rindo pra mesa do lado. {chegou} assume a cadeira." },
    { t: "Pedir um vlene dos dois juntos", e: { sat: 9, en: -3, pts: 80 }, r: "Israel e Jampa gravam o vlene do ano. Noleto chora de rir." },
    { t: "Deixar os dois discutindo sozinhos", e: { sat: -4 }, r: "A discussão dura 10 minutos. Noleto fica olhando pro celular." },
  ],
};

// Live do Jampa: desafio de reflexo
const LIVE_JAMPA = {
  titulo: "🔴 AO VIVO com o Jampa",
  texto: "Jampa abre uma live: 'Quando eu apontar pra você, grita o bordão! Valendo!' Toque no botão assim que ele ficar VERMELHO, nem antes, nem depois.",
  acertou: ["#FIKAADIKA! Na hora certa! O chat tá explodindo!", "PERFEITO! UM SALVE PRO {nome}! #FIKAADIKA"],
  cedo: "Você gritou antes da hora. Jampa: 'Repúdio #FIKAADIKA... corta, corta!'",
  tarde: "Você travou ao vivo. Jampa: 'Ele tá emocionado, galera. #FIKAADIKA'",
};

// Aposta do Israel: o Noleto vai curtir o próximo item do garçom?
const APOSTA_ISRAEL = {
  titulo: "🎲 A aposta do Israel",
  texto: "Israel cochicha: 'Aposto que o Noleto NÃO vai curtir o próximo espeto. E tu, {nome}?' (sai no próximo garçom)",
  ganhou: "Israel paga a aposta: 'Tu conhece o Noleto mesmo, hein!'",
  perdeu: "Israel comemora: 'Ganhei! Tu não conhece teu amigo, {nome}!'",
};

const CONQUISTAS = [
  { id: "picanha",   nome: "Rei da Picanha",        desc: "Comeu 4+ picanhas",               pts: 200, teste: s => s.cont.picanha >= 4 },
  { id: "quiz",      nome: "Sabichão",              desc: "Acertou 2+ quizzes do Noleto",    pts: 200, teste: s => s.cont.quizOk >= 2 },
  { id: "opsec",     nome: "Opsec Nível Máximo",    desc: "Tomou 2+ decisões seguras",       pts: 150, teste: s => s.cont.opsec >= 2 },
  { id: "garcom",    nome: "Garçom Honorário",      desc: "Serviu o Noleto 4+ vezes",        pts: 150, teste: s => s.cont.serviu >= 4 },
  { id: "corte",     nome: "Fatia Perfeita",        desc: "3+ cortes perfeitos",             pts: 150, teste: s => s.cont.perfeito >= 3 },
  { id: "dourada",   nome: "Lenda Dourada",         desc: "Comeu a Picanha Dourada",         pts: 200, teste: s => s.cont.dourada >= 1 },
  { id: "aco",       nome: "Estômago de Aço",       desc: "Chegou a 90 de barriga e sobreviveu", pts: 200, teste: s => s.cont.barrigaMax >= 90 && s.fimTipo === "fechou" },
  { id: "lendaria",  nome: "Amizade Lendária",      desc: "Terminou com 90+ de satisfação",  pts: 300, teste: s => s.sat >= 90 && (s.fimTipo === "fechou" || s.fimTipo === "conta") },
  { id: "israel",    nome: "Amigo do Israel",       desc: "Dividiu a mesa com o Israel Zanirati", pts: 150, teste: s => s.cont.mesa.israel >= 1 },
  { id: "fruta",     nome: "Frutificador",          desc: "Frutificou 2+ vezes",                 pts: 150, teste: s => s.cont.fruta >= 2 },
  { id: "live",      nome: "Estrela da Live",       desc: "Acertou o #FIKAADIKA na live do Jampa", pts: 200, teste: s => s.cont.live >= 1 },
  { id: "jampa",     nome: "Participação no Vlog",  desc: "Dividiu a mesa com o André Jampa",     pts: 150, teste: s => s.cont.mesa.jampa >= 1 },
  { id: "desafio",   nome: "Campeão do Coração",    desc: "Venceu o Desafio do Coração",     pts: 150, teste: s => s.cont.desafio >= 1 },
];
