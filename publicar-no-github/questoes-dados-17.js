// =============================================================
// QUESTÕES INÉDITAS – LOTE 17: Língua Portuguesa (estilo VUNESP 2020–2022)
// Escritas para o app no formato das provas VUNESP: trecho de texto e
// pergunta sobre um termo. Os temas seguem a divisão mais cobrada pela banca.
// Textos e alternativas são originais (nada copiado de material comercial).
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- COLOCAÇÃO PRONOMINAL ----------------
Q(P, "q17-pt-1", "Colocação pronominal – atração pelo relativo",
  "Leia: “O cartório, por ser o mais antigo da comarca, é um setor que atende todas as varas.”\nSubstituindo-se “todas as varas” por um pronome, a frase fica, de acordo com a norma-padrão de emprego e colocação dos pronomes:",
  ["… é um setor que as atende.", "… é um setor que atende-as.", "… é um setor que lhes atende.", "… é um setor que atende-lhes.", "… é um setor que atende-nas."],
  0, "“Atender” aqui é transitivo direto (atender algo), então o pronome é “as”, e não “lhes”. O pronome relativo “que” atrai o pronome para antes do verbo (próclise obrigatória): “que as atende”. “Atende-nas” só seria usado se o verbo terminasse em som nasal (ex.: “atendem-nas”).",
  "Pronome relativo, negação, advérbio e conjunção subordinativa atraem o pronome (próclise).");

Q(P, "q17-pt-2", "Colocação pronominal – próclise e mesóclise",
  "Assinale a alternativa em que a colocação do pronome está de acordo com a norma-padrão.",
  ["Informar-te-ei assim que o despacho sair.", "Me informaram do novo horário ontem.", "Os servidores não informaram-me do novo horário.", "Quando publicarem-se as pautas, avise o setor.", "Tudo esclareceu-se na audiência."],
  0, "Com verbo no futuro do presente, sem palavra atrativa antes, usa-se a mesóclise: “informar-te-ei”. Na norma-padrão não se inicia frase com pronome oblíquo (“Me informaram”). “Não”, “quando” e “tudo” atraem o pronome: “não me informaram”, “quando se publicarem”, “tudo se esclareceu”.",
  "Futuro do presente/pretérito sem atrativo → mesóclise. Nunca ênclise com futuro.");

// ---------------- CONJUNÇÃO ----------------
Q(P, "q17-pt-3", "Conjunção – “desde que” com valor de tempo",
  "Leia: “Desde que o sistema eletrônico foi implantado, os prazos de tramitação ficaram mais curtos.”\nNo contexto, a expressão “Desde que” estabelece relação de",
  ["tempo.", "condição.", "causa.", "concessão.", "finalidade."],
  0, "Aqui “desde que” marca o ponto de partida no tempo (= a partir do momento em que). O verbo está no indicativo (“foi implantado”). Com sentido de condição, “desde que” vem com subjuntivo: “O acordo será homologado desde que as partes compareçam”. A VUNESP gosta de cobrar essa diferença.",
  "“Desde que” + indicativo = tempo. “Desde que” + subjuntivo = condição.");

Q(P, "q17-pt-4", "Conjunção – concessão",
  "Leia: “Conquanto o prazo fosse exíguo, a defesa apresentou os memoriais com cuidado.”\nO termo “Conquanto” pode ser substituído, sem alteração de sentido, por",
  ["Ainda que", "Porquanto", "Contanto que", "À medida que", "Logo que"],
  0, "“Conquanto” é concessivo: apresenta um obstáculo que não impede o fato principal (= embora, ainda que, mesmo que). “Porquanto” é causal, “contanto que” é condicional, “à medida que” é proporcional e “logo que” é temporal.",
  "Concessivas: embora, conquanto, ainda que, mesmo que, se bem que, apesar de que.");

Q(P, "q17-pt-5", "Conjunção – causa",
  "Leia: “O réu foi absolvido, porquanto não havia provas suficientes da autoria.”\nMantendo-se o sentido e a correção, o termo “porquanto” pode ser substituído por",
  ["uma vez que", "ainda que", "contanto que", "de modo que", "à medida que"],
  0, "“Porquanto” introduz a causa ou explicação da absolvição, assim como “uma vez que”, “visto que”, “já que”. Não confunda com “conquanto” (concessiva). “De modo que” indicaria consequência.",
  "Porquanto = porque (causa). Conquanto = embora (concessão).");

