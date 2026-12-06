// =============================================================
// QUESTÕES INÉDITAS – LOTE 19: Língua Portuguesa – mais 10 de cada tema
// (crase, concordância, regência e colocação pronominal).
// Estilo VUNESP, frases e alternativas escritas para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- CRASE ----------------
Q(P, "q19-cr-1", "Crase – horas",
  "Assinale a alternativa correta quanto ao uso do acento indicativo de crase.",
  ["O atendimento ao público vai das 9h às 17h.", "O atendimento ao público vai de 9h às 17h.", "A audiência ocorrerá daqui à duas horas.", "O novo horário vale à partir de amanhã.", "Os servidores chegaram as 8h em ponto."],
  0, "Com “das”, usa-se “às” (das 9h às 17h). Com “de”, usa-se “a” (de 9h a 17h). “Daqui a duas horas” indica tempo futuro e não leva acento. Antes de verbo (“a partir”) nunca há crase. Hora exata (“às 8h”) leva acento.",
  "Das… às / de… a. Daqui a (futuro). Antes de verbo, nunca crase.");

Q(P, "q19-cr-2", "Crase – antes de masculino e de verbo",
  "Assinale a alternativa correta quanto ao uso do sinal indicativo de crase.",
  ["O réu foi condenado a pagar multa à vítima.", "Começou à chover durante a sessão do júri.", "O oficial de justiça saiu à pé do fórum.", "Refiro-me à esse processo arquivado.", "Entregou o mandado à ele na portaria."],
  0, "“À vítima”: o verbo pagar pede “a” e “vítima” aceita artigo “a”, logo há crase. Não há crase antes de verbo (“a chover”), de palavra masculina (“a pé”), de demonstrativos como “esse” e de pronomes pessoais como “ele”.",
  "Sem crase: antes de verbo, masculino, esse/este, ele/ela.");

Q(P, "q19-cr-3", "Crase – facultativa",
  "Assinale a alternativa em que o acento indicativo de crase é facultativo.",
  ["O servidor dirigiu-se à sua sala após a reunião.", "O advogado compareceu à audiência de conciliação.", "A comitiva voltou à Bahia na sexta-feira.", "O estagiário assistiu à sessão do Órgão Especial.", "As partes chegaram à conclusão de que o acordo era viável."],
  0, "Antes de possessivo feminino no singular (“sua sala”), o artigo é opcional, então a crase também é: “à sua sala” ou “a sua sala”. Nas demais, o artigo é obrigatório e o acento também.",
  "Crase facultativa: antes de possessivo feminino singular, de nome próprio feminino de pessoa e depois de “até”.");

Q(P, "q19-cr-4", "Crase – nomes de lugar",
  "Assinale a alternativa correta quanto ao uso do acento indicativo de crase.",
  ["Os servidores viajaram à Bahia e depois a Curitiba.", "A equipe foi à Campinas para o treinamento.", "O magistrado irá à Portugal no próximo mês.", "Depois do curso, ele voltou a Itália.", "Os juízes chegaram à Roma para o congresso."],
  0, "Teste: “volto da Bahia” → vou à Bahia (com crase); “volto de Curitiba” → vou a Curitiba (sem crase). Campinas, Roma e Portugal (masculino) seguem o mesmo teste e não levam acento. Já “volto da Itália” → voltou à Itália, com acento.",
  "Volto DA → vou À. Volto DE → vou A.");

Q(P, "q19-cr-5", "Crase – locuções",
  "Assinale a alternativa correta quanto à crase.",
  ["À medida que os processos chegavam, eram distribuídos.", "O assessor saiu as pressas da sala de audiências.", "O computador foi comprado à prazo pelo setor.", "As testemunhas ficaram frente à frente com o réu.", "As equipes disputaram o torneio de igual à igual."],
  0, "Locuções formadas com palavra feminina levam acento: à medida que, às pressas, à vista, à noite. Não há crase antes de masculino (“a prazo”) nem entre palavras repetidas (“frente a frente”, “de igual a igual”).",
  "Locução feminina → crase. Palavras repetidas → sem crase.");

