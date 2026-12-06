// =============================================================
// QUESTÕES INÉDITAS – LOTE 22: Língua Portuguesa – mais 10 de cada tema
// (classes de palavras, advérbio, preposição, ortografia e acentuação).
// Estilo VUNESP, frases e alternativas escritas para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- CLASSES DE PALAVRAS ----------------
Q(P, "q22-cl-1", "Classes de palavras – substantivação",
  "Leia: “O não do juiz encerrou a discussão.”\nNa frase, a palavra “não” é",
  ["substantivo.", "advérbio.", "adjetivo.", "conjunção.", "interjeição."],
  0, "Antecedida de artigo (“O não”), a palavra passa a nomear algo, a resposta negativa: é substantivo. Isso se chama substantivação. Outros exemplos: o sim, o porquê, o amanhã.",
  "Artigo antes de qualquer palavra → ela vira substantivo.");

Q(P, "q22-cl-2", "Classes de palavras – “a”",
  "Leia: “A servidora entregou a pasta a ela.”\nAs três ocorrências de “a” são, respectivamente,",
  ["artigo, artigo e preposição.", "artigo, preposição e preposição.", "preposição, artigo e artigo.", "pronome, artigo e preposição.", "artigo, pronome e preposição."],
  0, "“A servidora” e “a pasta”: artigo, pois acompanha um substantivo. “A ela”: preposição, exigida pelo verbo entregar (entregar algo a alguém). Seria pronome em “encontrei-a”.",
  "Antes de substantivo = artigo. Exigido pelo verbo = preposição. No lugar de nome = pronome.");

Q(P, "q22-cl-3", "Classes de palavras – “que” relativo",
  "Leia: “O processo que chegou ontem já foi distribuído.”\nNa frase, “que” é",
  ["pronome relativo.", "conjunção integrante.", "conjunção causal.", "advérbio de intensidade.", "preposição."],
  0, "“Que” retoma “o processo” e pode ser trocado por “o qual”: o processo o qual chegou ontem. Por isso é pronome relativo.",
  "Dá para trocar por “o qual/a qual”? Então é pronome relativo.");

Q(P, "q22-cl-4", "Classes de palavras – numeral",
  "Leia: “A perita foi a terceira a depor na audiência.”\nA palavra “terceira” é",
  ["numeral ordinal.", "numeral cardinal.", "numeral multiplicativo.", "numeral fracionário.", "pronome indefinido."],
  0, "Numeral ordinal indica a ordem numa série (primeiro, segundo, terceiro). Cardinal indica quantidade (três), multiplicativo indica multiplicação (triplo) e fracionário indica divisão (um terço).",
  "Ordinal = ordem. Cardinal = quantidade. Multiplicativo = dobro. Fracionário = metade.");

Q(P, "q22-cl-5", "Classes de palavras – interjeição",
  "Leia: “Ufa! O sistema voltou a funcionar antes do fim do prazo.”\nA interjeição “Ufa!” exprime",
  ["alívio.", "dor.", "advertência.", "chamamento.", "dúvida."],
  0, "Interjeições exprimem emoções. “Ufa!” indica alívio, confirmado pelo resto da frase: o sistema voltou antes do fim do prazo. “Ai!” seria dor; “Cuidado!”, advertência; “Psiu!” ou “Ei!”, chamamento.",
  "Interjeição = emoção numa palavra (ufa, ai, oba, psiu).");

Q(P, "q22-cl-6", "Classes de palavras – “certo”",
  "Assinale a alternativa em que a palavra “certo” é adjetivo.",
  ["O valor certo foi depositado na conta judicial.", "Certo dia, o juiz chegou antes de todos.", "O servidor respondeu certo à pergunta.", "Certo, vou providenciar a certidão.", "O certo é aguardar a publicação."],
  0, "Em “valor certo” (= exato), a palavra caracteriza o substantivo: adjetivo. “Certo dia” = pronome indefinido; “respondeu certo” = advérbio de modo; “Certo,” = palavra de afirmação; “O certo” = substantivo.",
  "Mesma palavra, classes diferentes: veja a função na frase.");

