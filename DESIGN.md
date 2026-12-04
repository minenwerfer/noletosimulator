# Design — Noleto's Rodízio Simulator

## Loop
- A partida começa às **19:00**. Cada **turno = 6 min**. O restaurante fecha às **23:00** (turno 40), o que garante um fim (~6 a 12 min de jogo).
- **Turnos pares**: você escolhe um **assunto** (3 opções, **10 s** pra decidir; se o tempo acabar, rola um *silêncio constrangedor*).
- **Turnos ímpares**: o **garçom** passa (se sua ficha estiver verde) ou acontece um **evento aleatório** (~30%).
- No fim de cada turno: energia −3 (e −2 a cada assunto), barriga −1,5 (−4 com a ficha vermelha), enjoo −2, satisfação do Noleto −(3 + turno/8) (começa em 50) (ele é caseiro, e a saudade do sofá aumenta), fome do Noleto +4 (acima de 60, −3 de satisfação por turno).

## Indicadores
| Indicador | Fim de jogo |
|---|---|
| 😊 Satisfação do Noleto (0–100) | chega a 0 → o Noleto "lembra que deixou o ferro ligado" |
| ⚡ Energia / bateria social (0–100) | chega a 0 → você dorme na mesa |
| 🍖 Barriga (0–100) | chega a 100 → você passa mal |
| 🤢 Enjoo (0–100) | chega a 100 → corrida pro banheiro |
| 🍽️ Fome do Noleto | acima de 60 drena a satisfação |

## Garçom
Aceitar / Recusar / **Servir o Noleto** (ele come e fica feliz conforme o gosto dele; você não come).
Cortes nobres (picanha, costela, cordeiro) disparam o **minigame da fatia**: toque quando o ponteiro estiver na zona verde.
Itens especiais: abacaxi (reduz enjoo), água com gás (reduz barriga), caipirinha (*língua solta*: o próximo assunto vale ×1,5, pro bem ou pro mal), café (energia), sushi (armadilha), **Picanha Dourada do Chef** (rara).
Sobremesas aparecem a partir das 21:48.

## Ficha verde/vermelha
Botão sempre visível. Vermelha = o garçom não passa e você digere mais rápido, mas a fome do Noleto sobe. Com muita fome, ele vira a ficha sozinho.

## Assuntos
Categorias que o Noleto ama: 💻 tecnologia, 🙏 fé, 😂 clenes (memes; inclui drenes, frenes, glenes = GIFs e vlenes = vídeos), 🦀 Pernambuco, 🛋️ vida caseira. Existem armadilhas (política, cripto, balada, crossfit…).
- **Vibe da noite**: a cada partida, uma categoria favorita vale ×1,5 (dica na abertura).
- **Repetição**: a mesma categoria duas vezes seguidas rende só 1/3.
- **Combo**: respostas boas seguidas aumentam o multiplicador de pontos (até ×3).
- Vários assuntos têm uma pergunta de acompanhamento.

## Eventos
Aniversário na mesa ao lado, Wi-Fi aberto, SMS de golpe, mainha ligando, conterrâneo, garçom tropeçando, Frei Gilson, meme no celular, bocejo, selfie, buffet, criança virando a ficha, **quizzes** (tecnologia, Pernambuco, fé) e o **Desafio do Coração** (toque o mais rápido possível).

## Convidados
Um lugar extra na mesa, ocupado por um convidado por vez.
- **Cameo** (~10% dos resultados, com intervalo mínimo de 4 turnos): passa, fala e aplica um efeito pequeno.
- **Evento** (~20% nos turnos ímpares, com intervalo de 5 turnos): chegada (com opção de sentar) ou eventos próprios.
- **Sentado** (4 a 5 turnos): a satisfação cai 1 a menos por turno, ele comenta durante a partida e ativa o bônus dele: Israel → Clenes ×1,5; Jampa → pontos de conversa e eventos ×1,3.

## Fim
Fechamento (bônus de +500), pedir a conta (a partir das 21:00) ou derrota. Pontuação = assuntos + comidas + eventos + sobrevivência + satisfação final × 10 + conquistas. Título final e ranking local (top 5).
