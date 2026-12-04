# Design — Noleto's Rodízio Simulator

## Princípio
Poucas regras, todas visíveis. Três indicadores com nome escrito, e todo resultado mostra exatamente o que mudou ("😊 Noleto +8", "🍖 Barriga +13").

## Loop
- 19:00 → 23:00; cada turno = 6 min; 40 turnos. A partida sempre termina.
- **Turnos pares**: assunto (3 opções, 10 s; se acabar o tempo, silêncio constrangedor: −10 de humor).
- **Turnos ímpares**: garçom, ou evento aleatório (~33%), ou evento de convidado (~20%, com intervalo de 5 turnos).
- Fim de cada turno: energia −3, barriga −2, humor −(2 + turno/10). Com um convidado sentado, o humor cai 2 a menos.

## Indicadores
| Indicador | Sobe | Desce | Fim |
|---|---|---|---|
| 😊 Humor do Noleto (começa em 50) | assuntos/respostas boas, servir item que ele gosta, eventos | tempo, escolhas ruins | 0 → ele vai embora |
| ⚡ Energia (começa em 70) | comer | tempo, −2 por assunto | 0 → você apaga |
| 🍖 Barriga (começa em 5) | comer | tempo, água com gás, abacaxi | 100 → você passa mal |

## Garçom
- **Aceitar**: só afeta você (energia + barriga).
- **Servir o Noleto**: só afeta o humor dele (valor do item; pode ser negativo, como no coração de frango).
- **Recusar**: nada (exceto recusar a Picanha Dourada, que irrita o Noleto).
- O comentário do Noleto quando o item chega dá a dica do que ele gosta.
- Cortes nobres: minigame da faca (zona verde: ×1,5 de energia e pontos).
- Sobremesas a partir das 21:48; última rodada de carnes às 22:36.

## Pontos
Assunto: 10 × humor ganho. Comida: valor do item. Eventos: valor indicado. Mais 5 por turno, humor final × 10, +500 por chegar ao fechamento, e conquistas.

## Removido na simplificação
Enjoo (virou barriga), fome escondida do Noleto, ficha verde/vermelha, combo, vibe da noite, penalidade de repetição, língua solta da caipirinha e bônus específicos dos convidados.