Q(P, "q22-cl-7", "Classes de palavras – “se” condicional",
  "Leia: “Se o recurso for provido, o réu será solto.”\nNa frase, “se” é",
  ["conjunção condicional.", "pronome apassivador.", "pronome reflexivo.", "índice de indeterminação do sujeito.", "conjunção integrante."],
  0, "“Se” introduz uma condição para a soltura e pode ser trocado por “caso” (caso o recurso seja provido). É conjunção subordinativa condicional.",
  "“Se” = caso → conjunção condicional.");

Q(P, "q22-cl-8", "Classes de palavras – indefinido",
  "Leia: “Toda decisão judicial deve ser fundamentada.”\nA palavra “Toda” é",
  ["pronome indefinido.", "artigo definido.", "adjetivo.", "numeral.", "substantivo."],
  0, "“Toda” acompanha o substantivo “decisão” de forma vaga, genérica, sem especificar qual: é pronome indefinido, como algum, nenhum, cada, qualquer, outro.",
  "Indefinidos: todo, algum, nenhum, cada, qualquer, certo, outro.");

Q(P, "q22-cl-9", "Classes de palavras – coletivo",
  "Leia: “O acervo do museu do tribunal foi totalmente digitalizado.”\nO substantivo coletivo “acervo” refere-se a",
  ["conjunto de bens ou obras.", "grupo de juízes.", "conjunto de ilhas.", "grupo de músicos.", "conjunto de estrelas."],
  0, "Acervo é o conjunto de bens, obras ou documentos de uma instituição. Os demais: grupo de jurados = júri; conjunto de ilhas = arquipélago; músicos = banda/orquestra; estrelas = constelação.",
  "Coletivo: um nome no singular para um conjunto.");

Q(P, "q22-cl-10", "Classes de palavras – “um”",
  "Assinale a alternativa em que “um” é numeral.",
  ["Apenas um candidato faltou à prova.", "Um servidor chegou e pediu informações.", "Encontramos um processo de 1985 no arquivo.", "Ele é um advogado muito respeitado.", "Um dia, o fórum será totalmente digital."],
  0, "Com “apenas”, “um” indica quantidade exata (um só, e não dois): numeral. Nas outras, “um” apresenta o substantivo de forma indeterminada: artigo indefinido.",
  "Dá para trocar por “um só”? Numeral. Senão, artigo indefinido.");

// ---------------- ADVÉRBIO ----------------
Q(P, "q22-av-1", "Advérbio – “muito”",
  "Assinale a alternativa em que “muito” é advérbio.",
  ["O servidor trabalhou muito ontem.", "Havia muito trabalho acumulado.", "Muitos candidatos faltaram à prova.", "Muitas vezes o sistema ficou lento.", "Passou muito tempo até a sentença."],
  0, "Quando modifica um verbo (trabalhou muito), “muito” é advérbio de intensidade e não varia. Junto de substantivo (trabalho, candidatos, vezes, tempo), é pronome indefinido e concorda com ele.",
  "Muito + verbo/adjetivo = advérbio. Muito + substantivo = pronome indefinido.");

Q(P, "q22-av-2", "Advérbio – afirmação",
  "Leia: “Certamente o juiz decidirá o pedido ainda hoje.”\nO advérbio “Certamente” expressa",
  ["afirmação.", "dúvida.", "negação.", "modo.", "lugar."],
  0, "“Certamente” reforça a certeza do que se diz: advérbio de afirmação, como sim, realmente, efetivamente. “Ainda hoje” é que indica tempo.",
  "Afirmação: sim, certamente, realmente. Dúvida: talvez, provavelmente.");

Q(P, "q22-av-3", "Advérbio – terminados em -mente",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O servidor agiu rápida e eficientemente.", "O servidor agiu rápida e eficiente.", "O servidor agiu rapidamente e eficiente.", "O servidor agiu rápido e eficientementes.", "O servidor agiu rápidos e eficientemente."],
  0, "Quando há dois advérbios em -mente coordenados, a norma-padrão permite usar o sufixo só no último, e o primeiro fica no feminino: rápida e eficientemente (= rapidamente e eficientemente). Advérbio não vai para o plural.",
  "Rápida e eficientemente = rapidamente e eficientemente.");