Q(P, "q17-pt-6", "Conjunção – “mal” com valor de “assim que”",
  "Leia: “Mal o juiz abriu a sessão, o advogado pediu a palavra.”\nA palavra “Mal” pode ser substituída, sem alteração de sentido, por",
  ["Assim que", "Embora", "Porque", "Caso", "Ainda que"],
  0, "“Mal”, nesse contexto, funciona como conjunção e indica um fato que ocorre logo em seguida a outro (= assim que, logo que, tão logo). Não é o advérbio “mal” (contrário de “bem”).",
  "“Mal” no início da oração, ligando dois fatos seguidos, = assim que.");

// ---------------- PONTUAÇÃO ----------------
Q(P, "q17-pt-7", "Pontuação – oração explicativa × restritiva",
  "Compare as frases:\nI. Os servidores, que trabalham no balcão, receberam treinamento.\nII. Os servidores que trabalham no balcão receberam treinamento.\nÉ correto afirmar que",
  ["em I, todos os servidores trabalham no balcão e foram treinados; em II, só os que trabalham no balcão receberam treinamento.",
   "em I e em II, apenas parte dos servidores recebeu treinamento.",
   "em I, a oração adjetiva é restritiva; em II, é explicativa.",
   "as vírgulas de I são facultativas e não alteram o sentido da frase.",
   "em II, falta uma vírgula obrigatória antes do pronome “que”."],
  0, "Entre vírgulas, a oração adjetiva é explicativa: generaliza (todos os servidores trabalham no balcão). Sem vírgulas, é restritiva: delimita o grupo (só os do balcão). Tirar ou pôr as vírgulas muda o sentido, por isso elas não são facultativas.",
  "Adjetiva explicativa = entre vírgulas, vale para todos. Restritiva = sem vírgula, delimita.");

Q(P, "q17-pt-8", "Pontuação – vírgula entre sujeito e verbo",
  "Assinale a alternativa pontuada de acordo com a norma-padrão.",
  ["Na audiência de ontem, as partes, após longa negociação, chegaram a um acordo.",
   "Os documentos apresentados pela parte, foram juntados aos autos.",
   "O escrevente, conferiu todas as certidões do dia.",
   "As partes chegaram, a um acordo na audiência.",
   "Ontem à tarde o juiz, despachou os processos urgentes."],
  0, "Na alternativa correta, as vírgulas isolam o adjunto adverbial deslocado (“Na audiência de ontem”) e a expressão intercalada (“após longa negociação”). Nas outras, a vírgula separa o sujeito do verbo (“Os documentos…, foram”; “O escrevente, conferiu”; “o juiz, despachou”) ou o verbo do complemento (“chegaram, a um acordo”), o que é proibido.",
  "Nunca separe por uma única vírgula: sujeito × verbo, verbo × complemento.");

Q(P, "q17-pt-9", "Pontuação – vocativo e aposto",
  "Assinale a alternativa em que a pontuação está correta.",
  ["Excelência, a defesa requer a juntada do documento.",
   "Excelência a defesa requer a juntada do documento.",
   "São Paulo maior cidade do país, sedia o Tribunal.",
   "Requeiro, Excelência a juntada do documento.",
   "O Tribunal, sedia dezenas de câmaras."],
  0, "O vocativo (“Excelência”) é sempre separado por vírgula; se estiver no meio da frase, fica entre duas vírgulas (“Requeiro, Excelência, a juntada…”). O aposto explicativo (“maior cidade do país”) também fica entre vírgulas. Na última alternativa, a vírgula separa sujeito e verbo.",
  "Vocativo e aposto explicativo: sempre isolados por vírgula (dos dois lados, se intercalados).");

Q(P, "q17-pt-10", "Pontuação – vírgula antes de “e”",
  "Assinale a alternativa em que a vírgula antes de “e” está empregada corretamente.",
  ["O juiz marcou a audiência, e o advogado da ré não compareceu.",
   "Comprei canetas, e papéis para o cartório.",
   "O servidor leu, e assinou o termo de posse.",
   "Ana, e Bia foram promovidas no mesmo dia.",
   "Os autos foram conferidos, e arquivados."],
  0, "A vírgula antes de “e” é aceita quando as orações têm sujeitos diferentes (“o juiz… / o advogado…”), quando o “e” tem valor adversativo ou quando é repetido (polissíndeto). Nas demais, o “e” liga termos ou verbos com o mesmo sujeito, e a vírgula é indevida.",
  "Vírgula antes de “e”: sujeitos diferentes, valor adversativo ou “e” repetido.");

