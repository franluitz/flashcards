// =============================================================
// QUESTÕES INÉDITAS – LOTE 20: Língua Portuguesa – mais 10 de cada tema
// (conjunção, pontuação, significação de palavras, sinônimos e antônimos).
// Estilo VUNESP, frases e alternativas escritas para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- CONJUNÇÃO ----------------
Q(P, "q20-cj-1", "Conjunção – concessiva",
  "Leia: “Embora o prazo fosse curto, a equipe concluiu o inventário dos autos.”\nSem alteração de sentido, “Embora” pode ser substituído por",
  ["Conquanto", "Porque", "Desde que", "Logo que", "Contanto que"],
  0, "“Embora” introduz uma concessão: um fato que poderia impedir o outro, mas não impede. “Conquanto”, “ainda que”, “se bem que” e “mesmo que” têm o mesmo valor. “Desde que” e “contanto que” são condicionais; “porque” é causal; “logo que” é temporal.",
  "Concessivas: embora, conquanto, ainda que, mesmo que, se bem que.");

Q(P, "q20-cj-2", "Conjunção – adversativa",
  "Leia: “O réu foi regularmente intimado; no entanto, não compareceu à audiência.”\nA expressão “no entanto” estabelece relação de",
  ["oposição.", "conclusão.", "explicação.", "adição.", "alternância."],
  0, "“No entanto” é adversativa, como “mas”, “porém”, “contudo” e “todavia”: o réu foi intimado (o esperado seria comparecer), porém não compareceu.",
  "Adversativas: mas, porém, contudo, todavia, entretanto, no entanto.");

Q(P, "q20-cj-3", "Conjunção – conclusiva",
  "Leia: “O recurso foi interposto fora do prazo; logo, não será conhecido.”\nSem alteração de sentido, “logo” pode ser substituído por",
  ["por conseguinte", "todavia", "porquanto", "conquanto", "ainda que"],
  0, "“Logo” introduz a conclusão do que foi dito antes. Equivalem a ele: portanto, por isso, por conseguinte, assim, pois (depois do verbo). “Porquanto” é causal/explicativa; “todavia” é adversativa; “conquanto” e “ainda que” são concessivas.",
  "Conclusivas: logo, portanto, por conseguinte, assim, pois (posposto).");

Q(P, "q20-cj-4", "Conjunção – “como” causal",
  "Leia: “Como a testemunha faltou, a audiência foi redesignada.”\nA palavra “Como” introduz uma oração que expressa",
  ["causa.", "comparação.", "conformidade.", "concessão.", "finalidade."],
  0, "A falta da testemunha é o motivo de a audiência ser redesignada. “Como”, no início do período e antes da oração principal, costuma ser causal (= já que, uma vez que).",
  "“Como” no início = já que (causa). “Como” no meio = comparação.");

Q(P, "q20-cj-5", "Conjunção – conformativa",
  "Leia: “Conforme determina o Regimento Interno, a sessão será pública.”\nA conjunção “Conforme” expressa",
  ["conformidade.", "proporção.", "condição.", "consequência.", "tempo."],
  0, "“Conforme” indica que algo acontece de acordo com outra coisa: a sessão será pública de acordo com o que o Regimento determina. Equivalem a ele: segundo, consoante, como.",
  "Conformativas: conforme, segundo, consoante, como (= de acordo com).");

Q(P, "q20-cj-6", "Conjunção – consecutiva",
  "Leia: “O volume de processos era tão grande que foi criada uma força-tarefa.”\nA oração “que foi criada uma força-tarefa” expressa",
  ["consequência.", "causa.", "finalidade.", "comparação.", "concessão."],
  0, "A estrutura “tão… que” indica consequência: a criação da força-tarefa é o resultado do grande volume de processos. O mesmo vale para “tanto… que”, “tal… que” e “de modo que”.",
  "Tão/tanto/tal… que → consequência.");

