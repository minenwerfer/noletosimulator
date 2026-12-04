# Design — Noleto's Rodízio Simulator

## Princípio
Poucas regras, todas visíveis. Três indicadores com nome escrito, e todo resultado mostra exatamente o que mudou ("😊 Noleto +8", "🍖 Barriga +13").

## Loop
- 19:00 → 00:00; cada turno = 6 min; 50 turnos. A partida sempre termina.
- **Turnos pares**: assunto (3 opções, 8 s; se acabar o tempo, silêncio constrangedor: −12 de humor).
- **Turnos ímpares**: garçom, ou evento aleatório (~33%), ou evento de convidado (intervalo de 3 turnos; 50% com a mesa vazia, 35% com alguém sentado).
- Fim de cada turno: energia −2,7 (135 na noite toda), barriga −1,5, humor −(3 + progresso da noite × 5, até −8). Com um convidado sentado, o humor cai 1 a menos.

## Indicadores
| Indicador | Sobe | Desce | Fim |
|---|---|---|---|
| 😊 Humor do Noleto (começa em 40) | assuntos/respostas boas, servir item que ele gosta, eventos | tempo, escolhas ruins | 0 → ele vai embora |
| ⚡ Energia (começa em 70) | comer | tempo, −2 por assunto | 0 → você apaga |
| 🍖 Barriga (começa em 5) | comer | tempo, água com gás, abacaxi | 100 → você passa mal |

Errar um quiz: −6 de humor.

## Garçom
- **Dar pro convidado** (só com alguém sentado): +3 de humor, o convidado fica +1 turno.
- **Aceitar**: só afeta você (energia + barriga).
- **Servir o Noleto**: só afeta o humor dele (valor do item; pode ser negativo, como no coração de frango).
- **Recusar**: nada (exceto recusar a Picanha Dourada, que irrita o Noleto).
- O comentário do Noleto quando o item chega dá a dica do que ele gosta.
- Cortes nobres: minigame da faca (zona verde: ×1,5 de energia e pontos).
- Sobremesas a partir das 22:36; última rodada de carnes às 23:36.

## Pontos
Assunto: 10 × humor ganho. Comida: valor do item. Eventos: valor indicado. Mais 5 por turno, humor final × 10, +500 por chegar ao fechamento, e conquistas.

## Removido na simplificação
Enjoo (virou barriga), fome escondida do Noleto, ficha verde/vermelha, combo, vibe da noite, penalidade de repetição, língua solta da caipirinha e bônus específicos dos convidados.

## Dificuldade (testada com bots)
Um jogador que conhece o Noleto (melhores assuntos, comer com energia abaixo de 70, servir o que ele gosta) vence ~40% das partidas. Quem joga às cegas quase nunca chega à meia-noite.

## Convidados
Sentar: com a mesa vazia, o evento de convidado é uma **chegada** em 80% das vezes (`chegadas` em data.js). Elas se repetem na noite: primeiro as variações inéditas, e as marcadas `volta: true` só depois que ele já sentou uma vez. Quem acabou de ir embora espera 5 turnos antes de voltar. Simulação: quem sempre aceita recebe ~3 convites por noite e passa ~15 dos 50 turnos com convidado (antes eram ~6, porque a chegada só acontecia uma vez por partida).
Assuntos com `com: "israel"`/`"jampa"` só aparecem com ele sentado (70% de chance de um entrar na lista), contam como assunto que ele curte (bônus) e trazem a fala dele em `rc`. Sentado, ele às vezes também cobra assunto (`puxaAssunto`).
Sentado: humor cai 1 a menos por turno. Assunto da categoria favorita dele (Israel: Clenes; Jampa: Pernambuco) com valor positivo: +4 de humor e +40 pontos.
Eventos especiais (1× por partida cada): encontro Israel × Jampa (40% se alguém está sentado), live do Jampa (reflexo, janela de 900 ms que encolhe à noite: +10 / −4), aposta do Israel (+6 / −3, resolve no próximo garçom).

## Cenas em cadeia
Uma opção de evento pode ter `seguir: "id"` (cenas em `CADEIAS`, em data.js): mostra a reação, acumula os efeitos e abre a próxima escolha; o resultado aparece só no fim e tudo conta como um turno. Usado em: batalha de clenes (3 rodadas), Tribunal dos Glenes, pães de alho do Israel e entrevista no vlog do Jampa.

## Títulos e finais
12 títulos de 0 a 7.600 pts (`TITULOS` em data.js), cada um com uma frase; a tela final mostra o nível e quanto falta pro próximo.
Finais especiais (`FINAIS_ESPECIAIS`) substituem o final comum quando a condição bate: convite impossível (humor ≥ 90 à meia-noite), saída com Israel/Jampa na mesa, estômago de titânio, noite dourada, grande frutificador, opsec de respeito, por um fio, saída à francesa, e variações das derrotas. Cada final novo dá +200 e entra na coleção (`nrs_finais` no localStorage): "Finais descobertos: X de N" (N é calculado: hoje são 23).

## O Noleto passa mal ou morre
Três finais de derrota provocados pelo jogador, todos com aviso antes:
- **Morreu de rir** (`rir`): com o humor em 100, o que passaria disso vira **crise de riso** (chip "😂 Crise de riso"). Ela cai 6 por turno; chegando a 25, ele morre de rir. Aviso no primeiro excesso e a partir de 15.
- **Morte por agonia** (`coracao`): servir coração de frango pro Noleto 3 vezes. No 2º ele avisa.
- **Passou mal** (`noleto_mal`): servir enche a **barriga do Noleto** (o mesmo valor de barriga do item; começa em 10, cai 2 por turno). Chegando a 100, ele passa mal. Aviso a partir de 75; o valor aparece na dica do garçom.
Variações especiais: o glene fatal (morreu de rir com o Israel na mesa), passou mal ao vivo (com o Jampa) e a vingança do coração (se você venceu o Desafio do Coração). Nos finais de morte, a foto do Noleto fica cinza e tombada.