Q(P, "q17-pt-11", "Pontuação – dois-pontos",
  "Leia: “O candidato tinha um único objetivo: ser aprovado no concurso do Tribunal.”\nNo trecho, os dois-pontos introduzem",
  ["um esclarecimento sobre o termo anterior.", "uma ressalva ao que foi dito.", "uma consequência contrária ao esperado.", "a fala de um personagem.", "uma conclusão que contradiz a primeira parte."],
  0, "Os dois-pontos anunciam o que é esse “único objetivo”: trata-se de um aposto explicativo, que esclarece o termo anterior. Dois-pontos também introduzem enumerações, citações e falas, mas não é o caso aqui.",
  "Dois-pontos: explicação/aposto, enumeração, citação ou fala.");

// ---------------- SIGNIFICAÇÃO DE PALAVRAS ----------------
Q(P, "q17-pt-12", "Significação de palavras – categórico",
  "Leia: “O magistrado foi categórico ao indeferir o pedido de adiamento.”\nNo contexto, “categórico” significa",
  ["taxativo.", "hesitante.", "cordial.", "tardio.", "prolixo."],
  0, "Ser categórico é afirmar ou negar de modo firme, sem deixar dúvida: taxativo, peremptório. “Hesitante” é o oposto. As demais palavras não têm relação com o sentido.",
  "Categórico = taxativo, peremptório, terminante.");

Q(P, "q17-pt-13", "Significação de palavras – reprimida",
  "Leia: “A demanda reprimida no balcão diminuiu depois que o atendimento passou a ser feito também por meio virtual.”\nNo contexto, “reprimida” tem sentido equivalente a",
  ["contida.", "punida.", "ignorada.", "inventada.", "satisfeita."],
  0, "“Demanda reprimida” é a procura que existia mas não era atendida, ficando acumulada: contida. O sentido de “punida” (reprimir um crime) não cabe no contexto. Cobrar o sentido da palavra no contexto, e não o do dicionário, é típico da VUNESP.",
  "Significação contextual: escolha o sentido que a palavra tem NAQUELE trecho.");

Q(P, "q17-pt-14", "Sinônimos e antônimos – efêmero",
  "Leia: “A melhora no tempo de atendimento foi efêmera: em poucas semanas, as filas voltaram.”\nUm antônimo de “efêmera”, no contexto, é",
  ["duradoura.", "passageira.", "célere.", "eficaz.", "inócua."],
  0, "Efêmero é o que dura pouco (passageiro, transitório). O antônimo é duradouro, permanente. A alternativa “passageira” é sinônimo, não antônimo. Cuidado com o enunciado que pede antônimo.",
  "Efêmero = passageiro. Antônimo = duradouro, perene.");

Q(P, "q17-pt-15", "Significação de palavras – prolixo",
  "Leia: “Os memoriais da defesa eram tão prolixos que o juiz pediu uma versão resumida.”\nNo contexto, “prolixos” significa",
  ["extensos e cansativos.", "breves e objetivos.", "claros e precisos.", "agressivos e irônicos.", "confusos e mentirosos."],
  0, "Prolixo é o texto longo demais, com palavras em excesso. O próprio trecho confirma: o juiz pediu uma versão “resumida”. O contrário de prolixo é conciso.",
  "Prolixo × conciso. Use o contexto (“pediu uma versão resumida”) como pista.");

Q(P, "q17-pt-16", "Significação de palavras – parônimos",
  "Assinale a alternativa que preenche corretamente as lacunas: “O oficial de justiça cumpriu o ______ de citação na semana em que começou o ______ do novo presidente do Tribunal, empossado em ______ solene.”",
  ["mandado – mandato – sessão", "mandato – mandado – sessão", "mandado – mandato – seção", "mandato – mandato – cessão", "mandado – mandado – seção"],
  0, "Mandado é a ordem judicial (mandado de citação, de prisão). Mandato é o período de exercício de um cargo ou a procuração. Sessão é a reunião; seção é a divisão ou repartição; cessão é o ato de ceder.",
  "Mandado = ordem. Mandato = período no cargo. Sessão = reunião. Seção = setor. Cessão = ceder.");