Q(P, "q22-av-4", "Advérbio – locução de modo",
  "Leia: “O réu respondeu às perguntas de má vontade.”\nA expressão “de má vontade” indica",
  ["modo.", "causa.", "tempo.", "lugar.", "finalidade."],
  0, "“De má vontade” diz como o réu respondeu: é locução adverbial de modo, como às pressas, em silêncio, de propósito.",
  "Respondeu como? → modo.");

Q(P, "q22-av-5", "Advérbio – aqui, aí, ali",
  "Assinale a alternativa que preenche corretamente a lacuna.\n“– Onde está o processo que pedi? – Está ___, bem na sua frente, sobre a sua mesa.”",
  ["aí", "lá", "acolá", "ali", "além"],
  0, "“Aí” indica o lugar perto de quem ouve (na sua frente, na sua mesa). “Aqui” é perto de quem fala; “ali”, “lá” e “acolá” indicam lugares afastados dos dois.",
  "Aqui (eu), aí (você), ali/lá (longe dos dois).");

Q(P, "q22-av-6", "Advérbio – interrogativo",
  "Leia: “Quando será realizada a audiência de instrução?”\nA palavra “Quando” é",
  ["advérbio interrogativo de tempo.", "conjunção temporal.", "pronome relativo.", "preposição.", "advérbio de modo."],
  0, "Em pergunta direta, “quando” é advérbio interrogativo de tempo. O mesmo vale para onde (lugar), como (modo) e por que (causa). Seria conjunção em “Quando o juiz chegou, a sessão começou”.",
  "Quando? Onde? Como? Por quê? → advérbios interrogativos.");

Q(P, "q22-av-7", "Advérbio – grau",
  "Leia: “O oficial de justiça chegou cedíssimo ao fórum.”\nO advérbio “cedíssimo” está no grau",
  ["superlativo absoluto sintético.", "superlativo absoluto analítico.", "comparativo de superioridade.", "comparativo de igualdade.", "normal."],
  0, "Alguns advérbios aceitam grau. Com sufixo (cedíssimo, pertíssimo), é superlativo absoluto sintético; com outra palavra (muito cedo), é analítico. Comparativo seria “mais cedo que”.",
  "Sufixo -íssimo = sintético. “Muito” + palavra = analítico.");

Q(P, "q22-av-8", "Advérbio – modificando outro",
  "Leia: “O processo tramitou muito lentamente no primeiro ano.”\nO advérbio “muito” modifica",
  ["outro advérbio.", "um verbo.", "um adjetivo.", "um substantivo.", "um pronome."],
  0, "“Muito” intensifica “lentamente”, que é advérbio. O advérbio pode modificar um verbo, um adjetivo ou outro advérbio.",
  "Advérbio modifica verbo, adjetivo ou outro advérbio.");

Q(P, "q22-av-9", "Advérbio – “felizmente”",
  "Leia: “Felizmente, o sistema voltou a funcionar antes do fim do expediente.”\nO advérbio “Felizmente”",
  ["expressa a avaliação de quem fala sobre todo o enunciado.", "indica o modo como o sistema funcionou.", "indica o tempo em que o sistema voltou.", "modifica apenas o substantivo “sistema”.", "expressa dúvida sobre o retorno do sistema."],
  0, "Separado por vírgula no início, “Felizmente” não diz como o sistema funcionou: mostra que quem fala considerou bom o fato inteiro. É um advérbio que avalia todo o enunciado.",
  "Felizmente, infelizmente, sinceramente (com vírgula) = opinião sobre a frase toda.");

