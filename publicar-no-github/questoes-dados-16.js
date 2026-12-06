// =============================================================
// QUESTÕES INÉDITAS – LOTE 16: Raciocínio Lógico (modelo TJ-SP 2025 / VUNESP)
// Escritas para o app seguindo os tipos de questão da prova de Escrevente
// do TJ-SP de 2025 (questões 64 a 70) e das provas VUNESP de 2023.
// Os dados e os textos são novos; as respostas únicas foram conferidas por força bruta.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const R = "Raciocínio Lógico";

Q(R, "q16-rl-1", "Negação de condicional com “ou” (modelo TJ-SP 2025)",
  "Considere a proposição “Se o processo é digital ou urgente, então será despachado hoje”. Uma negação lógica dessa proposição é:",
  ["O processo é digital ou urgente, e não será despachado hoje.",
   "Se o processo não será despachado hoje, então não é digital e não é urgente.",
   "Ou o processo é digital ou urgente, ou será despachado hoje.",
   "O processo não é digital e não é urgente, ou não será despachado hoje.",
   "Se o processo não é digital ou não é urgente, então não será despachado hoje."],
  0, "A negação de p → q é p ∧ ~q: mantém-se o antecedente inteiro (“digital ou urgente”) e nega-se só o consequente. A alternativa “Se não será despachado hoje, então não é digital e não é urgente” é a contrapositiva, que é EQUIVALENTE à proposição, e não sua negação. Foi exatamente essa a pegadinha da prova de 2025.",
  "Negação de “se p, então q” = “p e não q”. Não se nega o antecedente.");

Q(R, "q16-rl-2", "Sequência de algarismos (modelo TJ-SP 2025)",
  "Considere a sequência A = (2, 5, 8, 11, 14, 17, 20, …), formada a partir de um padrão lógico. Escrevendo os termos de A um ao lado do outro e separando cada algarismo, formou-se a sequência B = (2, 5, 8, 1, 1, 1, 4, 1, 7, 2, 0, …). O 110º termo da sequência B é",
  ["4.", "1.", "6.", "3.", "0."],
  0, "A cresce de 3 em 3. Termos de 1 algarismo: 2, 5, 8 → 3 algarismos. Termos de 2 algarismos: de 11 a 98 são (98 − 11)/3 + 1 = 30 termos → 60 algarismos. Até aqui, 63 algarismos. Faltam 110 − 63 = 47, já nos termos de 3 algarismos (101, 104, 107, …). 47 = 15 × 3 + 2: completam-se 15 termos e pega-se o 2º algarismo do 16º termo. O 16º termo de 3 algarismos é 101 + 15 × 3 = 146, cujo 2º algarismo é 4.",
  "Conte os algarismos por faixa (1, 2 e 3 dígitos) e depois divida o que sobra pelo número de dígitos do termo.");

Q(R, "q16-rl-3", "Sequência com repetições (modelo TJ-SP 2025)",
  "Considere a sequência 120, 125, 129, 118, 123, 127, 116, 121, 125, 114, … Essa sequência tem elementos que se repetem, como o 123, que aparece nas posições 5 e 12, e elementos que aparecem uma única vez, como o 0 (zero), que ocupa a posição",
  ["181.", "180.", "183.", "179.", "241."],
  0, "O padrão é +5, +4, −11, que se repete: a cada 3 termos, a sequência cai 2. Separe em três “trilhas”: posições 1, 4, 7, … valem 120, 118, 116, … (pares); posições 2, 5, 8, … valem 125, 123, 121, … (ímpares); posições 3, 6, 9, … valem 129, 127, 125, … (ímpares). O zero é par, então só aparece na 1ª trilha: 120 − 2k = 0 → k = 60. A posição é 3k + 1 = 181.",
  "Sequência que repete um ciclo de passos: divida em trilhas (uma para cada posição do ciclo) e trate cada uma como uma PA.");