// ---------------- SENTIDO PRÓPRIO E FIGURADO ----------------
Q(P, "q17-pt-17", "Sentido figurado – “engolir”",
  "Leia: “Com a chegada do processo eletrônico, as pilhas de papel que engoliam as mesas dos cartórios começaram a desaparecer.”\nO verbo “engoliam” foi empregado em sentido",
  ["figurado, sugerindo que as pilhas cobriam quase toda a superfície das mesas.",
   "próprio, indicando que os papéis danificavam fisicamente as mesas.",
   "figurado, para elogiar a organização dos cartórios.",
   "próprio, para mostrar a rapidez do processo eletrônico.",
   "figurado, indicando que as mesas desapareceram junto com os papéis."],
  0, "Papéis não engolem nada no sentido literal. O verbo é usado em sentido figurado (metáfora) para mostrar que o volume de papel tomava conta das mesas. As alternativas com “próprio” erram a classificação, e as outras figuradas erram o sentido.",
  "Sentido figurado: a palavra sai do sentido literal para criar imagem ou ênfase.");

Q(P, "q17-pt-18", "Sentido figurado – expressão idiomática",
  "Leia: “Depois de meses de boatos, a direção resolveu pôr as cartas na mesa e anunciou a nova escala de trabalho.”\nA expressão “pôr as cartas na mesa” significa, no contexto,",
  ["falar com franqueza e revelar as informações.", "encerrar a reunião sem decisão.", "ameaçar os servidores com punições.", "adiar a decisão para outro momento.", "organizar os documentos em ordem."],
  0, "A expressão idiomática, em sentido figurado, quer dizer agir com franqueza, expor abertamente o que se sabe ou pretende. O contexto (“depois de meses de boatos… anunciou”) confirma.",
  "Expressão idiomática: o sentido é do conjunto, nunca de cada palavra isolada.");

Q(P, "q17-pt-19", "Sentido figurado – “braço direito”",
  "Leia: “Há vinte anos no cartório, a escrivã é considerada o braço direito do juiz da vara.”\nA expressão destacada indica que a escrivã é",
  ["a principal auxiliar e pessoa de confiança do juiz.", "a servidora mais antiga do fórum.", "a responsável pela segurança do juiz.", "a servidora que substitui o juiz nas audiências.", "a pessoa que discorda das decisões do juiz."],
  0, "“Braço direito”, em sentido figurado, é a pessoa de maior confiança, o principal auxiliar de alguém. A informação sobre os vinte anos de casa reforça a confiança, mas a expressão não significa “mais antiga”.",
  "Leia a expressão no contexto e não confunda informação do texto com o sentido da expressão.");

// ---------------- CRASE ----------------
Q(P, "q17-pt-20", "Crase – casos proibidos",
  "Assinale a alternativa em que o acento indicativo de crase está empregado corretamente.",
  ["Entregou o ofício à servidora responsável pelo setor.", "Refiro-me à pessoas que faltaram à audiência.", "O escrevente começou à digitar a sentença.", "O prazo vai de 10 à 20 de março.", "Ele foi à Brasília para a reunião."],
  0, "“Entregar a + a servidora” = à (o verbo pede “a” e o substantivo feminino aceita o artigo). Não há crase: antes de palavra no plural com “a” no singular (“a pessoas”), antes de verbo (“a digitar”), na estrutura “de… a…” sem artigo (“de 10 a 20”) e antes de cidade que não aceita artigo (“a Brasília”; mas “à Brasília dos anos 60”).",
  "Truque: troque por masculino. “ao servidor” → à servidora. Se não couber “ao”, não há crase.");

Q(P, "q17-pt-21", "Crase facultativa",
  "Assinale a alternativa em que o acento indicativo de crase é facultativo.",
  ["Encaminhei o pedido à sua chefe.", "Saiu às pressas do fórum.", "Dirigiu-se à secretaria da vara.", "Assisti a uma audiência longa.", "Referiu-se a Vossa Excelência com respeito."],
  0, "A crase é facultativa antes de pronome possessivo feminino no singular (“à sua chefe” / “a sua chefe”), antes de nome próprio feminino e depois de “até”. “Às pressas” (locução adverbial) e “à secretaria” são obrigatórias. Antes de artigo indefinido (“uma”) e de pronome de tratamento (“Vossa Excelência”), a crase é proibida.",
  "Facultativa: possessivo feminino singular, nome de mulher, depois de “até”.");