Q(P, "q22-av-10", "Advérbio – “melhor”",
  "Assinale a alternativa em que “melhor” é advérbio.",
  ["Hoje o servidor redigiu melhor o ofício.", "Esta é a melhor proposta apresentada.", "Os melhores candidatos foram convocados.", "O melhor é aguardar a decisão.", "Desejo melhor sorte na próxima vez."],
  0, "Em “redigiu melhor” (= mais bem), “melhor” modifica o verbo e é advérbio, comparativo de “bem”. Junto de substantivo (proposta, candidatos, sorte), é adjetivo, comparativo de “bom”. Em “O melhor é”, é substantivo.",
  "Melhor + verbo = advérbio (de bem). Melhor + substantivo = adjetivo (de bom).");

// ---------------- PREPOSIÇÃO ----------------
Q(P, "q22-ps-1", "Preposição – “sobre” (assunto)",
  "Leia: “O desembargador falou sobre a reforma do Regimento.”\nA preposição “sobre” indica",
  ["assunto.", "lugar.", "tempo.", "causa.", "finalidade."],
  0, "“Sobre” pode indicar posição (o livro sobre a mesa) ou assunto. Aqui, equivale a “a respeito de”: assunto.",
  "Sobre = a respeito de (assunto) ou em cima de (lugar).");

Q(P, "q22-ps-2", "Preposição – “por” (agente)",
  "Leia: “O recurso foi julgado pela 5ª Câmara de Direito Público.”\nA preposição “por” (em “pela”) introduz",
  ["o agente da passiva.", "uma causa.", "um lugar.", "um meio.", "um tempo."],
  0, "Na voz passiva, quem pratica a ação aparece depois de “por” ou “pelo/pela”: a Câmara julgou o recurso. É o agente da passiva.",
  "Foi feito por quem? → agente da passiva.");

Q(P, "q22-ps-3", "Preposição – “em” (tempo)",
  "Leia: “O processo será julgado em maio.”\nA preposição “em” indica",
  ["tempo.", "lugar.", "modo.", "matéria.", "causa."],
  0, "“Em maio” responde à pergunta “quando?”: a preposição introduz uma ideia de tempo. Em “no fórum”, indicaria lugar.",
  "A mesma preposição muda de sentido conforme o termo que introduz.");

Q(P, "q22-ps-4", "Preposição – “até” (limite)",
  "Leia: “O prazo para a contestação vai até sexta-feira.”\nA preposição “até” indica",
  ["limite.", "origem.", "companhia.", "causa.", "assunto."],
  0, "“Até” marca o ponto final, o limite (no tempo ou no espaço). O ponto inicial seria introduzido por “desde” ou “a partir de”.",
  "Desde (início) … até (limite).");

Q(P, "q22-ps-5", "Preposição – “contra” (oposição)",
  "Leia: “A defesa recorreu contra a sentença condenatória.”\nA preposição “contra” indica",
  ["oposição.", "companhia.", "finalidade.", "lugar.", "tempo."],
  0, "“Contra” expressa oposição, hostilidade: a defesa se opõe à sentença.",
  "Contra = oposição.");

Q(P, "q22-ps-6", "Preposição – “de” (matéria)",
  "Leia: “No gabinete, havia uma antiga mesa de jacarandá.”\nA preposição “de” indica",
  ["matéria.", "posse.", "origem.", "causa.", "assunto."],
  0, "“Mesa de jacarandá” = mesa feita de jacarandá: a preposição indica a matéria. Em “a mesa do juiz”, indicaria posse; em “veio de Santos”, origem.",
  "De + material = matéria (mesa de madeira, anel de ouro).");

Q(P, "q22-ps-7", "Preposição – contração",
  "Leia: “Os documentos ficaram na sala do diretor.”\nA palavra “na” resulta da junção de",
  ["preposição “em” + artigo “a”.", "preposição “de” + artigo “a”.", "preposição “a” + artigo “a”.", "preposição “por” + artigo “a”.", "pronome “ela” + artigo “a”."],
  0, "Em + a = na (em + o = no). De + o = do, como em “do diretor”. A + a = à (crase). Por + a = pela.",
  "Na (em+a), do (de+o), à (a+a), pela (por+a).");

