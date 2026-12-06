// =============================================================
// QUESTÕES INÉDITAS – LOTE 18: Língua Portuguesa – reforço dos temas
// que tinham menos de 10 questões (preposição, advérbio, sinônimos,
// ortografia, classes de palavras, sentido figurado). Estilo VUNESP,
// textos e alternativas escritos para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- SINÔNIMOS E ANTÔNIMOS ----------------
Q(P, "q18-pt-1", "Sinônimos e antônimos – pontual",
  "Leia: “A auditoria apontou falhas pontuais no sistema, que foram corrigidas em poucos dias.”\nNo contexto, “pontuais” significa",
  ["localizadas.", "cometidas no horário.", "graves.", "frequentes.", "inexistentes."],
  0, "“Falhas pontuais” são falhas específicas, em pontos determinados, e não generalizadas. O sentido de “pontual” como “que chega no horário” não cabe aqui. O fato de terem sido corrigidas em poucos dias reforça que eram limitadas.",
  "Uma palavra pode ter vários sentidos: o contexto decide qual vale.");

Q(P, "q18-pt-2", "Sinônimos e antônimos – ratificar",
  "Leia: “O Tribunal ratificou a decisão de primeira instância.”\nO verbo “ratificou” pode ser substituído, sem alteração de sentido, por",
  ["confirmou.", "corrigiu.", "anulou.", "adiou.", "rejeitou."],
  0, "Ratificar é confirmar, validar. Não confunda com retificar, que é corrigir. A troca de uma letra muda totalmente o sentido, e a VUNESP explora isso.",
  "Ratificar = confirmar. Retificar = corrigir.");

Q(P, "q18-pt-3", "Sinônimos e antônimos – célere",
  "Leia: “O legislador buscou criar um rito mais célere para as causas de menor valor.”\nUm antônimo de “célere” é",
  ["moroso.", "ágil.", "eficiente.", "pontual.", "breve."],
  0, "Célere é rápido, ágil (daí “celeridade processual”). O antônimo é moroso, lento (daí “morosidade”). “Ágil” e “breve” têm sentido próximo ao da palavra, e não oposto.",
  "Célere/celeridade × moroso/morosidade.");

Q(P, "q18-pt-4", "Sinônimos e antônimos – probidade",
  "Leia: “Durante toda a carreira, o servidor agiu com probidade, e nunca houve qualquer questionamento sobre sua conduta.”\nNo contexto, “probidade” significa",
  ["honestidade.", "rapidez.", "arrogância.", "descuido.", "timidez."],
  0, "Probidade é integridade, honestidade no cumprimento dos deveres. Por isso “improbidade administrativa” é o ato desonesto praticado contra a Administração. O resto da frase (“nunca houve questionamento sobre sua conduta”) confirma.",
  "Probidade = honestidade. Improbidade = desonestidade.");

Q(P, "q18-pt-5", "Sinônimos e antônimos – exíguo",
  "Leia: “Mesmo com prazo exíguo, a equipe concluiu o levantamento dos processos.”\nUm antônimo de “exíguo” é",
  ["amplo.", "escasso.", "curto.", "insuficiente.", "reduzido."],
  0, "Exíguo é pequeno, escasso, insuficiente. O antônimo é amplo, folgado. As outras alternativas são sinônimos, e a pegadinha está em o enunciado pedir antônimo.",
  "Exíguo = escasso, curto. Antônimo = amplo.");

Q(P, "q18-pt-6", "Sinônimos e antônimos – acolher",
  "Leia: “Após analisar os documentos, o juiz acolheu o pedido da autora.”\nNo contexto, “acolheu” equivale a",
  ["deferiu.", "hospedou.", "arquivou.", "rejeitou.", "adiou."],
  0, "No vocabulário jurídico, acolher um pedido é aceitá-lo, julgá-lo procedente, deferi-lo. O sentido de “hospedar, abrigar” é o comum, mas não cabe no contexto.",
  "Acolher o pedido = deferir. Rejeitar/indeferir = negar.");