Q(P, "q19-cr-6", "Crase – exigência do termo regente",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O advogado assistiu ___ audiência, obedeceu ___ normas do fórum e, à noite, voltou ___ casa.”",
  ["à … às … a", "a … às … à", "à … as … à", "a … as … a", "à … às … à"],
  0, "Assistir (ver) pede “a” + “a audiência” = à. Obedecer pede “a” + “as normas” = às. “Casa”, no sentido de lar e sem determinante, não aceita artigo: voltou a casa (mas “voltou à casa dos pais”).",
  "Casa (lar) sem determinante: sem crase. Com determinante: à casa dos pais.");

Q(P, "q19-cr-7", "Crase – plural",
  "Assinale a alternativa correta quanto ao uso do sinal indicativo de crase.",
  ["O prêmio foi entregue às servidoras mais antigas.", "O diretor fez elogios à todas as equipes.", "Não dê ouvidos à pessoas desconhecidas.", "A secretaria enviou convites à várias entidades.", "O juiz dirigiu-se à quem havia chegado."],
  0, "“Às servidoras” = preposição a + artigo as. Não há crase antes de “todas”, “várias” e “quem”. Em “a pessoas”, o “a” no singular antes de palavra no plural é só preposição.",
  "“a” singular + palavra no plural = sem crase.");

Q(P, "q19-cr-8", "Crase – “à moda de”",
  "Leia: “No almoço de confraternização, foi servido um filé à parmegiana.”\nO acento indicativo de crase foi empregado porque",
  ["está subentendida a expressão “à moda”.", "a palavra “parmegiana” não admite artigo.", "o acento, nesse caso, é facultativo.", "há crase antes de qualquer adjetivo.", "trata-se de acento diferencial."],
  0, "Quando se subentende “à moda de” ou “à maneira de”, a crase é obrigatória, mesmo antes de palavra masculina: filé à parmegiana, bife à milanesa, gol à Pelé.",
  "À moda de (subentendido) → crase, até antes de masculino.");

Q(P, "q19-cr-9", "Crase – senhora × Vossa Excelência",
  "Assinale a alternativa correta quanto ao uso do acento indicativo de crase.",
  ["Encaminho a Vossa Excelência o relatório solicitado.", "Informamos à Vossa Senhoria que o prazo foi prorrogado.", "O servidor entregou à ela o documento.", "O chefe disse à alguém que esperasse.", "O processo foi remetido à esta vara."],
  0, "Formas de tratamento como Vossa Excelência e Vossa Senhoria não aceitam artigo, então não há crase. O mesmo vale para “ela”, “alguém” e “esta”. As exceções são “senhora”, “senhorita” e “dona”, que aceitam artigo (à senhora).",
  "À senhora, sim. A Vossa Excelência, a ela, a esta: sem crase.");

Q(P, "q19-cr-10", "Crase – “àquele”",
  "Assinale a alternativa correta quanto ao uso do acento indicativo de crase.",
  ["O diretor não deu atenção àquele pedido.", "A testemunha chegou à tempo da sessão.", "O estagiário começou à estudar cedo.", "O juiz fez à seguinte pergunta ao réu.", "A parte entregou a petição à um advogado."],
  0, "Dar atenção pede “a” + “aquele” = àquele. Não há crase antes de masculino (“a tempo”), de verbo (“a estudar”) e de artigo indefinido (“a um”). Em “fez a seguinte pergunta”, o “a” é só artigo, porque “fazer” não pede preposição.",
  "Verbo pede “a” + aquele/aquela/aquilo = àquele, àquela, àquilo.");

// ---------------- CONCORDÂNCIA ----------------
Q(P, "q19-co-1", "Concordância – haver e existir",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Havia muitos recursos pendentes de julgamento.", "Haviam muitos recursos pendentes de julgamento.", "Devem haver soluções para o acúmulo de processos.", "Houveram falhas no sistema durante a semana.", "Existe muitas dúvidas sobre o novo procedimento."],
  0, "“Haver” no sentido de existir é impessoal e fica no singular, inclusive na locução (“deve haver”). Já “existir” é pessoal e concorda com o sujeito: existem muitas dúvidas.",
  "Havia problemas / Existiam problemas.");

Q(P, "q19-co-2", "Concordância – fazer e haver (tempo)",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Faz dois anos que o processo tramita na vara.", "Fazem dois anos que o processo tramita na vara.", "Vão fazer três meses que o servidor tomou posse.", "Devem fazer cinco anos que ele se aposentou.", "Haviam três anos que não o via."],
  0, "Indicando tempo decorrido, “fazer” e “haver” são impessoais e ficam no singular. O auxiliar da locução também fica no singular: vai fazer, deve fazer.",
  "Faz/Há dois anos. Vai fazer três meses.");