Q(P, "q20-cj-7", "Conjunção – proporcional",
  "Leia: “À medida que a digitalização avança, os prazos de tramitação diminuem.”\nA expressão “À medida que” estabelece relação de",
  ["proporção.", "condição.", "finalidade.", "causa.", "concessão."],
  0, "“À medida que” e “à proporção que” indicam que dois fatos variam juntos: quanto mais a digitalização avança, mais os prazos diminuem. Não confunda com “na medida em que”, que tem valor causal.",
  "À medida que = proporção. Na medida em que = causa.");

Q(P, "q20-cj-8", "Conjunção – final",
  "Leia: “O juiz suspendeu a sessão para que as partes negociassem um acordo.”\nSem alteração de sentido, “para que” pode ser substituído por",
  ["a fim de que", "uma vez que", "ainda que", "visto que", "assim que"],
  0, "“Para que” indica finalidade, objetivo. Equivale a “a fim de que”. “Uma vez que” e “visto que” são causais; “ainda que” é concessiva; “assim que” é temporal.",
  "Finalidade: para que, a fim de que.");

Q(P, "q20-cj-9", "Conjunção – condicional",
  "Leia: “Caso o executado não pague a dívida, haverá penhora de bens.”\nA reescrita que mantém o sentido original é",
  ["Se o executado não pagar a dívida, haverá penhora de bens.", "Embora o executado não pague a dívida, haverá penhora de bens.", "Porque o executado não pagou a dívida, houve penhora de bens.", "Quando o executado pagou a dívida, houve penhora de bens.", "Ainda que o executado pague a dívida, haverá penhora de bens."],
  0, "“Caso” é condicional, como “se”: a penhora depende de o executado não pagar. Note a mudança do verbo: caso não pague → se não pagar.",
  "Condicionais: se, caso, desde que, contanto que, a menos que.");

Q(P, "q20-cj-10", "Conjunção – “não só… mas também”",
  "Leia: “O servidor não só organizou os autos, mas também atualizou o sistema.”\nA expressão “não só… mas também” estabelece relação de",
  ["adição.", "oposição.", "alternância.", "explicação.", "conclusão."],
  0, "“Não só… mas também” soma duas ações: ele organizou os autos e, além disso, atualizou o sistema. Apesar do “mas”, não há oposição: a estrutura é aditiva, como “não apenas… como também”.",
  "Não só… mas também = e (adição).");

// ---------------- PONTUAÇÃO ----------------
Q(P, "q20-pn-1", "Pontuação – vírgula entre sujeito e verbo",
  "Assinale a alternativa corretamente pontuada.",
  ["Na semana passada, o tribunal publicou o edital.", "Os servidores do cartório, concluíram a digitalização.", "O juiz determinou, que as partes se manifestassem.", "O relatório final, foi enviado ontem à Corregedoria.", "O advogado entregou, a petição ao escrevente."],
  0, "Não se separa por vírgula o sujeito do verbo, nem o verbo do seu complemento. Já o adjunto adverbial deslocado para o início (“Na semana passada”) pode ser isolado por vírgula.",
  "Nunca vírgula entre sujeito e verbo nem entre verbo e complemento.");

Q(P, "q20-pn-2", "Pontuação – vocativo",
  "Assinale a alternativa corretamente pontuada.",
  ["Doutor, o réu já chegou ao fórum.", "Doutor o réu já chegou ao fórum.", "Peço, senhores jurados atenção ao depoimento.", "Excelência a sessão já pode começar.", "Prezados colegas informo que o sistema voltou."],
  0, "O vocativo (termo usado para chamar o interlocutor) é sempre isolado por vírgula. No meio da frase, fica entre vírgulas: “Peço, senhores jurados, atenção”.",
  "Vocativo sempre separado por vírgula(s).");

Q(P, "q20-pn-3", "Pontuação – aposto",
  "Assinale a alternativa corretamente pontuada.",
  ["Ana, a nova diretora do cartório, assumiu ontem.", "Ana a nova diretora do cartório, assumiu ontem.", "Ana, a nova diretora do cartório assumiu ontem.", "Ana a nova diretora, do cartório assumiu ontem.", "Ana, a nova diretora, do cartório, assumiu ontem."],
  0, "O aposto explicativo (“a nova diretora do cartório”) fica entre vírgulas. Deixar só uma das vírgulas acaba separando o sujeito do verbo, o que é erro.",
  "Aposto explicativo: entre duas vírgulas.");