// ---------------- ADVÉRBIO ----------------
Q(P, "q18-pt-7", "Advérbio – circunstância",
  "Leia: “Preocupado com o trânsito, o réu chegou cedo ao fórum.”\nA palavra “cedo” é um advérbio que indica",
  ["tempo.", "lugar.", "modo.", "intensidade.", "dúvida."],
  0, "“Cedo” indica quando o réu chegou: é um advérbio de tempo, assim como “tarde”, “hoje”, “ontem” e “logo”. “Ao fórum” é que indica lugar.",
  "Pergunte ao verbo: quando? (tempo), onde? (lugar), como? (modo), quanto? (intensidade).");

Q(P, "q18-pt-8", "Advérbio – “bastante”",
  "Assinale a alternativa em que “bastante” é advérbio.",
  ["Os servidores ficaram bastante satisfeitos com a nova escala.", "Havia bastantes processos aguardando despacho.", "O réu recebeu bastantes visitas na semana.", "Já temos provas bastantes para a condenação.", "Bastantes pessoas compareceram à audiência pública."],
  0, "Quando modifica um adjetivo (“satisfeitos”), “bastante” é advérbio de intensidade e não varia (= muito). Junto de substantivo (“processos”, “visitas”, “pessoas”) ou com sentido de “suficientes” (“provas bastantes”), é adjetivo e vai para o plural.",
  "Bastante + adjetivo/verbo = advérbio (invariável). Bastante + substantivo = adjetivo (varia).");

Q(P, "q18-pt-9", "Advérbio – dúvida",
  "Leia: “Talvez o recurso seja julgado na próxima sessão.”\nO advérbio “Talvez” expressa",
  ["dúvida.", "afirmação.", "negação.", "tempo.", "lugar."],
  0, "“Talvez” indica incerteza: advérbio de dúvida, assim como “provavelmente”, “possivelmente” e “quiçá”. Ele também exige o verbo no subjuntivo (“seja julgado”). “Na próxima sessão” é que indica tempo.",
  "Talvez, quiçá, provavelmente = dúvida. Sim, certamente = afirmação.");

Q(P, "q18-pt-10", "Advérbio – “apenas”",
  "Leia: “Apenas três candidatos foram aprovados para a segunda fase.”\nA palavra “Apenas” expressa ideia de",
  ["restrição.", "inclusão.", "tempo.", "afirmação.", "intensidade."],
  0, "“Apenas” (= somente, só) restringe o grupo a três candidatos, excluindo os demais. As gramáticas o classificam como palavra denotativa de exclusão ou restrição. “Até” e “inclusive” é que expressam inclusão.",
  "Apenas/só/somente = restrição. Até/inclusive/também = inclusão.");

Q(P, "q18-pt-11", "Advérbio – locução adverbial",
  "Leia: “Avisado de que o prazo terminava naquele dia, o advogado protocolou a petição às pressas.”\nA expressão “às pressas” é uma locução adverbial de",
  ["modo.", "lugar.", "causa.", "finalidade.", "intensidade."],
  0, "“Às pressas” indica como a petição foi protocolada: locução adverbial de modo (= apressadamente). Por ser locução adverbial feminina, leva acento grave, assim como “às vezes” e “à vontade”.",
  "Locução adverbial feminina → crase: às pressas, às vezes, à toa, à vontade.");

Q(P, "q18-pt-12", "Advérbio – “mais bem” e “menos”",
  "Assinale a alternativa de acordo com a norma-padrão.",
  ["Este foi o processo mais bem instruído da vara.", "A servidora ficou meia preocupada com o prazo.", "Havia menas pessoas na fila do que ontem.", "As petições estavam melhores redigidas do que antes.", "Os advogados chegaram bastantes atrasados."],
  0, "Antes de particípio (“instruído”, “redigidas”), a norma-padrão prefere “mais bem” a “melhor”: “mais bem instruído”, “mais bem redigidas”. “Meio”, com sentido de “um pouco”, é advérbio e não varia (“meio preocupada”). “Menos” nunca vai para o feminino. “Bastante” junto de adjetivo também não varia (“bastante atrasados”).",
  "Advérbio não flexiona: meio cansada, menos pessoas, bastante atrasados, mais bem feito.");

