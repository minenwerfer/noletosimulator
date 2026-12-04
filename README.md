# Noleto's Rodízio Simulator

Essa pasta abriga o projeto **Noleto's Rodízio Simulator**, um RPG baseado em escolhas que se passa INTEIRAMENTE num rodízio de churrascaria. Na perspectiva do jogador, você é um amigo do **Lucas Noleto**, uma amizade muito especial que você finalmente encontrou pessoalmente, e precisa fazer de tudo pra entretê-lo o máximo possível, acumulando pontos e evitando que um de vocês queira deixar o rodízio mais cedo.

## Sobre o Noleto

Detalhes da personalidade do Noleto que podem influenciar o jogo:

- Gosta de cybersegurança/tecnologia
- Gosta de Frei Gilson/assuntos católicos
- Gosta de memes
- É pernambucano
- É caseiro

## Mecânicas

- **Escolha das carnes (aceitar/recusar)**: a cada **N turnos**, o garçom passa oferecendo um tipo de carne (carnes comuns em rodízios de churrascaria, como picanha, fraldinha, barrigada, linguiça, etc), bebidas, ou sobremesas. Alimentos são necessários para dar stamina, mas escolher o alimento errado ou comer demais podem fazer você ter um mal-estar e abandonar o rodízio mais cedo, limitando o acúmulo de pontos.
- **Escolha dos assuntos**: a cada **N turnos**, você precisa escolher um novo assunto para conversar com o Noleto. Dependendo da natureza do assunto, o indicador de satisfação do Noleto pode aumentar ou diminuir.

A partida acaba quando ou você ou o Noleto precisam ou querem encerrar o rodízio. Nesse momento, o scoreboard é mostrado. Essas mecânicas são apenas um direcionamento. Você deve completar a partir daí.


## Direcionamento

- Use libs JS, o jogo será servido através de um site estático
- Use placeholders para os assets do Noleto (serão substituídos por 3 fotos dele), o restante, use imagens disponíveis na internet
- Use efeitos sonoros obtidos da internet
- Joga-se usando o mouse ou touch
- Crie um pequeno storytelling de abertura e de encerramento
- Com base nas mecânicas sugeridas, elabore um gameplay mais completo. O jogo deve ser simples, divertido, e as partidas não podem ser nem muito longas nem infinitas. Uma partida deve durar não menos que 5 minutos, e não mais que 1 hora (salvo em raros casos).

Esse é um prompt one-shot. Não espere inputs meus. Divida o jogo em tarefas e implemente-as sequencialmente, de modo que não estoure a janela de contexto. Priorize a diversão do jogador. Faça o jogo mais legal possível. A fidelidade visual não é importante.


---

## Como rodar

É um site estático, sem build. Sirva a pasta com qualquer servidor HTTP:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

(Abrir o `index.html` direto pelo `file://` também funciona na maioria dos navegadores, mas um servidor é mais confiável para o áudio.) Pode publicar a pasta inteira no GitHub Pages, Netlify, etc.

## Fotos do Noleto

Coloque as 3 fotos em `assets/noleto/` com estes nomes (aceita `.jpg`, `.jpeg`, `.png` ou `.webp`):

| Arquivo | Quando aparece |
|---|---|
| `feliz.jpg` | satisfação ≥ 65 |
| `neutro.jpg` | satisfação entre 35 e 64 |
| `bravo.jpg` | satisfação < 35 / quando ele vai embora |

Enquanto elas não existirem, o jogo usa os placeholders `placeholder-*.svg`. Os 404 no console são só o jogo procurando as fotos.

## Como jogar (resumo)

São só **3 indicadores**:

| | O que faz subir | O que faz cair | Perde se... |
|---|---|---|---|
| 😊 **Humor do Noleto** | bons assuntos, servir comida que ele gosta, eventos | o tempo (ele é caseiro), assuntos ruins | chegar a 0 (ele vai embora) |
| ⚡ **Sua energia** | comer | o tempo e conversar | chegar a 0 (você apaga) |
| 🍖 **Sua barriga** | comer (comida pesada enche mais) | o tempo, água com gás, abacaxi | chegar a 100 (você passa mal) |