Q(P, "q19-co-3", "Concordância – “se” apassivador",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Publicaram-se os editais na semana passada.", "Publicou-se os editais na semana passada.", "Precisam-se de estagiários no cartório.", "Aluga-se salas comerciais no centro.", "Fez-se as correções necessárias no texto."],
  0, "Com verbo transitivo direto, o “se” é apassivador e o verbo concorda com o sujeito: os editais foram publicados → publicaram-se os editais. Com verbo que pede preposição (“precisar de”), o “se” indetermina o sujeito e o verbo fica no singular: precisa-se de estagiários.",
  "VTD + se → concorda. VTI + se → singular.");

Q(P, "q19-co-4", "Concordância – núcleo do sujeito",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O número de ações ajuizadas aumentou neste ano.", "A relação dos servidores aprovados foram publicada.", "Os resultados da pesquisa preocupa a direção.", "Cada um dos candidatos receberam o edital.", "Falta ainda muitos documentos no processo."],
  0, "O verbo concorda com o núcleo do sujeito, não com o termo mais próximo: “o número… aumentou”, “a relação… foi publicada”, “os resultados… preocupam”. “Cada um” exige singular (recebeu). Em “faltam muitos documentos”, o sujeito vem depois do verbo e está no plural.",
  "Ache o núcleo do sujeito, mesmo que esteja longe ou depois do verbo.");

Q(P, "q19-co-5", "Concordância nominal – anexo, obrigado, mesmo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Seguem anexas as certidões solicitadas.", "Segue anexo as certidões solicitadas.", "A servidora agradeceu: “Muito obrigado.”", "Elas mesmo assinaram o termo de acordo.", "Os documentos estão meios rasgados."],
  0, "“Anexo”, “obrigado” e “mesmo” concordam com o nome a que se referem: anexas as certidões, ela diz “obrigada”, elas mesmas. “Meio”, com sentido de “um pouco”, não varia: meio rasgados.",
  "Anexo, obrigado, mesmo, próprio, quite: variam. Meio (= um pouco): não varia.");

Q(P, "q19-co-6", "Concordância – “é proibido”, “é necessário”",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["É proibida a entrada de pessoas não autorizadas.", "É proibida entrada de animais no prédio.", "É permitido a permanência de acompanhantes.", "A paciência é necessário nesse caso.", "Estão proibido as visitas aos sábados."],
  0, "Com determinante (a, essa, muita), a expressão concorda: é proibida a entrada. Sem determinante, fica invariável: é proibido entrada. Por isso, “é permitida a permanência”, “a paciência é necessária” e “estão proibidas as visitas”.",
  "Com artigo → concorda. Sem artigo → invariável.");

Q(P, "q19-co-7", "Concordância – sujeito composto",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O diretor e a secretária discutiram o orçamento.", "O diretor e a secretária discutiu o orçamento.", "Eu e meus colegas assinaram o abaixo-assinado.", "Você e eu deveria conferir os autos.", "A ré e seu advogado foi intimado."],
  0, "Sujeito composto antes do verbo leva o verbo ao plural. Se houver “eu” entre os núcleos, o verbo vai à 1ª pessoa do plural: eu e meus colegas assinamos; você e eu deveríamos.",
  "Sujeito composto anteposto → plural. Com “eu” → nós.");

Q(P, "q19-co-8", "Concordância – ser com horas",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Eram dez horas quando a sessão terminou.", "Era dez horas quando a sessão terminou.", "Já é três da tarde e o réu não chegou.", "São meio-dia e meia no relógio do fórum.", "Deu cinco horas no relógio da sala."],
  0, "Indicando horas, o verbo “ser” concorda com o número: eram dez horas, são três da tarde, é meio-dia e meia (singular). “Dar”, “bater” e “soar” também concordam com as horas: deram cinco horas.",
  "É uma hora / São duas horas / É meio-dia.");

Q(P, "q19-co-9", "Concordância – “que” e “quem”",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Fomos nós que redigimos o parecer.", "Fomos nós que redigiram o parecer.", "Foi eu que assinei a ata.", "Sou eu quem decidem o horário.", "Foste tu que trouxe os autos."],
  0, "Depois de “que”, o verbo concorda com o termo anterior: nós que redigimos, tu que trouxeste. O verbo “ser” também concorda com o pronome: fui eu. Com “quem”, o verbo fica na 3ª pessoa do singular (sou eu quem decide), embora a concordância com o pronome também seja aceita.",
  "Nós que fizemos. Eu quem fez (ou eu quem fiz).");