// ---------------- PREPOSIÇÃO ----------------
Q(P, "q18-pt-13", "Preposição – valor de finalidade",
  "Leia: “Durante a faculdade, ele trabalhou no cartório para pagar os estudos.”\nA preposição “para” estabelece relação de",
  ["finalidade.", "causa.", "lugar.", "tempo.", "oposição."],
  0, "“Para pagar os estudos” indica o objetivo do trabalho: relação de finalidade (= a fim de). Se fosse causa, a ideia seria de motivo já existente (“por precisar de dinheiro”).",
  "Para/a fim de = finalidade. Por/devido a = causa.");

Q(P, "q18-pt-14", "Preposição – valor de instrumento",
  "Leia: “Na falta de impressora, o escrevente preencheu o termo com caneta azul.”\nA preposição “com” indica",
  ["instrumento.", "companhia.", "causa.", "modo.", "matéria."],
  0, "A caneta é o objeto usado para preencher o termo: relação de instrumento. “Com” indicaria companhia em “saiu com o colega” e modo em “falou com calma”.",
  "Com: instrumento (com caneta), companhia (com o colega), modo (com calma).");

Q(P, "q18-pt-15", "Preposição – valor de origem",
  "Leia: “O ofício chegou de Campinas na manhã de segunda-feira.”\nA preposição “de” indica",
  ["origem.", "posse.", "matéria.", "causa.", "assunto."],
  0, "“De Campinas” indica de onde o ofício veio: relação de origem ou procedência. “De” indicaria posse em “o carro do juiz”, matéria em “mesa de madeira” e assunto em “falou de política”.",
  "De: origem (veio de), posse (o livro de Ana), matéria (de ferro), assunto (falar de).");

Q(P, "q18-pt-16", "Preposição – valor de causa",
  "Leia: “A testemunha tremia de medo ao entrar na sala de audiências.”\nA preposição “de” estabelece relação de",
  ["causa.", "origem.", "finalidade.", "posse.", "lugar."],
  0, "O medo é o motivo de a testemunha tremer: relação de causa (= por causa do medo). O mesmo ocorre em “morrer de fome” e “chorar de alegria”.",
  "Tremer de medo, morrer de fome, chorar de rir: “de” = causa.");

Q(P, "q18-pt-17", "Preposição – sujeito de infinitivo",
  "Assinale a alternativa de acordo com a norma-padrão.",
  ["Antes de o juiz chegar, a sala de audiências foi preparada.", "Antes do juiz chegar, a sala de audiências foi preparada.", "Apesar dos servidores terem reclamado, a escala foi mantida.", "O fato do réu ser primário foi considerado na sentença.", "Chegou a hora da comissão decidir o caso."],
  0, "Quando o termo é sujeito de um verbo no infinitivo (“o juiz chegar”), a norma-padrão não junta a preposição ao artigo: “antes de o juiz chegar”, “apesar de os servidores terem reclamado”, “o fato de o réu ser primário”, “a hora de a comissão decidir”.",
  "Preposição + sujeito de infinitivo: não contraia (de o, de a, de os).");

Q(P, "q18-pt-18", "Preposição – “mim” × “eu”",
  "Assinale a alternativa de acordo com a norma-padrão.",
  ["O processo ficou entre mim e o escrevente.", "Trouxeram o processo para mim analisar.", "Não há desentendimento entre eu e ela.", "Deixaram o relatório para mim revisar até amanhã.", "Ele saiu sem mim saber."],
  0, "Depois de preposição, usa-se pronome oblíquo tônico (mim, ti): “entre mim e o escrevente”. Mas, se o pronome for sujeito de um verbo no infinitivo, usa-se o reto: “para eu analisar”, “para eu revisar”, “sem eu saber”. “Entre eu e ela” está errado: o correto é “entre mim e ela”.",
  "“Mim” não conjuga verbo: para EU fazer. Depois de preposição sem verbo: para mim, entre mim e ti.");

Q(P, "q18-pt-19", "Preposição – “a” × “há”",
  "Assinale a alternativa de acordo com a norma-padrão.",
  ["O sistema eletrônico foi implantado há dois anos.", "A audiência será realizada daqui há três dias.", "Trabalho neste cartório a cinco anos.", "Isso aconteceu a muito tempo, antes da reforma.", "Daqui há pouco o juiz abrirá a sessão."],
  0, "“Há” (verbo haver) indica tempo passado: “há dois anos”, “há cinco anos”, “há muito tempo”. A preposição “a” indica tempo futuro ou distância: “daqui a três dias”, “daqui a pouco”.",
  "Passado → há (= faz). Futuro ou distância → a (daqui a dois dias, a 10 km).");

