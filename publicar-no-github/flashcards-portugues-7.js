// =============================================================
// PORTUGUÊS – LOTE 7: CONJUNÇÕES (o que a VUNESP mais cobra)
// Troca de conectivos mantendo o sentido, mudança do modo verbal na
// reescrita, pontuação com conectivos e conjunções menos comuns.
// Cartões inéditos, escritos para o app.
// =============================================================
(function () {
const q = (t, id, ref, af, c, lei, exp) => ({ id, d: "Língua Portuguesa", t, ref, af, c, lei, exp });
const CJ = "Conjunção";

CARTOES.push(

// ---------- TROCA DE CONECTIVOS (mantendo o sentido) ----------
q(CJ, "pt7-cj1", "Troca: “porém” × “contudo”", "Em “O prazo era curto, porém a equipe cumpriu a meta”, a troca de “porém” por “contudo” mantém o sentido original.", true, "Mas, porém, contudo, todavia, entretanto, no entanto: todas adversativas.", "Correto: as duas são adversativas."),
q(CJ, "pt7-cj2", "Troca: “porém” × “portanto”", "Em “O prazo era curto, porém a equipe cumpriu a meta”, a troca de “porém” por “portanto” mantém o sentido original.", false, "Portanto = conclusão. Porém = oposição.", "Muda o sentido: “portanto” é conclusiva."),
q(CJ, "pt7-cj3", "Troca: “visto que” × “uma vez que”", "Em “O pedido foi negado, visto que não havia provas”, “visto que” pode ser substituído por “uma vez que” sem alteração de sentido.", true, "Causais: porque, visto que, uma vez que, já que, dado que, porquanto.", "Correto: ambas são causais."),
q(CJ, "pt7-cj4", "Troca: “visto que” × “ainda que”", "Em “O pedido foi negado, visto que não havia provas”, “visto que” pode ser substituído por “ainda que” sem alteração de sentido.", false, "Ainda que = concessão. Visto que = causa.", "Muda o sentido: “ainda que” é concessiva."),
q(CJ, "pt7-cj5", "Troca: “conquanto”", "“Conquanto” tem o mesmo valor de “embora” e pode substituí-lo sem prejuízo do sentido.", true, "Concessivas: embora, conquanto, ainda que, mesmo que, se bem que, posto que.", "Correto."),
q(CJ, "pt7-cj6", "Troca: “porquanto”", "Em “O réu foi absolvido, porquanto não houve provas”, “porquanto” expressa conclusão e equivale a “portanto”.", false, "Porquanto = porque, visto que (causa/explicação).", "É causal, equivale a “porque”, e não a “portanto”."),
q(CJ, "pt7-cj7", "Troca: “não obstante”", "Em “Não obstante o esforço da defesa, o réu foi condenado”, a expressão “não obstante” equivale a “apesar de”.", true, "Não obstante = apesar de, embora (concessão).", "Correto: indica concessão."),
q(CJ, "pt7-cj8", "Troca: “haja vista”", "A expressão “haja vista” tem valor causal, podendo ser substituída por “tendo em vista” ou “uma vez que”.", true, "Haja vista = tendo em vista, considerando (causa). Forma invariável: haja vista os fatos.", "Correto."),
q(CJ, "pt7-cj9", "Troca: “à medida que” × “na medida em que”", "“À medida que” e “na medida em que” são equivalentes e indicam proporção.", false, "À medida que = proporção. Na medida em que = causa (= uma vez que).", "“Na medida em que” é causal."),
q(CJ, "pt7-cj10", "Troca: “desde que” condicional", "Em “O acordo será homologado desde que as partes assinem o termo”, “desde que” pode ser substituído por “contanto que” sem alteração de sentido.", true, "Desde que + subjuntivo = condição (contanto que, caso).", "Correto: as duas indicam condição."),
q(CJ, "pt7-cj11", "“Desde que” temporal", "Em “Desde que assumiu o cargo, o servidor nunca faltou”, “desde que” tem valor condicional.", false, "Desde que + indicativo (passado) = tempo, a partir do momento em que.", "Aqui é temporal: a partir do momento em que assumiu."),
q(CJ, "pt7-cj12", "Troca: “a fim de que”", "Em “O juiz suspendeu a sessão para que as partes conversassem”, “para que” pode ser substituído por “a fim de que”.", true, "Finais: para que, a fim de que.", "Correto."),
q(CJ, "pt7-cj13", "Troca: “de modo que”", "Em “Choveu muito, de modo que a audiência foi adiada”, “de modo que” indica a consequência do fato anterior.", true, "Consecutivas: de modo que, de forma que, tanto que, tão… que.", "Correto: o adiamento é consequência da chuva."),
q(CJ, "pt7-cj14", "Troca: “segundo” conformativo", "Em “Segundo determina a lei, o prazo é de quinze dias”, “segundo” pode ser substituído por “conforme” sem alteração de sentido.", true, "Conformativas: conforme, segundo, consoante, como.", "Correto."),

// ---------- MODO VERBAL NA REESCRITA ----------
q(CJ, "pt7-cj15", "“Embora” e o subjuntivo", "A frase “Embora o réu confessou o crime, foi absolvido” está de acordo com a norma-padrão.", false, "Embora / ainda que / mesmo que / conquanto → verbo no subjuntivo.", "O correto é “Embora o réu tenha confessado” (ou “confessasse”)."),
q(CJ, "pt7-cj16", "“Apesar de” + infinitivo", "“Apesar de ter confessado, o réu foi absolvido” pode ser reescrita como “Embora tenha confessado, o réu foi absolvido”, sem alteração de sentido.", true, "Apesar de + infinitivo = embora + subjuntivo.", "Correto: troca-se a preposição pela conjunção e ajusta-se o verbo."),
q(CJ, "pt7-cj17", "“Mesmo que” e o subjuntivo", "Na frase “Mesmo que chova, a sessão ocorrerá”, o verbo “chova” está no subjuntivo, como exige a conjunção concessiva.", true, "Concessão com “mesmo que”: subjuntivo.", "Correto."),
q(CJ, "pt7-cj18", "“Caso” × “se”", "Ao trocar “Se o réu pagar a multa” por uma oração com “caso”, a forma correta é “Caso o réu pagar a multa”.", false, "Se + futuro do subjuntivo (pagar). Caso + presente do subjuntivo (pague).", "O correto é “Caso o réu pague a multa”."),
q(CJ, "pt7-cj19", "“Porque” × “por causa de”", "“O servidor faltou porque estava doente” pode ser reescrita como “O servidor faltou por causa da doença”, mantendo a relação de causa.", true, "Conjunção (porque + oração) ↔ locução prepositiva (por causa de + nome).", "Correto."),
q(CJ, "pt7-cj20", "“Para que” × “para”", "“O juiz falou alto para que todos ouvissem” pode ser reescrita como “O juiz falou alto para todos ouvirem”, mantendo o sentido de finalidade.", true, "Para que + subjuntivo = para + infinitivo.", "Correto."),

// ---------- PONTUAÇÃO COM CONECTIVOS ----------
q(CJ, "pt7-cj21", "“Porém” deslocado", "A frase “A testemunha foi intimada; não compareceu, porém, à audiência” está corretamente pontuada.", true, "Adversativa deslocada para o meio da oração fica entre vírgulas.", "Correto: “porém” deslocado vem isolado por vírgulas."),
q(CJ, "pt7-cj22", "“Mas” no início da oração", "Diferentemente de “porém” e “contudo”, a conjunção “mas” não pode ser deslocada para o meio ou o fim da oração.", true, "“Mas” sempre inicia a oração. Porém, contudo, todavia, entretanto podem se deslocar.", "Correto."),
q(CJ, "pt7-cj23", "“Pois” conclusivo e vírgulas", "Quando “pois” vem depois do verbo, entre vírgulas, ele tem valor conclusivo, como em “O prazo venceu; o recurso, pois, não será conhecido”.", true, "Pois anteposto = explicação/causa. Pois posposto, entre vírgulas = conclusão.", "Correto."),
q(CJ, "pt7-cj24", "Vírgula antes de “e”", "Nunca se usa vírgula antes da conjunção “e”.", false, "Vírgula antes de “e” é aceita quando os sujeitos são diferentes ou quando o “e” tem valor adversativo.", "Há casos em que a vírgula é aceita (ex.: “O juiz falou, e o réu chorou”)."),
q(CJ, "pt7-cj25", "Oração adverbial anteposta", "Em “Quando o juiz entrou, todos se levantaram”, a vírgula separa a oração adverbial temporal anteposta à principal.", true, "Oração adverbial antes da principal: vírgula recomendada.", "Correto."),

// ---------- VALORES QUE CAEM MUITO ----------
q(CJ, "pt7-cj26", "“E” com valor de consequência", "Em “Estudou o ano todo e foi aprovado”, a conjunção “e”, além de somar, sugere consequência.", true, "O contexto pode dar ao “e” valor adversativo (= mas) ou consecutivo (= por isso).", "Correto: a aprovação decorre do estudo."),
q(CJ, "pt7-cj27", "“Mas” e “mais”", "Em “Gostaria de ajudar, mais não tenho tempo”, a palavra “mais” foi usada corretamente como conjunção adversativa.", false, "Mas = porém (oposição). Mais = quantidade, intensidade (oposto de menos).", "O correto é “mas”."),
q(CJ, "pt7-cj28", "“Ora… ora”", "Em “O réu ora negava, ora confessava”, a correlação “ora… ora” indica alternância.", true, "Alternativas: ou… ou, ora… ora, quer… quer, seja… seja.", "Correto."),
q(CJ, "pt7-cj29", "“Seja… seja”", "Em “Seja por falta de provas, seja por erro processual, o réu será solto”, a correlação “seja… seja” indica adição.", false, "Seja… seja = alternância (uma ou outra possibilidade).", "Indica alternância, e não adição."),
q(CJ, "pt7-cj30", "“Isto é”", "Expressões como “isto é”, “ou seja” e “a saber” têm valor explicativo e introduzem um esclarecimento do que foi dito.", true, "Isto é, ou seja, a saber, por exemplo: expressões explicativas/retificativas.", "Correto."),
q(CJ, "pt7-cj31", "“Tanto que”", "Em “O servidor era dedicado, tanto que foi promovido duas vezes”, “tanto que” indica causa.", false, "Tanto que = consequência (por isso).", "Indica consequência: a promoção decorre da dedicação."),
q(CJ, "pt7-cj32", "“Sem que” concessivo", "Em “O processo foi arquivado sem que as partes fossem ouvidas”, “sem que” equivale a “embora não”.", true, "Sem que = embora não (concessão) ou se não (condição), conforme o contexto.", "Correto: arquivado, embora as partes não tivessem sido ouvidas."),
q(CJ, "pt7-cj33", "“Quando” condicional", "Em “Quando houver dúvida, consulte o regimento”, a conjunção “quando” pode ter valor próximo ao de condição (= se houver).", true, "Algumas temporais ganham valor condicional no contexto.", "Correto."),
q(CJ, "pt7-cj34", "“Logo que”", "Em “Logo que o sistema voltou, os prazos foram reabertos”, “logo que” tem valor conclusivo.", false, "Logo que = assim que, tão logo (tempo). Logo (sozinho, entre orações) = conclusão.", "“Logo que” é temporal."),
q(CJ, "pt7-cj35", "“Enquanto” proporcional × temporal", "Em “Enquanto o juiz lia a sentença, o réu permanecia em silêncio”, “enquanto” indica simultaneidade, valor temporal.", true, "Enquanto = ao mesmo tempo que (tempo) ou ao passo que (contraste).", "Correto."),
q(CJ, "pt7-cj36", "“Ao passo que”", "Em “O primeiro réu confessou, ao passo que o segundo negou tudo”, “ao passo que” estabelece contraste entre as orações.", true, "Ao passo que / enquanto = contraste (ou proporção, conforme o contexto).", "Correto."),
q(CJ, "pt7-cj37", "“Senão” adversativo", "Em “Não queria punir, senão educar”, “senão” equivale a “mas sim”.", true, "Senão = mas sim, a não ser, caso contrário.", "Correto."),
q(CJ, "pt7-cj38", "“Como” e a posição", "Na frase “Como estava doente, o servidor faltou”, a conjunção “como” expressa comparação.", false, "“Como” no início, antes da principal = causa (= já que).", "Expressa causa."),
q(CJ, "pt7-cj39", "Conjunção integrante", "Em “O juiz determinou que as partes se manifestassem”, “que” é conjunção integrante, pois introduz uma oração que completa o verbo.", true, "Integrantes (que, se) introduzem orações substantivas; não retomam termo anterior.", "Correto: “que as partes se manifestassem” é objeto direto de “determinou”."),
q(CJ, "pt7-cj40", "“Se” integrante × condicional", "Em “O servidor perguntou se o prazo havia sido prorrogado”, “se” é conjunção condicional.", false, "“Se” depois de verbos como perguntar, saber, verificar = integrante (introduz o objeto).", "É conjunção integrante: introduz o que foi perguntado.")

);
})();