Q(R, "q16-rl-4", "Valor lógico de condicional falsa (modelo TJ-SP 2025)",
  "Considere as proposições p e q a seguir:\np: O prazo é contado em dobro.\nq: A parte é a Fazenda Pública e o processo é físico.\nSe o valor lógico de p → ~q é falso, então tem valor lógico verdadeiro o que se afirma em:",
  ["o prazo é contado em dobro, a parte é a Fazenda Pública e o processo é físico.",
   "ou o prazo é contado em dobro, ou a parte é a Fazenda Pública e o processo é físico.",
   "o prazo não é contado em dobro ou a parte não é a Fazenda Pública.",
   "o prazo é contado em dobro e o processo não é físico.",
   "se a parte é a Fazenda Pública, então o processo não é físico."],
  0, "Uma condicional só é falsa no caso V → F. Então p é V e ~q é F, ou seja, q é V: “a parte é a Fazenda” e “o processo é físico” são ambas verdadeiras. A alternativa com “ou… ou…” é a disjunção EXCLUSIVA: ela é falsa quando os dois lados são verdadeiros, que é o caso aqui. As outras ficam falsas porque negam algo que é verdadeiro.",
  "p → q é falsa só quando p = V e q = F. “Ou… ou…” é exclusivo: com os dois lados V, é falso.");

Q(R, "q16-rl-5", "Verdades e mentiras por colocação (modelo TJ-SP 2025)",
  "Cinco servidores, Ana, Bia, Caio, Davi e Enzo, chegaram ao fórum em momentos diferentes. Perguntados sobre a ordem de chegada, disseram:\nAna: Eu não cheguei primeiro.\nBia: Caio chegou em terceiro.\nCaio: Davi chegou antes de Ana.\nDavi: Enzo chegou em quarto.\nEnzo: Davi não chegou primeiro.\nSabendo que os três primeiros a chegar disseram a verdade e os dois últimos mentiram, conclui-se que o terceiro a chegar foi",
  ["Ana.", "Bia.", "Caio.", "Davi.", "Enzo."],
  0, "Ana não pode ter mentido: se mentisse, estaria entre os dois últimos e, ao mesmo tempo, teria chegado em 1º. Se Davi tivesse mentido, Caio também mentiria (Davi, em 4º ou 5º, não chegaria antes de Ana), e Bia diria a verdade com Caio em 3º, o que é contraditório. Logo, Davi falou a verdade: Enzo chegou em 4º e, portanto, mentiu, ou seja, Davi chegou em 1º. Se Bia dissesse a verdade, Caio seria o 3º, Ana o 2º e Bia ficaria em 5º, mentindo: contradição. Então Bia é a 5ª e mentiu: Caio não é o 3º, então é o 2º. Ordem: Davi, Caio, Ana, Enzo, Bia.",
  "Comece pela fala que se contradiz se for mentira, e teste uma hipótese de cada vez.");

Q(R, "q16-rl-6", "Problema com números (modelo TJ-SP 2025)",
  "Os cartórios A, B e C têm um anexo cada um, que são, não necessariamente nessa ordem, os anexos X, Y e Z. O cartório A tem 12 servidores a mais do que o seu anexo, e o anexo Z tem metade do número de servidores do seu cartório. Os cartórios A, B e C têm, respectivamente, 30, 24 e 40 servidores, e o total de servidores desses seis locais é 136. Sabendo que o anexo Y tem o mesmo número de servidores que um dos outros dois anexos, o número de servidores do cartório C e seu anexo excede o do cartório A e seu anexo em",
  ["4.", "12.", "8.", "6.", "2."],
  0, "Os anexos somam 136 − (30 + 24 + 40) = 42. O anexo de A tem 30 − 12 = 18. Z não é de A (18 ≠ 15). Se Z fosse de C, teria 20, e o anexo de B teria 42 − 18 − 20 = 4: valores 18, 4 e 20, todos diferentes, o que contraria a condição de Y. Então Z é de B e tem 12, e o anexo de C tem 42 − 18 − 12 = 12 (é o Y, igual ao Z). C + anexo = 52; A + anexo = 48. Diferença: 4. A alternativa 12 sai do caso descartado.",
  "Monte os casos possíveis e use a última informação para eliminar o que sobrar.");