Q(P, "q19-co-10", "Concordância nominal – custar caro, incluso, bastante",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["As obras custaram caro aos cofres públicos.", "As obras custaram caras aos cofres públicos.", "Os comprovantes seguem incluso no envelope.", "Houve bastante reclamações sobre o sistema.", "Já é meio-dia e meio, e o júri continua."],
  0, "Em “custar caro”, “caro” modifica o verbo e não varia. “Incluso” concorda com o nome (seguem inclusos). “Bastante” junto de substantivo varia (bastantes reclamações). Meio-dia e meia = meia hora.",
  "Custar caro, falar alto (invariáveis). Inclusos, bastantes reclamações (variam).");

// ---------------- REGÊNCIA ----------------
Q(P, "q19-re-1", "Regência – assistir, aspirar, obedecer",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Os estudantes assistiram ao julgamento no plenário.", "Os estudantes assistiram o julgamento no plenário.", "Aspiro o cargo de escrevente desde o ano passado.", "Obedeça as normas internas do tribunal.", "O candidato não obedeceu o horário da prova."],
  0, "No sentido de ver, “assistir” pede preposição: assistir ao julgamento. “Aspirar” no sentido de desejar também pede “a” (aspiro ao cargo). “Obedecer” é transitivo indireto: obedecer às normas, ao horário.",
  "Assistir (ver) a. Aspirar (desejar) a. Obedecer a.");

Q(P, "q19-re-2", "Regência – preferir",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Prefiro audiências presenciais a virtuais.", "Prefiro mais audiências presenciais do que virtuais.", "Prefiro audiências presenciais do que virtuais.", "Prefiro antes as presenciais que as virtuais.", "Prefiro mil vezes as presenciais do que as virtuais."],
  0, "Na norma-padrão, prefere-se uma coisa a outra, sem intensificadores (“mais”, “antes”, “mil vezes”) e sem “do que”.",
  "Preferir A a B.");

Q(P, "q19-re-3", "Regência – implicar, esquecer, chegar",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["A falta grave implica demissão do servidor.", "A falta grave implica em demissão do servidor.", "O advogado esqueceu do prazo do recurso.", "A estagiária lembrou do compromisso.", "Chegamos no fórum antes das oito."],
  0, "“Implicar” no sentido de acarretar é transitivo direto: implica demissão. “Esquecer” e “lembrar” sem pronome são diretos (esqueceu o prazo); com pronome pedem “de” (esqueceu-se do prazo). Com verbos de movimento, usa-se “a”: chegamos ao fórum.",
  "Implicar algo. Esquecer algo / esquecer-se de algo. Chegar a.");

Q(P, "q19-re-4", "Regência – pagar e perdoar",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O devedor pagou ___ banco e perdoou ___ irmão.”",
  ["ao … ao", "o … o", "ao … o", "o … ao", "no … no"],
  0, "“Pagar” e “perdoar”: a coisa é objeto direto e a pessoa é objeto indireto. Pagou a dívida ao banco; perdoou a ofensa ao irmão.",
  "Pagar/perdoar algo a alguém.");

Q(P, "q19-re-5", "Regência – proceder e responder",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O servidor procedeu ___ leitura da ata e respondeu ___ ofício da Corregedoria.”",
  ["à … ao", "a … o", "à … o", "a … ao", "na … no"],
  0, "“Proceder” no sentido de dar início, realizar, pede “a”: procedeu à leitura (a + a). “Responder” a algo também pede “a”: respondeu ao ofício.",
  "Proceder à leitura. Responder ao ofício.");

Q(P, "q19-re-6", "Regência nominal",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O candidato, residente na Rua das Flores, foi convocado.", "O réu, residente à Rua das Flores, foi citado.", "A decisão é favorável com o autor da ação.", "O servidor tem medo em errar os cálculos.", "O conselheiro é contrário com a mudança."],
  0, "Residente pede “em” (residente na rua). Favorável e contrário pedem “a” (favorável ao autor, contrário à mudança). Medo pede “de” (medo de errar).",
  "Residente em. Favorável a. Contrário a. Medo de.");