Q(P, "q20-pn-4", "Pontuação – oração restritiva × explicativa",
  "Leia: “Os servidores que fizeram o curso foram promovidos.”\nSem vírgulas, a frase indica que",
  ["apenas parte dos servidores, a que fez o curso, foi promovida.", "todos os servidores fizeram o curso e foram promovidos.", "nenhum servidor foi promovido.", "os servidores foram promovidos antes do curso.", "o curso era obrigatório para todos os servidores."],
  0, "Sem vírgulas, a oração adjetiva é restritiva: limita o grupo (só os que fizeram o curso). Com vírgulas (“Os servidores, que fizeram o curso, foram promovidos”), ela seria explicativa: todos fizeram o curso e todos foram promovidos.",
  "Sem vírgula = restringe (só alguns). Com vírgula = explica (todos).");

Q(P, "q20-pn-5", "Pontuação – adjunto adverbial deslocado",
  "Assinale a alternativa corretamente pontuada.",
  ["Durante a sessão do Órgão Especial, o presidente anunciou novas medidas.", "Durante a sessão do Órgão Especial o presidente, anunciou novas medidas.", "Durante, a sessão do Órgão Especial o presidente anunciou novas medidas.", "O presidente anunciou, durante a sessão do Órgão Especial novas medidas.", "O presidente, anunciou novas medidas durante a sessão."],
  0, "O adjunto adverbial longo deslocado para o início deve ser separado por vírgula. Se ficar no meio da frase, vai entre duas vírgulas (“anunciou, durante a sessão, novas medidas”). Nunca se separa o sujeito do verbo.",
  "Adjunto adverbial deslocado: vírgula; no meio, duas vírgulas.");

Q(P, "q20-pn-6", "Pontuação – vírgula antes de “mas”",
  "Assinale a alternativa corretamente pontuada.",
  ["O réu foi intimado, mas não compareceu.", "O réu foi intimado mas, não compareceu.", "O réu, foi intimado mas não compareceu.", "O réu foi, intimado, mas não compareceu.", "O réu foi intimado mas não, compareceu."],
  0, "Orações coordenadas adversativas (mas, porém, contudo) são separadas por vírgula, que fica antes da conjunção, e não depois dela.",
  "Vírgula antes de mas, porém, contudo.");

Q(P, "q20-pn-7", "Pontuação – dois-pontos",
  "Leia: “Faltava apenas um documento: a certidão de casamento.”\nOs dois-pontos foram empregados para introduzir",
  ["uma especificação do que foi dito antes.", "uma ideia contrária à anterior.", "a fala de uma personagem.", "uma pergunta indireta.", "uma circunstância de tempo."],
  0, "Aqui os dois-pontos anunciam qual era o documento: a certidão de casamento especifica “um documento”. Eles também servem para enumerações, citações e falas, mas não é o caso desta frase.",
  "Dois-pontos: explicação, enumeração, citação ou fala.");

Q(P, "q20-pn-8", "Pontuação – vírgula indicando omissão",
  "Leia: “O primeiro grupo analisou os recursos; o segundo, os embargos.”\nA vírgula depois de “o segundo” indica",
  ["a omissão do verbo “analisou”.", "a presença de um vocativo.", "a presença de um aposto.", "o início de uma enumeração.", "a inversão do sujeito."],
  0, "A vírgula marca o lugar de uma palavra já dita e omitida para evitar repetição (zeugma): “o segundo [analisou] os embargos”.",
  "Vírgula também marca palavra omitida (zeugma).");