// ---------------- SENTIDO PRÓPRIO E FIGURADO ----------------
Q(P, "q18-pt-20", "Sentido figurado – metonímia",
  "Leia: “Quando o juiz começou a ler a sentença, o fórum inteiro silenciou.”\nNo contexto, “o fórum inteiro” refere-se",
  ["às pessoas que estavam no fórum.", "ao prédio do fórum.", "aos processos guardados no fórum.", "ao sistema de som do fórum.", "aos juízes de todo o estado."],
  0, "O prédio não silencia: quem silenciou foram as pessoas presentes. Usar o lugar no lugar de quem está nele é uma metonímia, uma forma de sentido figurado.",
  "Metonímia: trocar uma palavra por outra relacionada (lugar pelas pessoas, autor pela obra).");

Q(P, "q18-pt-21", "Sentido figurado – hipérbole",
  "Leia: “Já expliquei esse procedimento mil vezes, e ainda assim os erros continuam”, desabafou a chefe de seção.\nA expressão “mil vezes” é empregada para",
  ["exagerar, enfatizando a repetição das explicações.", "informar o número exato de explicações.", "suavizar a crítica feita aos servidores.", "indicar que a chefe nunca explicou o procedimento.", "elogiar a paciência dos servidores."],
  0, "Ninguém contou mil explicações: é um exagero intencional (hipérbole) para enfatizar que o procedimento foi explicado muitas vezes. A figura reforça a crítica, e não a suaviza.",
  "Hipérbole = exagero para dar ênfase.");

Q(P, "q18-pt-22", "Sentido figurado – sentido próprio",
  "Assinale a alternativa em que a palavra destacada está empregada em sentido PRÓPRIO.",
  ["A tempestade DERRUBOU a árvore da praça do fórum.", "O advogado DERRUBOU a tese da acusação.", "Uma CHUVA de reclamações chegou à ouvidoria.", "Aquele prazo é uma PEDRA no meu sapato.", "A diretora tem um CORAÇÃO de ouro."],
  0, "Só na primeira alternativa “derrubou” tem o sentido literal de fazer cair. Nas outras, o sentido é figurado: derrubar uma tese é refutá-la, “chuva de reclamações” é grande quantidade, “pedra no sapato” é incômodo e “coração de ouro” é bondade.",
  "Sentido próprio = literal, do dicionário. Figurado = imagem, comparação, exagero.");

// ---------------- CLASSES DE PALAVRAS ----------------
Q(P, "q18-pt-23", "Classes de palavras – “que” integrante",
  "Leia: “Sabemos que o prazo para recorrer terminou ontem.”\nA palavra “que” é",
  ["conjunção integrante.", "pronome relativo.", "advérbio de intensidade.", "preposição.", "pronome interrogativo."],
  0, "O “que” introduz uma oração que completa o verbo “saber” (sabemos O QUÊ? que o prazo terminou). Pode ser trocado por “isso”: “sabemos isso”. É conjunção integrante. O pronome relativo retoma um termo anterior e pode ser trocado por “o qual” (“o prazo que terminou” = o prazo o qual terminou).",
  "Troca por “isso” → conjunção integrante. Troca por “o qual” → pronome relativo.");

Q(P, "q18-pt-24", "Classes de palavras – “como” causal",
  "Leia: “Como o sistema estava fora do ar, a audiência foi redesignada.”\nNo contexto, “Como” expressa",
  ["causa.", "comparação.", "conformidade.", "modo.", "tempo."],
  0, "O sistema fora do ar é o motivo da redesignação: “como”, no início da frase, tem valor de causa (= uma vez que, já que). Indicaria comparação em “firme como uma rocha” e conformidade em “fiz como o juiz mandou”.",
  "“Como” no início, antes da oração principal, geralmente = causa (já que).");