Q(R, "q16-rl-7", "Equivalência e negação em pares",
  "Analise cada par de afirmações. Marque SIM se as duas forem equivalentes ou se uma for a negação lógica da outra; caso contrário, marque NÃO.\nI. “Se chove, a audiência é adiada.” / “Se a audiência não é adiada, não chove.”\nII. “O réu é primário e confessou.” / “O réu não é primário ou não confessou.”\nIII. “Se o prazo venceu, o recurso é intempestivo.” / “Se o recurso é intempestivo, o prazo venceu.”\nIV. “Ana é escrevente ou Bia é oficial de justiça.” / “Ana não é escrevente e Bia não é oficial de justiça.”\nV. “Todo servidor é pontual.” / “Nenhum servidor é pontual.”\nA quantidade de pares marcados com SIM é",
  ["3.", "1.", "2.", "4.", "5."],
  0, "I: contrapositiva, equivalente → SIM. II: De Morgan, é a negação → SIM. III: recíproca, não é equivalente nem negação → NÃO. IV: De Morgan, é a negação → SIM. V: “todo” e “nenhum” são contrárias, e não negações (a negação de “todo servidor é pontual” é “algum servidor não é pontual”) → NÃO. Total: 3.",
  "Recíproca (q → p) não é equivalente. “Todo” × “nenhum” são contrárias, não negação.");

Q(R, "q16-rl-8", "Dedução a partir de condicionais",
  "Se o juiz despachou ou o escrivão certificou o prazo, então a parte foi intimada. Se a audiência foi remarcada, então o juiz não despachou. Sabendo-se que a parte não foi intimada, é correto afirmar que",
  ["o juiz não despachou e o escrivão não certificou o prazo.",
   "a audiência foi remarcada e o juiz não despachou.",
   "a audiência não foi remarcada e o escrivão não certificou o prazo.",
   "o juiz despachou ou o escrivão certificou o prazo.",
   "a audiência foi remarcada ou o juiz despachou."],
  0, "Pelo modus tollens: o consequente da 1ª frase é falso, então o antecedente também é. “Não (despachou ou certificou)” = “não despachou e não certificou”. Sobre a audiência nada se conclui: “remarcada → não despachou” não permite voltar de “não despachou” para “remarcada”.",
  "Consequente falso → antecedente falso (modus tollens). Consequente verdadeiro não diz nada do antecedente.");

Q(R, "q16-rl-9", "Encadeamento de proposições (modelo VUNESP 2023)",
  "Considere verdadeiras as proposições:\nI. Se Ana arquivou os autos, então Bruno digitalizou as peças.\nII. Se Carla não certificou o prazo, então Diego expediu o ofício.\nIII. Se Elisa publicou a pauta, então Fábio não juntou a petição.\nIV. Se Diego não expediu o ofício, então Ana arquivou os autos.\nV. Se Bruno digitalizou as peças, então Fábio juntou a petição.\nVI. Diego não expediu o ofício.\nA partir dessas proposições, o número de pessoas, entre essas seis, que NÃO fizeram o que lhes é atribuído é",
  ["2.", "1.", "3.", "4.", "5."],
  0, "Comece pela proposição simples (VI): Diego não expediu. IV → Ana arquivou. I → Bruno digitalizou. V → Fábio juntou. III: como Fábio juntou, Elisa não publicou (modus tollens). II: como Diego não expediu, Carla certificou (modus tollens). Não fizeram: Diego e Elisa → 2.",
  "Sempre comece pela proposição simples e vá “puxando” as condicionais.");

Q(R, "q16-rl-10", "Contrapositiva com “todos”",
  "A contrapositiva da proposição “Se todos os autos foram conferidos, então o relatório foi assinado e nenhum erro foi encontrado” é:",
  ["Se o relatório não foi assinado ou algum erro foi encontrado, então pelo menos um dos autos não foi conferido.",
   "Se pelo menos um dos autos não foi conferido, então o relatório não foi assinado ou algum erro foi encontrado.",
   "Se o relatório não foi assinado e algum erro foi encontrado, então pelo menos um dos autos não foi conferido.",
   "Se o relatório não foi assinado ou nenhum erro foi encontrado, então nenhum dos autos foi conferido.",
   "Se o relatório foi assinado e nenhum erro foi encontrado, então todos os autos foram conferidos."],
  0, "Contrapositiva de p → q é ~q → ~p. ~q = não (assinado e nenhum erro) = “não assinado OU algum erro” (De Morgan + negação de “nenhum”). ~p = não (todos conferidos) = “pelo menos um não foi conferido”. A 2ª alternativa é a inversa, e a última é a recíproca.",
  "Negação de “todos” = “pelo menos um não”. Negação de “nenhum” = “algum”.");