Q(P, "q20-pn-9", "Pontuação – travessões",
  "Leia: “O juiz – visivelmente irritado – encerrou a sessão antes do horário.”\nSem prejuízo para a correção, os travessões podem ser substituídos por",
  ["vírgulas.", "ponto e vírgula.", "dois-pontos.", "reticências.", "ponto de exclamação."],
  0, "Travessões duplos isolam um comentário intercalado, assim como as vírgulas e os parênteses: “O juiz, visivelmente irritado, encerrou a sessão”.",
  "Travessões duplos = vírgulas = parênteses (intercalação).");

Q(P, "q20-pn-10", "Pontuação – vírgula antes de “e”",
  "Assinale a alternativa corretamente pontuada.",
  ["O juiz leu a sentença, e o réu começou a chorar.", "O juiz, leu a sentença e o réu começou a chorar.", "O juiz leu, a sentença e o réu começou a chorar.", "O juiz leu a sentença e, o réu, começou a chorar.", "O juiz leu a sentença e o réu começou, a chorar."],
  0, "A vírgula antes de “e” é aceita quando as orações têm sujeitos diferentes (o juiz / o réu). Nas demais, a vírgula separa sujeito e verbo, verbo e complemento ou o sujeito do restante da oração.",
  "Sujeitos diferentes: vírgula antes de “e” é aceita.");

// ---------------- SIGNIFICAÇÃO DE PALAVRAS ----------------
Q(P, "q20-sg-1", "Significação de palavras – discrição × descrição",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O caso sigiloso exigiu ___ dos servidores, e o laudo trouxe a ___ minuciosa do local.”",
  ["discrição … descrição", "descrição … discrição", "discrição … discrição", "descrição … descrição", "discreção … descrição"],
  0, "Discrição é reserva, cuidado em não expor (de “discreto”). Descrição é o ato de descrever, de relatar características.",
  "Discrição (discreto). Descrição (descrever).");

Q(P, "q20-sg-2", "Significação de palavras – eminente × iminente",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O ___ desembargador alertou para o risco ___ de colapso do sistema.”",
  ["eminente … iminente", "iminente … eminente", "eminente … eminente", "iminente … iminente", "emitente … iminente"],
  0, "Eminente é ilustre, notável (tratamento comum para magistrados). Iminente é o que está prestes a acontecer.",
  "Eminente = ilustre. Iminente = prestes a ocorrer.");

Q(P, "q20-sg-3", "Significação de palavras – mandado × mandato",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O oficial de justiça cumpriu o ___ de citação, e o deputado renunciou ao ___.”",
  ["mandado … mandato", "mandato … mandado", "mandado … mandado", "mandato … mandato", "mandado … mandante"],
  0, "Mandado é a ordem escrita de uma autoridade judicial (mandado de citação, de prisão, de segurança). Mandato é a delegação de poderes, como o de um parlamentar ou de um procurador.",
  "Mandado = ordem judicial. Mandato = período/poder delegado.");

Q(P, "q20-sg-4", "Significação de palavras – infringir × infligir",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O condutor ___ a lei de trânsito, e o juiz ___ -lhe a pena prevista.”",
  ["infringiu … infligiu", "infligiu … infringiu", "infringiu … infringiu", "infligiu … infligiu", "inflingiu … infringiu"],
  0, "Infringir é violar, desrespeitar (infringir a lei). Infligir é aplicar castigo ou pena (infligir uma pena). “Inflingir” não existe.",
  "Infringir = violar. Infligir = aplicar (pena).");

Q(P, "q20-sg-5", "Significação de palavras – sessão, seção, cessão",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Durante a ___ do júri, discutiu-se a ___ de direitos do imóvel; o documento estava na ___ de protocolo.”",
  ["sessão … cessão … seção", "seção … sessão … cessão", "cessão … seção … sessão", "sessão … seção … cessão", "seção … cessão … sessão"],
  0, "Sessão é reunião ou o tempo que ela dura (sessão do júri). Cessão é o ato de ceder (cessão de direitos). Seção (ou secção) é divisão, setor (seção de protocolo).",
  "Sessão = reunião. Cessão = ceder. Seção = setor.");