Q(P, "q18-pt-25", "Classes de palavras – “alto” (adjetivo ou adv.)",
  "Assinale a alternativa em que “alto” é advérbio.",
  ["Os advogados falaram alto durante a sessão.", "O prédio do fórum é alto.", "Ele ocupa um alto cargo no Tribunal.", "Os muros altos cercam o presídio.", "A parte pagou um preço alto pelo atraso."],
  0, "Em “falaram alto”, a palavra modifica o verbo (falaram como?) e é advérbio de modo, invariável. Nas outras, “alto” caracteriza um substantivo (prédio, cargo, muros, preço) e é adjetivo, que concorda em gênero e número (“muros altos”).",
  "Modifica verbo → advérbio (invariável). Caracteriza substantivo → adjetivo (varia).");

// ---------------- ORTOGRAFIA E ACENTUAÇÃO ----------------
Q(P, "q18-pt-26", "Ortografia e acentuação – porquês",
  "Assinale a alternativa em que o “porquê” está empregado corretamente.",
  ["Ninguém explicou o porquê do atraso na audiência.", "Porque o processo atrasou tanto?", "O réu faltou por que estava doente.", "Não sei porque ele saiu tão cedo.", "Saiu cedo, porquê tinha outra audiência."],
  0, "“O porquê” (com artigo) é substantivo, junto e com acento (= o motivo). Pergunta direta ou indireta usa “por que” separado: “Por que o processo atrasou?”, “Não sei por que ele saiu”. Resposta ou explicação usa “porque” junto: “faltou porque estava doente”.",
  "Por que = pergunta (pelo qual). Porque = resposta. Por quê = fim de frase. O porquê = o motivo.");

Q(P, "q18-pt-27", "Ortografia e acentuação – Novo Acordo",
  "Assinale a alternativa grafada de acordo com o Acordo Ortográfico vigente.",
  ["A ideia de digitalizar o acervo foi considerada heroica.", "A idéia de digitalizar o acervo foi considerada heróica.", "O vôo do desembargador atrasou duas horas.", "Os servidores lêem os autos antes da audiência.", "O trânsito pára quando há sessão do júri."],
  0, "O Acordo eliminou o acento dos ditongos abertos “ei” e “oi” nas paroxítonas (ideia, heroica, assembleia), do hiato “oo” (voo, enjoo), do “ee” (leem, creem, veem) e o acento diferencial de “para” (verbo).",
  "Sem acento hoje: ideia, heroica, voo, leem, para (verbo). Ainda com acento: pôr, pôde, herói (oxítona).");

Q(P, "q18-pt-28", "Ortografia e acentuação – hífen",
  "Assinale a alternativa em que a palavra está grafada corretamente.",
  ["O advogado aguardou na antessala do gabinete.", "O servidor esquentou a marmita no microondas.", "A testemunha tomou um antiinflamatório antes de depor.", "Ela tirou a habilitação em uma auto-escola do bairro.", "O réu foi descrito como semi-analfabeto."],
  0, "Pela regra atual, junta-se o prefixo quando a palavra seguinte começa com “r” ou “s”, que se dobram (antessala, antirreflexo). Usa-se hífen quando a vogal final do prefixo é igual à inicial da palavra (micro-ondas, anti-inflamatório). Quando as vogais são diferentes, escreve-se junto (autoescola, semianalfabeto).",
  "Vogais iguais → hífen (micro-ondas). Vogais diferentes → junto (autoescola). Prefixo + r/s → dobra (antessala).");

Q(P, "q18-pt-29", "Ortografia e acentuação – grafia",
  "Assinale a alternativa em que todas as palavras estão grafadas corretamente.",
  ["A análise da exceção foi concluída na sessão.", "A greve pode paralizar o atendimento no fórum.", "O juiz abriu uma excessão à regra geral.", "A ascenção na carreira depende de avaliação.", "Fizemos uma pesquiza de jurisprudência."],
  0, "As formas corretas são: análise e paralisar (com s, de “análise” e “paralisia”), exceção (com ç), ascensão (com s, como “ascender”) e pesquisa (com s, de “pesquisar”).",
  "Paralisar, análise, pesquisa (s). Exceção (ç). Ascensão (s). Excesso (ss).");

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