Q(R, "q16-rl-11", "Equivalência com “e” no consequente",
  "Uma afirmação logicamente equivalente a “Se a petição é urgente, então ela é protocolada e distribuída no mesmo dia” é:",
  ["Se a petição não é protocolada ou não é distribuída no mesmo dia, então ela não é urgente.",
   "Se a petição é protocolada e distribuída no mesmo dia, então ela é urgente.",
   "Se a petição não é urgente, então ela não é protocolada nem distribuída no mesmo dia.",
   "Se a petição não é protocolada e não é distribuída no mesmo dia, então ela não é urgente.",
   "A petição é urgente e não é protocolada ou não é distribuída no mesmo dia."],
  0, "A contrapositiva nega o consequente com De Morgan: ~(protocolada e distribuída) = não protocolada OU não distribuída. A versão com “e” troca o conectivo e não é equivalente. As outras são a recíproca, a inversa e a negação.",
  "Na contrapositiva, “e” vira “ou” (e vice-versa) quando se nega.");

Q(R, "q16-rl-12", "Silogismo disjuntivo (modelo VUNESP 2023)",
  "Considere verdadeiras as afirmações:\nI. Se Marta tirar licença, então Lucas não vai viajar.\nII. Lucas vai viajar.\nIII. Pedro comprou um imóvel ou Pedro alugou um imóvel.\nIV. Pedro não comprou um imóvel.\nV. Se Rui não for trabalhar na semana que vem, então seu filho chegará de viagem.\nVI. O filho de Rui não chegará de viagem.\nA partir dessas afirmações, é logicamente verdadeiro que",
  ["Pedro alugou um imóvel e Marta não vai tirar licença.",
   "Pedro comprou um imóvel e Rui vai trabalhar.",
   "Marta vai tirar licença ou Pedro comprou um imóvel.",
   "Rui não vai trabalhar e Pedro alugou um imóvel.",
   "se Lucas vai viajar, então Marta vai tirar licença."],
  0, "I + II (modus tollens): Marta não tira licença. III + IV (silogismo disjuntivo): Pedro alugou. V + VI (modus tollens): Rui vai trabalhar. A última alternativa fica V → F, que é falsa.",
  "“p ou q” + “não p” → q. “Se p, então q” + “não q” → “não p”.");

Q(R, "q16-rl-13", "Negação de “todo… ou…”",
  "A negação lógica de “Todo servidor do cartório usa crachá ou uniforme” é:",
  ["Algum servidor do cartório não usa crachá e não usa uniforme.",
   "Nenhum servidor do cartório usa crachá ou uniforme.",
   "Algum servidor do cartório não usa crachá ou não usa uniforme.",
   "Todo servidor do cartório não usa crachá e não usa uniforme.",
   "Algum servidor do cartório usa crachá e uniforme."],
  0, "Nega-se o quantificador (todo → algum… não) e o conteúdo (De Morgan: “não (crachá ou uniforme)” = “não crachá e não uniforme”). Basta um servidor sem nenhum dos dois para derrubar a afirmação.",
  "Negação de “todo A é B” = “algum A não é B”. Depois aplique De Morgan.");

Q(R, "q16-rl-14", "Sequência por blocos",
  "Na sequência 1, 2, 2, 3, 3, 3, 4, 4, 4, 4, 5, …, cada número natural n aparece escrito n vezes seguidas. O 100º termo dessa sequência é",
  ["14.", "13.", "15.", "10.", "12."],
  0, "Até o fim do bloco do número n há 1 + 2 + … + n = n(n + 1)/2 termos. Para n = 13: 91 termos. Para n = 14: 105 termos. Então as posições 92 a 105 são ocupadas pelo 14, e o 100º termo é 14.",
  "Soma 1 + 2 + … + n = n(n + 1)/2.");

Q(R, "q16-rl-15", "Calendário",
  "Em determinado ano, o dia 1º de março caiu em uma terça-feira. Nesse ano, o dia 1º de junho caiu em uma",
  ["quarta-feira.", "terça-feira.", "quinta-feira.", "segunda-feira.", "sexta-feira."],
  0, "De 1º de março a 1º de junho passam 31 (março) + 30 (abril) + 31 (maio) = 92 dias. 92 = 13 × 7 + 1: são 13 semanas completas e mais 1 dia. Logo, um dia depois de terça: quarta-feira.",
  "Divida os dias por 7: o resto diz quantos dias da semana avançar.");