Q(P, "q22-ps-8", "Preposição – “desde”",
  "Leia: “Desde 2020, o servidor trabalha no setor de distribuição.”\nA preposição “Desde” indica",
  ["o início de um período.", "o fim de um período.", "um lugar.", "uma causa.", "uma finalidade."],
  0, "“Desde” marca o ponto de partida no tempo (ou no espaço): o trabalho começou em 2020 e continua.",
  "Desde = ponto inicial.");

Q(P, "q22-ps-9", "Preposição – acidental",
  "Leia: “Todos, exceto o réu, deixaram a sala de audiências.”\nA palavra “exceto” funciona como preposição e indica",
  ["exclusão.", "inclusão.", "causa.", "tempo.", "lugar."],
  0, "Palavras de outras classes que funcionam como preposição são as preposições acidentais: exceto, salvo, conforme, segundo, mediante, durante. “Exceto” indica que o réu foi excluído do grupo.",
  "Preposições acidentais: exceto, salvo, mediante, durante, conforme.");

Q(P, "q22-ps-10", "Preposição – “com” (companhia)",
  "Leia: “O advogado chegou ao fórum com o cliente.”\nA preposição “com” indica",
  ["companhia.", "instrumento.", "modo.", "causa.", "matéria."],
  0, "O cliente acompanhou o advogado: companhia. Em “assinou com caneta azul”, “com” indicaria instrumento; em “falou com calma”, modo.",
  "Com alguém = companhia. Com objeto = instrumento.");

// ---------------- ORTOGRAFIA E ACENTUAÇÃO ----------------
Q(P, "q22-or-1", "Ortografia e acentuação – regras atuais",
  "Assinale a alternativa em que todas as palavras estão acentuadas de acordo com as regras atuais.",
  ["Ontem o juiz não pôde comparecer à audiência pública.", "O ítem três do edital foi alterado.", "A idéia do servidor foi aprovada pela diretoria.", "Os jurados estavam tranqüilos durante a sessão.", "A rúbrica do juiz estava ilegível."],
  0, "“Pôde” (passado) mantém o acento diferencial em relação a “pode” (presente). “Item” não leva acento (paroxítona terminada em -em), “ideia” perdeu o acento com o Acordo, o trema foi abolido (tranquilos) e “rubrica” é paroxítona sem acento.",
  "Item, ideia, tranquilo, rubrica (sem acento). Pôde (passado) mantém.");

Q(P, "q22-or-2", "Ortografia e acentuação – têm, vêm, veem",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Os servidores ___ direito a férias; eles ___ ao fórum todos os dias e ___ os autos com atenção.”",
  ["têm … vêm … veem", "tem … vem … vêem", "têm … veem … vêm", "tem … vêm … veem", "têm … vêm … vêem"],
  0, "No plural, “ter” e “vir” levam acento circunflexo: eles têm, eles vêm. “Ver” no plural é “veem”, sem acento desde o Acordo Ortográfico (antes era “vêem”).",
  "Eles têm, eles vêm (vir), eles veem (ver), eles leem, eles creem.");

Q(P, "q22-or-3", "Ortografia e acentuação – x ou ch",
  "Assinale a alternativa em que todas as palavras estão grafadas corretamente.",
  ["A enxurrada atingiu o almoxarifado do fórum.", "O réu fez um chingamento ao juiz.", "O servidor mecheu nos autos sem autorização.", "A enxente atingiu o arquivo do cartório.", "O estagiário puxou a caxa de documentos."],
  0, "Depois de “en-” inicial, usa-se x (enxurrada, enxame, enxugar), exceto em palavras derivadas de outras com ch (encher → enchente). As formas corretas são xingamento, mexeu, enchente e caixa (depois de ditongo, usa-se x).",
  "En + x (enxurrada), mas enchente (de encher). Ditongo + x (caixa, peixe).");