Q(P, "q19-re-7", "Regência – chegar e ir",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O oficial chegou ao cartório às nove horas.", "O oficial chegou no cartório às nove horas.", "Depois do expediente, fui no banco.", "Amanhã vou na audiência do meu cliente.", "O assessor levou o processo no gabinete."],
  0, "Verbos de movimento (chegar, ir, levar) pedem a preposição “a” para indicar destino: chegou ao cartório, fui ao banco, vou à audiência, levou ao gabinete. O uso de “em” é comum na fala, mas não segue a norma-padrão.",
  "Chegar a, ir a, levar a (destino).");

Q(P, "q19-re-8", "Regência – simpatizar, namorar, custar",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Os servidores simpatizaram com a proposta.", "Os servidores simpatizaram-se com a proposta.", "Ele namora com a vizinha há dois anos.", "O chefe custou a entender o problema.", "Ela se esqueceu o prazo da contestação."],
  0, "“Simpatizar” não é pronominal: simpatizar com algo. “Namorar” é transitivo direto: namora a vizinha. “Custar” no sentido de ser difícil tem como sujeito aquilo que é difícil: custou-lhe entender. “Esquecer-se” pede “de”: esqueceu-se do prazo.",
  "Simpatizar com (sem “se”). Namorar alguém. Custou-lhe entender.");

Q(P, "q19-re-9", "Regência – querer",
  "Assinale a alternativa que preenche corretamente as lacunas.\n“O avô queria muito ___ netos e ___ visitava todos os domingos.”",
  ["aos … os", "os … lhes", "aos … lhes", "os … os", "nos … lhes"],
  0, "“Querer” no sentido de estimar, gostar, pede “a”: queria aos netos (queria-lhes bem). “Visitar” é transitivo direto, então usa-se “os”: os visitava.",
  "Querer (desejar) algo. Querer (estimar) a alguém. Visitar alguém (o/a).");

Q(P, "q19-re-10", "Regência – com “que” relativo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Este é o cargo a que todos aspiram.", "Este é o cargo que todos aspiram.", "A lei que precisamos já foi aprovada.", "O filme que assisti era muito longo.", "A cidade que moro é tranquila."],
  0, "A preposição que o verbo exige vai antes do “que”: aspirar a → o cargo a que aspiram; precisar de → a lei de que precisamos; assistir a → o filme a que assisti; morar em → a cidade em que moro.",
  "Verbo pede preposição? Ela vem antes do “que”.");

// ---------------- COLOCAÇÃO PRONOMINAL ----------------
Q(P, "q19-cp-1", "Colocação pronominal – palavra negativa",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Não me disseram nada sobre a audiência.", "Não disseram-me nada sobre a audiência.", "Ninguém avisou-me da mudança de sala.", "Jamais esqueça-se do prazo recursal.", "Nunca deram-lhe a devida atenção."],
  0, "Palavras negativas (não, nunca, jamais, ninguém, nada) atraem o pronome para antes do verbo (próclise): não me disseram, ninguém me avisou, jamais se esqueça, nunca lhe deram.",
  "Palavra negativa → próclise.");

Q(P, "q19-cp-2", "Colocação pronominal – início de frase",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Disseram-me que o prazo já havia acabado.", "Me disseram que o prazo já havia acabado.", "Te espero na saída do fórum.", "Se trata de um caso de extrema gravidade.", "Lhe informo que o pedido foi deferido."],
  0, "Na norma-padrão, não se inicia frase com pronome oblíquo átono. Usa-se a ênclise: disseram-me, espero-te, trata-se, informo-lhe.",
  "Não se começa frase com me, te, se, lhe, o, a.");

Q(P, "q19-cp-3", "Colocação pronominal – mesóclise",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Entregar-se-ão os documentos amanhã.", "Entregarão-se os documentos amanhã.", "Realizará-se a audiência na sexta-feira.", "Dirá-lhe o juiz a verdade.", "Encaminharei-lhe o processo hoje."],
  0, "Com o verbo no futuro do presente ou do pretérito, sem palavra que atraia o pronome, usa-se a mesóclise: entregar-se-ão, realizar-se-á, dir-lhe-á, encaminhar-lhe-ei. A ênclise ao futuro é proibida.",
  "Futuro sem atrativo → mesóclise. Nunca ênclise ao futuro.");