Q(P, "q20-sg-6", "Significação de palavras – polissemia",
  "Assinale a alternativa em que a palavra “pena” tem o sentido de “punição”.",
  ["A pena aplicada foi de dois anos de reclusão.", "Vale a pena ler a lei seca antes da prova.", "Que pena que ele não pôde vir à posse.", "Uma pena do pássaro caiu no pátio do fórum.", "O escritor assinava com uma pena antiga."],
  0, "A mesma palavra pode ter vários sentidos (polissemia). “Pena” pode ser punição, compensação (vale a pena), lástima (que pena), pluma de ave ou instrumento de escrita. Só na primeira significa punição.",
  "Polissemia: uma palavra, vários sentidos. O contexto decide.");

Q(P, "q20-sg-7", "Significação de palavras – deferir × diferir",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O juiz ___ o pedido de prorrogação, embora as opiniões dos assessores ___ sobre o tema.”",
  ["deferiu … diferissem", "diferiu … deferissem", "deferiu … deferissem", "diferiu … diferissem", "deferiu … difirissem"],
  0, "Deferir é conceder, atender (deferir o pedido). Diferir é ser diferente, divergir (as opiniões diferem), ou adiar.",
  "Deferir = conceder. Diferir = divergir ou adiar.");

Q(P, "q20-sg-8", "Significação de palavras – cela × sela",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Depois da audiência, o preso voltou à ___; na fazenda, o cavalo ficou sem ___.”",
  ["cela … sela", "sela … cela", "cela … cela", "sela … sela", "célula … sela"],
  0, "Cela é o pequeno cômodo de prisão. Sela é o assento colocado no cavalo; também é forma do verbo selar (“ele sela o acordo”). São homônimos: mesmo som, grafias e sentidos diferentes.",
  "Cela = cômodo da prisão. Sela = arreio / verbo selar.");

Q(P, "q20-sg-9", "Significação de palavras – tráfego × tráfico",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O ___ de veículos ficou interrompido durante a operação contra o ___ de drogas.”",
  ["tráfego … tráfico", "tráfico … tráfego", "tráfego … tráfego", "tráfico … tráfico", "tráfego … trânsito"],
  0, "Tráfego é a circulação de veículos ou pessoas. Tráfico é o comércio, especialmente o ilegal (tráfico de drogas, de influência).",
  "Tráfego = circulação. Tráfico = comércio (ilegal).");

Q(P, "q20-sg-10", "Significação de palavras – censo × senso",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Os dados do último ___ mostram que a população envelheceu; é preciso bom ___ ao planejar os serviços.”",
  ["censo … senso", "senso … censo", "censo … censo", "senso … senso", "censo … sensor"],
  0, "Censo é o recenseamento, a contagem da população. Senso é juízo, capacidade de julgar (bom senso, senso crítico, senso comum).",
  "Censo = contagem. Senso = juízo.");

// ---------------- SINÔNIMOS E ANTÔNIMOS ----------------
Q(P, "q20-sn-1", "Sinônimos e antônimos – dirimir",
  "Leia: “A audiência serviu para dirimir as dúvidas sobre a partilha.”\nNo contexto, “dirimir” significa",
  ["esclarecer.", "aumentar.", "registrar.", "esconder.", "provocar."],
  0, "Dirimir é resolver, esclarecer, eliminar (dirimir dúvidas, dirimir conflitos). A audiência acabou com as dúvidas.",
  "Dirimir = resolver, esclarecer.");

Q(P, "q20-sn-2", "Sinônimos e antônimos – corroborar",
  "Leia: “Os depoimentos corroboraram a versão apresentada pela defesa.”\nO verbo “corroboraram” pode ser substituído, sem alteração de sentido, por",
  ["confirmaram.", "contradisseram.", "anularam.", "ignoraram.", "adiaram."],
  0, "Corroborar é confirmar, reforçar com novas provas ou argumentos. “Contradisseram” seria o oposto.",
  "Corroborar = confirmar, reforçar.");