Q(P, "q22-or-4", "Ortografia e acentuação – viagem × viajem",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Espero que os desembargadores ___ amanhã, pois a ___ será longa.”",
  ["viajem … viagem", "viagem … viajem", "viajem … viajem", "viagem … viagem", "viagens … viagem"],
  0, "“Viajem”, com j, é forma do verbo viajar (que eles viajem). “Viagem”, com g, é o substantivo (a viagem).",
  "Que eles viajem (verbo). A viagem (nome).");

Q(P, "q22-or-5", "Ortografia e acentuação – mau × mal",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Ele não é um ___ servidor; apenas se sentiu ___ hoje e saiu mais cedo.”",
  ["mau … mal", "mal … mau", "mau … mau", "mal … mal", "maus … mal"],
  0, "Mau é adjetivo, oposto de bom (um mau servidor). Mal é advérbio, oposto de bem (sentiu-se mal), ou substantivo (o mal).",
  "Mau ↔ bom. Mal ↔ bem.");

Q(P, "q22-or-6", "Ortografia e acentuação – a fim × afim",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Estudou muito ___ de passar no concurso; Direito Civil e Processo Civil são matérias ___.”",
  ["a fim … afins", "afim … a fim", "a fim … a fins", "afim … afins", "a fim … afim"],
  0, "“A fim de” indica finalidade (= para). “Afim” é adjetivo e significa semelhante, que tem afinidade; concorda com o substantivo (matérias afins).",
  "A fim de = para. Afim = parecido.");

Q(P, "q22-or-7", "Ortografia e acentuação – senão × se não",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“Confira os prazos, ___ perderá o recurso. ___ houver erro, o pedido será deferido.”",
  ["senão … Se não", "se não … Senão", "senão … Senão", "se não … Se não", "sinão … Se não"],
  0, "“Senão” significa caso contrário, do contrário (confira, senão perderá). “Se não” é a conjunção condicional “se” + o advérbio “não” (= caso não): se não houver erro.",
  "Senão = do contrário. Se não = caso não.");

Q(P, "q22-or-8", "Ortografia e acentuação – hífen com prefixos",
  "Assinale a alternativa grafada de acordo com o Acordo Ortográfico.",
  ["O réu passou ao regime semiaberto, e a defesa apresentou contrarrazões.", "O réu passou ao regime semi-aberto, e a defesa apresentou contrarrazões.", "O réu passou ao regime semiaberto, e a defesa apresentou contra-razões.", "O réu passou ao regime semi-aberto, e a defesa apresentou contra razões.", "O réu passou ao regime semiaberto, e a defesa apresentou contrarazões."],
  0, "Prefixo terminado em vogal + palavra iniciada por vogal diferente: junta-se sem hífen (semiaberto). Prefixo terminado em vogal + palavra iniciada por r ou s: junta-se e dobra-se a consoante (contrarrazões, antessala).",
  "Semiaberto, autoestima. Contrarrazões, antessala (dobra r/s).");

Q(P, "q22-or-9", "Ortografia e acentuação – acerca de × há cerca de",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O juiz falou ___ do novo sistema; ele foi implantado ___ dois anos.”",
  ["acerca … há cerca de", "há cerca … acerca de", "acerca … acerca de", "a cerca … há cerca de", "há cerca … a cerca de"],
  0, "“Acerca de” significa a respeito de (falou acerca do sistema). “Há cerca de” indica tempo passado aproximado (há uns dois anos). “A cerca” é o artigo + substantivo cerca (a cerca do terreno).",
  "Acerca de = sobre. Há cerca de = faz uns.");

Q(P, "q22-or-10", "Ortografia e acentuação – pôr × por, para",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“É preciso ___ ordem nos autos ___ conta do volume de petições; o setor ___ sempre que o sistema falha.”",
  ["pôr … por … para", "por … pôr … pára", "pôr … pôr … pára", "por … por … para", "pôr … por … pára"],
  0, "“Pôr” (verbo) mantém o acento diferencial para se distinguir de “por” (preposição). Já “para” (verbo parar) perdeu o acento com o Acordo Ortográfico: o setor para.",
  "Pôr (verbo) tem acento. Para (verbo parar) não tem mais.");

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