// ---------------- CONCORDÂNCIA ----------------
Q(P, "q17-pt-22", "Concordância – verbo haver",
  "Assinale a alternativa em conformidade com a norma-padrão de concordância.",
  ["Havia muitos processos pendentes no cartório.", "Haviam muitos processos pendentes no cartório.", "Devem haver soluções para o atraso.", "Fazem dois anos que o sistema foi implantado.", "Existia muitos problemas no antigo sistema."],
  0, "“Haver” no sentido de existir é impessoal: fica no singular, e o verbo auxiliar também (“Deve haver soluções”). “Fazer” indicando tempo decorrido também é impessoal (“Faz dois anos”). Já “existir” é pessoal e concorda com o sujeito (“Existiam muitos problemas”).",
  "Haver (existir) e fazer (tempo) = impessoais, singular. Existir = concorda.");

Q(P, "q17-pt-23", "Concordância – partícula “se”",
  "Assinale a alternativa em que a concordância verbal está correta.",
  ["Vendem-se imóveis no centro da cidade.", "Aluga-se salas comerciais perto do fórum.", "Precisam-se de escreventes no cartório.", "Divulgou-se as listas de aprovados.", "Tratam-se de questões muito complexas."],
  0, "Com verbo transitivo direto + “se” (partícula apassivadora), o verbo concorda com o sujeito: “Vendem-se imóveis” (imóveis são vendidos), “Alugam-se salas”, “Divulgaram-se as listas”. Com verbo que exige preposição (“precisar de”, “tratar de”), o “se” é índice de indeterminação do sujeito, e o verbo fica no singular: “Precisa-se de escreventes”, “Trata-se de questões”.",
  "VTD + se → concorda. Verbo com preposição + se → singular.");

// ---------------- VERBOS ----------------
Q(P, "q17-pt-24", "Verbos – correlação de tempos",
  "Assinale a alternativa que completa corretamente a frase: “Se o réu ______ à audiência, o juiz o ______ antes das testemunhas.”",
  ["comparecesse – ouviria", "comparecer – ouviria", "comparecesse – ouvirá", "compareceria – ouvisse", "comparece – ouvisse"],
  0, "Hipótese no pretérito imperfeito do subjuntivo (“se comparecesse”) combina com o futuro do pretérito (“ouviria”). Com o futuro do subjuntivo (“se comparecer”), o par é o futuro do presente (“ouvirá”).",
  "Se + imperfeito do subjuntivo → futuro do pretérito. Se + futuro do subjuntivo → futuro do presente.");

Q(P, "q17-pt-25", "Verbos – futuro do subjuntivo",
  "Assinale a alternativa em que o verbo está flexionado de acordo com a norma-padrão.",
  ["Quando você vir o erro, corrija-o imediatamente.", "Se o juiz manter a decisão, haverá recurso.", "Quando eu ver o resultado, aviso o setor.", "Se o Ministério Público intervir, o prazo muda.", "Caso as partes proporem acordo, a audiência será breve."],
  0, "O futuro do subjuntivo de “ver” é “vir” (quando eu vir, você vir). Os derivados seguem o verbo primitivo: manter → mantiver (de ter), intervir → intervier (de vir), propor → propuserem (de pôr).",
  "Derivados conjugam como o primitivo: manter/ter, intervir/vir, propor/pôr. Ver → quando eu vir.");

// ---------------- ADVÉRBIO, PREPOSIÇÃO, REGÊNCIA ----------------
Q(P, "q17-pt-26", "Advérbio – valor de avaliação",
  "Leia: “Infelizmente, o recurso foi negado por unanimidade.”\nO advérbio “Infelizmente” expressa",
  ["uma avaliação de quem fala sobre o fato.", "o tempo em que o recurso foi negado.", "o lugar em que ocorreu o julgamento.", "o modo como os julgadores votaram.", "a intensidade da decisão."],
  0, "Advérbios como “infelizmente”, “felizmente”, “lamentavelmente” não modificam só o verbo: expressam a opinião ou avaliação do enunciador sobre o fato todo. Por isso costumam vir no início e separados por vírgula.",
  "Felizmente/infelizmente/obviamente = advérbios de opinião do falante sobre a frase inteira.");

Q(P, "q17-pt-27", "Preposição – valor de causa",
  "Leia: “O processo foi arquivado por falta de provas.”\nA preposição “por” estabelece relação de",
  ["causa.", "meio.", "lugar.", "tempo.", "finalidade."],
  0, "A falta de provas é o motivo do arquivamento: relação de causa (= em razão da falta de provas). “Por” pode indicar meio (“por e-mail”), lugar (“passou por São Paulo”) ou tempo (“por dois anos”), mas o contexto mostra causa.",
  "O valor da preposição depende do contexto: pergunte “por quê?”, “como?”, “onde?”, “quando?”.");