Q(P, "q20-sn-3", "Sinônimos e antônimos – precípuo",
  "Leia: “A função precípua do escrevente é dar andamento aos processos.”\nNo contexto, “precípua” significa",
  ["principal.", "secundária.", "temporária.", "opcional.", "antiga."],
  0, "Precípuo é o que vem em primeiro lugar, o principal, o essencial. “Secundária” seria o antônimo.",
  "Precípuo = principal, essencial.");

Q(P, "q20-sn-4", "Sinônimos e antônimos – tácito",
  "Leia: “Houve concordância tácita das partes com o novo calendário.”\nUm antônimo de “tácita” é",
  ["expressa.", "implícita.", "silenciosa.", "subentendida.", "presumida."],
  0, "Tácito é o que não foi dito, mas se entende: implícito, subentendido. O antônimo é expresso, explícito, declarado. As outras alternativas são sinônimos.",
  "Tácito = implícito. Antônimo: expresso.");

Q(P, "q20-sn-5", "Sinônimos e antônimos – óbice",
  "Leia: “Não há óbice ao deferimento do pedido.”\nNo contexto, “óbice” significa",
  ["obstáculo.", "vantagem.", "pressa.", "motivo de alegria.", "documento."],
  0, "Óbice é impedimento, obstáculo, embaraço. A frase diz que nada impede o deferimento, expressão muito comum em despachos.",
  "Óbice = obstáculo, impedimento.");

Q(P, "q20-sn-6", "Sinônimos e antônimos – profícuo",
  "Leia: “A reunião foi profícua: todos os pontos da pauta foram resolvidos.”\nUm antônimo de “profícua” é",
  ["infrutífera.", "proveitosa.", "útil.", "produtiva.", "vantajosa."],
  0, "Profícuo é proveitoso, útil, produtivo. O antônimo é infrutífero, inútil. O trecho após os dois-pontos confirma que a reunião deu resultado.",
  "Profícuo = proveitoso. Antônimo: infrutífero.");

Q(P, "q20-sn-7", "Sinônimos e antônimos – intempestivo",
  "Leia: “O juiz não conheceu do recurso, por ser intempestivo.”\nNo contexto, “intempestivo” significa",
  ["apresentado fora do prazo.", "apresentado com violência.", "muito longo.", "sem assinatura.", "apresentado antes da audiência."],
  0, "Tempestivo é o ato praticado dentro do prazo; intempestivo é o praticado fora dele. No dia a dia, “intempestivo” também significa inoportuno, súbito, mas no processo a ideia é de prazo.",
  "Tempestivo = no prazo. Intempestivo = fora do prazo.");

Q(P, "q20-sn-8", "Sinônimos e antônimos – lacônico",
  "Leia: “O depoimento da testemunha foi lacônico, com respostas de uma ou duas palavras.”\nUm antônimo de “lacônico” é",
  ["prolixo.", "breve.", "conciso.", "sucinto.", "resumido."],
  0, "Lacônico é breve, conciso, de poucas palavras. O antônimo é prolixo, que fala demais e se alonga. As outras alternativas são sinônimos.",
  "Lacônico = breve. Prolixo = longo demais.");

Q(P, "q20-sn-9", "Sinônimos e antônimos – elucidar",
  "Leia: “A perícia ajudou a elucidar as circunstâncias do acidente.”\nO verbo “elucidar” pode ser substituído, sem alteração de sentido, por",
  ["esclarecer.", "complicar.", "ocultar.", "encerrar.", "repetir."],
  0, "Elucidar é tornar claro, esclarecer, explicar. “Complicar” e “ocultar” seriam o oposto.",
  "Elucidar = esclarecer.");

Q(P, "q20-sn-10", "Sinônimos e antônimos – vedado",
  "Leia: “É vedado ao servidor retirar autos do cartório sem registro.”\nUm antônimo de “vedado” é",
  ["permitido.", "proibido.", "impedido.", "interditado.", "defeso."],
  0, "Vedado é proibido, impedido. “Defeso” também significa proibido (palavra comum em textos jurídicos). O antônimo é permitido, facultado.",
  "Vedado = proibido = defeso. Antônimo: permitido.");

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