- **19:00 à meia-noite**: cada turno são 6 minutos (50 turnos).
- **Garçom**: ✅ aceitar (você ganha energia, mas enche a barriga), ❌ recusar ou 🤲 servir o Noleto (sobe o humor dele, se ele gostar do item). Cortes nobres têm o minigame da faca.
- **Assuntos**: 8 s pra escolher. O Noleto ama tecnologia, fé, clenes, Pernambuco e vida caseira. Cuidado com as armadilhas.
- **Eventos**: quizzes, Desafio do Coração, Wi-Fi aberto, mainha ligando...
- **Convidados surpresa**: **Israel Zanirati** (especialista em glenes e vlenes) e **André Jampa** (vlogueiro #FIKAADIKA) passam pela mesa e puxam eventos. Se você convidar, eles sentam por alguns turnos, e o humor do Noleto cai um pouco mais devagar.
- **Música**: bossa nova durante a partida, samba no menu e no final. Os botões 🎵 (música) e 🔊 (efeitos) ficam no topo.
- **Cuidado com o Noleto**: servir comida demais faz ele passar mal, três corações de frango matam ele de agonia, e piada boa demais com o humor dele já no máximo pode matá-lo de rir.
- Ganha quem chega ao fechamento (ou pede a conta a partir das 21:00) com o Noleto feliz. Há conquistas e ranking local.

- **Piadas internas**: clenes (de idosos, do anão Marquinhos, da Regina Casé e os clássicos do Tri Clenes), drenes, frenes, glenes, vlenes, frutificação (🍍 abacaxi e 🍉 salada de frutas contam), Repúdio #FIKAADIKA, ANIMALIZED DIVINIZED, ANDRÉ JAMPA ANIMALIZED, Pandified in sleep, MDP!, Hacked by Yuri, Noleto confirmed.

Os textos dos convidados e dos assuntos de clenes, drenes, frenes, glenes (GIFs) e vlenes (vídeos) ficam em `js/data.js` (`CONVIDADOS`, `ASSUNTOS`) e podem ser editados à vontade.

Detalhes de design e balanceamento em [`DESIGN.md`](DESIGN.md). Créditos dos assets em [`CREDITS.md`](CREDITS.md).

## Convidados: dinâmicas
- **Gosto do convidado**: com Israel (curte Clenes) ou Jampa (curte Pernambuco) sentado, os assuntos que ele curte ganham etiqueta 🪑 e dão bônus de humor.
- **Dar comida pro convidado**: botão extra no garçom; ele fica +1 turno na mesa.
- **Encontro Israel × Jampa**: o outro aparece; dá pra trocar quem fica sentado.
- **Live do Jampa**: toque no botão quando ele ficar vermelho (nem antes, nem depois).
- **Aposta do Israel**: aposte se o Noleto vai curtir o próximo espeto.
- As falas dos convidados também aparecem no painel do resultado, e o "Continuar" espera um instante pra dar tempo de ler.

## Pré-carregamento e cache
`js/manifest.js` lista todos os assets (imagens, emojis, sons). Ele é **gerado**: depois de adicionar ou trocar qualquer arquivo em `assets/`, rode

    python3 tools/gerar-manifesto.py

O jogo pré-carrega e decodifica as imagens no menu (barra "Acendendo a churrasqueira…"), e o `sw.js` (service worker) guarda tudo em cache: a partir da segunda visita abre na hora, até offline. HTML/JS/CSS sempre vêm da rede primeiro, então deploys novos aparecem sem limpar cache.

## Títulos e finais
São 12 títulos (de "Desconhecido do Twitter" a "NOLETO CONFIRMED") e 17 finais: os 5 comuns e 12 especiais, liberados conforme a noite. Cada final novo vale +200 pontos; a tela final mostra quantos você já descobriu.