Q(P, "q17-pt-28", "Regência verbal",
  "Assinale a alternativa em conformidade com a norma-padrão de regência.",
  ["Assistimos à audiência de instrução pela manhã.", "Prefiro estudar do que trabalhar à noite.", "Obedeça o regulamento interno do fórum.", "O servidor aspira o cargo de chefe de seção.", "Esqueci do prazo para apresentar o recurso."],
  0, "“Assistir”, no sentido de ver, pede a preposição “a” (assistir à audiência). As corretas seriam: “Prefiro estudar a trabalhar” (preferir algo a algo), “Obedeça ao regulamento”, “aspira ao cargo” (desejar) e “Esqueci o prazo” ou “Esqueci-me do prazo”.",
  "Assistir (ver) a, obedecer a, aspirar (desejar) a, preferir X a Y, esquecer algo / esquecer-se de algo.");

// ---------------- INTERPRETAÇÃO ----------------
Q(P, "q17-pt-29", "Interpretação de texto – tese",
  "Leia: “Não basta digitalizar os processos para tornar a Justiça mais rápida. Se os fluxos de trabalho continuarem os mesmos, a tecnologia apenas transferirá a fila do balcão para a tela do computador.”\nO autor defende que",
  ["a modernização exige mudar os fluxos de trabalho, e não apenas adotar tecnologia.",
   "a digitalização dos processos é inútil e deve ser abandonada.",
   "as filas do balcão já foram eliminadas pela tecnologia.",
   "o atendimento presencial é mais rápido que o eletrônico.",
   "os computadores tornaram a Justiça mais lenta do que era."],
  0, "O texto diz que digitalizar “não basta”, ou seja, é necessário, mas insuficiente. A condição “se os fluxos continuarem os mesmos” mostra o que falta mudar. As alternativas que dizem “inútil”, “mais lenta” ou “eliminadas” extrapolam o texto.",
  "“Não basta X” = X é necessário, mas não suficiente. Cuidado com alternativas radicais.");

Q(P, "q17-pt-30", "Interpretação de texto – ironia",
  "Leia: “Que eficiência admirável! O pedido de certidão levou apenas oito meses para ser atendido.”\nNo trecho, o autor",
  ["critica a demora do atendimento por meio da ironia.", "elogia sinceramente a rapidez do atendimento.", "informa de modo neutro o prazo de atendimento.", "defende que oito meses é um prazo razoável.", "lamenta que o pedido não tenha sido atendido."],
  0, "“Eficiência admirável” e “apenas oito meses” dizem o contrário do que o autor pensa: um prazo longo apresentado como curto. Essa é a ironia, usada para criticar a demora. O pedido foi atendido, o que exclui a última alternativa.",
  "Ironia: dizer o contrário do que se pensa, geralmente para criticar.");

// ---------------- PRONOMES E CLASSES ----------------
Q(P, "q17-pt-31", "Pronomes – o × lhe",
  "Assinale a alternativa em que o pronome está empregado de acordo com a norma-padrão.",
  ["Avisei-o de que o prazo terminara.", "Avisei-lhe de que o prazo terminara.", "O juiz quer ver-lhe amanhã cedo.", "Eu lhe vi ontem no fórum.", "Entreguei-o o documento na secretaria."],
  0, "“Avisar alguém de algo”: a pessoa é objeto direto, então o pronome é “o” (avisei-o). “Ver” é transitivo direto: “quer vê-lo”, “eu o vi”. “Entregar algo a alguém”: a pessoa é objeto indireto, então “entreguei-lhe o documento”.",
  "O/a = objeto direto. Lhe = objeto indireto (a alguém).");

Q(P, "q17-pt-32", "Classes de palavras – derivação imprópria",
  "Leia: “O andar do processo foi mais lento do que as partes esperavam.”\nNa frase, a palavra “andar” é",
  ["substantivo.", "verbo.", "adjetivo.", "advérbio.", "preposição."],
  0, "Precedida do artigo “o” e funcionando como núcleo do sujeito, “andar” passou de verbo a substantivo (derivação imprópria). O mesmo ocorre em “o olhar”, “o jantar”, “o porquê”.",
  "Artigo antes de qualquer palavra a transforma em substantivo (derivação imprópria).");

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