Q(P, "q19-cp-4", "Colocação pronominal – “que” relativo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O servidor que me atendeu foi muito gentil.", "O servidor que atendeu-me foi muito gentil.", "A pessoa a quem referi-me já saiu.", "Os fatos de que lembro-me são poucos.", "O advogado cujo cliente apresentou-se ontem chegou."],
  0, "Pronomes relativos (que, quem, cujo, onde) atraem o pronome oblíquo: que me atendeu, a quem me referi, de que me lembro, cujo cliente se apresentou.",
  "Relativo (que, quem, cujo, onde) → próclise.");

Q(P, "q19-cp-5", "Colocação pronominal – advérbio",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Ontem me telefonaram do cartório.", "Sempre esquecem-se do horário da sessão.", "Já encerrou-se a sessão de julgamento.", "Aqui trabalha-se muito durante o mês.", "Também ofereceram-lhe ajuda no setor."],
  0, "Advérbio sem vírgula antes do verbo atrai o pronome: ontem me telefonaram, sempre se esquecem, já se encerrou, aqui se trabalha, também lhe ofereceram. Se houver vírgula depois do advérbio, usa-se a ênclise (Aqui, trabalha-se muito).",
  "Advérbio sem vírgula → próclise.");

Q(P, "q19-cp-6", "Colocação pronominal – particípio",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Os documentos tinham se extraviado no arquivo.", "Os documentos tinham extraviado-se no arquivo.", "Me tinham avisado da mudança.", "Não tinham-me avisado da mudança.", "Ninguém tinha-se lembrado do prazo."],
  0, "Nunca se usa ênclise ao particípio (“extraviado-se” está errado). Na locução com particípio, o pronome fica junto do auxiliar: tinham se extraviado (ou se tinham extraviado). Com atrativo, vai antes do auxiliar: não me tinham avisado, ninguém se tinha lembrado.",
  "Particípio nunca recebe pronome depois dele.");

Q(P, "q19-cp-7", "Colocação pronominal – conjunção subordinativa",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Embora se esforçasse, não foi aprovado.", "Embora esforçasse-se, não foi aprovado.", "Quando viu-me, o juiz sorriu.", "Se convidarem-me, irei à posse.", "Logo que soube-se do resultado, todos comemoraram."],
  0, "Conjunções subordinativas (embora, quando, se, logo que, porque, conforme) atraem o pronome: embora se esforçasse, quando me viu, se me convidarem, logo que se soube.",
  "Conjunção subordinativa → próclise.");

Q(P, "q19-cp-8", "Colocação pronominal – indefinidos",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Tudo se resolveu na audiência de conciliação.", "Tudo resolveu-se na audiência de conciliação.", "Alguém ligou-me ontem à tarde.", "Todos queixaram-se do calor na sala.", "Poucos lembraram-se do prazo final."],
  0, "Pronomes indefinidos (tudo, alguém, todos, poucos, ninguém) atraem o pronome oblíquo: tudo se resolveu, alguém me ligou, todos se queixaram, poucos se lembraram.",
  "Indefinido (tudo, todos, alguém) → próclise.");

Q(P, "q19-cp-9", "Colocação pronominal – futuro e interrogativo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Pretendo encaminhar-lhe a resposta amanhã.", "Não encaminharei-lhe a resposta amanhã.", "Lhe encaminharei a resposta amanhã.", "Encaminharei-lhe a resposta amanhã.", "Quem encaminhou-lhe a resposta?"],
  0, "Com infinitivo (“encaminhar”), a ênclise é correta. No futuro, com “não”, usa-se a próclise (não lhe encaminharei); sem atrativo, a mesóclise (encaminhar-lhe-ei). Nunca se começa a frase com “lhe”. Interrogativo atrai: quem lhe encaminhou?",
  "Infinitivo aceita ênclise. Futuro: próclise (com atrativo) ou mesóclise.");

Q(P, "q19-cp-10", "Colocação pronominal – frases interrogativas e exclamativas",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Quanto me custou esse erro!", "Quem avisou-te da mudança?", "Como chama-se o novo juiz?", "Onde encontra-se o processo?", "Que Deus abençoe-o nessa nova etapa!"],
  0, "Palavras interrogativas e exclamativas (quanto, quem, como, onde) atraem o pronome: quanto me custou, quem te avisou, como se chama, onde se encontra. Frases que exprimem desejo (optativas) também pedem próclise: Deus o abençoe.",
  "Interrogativa, exclamativa e optativa → próclise.");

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