Q(R, "q16-rl-16", "Mesa circular (modelo TJ-SP 2025)",
  "Seis servidores, Ana, Bia, Caio, Davi, Eva e Fábio, sentaram-se ao redor de uma mesa circular com seis lugares igualmente espaçados, todos voltados para o centro. Sabe-se que: Ana está exatamente em frente a Davi; Bia está imediatamente à direita de Ana; Caio não se sentou ao lado de Ana; Eva está imediatamente à esquerda de Davi. Sentaram-se ao lado de Fábio",
  ["Ana e Caio.", "Bia e Eva.", "Davi e Caio.", "Eva e Ana.", "Bia e Davi."],
  0, "Numere os lugares de 1 a 6 em sequência, com Ana no 1 e Davi em frente, no 4. Bia fica imediatamente à direita de Ana (lugar 2) e, no mesmo sentido, Eva fica imediatamente à esquerda de Davi (lugar 3). Sobram os lugares 5 e 6. O lugar 6 é vizinho de Ana, então Caio fica no 5 e Fábio no 6, entre Caio e Ana.",
  "Fixe uma pessoa, coloque quem está em frente e preencha as informações “imediatamente ao lado” antes das negativas.");

Q(R, "q16-rl-17", "Diagrama de conjuntos",
  "Em um grupo de 60 servidores, 35 falam inglês, 28 falam espanhol e 10 não falam nenhuma dessas duas línguas. O número de servidores que falam inglês e espanhol é",
  ["13.", "3.", "7.", "18.", "25."],
  0, "Falam pelo menos uma língua: 60 − 10 = 50. Pela fórmula da união, 35 + 28 − ambos = 50, então ambos = 13.",
  "n(A ∪ B) = n(A) + n(B) − n(A ∩ B).");

Q(R, "q16-rl-18", "Condição necessária e suficiente",
  "“Ser aprovado na prova objetiva é condição necessária para ter a redação corrigida.” Uma afirmação equivalente a essa é:",
  ["Se a redação de um candidato foi corrigida, então ele foi aprovado na prova objetiva.",
   "Se um candidato foi aprovado na prova objetiva, então sua redação foi corrigida.",
   "Se um candidato não teve a redação corrigida, então ele não foi aprovado na prova objetiva.",
   "Um candidato foi aprovado na prova objetiva e teve a redação corrigida.",
   "Se um candidato foi reprovado na prova objetiva, então sua redação foi corrigida."],
  0, "Em “p → q”, p é condição suficiente e q é condição necessária. A condição necessária vai no consequente: “redação corrigida → aprovado na objetiva”. A 2ª alternativa trata a aprovação como suficiente (recíproca), e a 3ª é a inversa.",
  "Necessária = consequente (depois do “então”). Suficiente = antecedente.");

Q(R, "q16-rl-19", "Disjunção e condicional",
  "A afirmação “O servidor não estudou ou foi aprovado” é logicamente equivalente a:",
  ["Se o servidor estudou, então foi aprovado.",
   "Se o servidor foi aprovado, então estudou.",
   "Se o servidor não estudou, então não foi aprovado.",
   "O servidor estudou e não foi aprovado.",
   "Se o servidor não foi aprovado, então estudou."],
  0, "~p ∨ q equivale a p → q. Com p = “estudou” e q = “foi aprovado”: “Se estudou, então foi aprovado”. A alternativa “estudou e não foi aprovado” é a negação.",
  "“Não p ou q” = “se p, então q”. Para transformar, negue o 1º termo e troque “ou” por “se… então”.");

Q(R, "q16-rl-20", "Sequência de letras",
  "A palavra TRIBUNAL foi escrita repetidas vezes, sem espaços: TRIBUNALTRIBUNALTRIBUNAL… A 2.025ª letra escrita é",
  ["T.", "R.", "L.", "A.", "I."],
  0, "TRIBUNAL tem 8 letras, que se repetem em ciclos. 2.025 = 8 × 253 + 1: depois de 253 palavras completas vem a 1ª letra da próxima, T. Se o resto fosse 0, seria a última letra (L).",
  "Posição em ciclo: use o resto da divisão pelo tamanho do ciclo (resto 0 = último elemento).");

for (let i = inicio; i < QUESTOES.length; i++) {
    const q = QUESTOES[i];
    const alvo = (i * 3 + q.id.length) % 5;
    const certa = q.alt[q.resp];
    const outras = q.alt.filter((_, k) => k !== q.resp);
    outras.splice(alvo, 0, certa);
    q.alt = outras;
    q.resp = alvo;
}
})();
