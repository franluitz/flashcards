// =============================================================
// QUESTÕES INÉDITAS – LOTE 12: Língua Portuguesa, Informática e Atualidades
// Português pela norma-padrão, no estilo VUNESP.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa", I = "Informática", T = "Atualidades 2026";

// ===================== LÍNGUA PORTUGUESA =====================
Q(P, "q12-por-1", "Crase",
  "Assinale a alternativa em que o acento indicativo de crase está empregado corretamente.",
  ["O escrevente entregou o processo à um advogado.", "A audiência foi marcada para às 14 horas.", "Referiu-se à decisão publicada ontem.", "Começou à chover durante a sessão.", "Ficou frente à frente com o réu."],
  2, "\"Referir-se A\" + \"A decisão\" = À. Não há crase antes de artigo indefinido, de verbo nem em expressões com palavras repetidas; \"para as 14 horas\" já tem a preposição \"para\".",
  "Crase = preposição A + artigo A. Não ocorre antes de verbo, de artigo indefinido, de palavra masculina (em regra) e em expressões de palavras repetidas (frente a frente).");

Q(P, "q12-por-2", "Crase",
  "Em qual frase a crase é OBRIGATÓRIA no espaço?",
  ["Dirigiu-se __ Vossa Excelência.", "Chegou __ casa cedo, cansado.", "Assistiu __ reunião do conselho.", "Fez referência __ esta lei.", "Foi __ pé até o fórum."],
  2, "\"Assistir\" (presenciar) exige A + \"a reunião\" = À. Pronomes de tratamento, \"casa\" (lar) sem determinante, \"esta\" e \"a pé\" não levam crase.",
  "Assistir (= ver, presenciar) é transitivo indireto: assistir à reunião. Casa (lar), sem especificador, não recebe artigo.");

Q(P, "q12-por-3", "Crase",
  "Assinale a alternativa correta quanto ao uso da crase com horas e locuções.",
  ["Os autos ficarão disponíveis de 8h às 18h.", "Os autos ficarão disponíveis das 8h às 18h.", "Os autos ficarão disponíveis da 8h à 18h.", "Os autos ficarão disponíveis de 8h à 18h.", "Os autos ficarão disponíveis das 8h as 18h."],
  1, "Paralelismo: \"das... às\" (com artigo nos dois) ou \"de... a\" (sem artigo nos dois).",
  "Regra do paralelismo: de 8h a 18h / das 8h às 18h.");

Q(P, "q12-por-4", "Crase",
  "Há erro no uso da crase em:",
  ["Saiu às pressas.", "Pediu desculpas à juíza.", "Obedeceu às normas internas.", "Entregou o relatório à ela.", "Vendeu a prazo."],
  3, "Não há crase antes de pronome pessoal (a ela). As demais estão corretas: locução adverbial feminina (às pressas), pedir A + A juíza, obedecer A + AS normas, e \"a prazo\" (palavra masculina).",
  "Não ocorre crase antes de pronomes pessoais, de tratamento (exceto senhora/senhorita/dona) e de palavras masculinas.");

Q(P, "q12-por-5", "Concordância verbal",
  "Assinale a alternativa que obedece à norma-padrão de concordância verbal.",
  ["Fazem dois anos que o processo está parado.", "Houveram muitas reclamações no balcão.", "Devem haver documentos pendentes.", "Faz dois anos que o processo está parado.", "Existe muitas petições sem juntada."],
  3, "\"Fazer\" (tempo) e \"haver\" (existir) são impessoais: ficam no singular, e o auxiliar também (deve haver). \"Existir\" é pessoal: existem petições.",
  "Verbos impessoais: haver (= existir, ocorrer) e fazer (tempo decorrido) ficam na 3ª pessoa do singular, contaminando o auxiliar.");

Q(P, "q12-por-6", "Concordância verbal",
  "Está correta a concordância em:",
  ["Vendem-se salas comerciais no prédio do fórum.", "Precisam-se de escreventes.", "Aluga-se apartamentos.", "Trata-se de questões complexas, que exige atenção.", "Consertam-se relógios e conserta-se celulares."],
  0, "Voz passiva sintética: o verbo concorda com o sujeito (salas são vendidas). Com VTI + SE (índice de indeterminação), o verbo fica no singular: precisa-se de.",
  "VTD + SE = passiva: vendem-se casas. VTI/VI + SE = sujeito indeterminado: precisa-se de, trata-se de.");

Q(P, "q12-por-7", "Concordância verbal",
  "Assinale a frase correta.",
  ["Fazem dez dias que a maioria saiu.", "Mais de um advogado compareceram.", "Fui eu que redigiu o ofício.", "Fui eu que redigi o ofício.", "Nós é que fez o levantamento."],
  3, "Com \"que\", o verbo concorda com o antecedente (eu redigi). Com \"quem\", o padrão é 3ª pessoa (quem redigiu). \"A maioria dos servidores aprovou/aprovaram\" admite ambos, mas \"mais de um\" pede singular.",
  "Pronome QUE: concorda com o antecedente. QUEM: 3ª pessoa do singular (preferencialmente). Mais de um: singular.");

Q(P, "q12-por-8", "Concordância nominal",
  "Assinale a alternativa correta quanto à concordância nominal.",
  ["Seguem anexo as cópias.", "É proibido a entrada de estranhos.", "Elas mesmo assinaram o termo.", "Seguem anexas as cópias.", "Ficaram bastante preocupadas e bastantes atentas."],
  3, "\"Anexo\" e \"mesmo\" são adjetivos: concordam (anexas, elas mesmas). \"É proibida A entrada\" (com artigo, concorda). \"Bastante\" adjetivo varia; advérbio (bastante atentas) não.",
  "Anexo, incluso, mesmo, obrigado, quite: variam. É proibido entrada (sem artigo) / É proibida a entrada (com artigo).");

Q(P, "q12-por-9", "Concordância nominal",
  "Está de acordo com a norma-padrão:",
  ["Havia menas pessoas na fila.", "Meio-dia e meio.", "Comeu meia pizza e ficou meio satisfeita.", "As salas estavam meias vazias.", "Estou quites com o cartório."],
  2, "\"Meia\" (numeral = metade) concorda; \"meio\" advérbio (= um pouco) é invariável. \"Menos\" é invariável; \"meio-dia e meia\" (hora); \"quite\" concorda (estou quite).",
  "Meio: advérbio invariável (meio vazias) × numeral variável (meia hora). Menos: invariável.");

Q(P, "q12-por-10", "Regência verbal",
  "Assinale a alternativa em que a regência verbal está correta.",
  ["O servidor visava uma promoção.", "Prefiro trabalhar do que estudar.", "Aspiramos a um cargo melhor.", "Informei-lhe o resultado ao réu.", "Esqueci do prazo."],
  2, "Aspirar (= desejar) é VTI com A. Visar (= almejar) também pede A: visava a uma promoção. Prefere-se uma coisa A outra (não \"do que\"). Esquecer o prazo / esquecer-se do prazo. \"Informei-lhe... ao réu\" repete o objeto indireto.",
  "Aspirar (desejar): VTI (a). Preferir: algo A algo. Esquecer: VTD; esquecer-se: VTI (de).");

Q(P, "q12-por-11", "Regência verbal",
  "Está correta a regência em:",
  ["O juiz custou a entender a petição.", "Obedeça o regimento.", "Custou ao juiz entender a petição.", "Chegou no fórum atrasado.", "Lembrei do compromisso."],
  2, "Na norma-padrão, \"custar\" (ser difícil) tem como sujeito a coisa difícil e a pessoa como objeto indireto: custou ao juiz entender. Obedecer AO regimento; chegar AO fórum; lembrar-se DO compromisso (ou lembrar o compromisso).",
  "Custar (ser difícil): VTI — Custou-me entender. Obedecer: VTI (a). Chegar: preposição A (chegar a). Lembrar: VTD; lembrar-se: VTI (de).");

Q(P, "q12-por-12", "Regência verbal",
  "Segundo a norma-padrão, completa corretamente a frase \"O cargo ___ aspiro exige dedicação.\":",
  ["que", "a que", "de que", "em que", "com que"],
  1, "Aspirar (desejar) pede A: \"aspiro a um cargo\" → \"o cargo a que aspiro\".",
  "Pronome relativo herda a preposição exigida pelo verbo da oração adjetiva.");

Q(P, "q12-por-13", "Regência verbal",
  "Assinale a alternativa correta.",
  ["Os documentos de que precisamos chegaram.", "Os documentos que precisamos chegaram.", "A lei que me referi foi revogada.", "O processo que tenho acesso é sigiloso.", "A pessoa que confio saiu."],
  0, "Precisar DE → de que precisamos. Referir-se A → a que me referi. Ter acesso A → a que tenho acesso. Confiar EM → em quem confio.",
  "Relativo + preposição do verbo: de que precisamos, a que me referi, em quem confio.");

Q(P, "q12-por-14", "Regência nominal",
  "Está correta a regência nominal em:",
  ["Ele é apto a exercer o cargo.", "Ela tem preferência por Direito do que por Exatas.", "O réu é suspeito em fraude.", "É um texto passível a recurso.", "Sou favorável com a proposta."],
  0, "Apto A; preferência POR (sem \"do que\"); suspeito DE; passível DE; favorável A.",
  "Apto a/para; passível de; favorável a; suspeito de.");

Q(P, "q12-por-15", "Colocação pronominal",
  "Assinale a alternativa correta quanto à colocação pronominal.",
  ["Me entregue os autos, por favor.", "Não lhe disseram nada.", "Nunca entregou-me o relatório.", "Quem avisou-te?", "Tudo fez-se conforme a lei."],
  1, "\"Não\", \"nunca\", pronomes interrogativos e indefinidos (tudo) atraem o pronome (próclise). Na norma-padrão, não se inicia oração com pronome oblíquo átono.",
  "Próclise obrigatória com palavras negativas, advérbios, pronomes relativos/indefinidos/interrogativos e conjunções subordinativas.");

Q(P, "q12-por-16", "Colocação pronominal",
  "Está correta a colocação do pronome em:",
  ["Far-se-á a correição em dezembro.", "Se fará a correição em dezembro.", "Fará-se a correição em dezembro.", "Fará a correição-se em dezembro.", "Se far-á a correição."],
  0, "Futuro do presente sem palavra atrativa: MESÓCLISE (far-se-á). Ênclise com futuro é proibida.",
  "Com futuro do presente/pretérito, sem atrativo: mesóclise. Nunca ênclise com futuro.");

Q(P, "q12-por-17", "Colocação pronominal",
  "Assinale a frase em que a próclise é obrigatória.",
  ["Entregou-me o ofício.", "O escrevente que me atendeu foi gentil.", "Disse-lhe a verdade.", "Vou chamá-lo.", "Encaminhe-se o processo."],
  1, "O pronome relativo \"que\" atrai o oblíquo.",
  "Pronome relativo é fator de próclise: que me atendeu.");

Q(P, "q12-por-18", "Pontuação",
  "Assinale a alternativa pontuada conforme a norma-padrão.",
  ["Os servidores, chegaram cedo.", "O juiz após ouvir as partes, decidiu.", "O juiz, após ouvir as partes, decidiu.", "Ontem à tarde o advogado, protocolou a petição.", "Escrevente, e oficial saíram juntos."],
  2, "Não se separa sujeito do verbo; o adjunto adverbial intercalado vem entre duas vírgulas.",
  "Vírgula: nunca entre sujeito e verbo; isolar termos intercalados com DUAS vírgulas.");

Q(P, "q12-por-19", "Pontuação",
  "Assinale a alternativa em que a vírgula é OBRIGATÓRIA.",
  ["Maria, saia da sala.", "O escrevente estudou e passou.", "Chegou cedo ao fórum.", "Eles saíram ontem.", "O processo foi arquivado ontem."],
  0, "Vocativo é sempre isolado por vírgula.",
  "Vocativo: sempre com vírgula. Aposto explicativo também.");

Q(P, "q12-por-20", "Pontuação",
  "Nas frases \"Os servidores que trabalham no fórum receberam treinamento\" e \"Os servidores, que trabalham no fórum, receberam treinamento\", a diferença de sentido é que",
  ["não há diferença.", "a primeira restringe o grupo aos que trabalham no fórum; a segunda indica que todos os servidores trabalham no fórum.", "a segunda restringe o grupo.", "a primeira está errada.", "a segunda está errada."],
  1, "Sem vírgula: oração adjetiva RESTRITIVA. Com vírgulas: EXPLICATIVA (generaliza).",
  "Oração adjetiva restritiva: sem vírgula. Explicativa: entre vírgulas.");

Q(P, "q12-por-21", "Conjunções – sentido",
  "Em \"Estudou muito; não foi, PORÉM, aprovado\", a palavra destacada expressa",
  ["causa.", "conclusão.", "adversidade.", "explicação.", "concessão."],
  2, "Porém = adversativa (mas, contudo, todavia, entretanto, no entanto).",
  "Adversativas: mas, porém, contudo, todavia, entretanto, no entanto.");

Q(P, "q12-por-22", "Conjunções – sentido",
  "Em \"EMBORA o prazo fosse curto, a equipe concluiu o trabalho\", a conjunção pode ser substituída, sem alteração de sentido, por",
  ["porque.", "ainda que.", "portanto.", "conforme.", "logo."],
  1, "Embora = concessiva (ainda que, mesmo que, conquanto, posto que).",
  "Concessivas: embora, ainda que, mesmo que, conquanto, posto que, se bem que.");

Q(P, "q12-por-23", "Conjunções – sentido",
  "Em \"O réu não compareceu; LOGO, foi decretada a revelia\", a palavra destacada indica",
  ["oposição.", "conclusão.", "tempo.", "condição.", "finalidade."],
  1, "Logo = conclusiva (portanto, por isso, pois — posposto ao verbo).",
  "Conclusivas: logo, portanto, por conseguinte, pois (após o verbo).");

Q(P, "q12-por-24", "Conjunções – sentido",
  "Em \"Caso o advogado não devolva os autos, será multado\", a oração destacada expressa",
  ["causa.", "condição.", "concessão.", "consequência.", "proporção."],
  1, "Caso = condicional (se, desde que, contanto que).",
  "Condicionais: se, caso, desde que, contanto que, a menos que.");

Q(P, "q12-por-25", "Conjunções – sentido",
  "Em \"À MEDIDA QUE os processos chegavam, eram autuados\", a locução expressa",
  ["causa.", "proporção.", "finalidade.", "conformidade.", "concessão."],
  1, "À medida que / à proporção que = proporcionais. (Cuidado: \"na medida em que\" é causal.)",
  "Proporcionais: à medida que, à proporção que, ao passo que.");

Q(P, "q12-por-26", "Conjunções – sentido",
  "Em \"Agiu CONFORME determina o regimento\", a conjunção indica",
  ["comparação.", "conformidade.", "consequência.", "causa.", "tempo."],
  1, "Conforme, consoante, segundo, como = conformativas.",
  "Conformativas: conforme, consoante, segundo, como.");

Q(P, "q12-por-27", "Conjunções – sentido",
  "Em \"Falou tão baixo QUE ninguém ouviu\", a oração introduzida por \"que\" expressa",
  ["causa.", "consequência.", "finalidade.", "comparação.", "concessão."],
  1, "tão/tanto... que = consecutiva.",
  "Consecutivas: tão... que, tanto... que, de modo que.");

Q(P, "q12-por-28", "Significação de palavras",
  "Assinale a alternativa em que a palavra está empregada corretamente.",
  ["O juiz ratificou a sentença para corrigir o erro.", "O réu foi absolvido; a defesa retificou o pedido para corrigi-lo.", "O cartório expediu o mandado de imediato, o que foi muito eminente.", "O advogado infligiu a lei.", "A sessão foi adiada devido ao censo dos vereadores."],
  1, "Retificar = corrigir; ratificar = confirmar. Iminente = prestes a acontecer; eminente = ilustre. Infringir = violar; infligir = aplicar (pena). Senso = juízo; censo = recenseamento.",
  "Parônimos frequentes: ratificar/retificar, eminente/iminente, infligir/infringir, senso/censo, deferir/diferir.");

Q(P, "q12-por-29", "Significação de palavras",
  "Em \"O juiz DEFERIU o pedido\", o verbo significa",
  ["adiou.", "atendeu, concedeu.", "negou.", "arquivou.", "transferiu."],
  1, "Deferir = conceder; diferir = adiar; indeferir = negar.",
  "Deferir (conceder) × diferir (adiar, distinguir).");

Q(P, "q12-por-30", "Significação de palavras",
  "Assinale a alternativa em que \"mal\" e \"mau\" estão corretos.",
  ["Ele é um mal servidor.", "O réu agiu de mau-fé.", "Ele se comportou mal e foi um mau exemplo.", "Fez um mau negócio e saiu-se mau.", "Mau chegou, já saiu."],
  2, "Mal se opõe a bem (advérbio/substantivo/conjunção); mau se opõe a bom (adjetivo). Má-fé.",
  "Mal × bem; mau × bom.");

Q(P, "q12-por-31", "Sinônimos",
  "Em \"A decisão foi PROLATADA ontem\", a palavra destacada pode ser substituída, sem alteração de sentido, por",
  ["anulada.", "proferida.", "adiada.", "suspensa.", "revista."],
  1, "Prolatar = proferir (sentença).",
  "Prolatar: proferir, pronunciar.");

Q(P, "q12-por-32", "Sinônimos",
  "Em \"Os argumentos eram EXÍGUOS\", o antônimo mais adequado de \"exíguos\" é",
  ["escassos.", "abundantes.", "curtos.", "insuficientes.", "precários."],
  1, "Exíguo = pequeno, escasso; antônimo: abundante, amplo.",
  "Exíguo: escasso, diminuto.");

Q(P, "q12-por-33", "Pronomes",
  "Assinale a alternativa correta quanto ao uso dos pronomes de tratamento.",
  ["Vossa Excelência estais convidado.", "Vossa Excelência está convidado para vossa posse.", "Vossa Excelência está convidado para sua posse.", "Sua Excelência, compareça à sessão.", "Vossa Senhoria deveis assinar."],
  2, "Pronomes de tratamento levam verbo e possessivo na 3ª pessoa (está, sua). \"Vossa\" para quem se fala; \"Sua\" para de quem se fala.",
  "Vossa Excelência (com quem se fala) × Sua Excelência (de quem se fala); concordância na 3ª pessoa.");

Q(P, "q12-por-34", "Pronomes",
  "Está correto o emprego do pronome em:",
  ["Entre eu e você não há problema.", "Este documento é para mim assinar.", "Este documento é para eu assinar.", "Vou consigo ao fórum (dirigindo-se ao interlocutor).", "Ele trouxe o processo para mim analisar."],
  2, "Antes de infinitivo, o sujeito é reto (para eu assinar). Após preposição sem verbo: entre mim e você.",
  "Para mim (complemento) × para eu + infinitivo (sujeito).");

Q(P, "q12-por-35", "Pronomes",
  "Assinale a alternativa em que o pronome demonstrativo está empregado corretamente no texto.",
  ["Esta lei que citei ontem foi revogada.", "Leia isto que vou dizer agora: o prazo é de 5 dias.", "Leia isso que vou dizer agora: o prazo é de 5 dias.", "Nesse ano de 2026, estudo para o TJ.", "Aquele livro que está na minha mão."],
  1, "Este/isto: o que vai ser dito (catafórico) ou o que está perto de quem fala; esse/isso: o já dito ou perto do ouvinte; aquele: distante.",
  "Catáfora (o que será dito): este/isto. Anáfora (o que foi dito): esse/isso.");

Q(P, "q12-por-36", "Pronomes",
  "Em \"O processo CUJO relator saiu será redistribuído\", o pronome \"cujo\"",
  ["poderia ser substituído por \"que o\".", "indica posse e concorda com o termo seguinte (relator).", "deve vir seguido de artigo: \"cujo o\".", "concorda com \"processo\".", "é pronome interrogativo."],
  1, "\"Cujo\" indica posse, concorda com o possuído e nunca é seguido de artigo.",
  "Cujo: relativo possessivo; sem artigo depois (cujo relator, nunca cujo o relator).");

Q(P, "q12-por-37", "Modos e tempos verbais",
  "Assinale a alternativa correta quanto à flexão verbal.",
  ["Se ele propor acordo, aceitaremos.", "Quando o perito ver os autos, dará o laudo.", "Se ele propuser acordo, aceitaremos.", "Quando eles virem ontem, assinaram.", "Se eu manter o prazo, ganharemos."],
  2, "Futuro do subjuntivo: propuser (de propor), vir (de ver: quando ele vir), mantiver (de manter).",
  "Derivados de pôr, ter, ver, vir seguem o verbo primitivo: propuser, mantiver, quando ele vir.");

Q(P, "q12-por-38", "Modos e tempos verbais",
  "Está correta a forma verbal em:",
  ["O juiz interviu na audiência.", "O juiz interveio na audiência.", "Eles reaveram os documentos.", "Se eu caber na sala, entro.", "Ele requiz certidão."],
  1, "Intervir segue vir: interveio. Reaver: reouveram. Caber: couber. Requerer: requereu.",
  "Intervir (como vir): interveio. Requerer: requeri, requereu (não requis).");

Q(P, "q12-por-39", "Modos e tempos verbais",
  "Na frase \"Espero que o cartório ______ as certidões amanhã\", a forma correta é",
  ["expede.", "expedirá.", "expeça.", "expedisse.", "expedir."],
  2, "\"Espero que\" pede presente do subjuntivo: expeça.",
  "Verbos de desejo/vontade + que → subjuntivo.");

Q(P, "q12-por-40", "Vozes verbais",
  "Na voz passiva analítica, a frase \"O juiz proferiu a sentença\" fica:",
  ["A sentença proferiu-se pelo juiz.", "A sentença foi proferida pelo juiz.", "Proferiu-se a sentença.", "O juiz foi proferido pela sentença.", "A sentença tinha proferido o juiz."],
  1, "Passiva analítica: ser + particípio + agente.",
  "Ativa → passiva analítica: objeto vira sujeito; verbo ser no mesmo tempo + particípio.");

Q(P, "q12-por-41", "Ortografia e acentuação",
  "Assinale a alternativa com todas as palavras corretamente acentuadas.",
  ["idéia, heróico, vôo", "ideia, heroico, voo", "ideia, heróico, vôo", "idéia, heroico, voo", "ideia, heroico, vôo"],
  1, "Pelo Acordo Ortográfico, não se acentuam ditongos abertos \"ei\" e \"oi\" em paroxítonas nem o hiato \"oo\".",
  "Acordo de 2009: ideia, heroico, assembleia, voo, enjoo, leem, creem.");

Q(P, "q12-por-42", "Ortografia e acentuação",
  "Assinale a alternativa grafada corretamente.",
  ["exceção, paralisação, privilégio", "exessão, paralização, previlégio", "exceção, paralização, privilégio", "excessão, paralisação, privilégio", "exceção, paralisação, previlégio"],
  0, "Exceção (com sc + ç), paralisação (de paralisar, com S), privilégio.",
  "Paralisar/paralisação com S (de análise); exceção.");

Q(P, "q12-por-43", "Ortografia e acentuação",
  "Assinale a frase correta quanto ao uso de \"por que\", \"porque\", \"por quê\" e \"porquê\".",
  ["Não sei porque ele faltou.", "Ele faltou por que estava doente.", "Ele faltou, por quê?", "Explique o por que da falta.", "Porquê você faltou?"],
  2, "Por quê (fim de frase), por que (pergunta/motivo, = pelo qual), porque (explicação), o porquê (substantivo).",
  "Por que / por quê / porque / porquê.");

Q(P, "q12-por-44", "Ortografia e acentuação",
  "Em qual alternativa o acento grave/agudo diferencial está correto?",
  ["Eles têm prazo; ele tem prazo.", "Eles tem prazo; ele têm prazo.", "Eles têem prazo.", "Ele vêm amanhã.", "Eles vem amanhã."],
  0, "Ter e vir: ele tem/vem; eles têm/vêm.",
  "Plural de ter/vir leva circunflexo: têm, vêm. Derivados: ele detém, eles detêm.");

Q(P, "q12-por-45", "Classes de palavras",
  "Em \"O ANDAR do processo foi lento\", a palavra destacada é",
  ["verbo.", "substantivo.", "adjetivo.", "advérbio.", "preposição."],
  1, "Verbo antecedido de artigo vira substantivo (derivação imprópria).",
  "Derivação imprópria: o andar, o porquê, o sim.");

Q(P, "q12-por-46", "Advérbios",
  "Em \"O advogado chegou BASTANTE cedo\", a palavra destacada é",
  ["adjetivo.", "advérbio de intensidade.", "pronome indefinido.", "substantivo.", "conjunção."],
  1, "Modifica outro advérbio (cedo): advérbio de intensidade, invariável.",
  "Bastante: advérbio (invariável) quando modifica adjetivo, verbo ou advérbio.");

Q(P, "q12-por-47", "Preposição",
  "Em \"Saiu SEM o documento\", a preposição expressa",
  ["companhia.", "ausência.", "causa.", "instrumento.", "lugar."],
  1, "Sem = ausência/privação.",
  "Preposições estabelecem relações de sentido.");

Q(P, "q12-por-48", "Interpretação de texto",
  "Leia: \"Ainda que a tecnologia acelere os processos, a sensibilidade humana continua indispensável ao julgamento.\" O enunciado defende que",
  ["a tecnologia substitui o juiz.", "a tecnologia agiliza, mas não dispensa a sensibilidade humana.", "a sensibilidade humana atrasa os processos.", "a tecnologia é desnecessária.", "o julgamento deve ser automatizado."],
  1, "A concessiva (\"ainda que\") admite o mérito da tecnologia, mas a ideia principal está na oração principal.",
  "Em períodos concessivos, a ideia que prevalece é a da oração principal.");

Q(P, "q12-por-49", "Interpretação de texto",
  "Leia: \"O servidor público não é dono da coisa pública; é seu guardião.\" A relação entre as duas orações é de",
  ["causa.", "oposição/retificação.", "condição.", "tempo.", "finalidade."],
  1, "O ponto e vírgula une ideias contrastantes: não é X; é Y.",
  "Estrutura \"não é X; é Y\" expressa contraste/retificação.");

Q(P, "q12-por-50", "Sentido figurado",
  "Em \"O fórum era um formigueiro de gente\", há",
  ["metonímia.", "metáfora.", "hipérbole apenas.", "eufemismo.", "ironia."],
  1, "Comparação implícita (sem \"como\") = metáfora.",
  "Metáfora: comparação implícita. Comparação: com conectivo (como).");

Q(P, "q12-por-51", "Sentido figurado",
  "Em \"Ele leu Machado de Assis inteiro\", há",
  ["metáfora.", "metonímia (autor pela obra).", "antítese.", "pleonasmo.", "catacrese."],
  1, "Autor pela obra = metonímia.",
  "Metonímia: substituição por contiguidade (autor/obra, parte/todo, marca/produto).");

Q(P, "q12-por-52", "Sentido figurado",
  "Em \"Ele faltou com a verdade\" (em vez de \"mentiu\"), há",
  ["hipérbole.", "eufemismo.", "ironia.", "metáfora.", "prosopopeia."],
  1, "Suavização = eufemismo.",
  "Eufemismo: atenuar expressão desagradável.");

Q(P, "q12-por-53", "Concordância verbal",
  "Assinale a alternativa correta.",
  ["Deve fazer cinco anos que ele foi aprovado.", "Devem fazer cinco anos que ele foi aprovado.", "Fazem cinco anos que ele foi aprovado.", "Haviam cinco anos que ele foi aprovado.", "Hão de fazer cinco anos."],
  0, "\"Fazer\" impessoal contamina o auxiliar: deve fazer.",
  "Auxiliar de verbo impessoal também fica no singular.");

Q(P, "q12-por-54", "Concordância verbal",
  "Está correta a concordância em:",
  ["Os Estados Unidos anunciou novas tarifas.", "Os Estados Unidos anunciaram novas tarifas.", "Estados Unidos anunciaram novas tarifas (sem artigo).", "Minas Gerais produzem café.", "O Amazonas deságuam no mar."],
  1, "Nome próprio plural COM artigo plural: verbo no plural. Sem artigo: singular (Minas Gerais produz).",
  "Os Estados Unidos anunciaram × Minas Gerais produz.");

Q(P, "q12-por-55", "Regência verbal",
  "Assinale a frase correta quanto à regência do verbo \"implicar\" (acarretar).",
  ["A falta implicará em multa.", "A falta implicará multa.", "A falta implicará na multa.", "A falta implicará com multa.", "A falta implicará de multa."],
  1, "Implicar (acarretar) é VTD: implica multa (sem \"em\").",
  "Implicar (acarretar): VTD. Implicar com (antipatizar): VTI.");

Q(P, "q12-por-56", "Regência verbal",
  "Assinale a alternativa em que o verbo \"assistir\", no sentido de ver, está empregado conforme a norma-padrão.",
  ["Assistimos o julgamento ontem.", "Assistimos ao julgamento ontem.", "O filme que assisti foi longo.", "Os jogos que assistimos foram tensos.", "Assisti o debate pela TV."],
  1, "Assistir (ver, presenciar) é VTI: assistir ao julgamento; o filme a que assisti; os jogos a que assistimos.",
  "Assistir: ver (a), ajudar (o), caber (a), morar (em).");

Q(P, "q12-por-57", "Colocação pronominal",
  "Assinale a alternativa INCORRETA quanto à colocação pronominal.",
  ["Quando o encontrar, avise-me.", "Ter-lhe-ia dito a verdade.", "Ninguém o viu sair.", "Tinha-se esquecido do prazo.", "Me avise quando chegar."],
  4, "Na norma-padrão, não se inicia oração com pronome oblíquo átono.",
  "Início de oração: ênclise (Avise-me).");

Q(P, "q12-por-58", "Pontuação",
  "Assinale a frase em que a vírgula separa corretamente orações coordenadas com sujeitos diferentes.",
  ["O juiz despachou e o escrevente cumpriu.", "O juiz despachou, e o escrevente cumpriu.", "O juiz, despachou e o escrevente cumpriu.", "O juiz despachou e, o escrevente cumpriu.", "O, juiz despachou e o escrevente cumpriu."],
  1, "Com sujeitos diferentes, a vírgula antes de \"e\" é recomendada/aceita.",
  "Vírgula antes de \"e\": sujeitos diferentes, polissíndeto ou valor adversativo.");

Q(P, "q12-por-59", "Conjunções – sentido",
  "Em \"Saiu cedo PARA QUE não perdesse o ônibus\", a locução expressa",
  ["causa.", "finalidade.", "consequência.", "condição.", "tempo."],
  1, "Para que, a fim de que = finais.",
  "Finais: para que, a fim de que.");

Q(P, "q12-por-60", "Conjunções – sentido",
  "Em \"Como chovia muito, a audiência foi adiada\", o termo \"como\" expressa",
  ["comparação.", "causa.", "conformidade.", "concessão.", "modo."],
  1, "\"Como\" no início da frase, = já que, porque: causal.",
  "Como causal (anteposto) × como comparativo × como conformativo.");

Q(P, "q12-por-61", "Crase",
  "Assinale a alternativa correta.",
  ["Daqui à duas semanas sai o resultado.", "Daqui a duas semanas sai o resultado.", "Daqui há duas semanas sai o resultado.", "Daqui à 2 semanas.", "Daqui há pouco."],
  1, "Futuro: \"a\" (daqui a duas semanas). Passado: \"há\" (há duas semanas). Sem crase antes de numeral sem artigo.",
  "Há (tempo passado) × a (tempo futuro ou distância).");

Q(P, "q12-por-62", "Ortografia e acentuação",
  "Assinale a alternativa correta quanto ao uso do hífen.",
  ["autoescola, micro-ondas, anti-inflamatório", "auto-escola, microondas, antiinflamatório", "autoescola, microondas, anti-inflamatório", "auto escola, micro-ondas, antinflamatório", "auto-escola, micro-ondas, anti inflamatório"],
  0, "Prefixo terminado em vogal + vogal diferente: junta (autoescola). Mesma vogal: hífen (micro-ondas, anti-inflamatório).",
  "Vogal igual: hífen. Vogal diferente: junta. Prefixo + R/S: dobra (antissocial).");

Q(P, "q12-por-63", "Classes de palavras",
  "Em \"Trata-se de um trabalho MUITO bem feito\", \"muito\" é",
  ["pronome indefinido.", "advérbio.", "adjetivo.", "substantivo.", "numeral."],
  1, "Modifica o advérbio \"bem\".",
  "Muito: advérbio (modifica adjetivo/advérbio/verbo) × pronome (acompanha substantivo).");

Q(P, "q12-por-64", "Concordância nominal",
  "Assinale a alternativa correta.",
  ["Água é bom para a saúde.", "A água é bom para a saúde.", "Cerveja é proibida para menores (sem artigo).", "É necessária paciência (sem artigo).", "Água é boa para a saúde (sem artigo)."],
  0, "Sem determinante, \"é bom/necessário/proibido\" fica invariável (Água é bom; É necessário paciência). Com artigo, concorda (A água é boa).",
  "É bom, é necessário, é proibido: invariáveis sem determinante.");

Q(P, "q12-por-65", "Significação de palavras",
  "Em \"O réu foi DESPEJADO do imóvel\", o termo pertence ao campo semântico de",
  ["processo penal.", "direito de locação.", "direito tributário.", "processo eleitoral.", "direito ambiental."],
  1, "Despejo = ação locatícia.",
  "Campo semântico: palavras de uma mesma área de sentido.");

// ===================== INFORMÁTICA =====================
Q(I, "q12-inf-1", "Windows 10",
  "No Windows 10, o atalho que abre o Explorador de Arquivos é",
  ["Windows + D.", "Windows + E.", "Windows + L.", "Ctrl + E.", "Alt + F4."],
  1, "Win+E: Explorador. Win+D: área de trabalho. Win+L: bloquear.",
  "Atalhos do Windows: Win+E, Win+D, Win+L, Win+R (Executar), Win+I (Configurações).");

Q(I, "q12-inf-2", "Windows 10",
  "No Windows 10, para bloquear o computador rapidamente, usa-se",
  ["Windows + L.", "Ctrl + L.", "Alt + Tab.", "Windows + M.", "Ctrl + Shift + Esc."],
  0, "Win+L bloqueia a sessão.",
  "Win+L: bloquear. Ctrl+Shift+Esc: Gerenciador de Tarefas.");

Q(I, "q12-inf-3", "Windows 10",
  "O atalho Ctrl + Shift + Esc, no Windows 10, abre",
  ["o Painel de Controle.", "o Gerenciador de Tarefas.", "o menu Iniciar.", "a Lixeira.", "o Prompt de Comando."],
  1, "Abre direto o Gerenciador de Tarefas.",
  "Ctrl+Shift+Esc: Gerenciador de Tarefas.");

Q(I, "q12-inf-4", "Windows 10",
  "Ao pressionar Shift + Delete sobre um arquivo no Windows 10,",
  ["o arquivo vai para a Lixeira.", "o arquivo é excluído sem passar pela Lixeira.", "o arquivo é renomeado.", "o arquivo é copiado.", "o arquivo é compactado."],
  1, "Shift+Del: exclusão definitiva (sem Lixeira).",
  "Delete: Lixeira. Shift+Delete: exclusão permanente.");

Q(I, "q12-inf-5", "Windows 10",
  "No Windows 10, a tecla F2 sobre um arquivo selecionado serve para",
  ["excluí-lo.", "renomeá-lo.", "abri-lo.", "copiá-lo.", "exibir propriedades."],
  1, "F2: renomear.",
  "F2: renomear. Alt+Enter: propriedades.");

Q(I, "q12-inf-6", "Windows 10",
  "No Windows 10, arrastar um arquivo com o mouse para outra pasta da MESMA unidade, sem tecla auxiliar,",
  ["copia o arquivo.", "move o arquivo.", "cria atalho.", "exclui o arquivo.", "compacta o arquivo."],
  1, "Mesma unidade: move; unidade diferente: copia. Ctrl força cópia; Shift força mover; Alt cria atalho.",
  "Arrastar: mesma unidade = mover; outra unidade = copiar.");

Q(I, "q12-inf-7", "Windows 10",
  "No Windows 10, o atalho Windows + D",
  ["abre a Pesquisa.", "mostra/oculta a área de trabalho.", "abre o Explorador.", "duplica a tela.", "abre o Ditado."],
  1, "Win+D: mostrar a área de trabalho.",
  "Win+D: desktop. Win+M: minimizar todas.");

Q(I, "q12-inf-8", "Windows 10",
  "No Windows, Alt + Tab é usado para",
  ["fechar a janela ativa.", "alternar entre os programas abertos.", "abrir o menu Iniciar.", "trocar o idioma do teclado.", "maximizar a janela."],
  1, "Alt+Tab: alternar janelas. Alt+F4: fechar.",
  "Alt+Tab: alternar; Alt+F4: fechar.");

Q(I, "q12-inf-9", "Word – Atalhos (português)",
  "No Microsoft Word em português, o atalho para aplicar NEGRITO é",
  ["Ctrl + B.", "Ctrl + N.", "Ctrl + G.", "Ctrl + I.", "Ctrl + S."],
  1, "Word pt-BR: Ctrl+N negrito, Ctrl+I itálico, Ctrl+S sublinhado, Ctrl+B salvar.",
  "Word em português: N (negrito), I (itálico), S (sublinhado), B (salvar), O (novo), A (abrir).");

Q(I, "q12-inf-10", "Word – Atalhos (português)",
  "No Word em português, Ctrl + B executa a ação de",
  ["negrito.", "salvar.", "buscar.", "abrir.", "imprimir."],
  1, "Ctrl+B = Salvar (pt-BR).",
  "Word pt-BR: Ctrl+B salva; Ctrl+P imprime; Ctrl+L localiza.");

Q(I, "q12-inf-11", "Word – Atalhos (português)",
  "No Word em português, o atalho Ctrl + T",
  ["seleciona todo o texto.", "abre a tabela.", "centraliza o texto.", "torna o texto tachado.", "insere um título."],
  0, "Ctrl+T: selecionar tudo (pt-BR). Ctrl+E: centralizar.",
  "Ctrl+T: tudo; Ctrl+E: centralizar; Ctrl+J: justificar; Ctrl+G: alinhar à direita.");

Q(I, "q12-inf-12", "Word – Atalhos (português)",
  "No Word em português, para justificar um parágrafo usa-se",
  ["Ctrl + J.", "Ctrl + E.", "Ctrl + G.", "Ctrl + Q.", "Ctrl + D."],
  0, "Ctrl+J: justificar.",
  "Alinhamentos pt-BR: Q (esquerda), E (centro), G (direita), J (justificar).");

Q(I, "q12-inf-13", "Word",
  "No Word, a quebra de página manual é inserida com",
  ["Ctrl + Enter.", "Shift + Enter.", "Alt + Enter.", "Enter.", "Ctrl + Shift + P."],
  0, "Ctrl+Enter: quebra de página. Shift+Enter: quebra de linha.",
  "Ctrl+Enter: página; Shift+Enter: linha.");

Q(I, "q12-inf-14", "Word",
  "No Word, o recurso que permite registrar as alterações feitas por revisores para posterior aceitação ou rejeição é",
  ["Mala Direta.", "Controlar Alterações.", "Estilos.", "Proteger Documento.", "Hifenização."],
  1, "Guia Revisão → Controlar Alterações.",
  "Revisão: comentários, controlar alterações, aceitar/rejeitar.");

Q(I, "q12-inf-15", "Word",
  "O recurso do Word que gera vários documentos personalizados a partir de uma lista de destinatários é",
  ["Mala Direta.", "Sumário.", "Referência Cruzada.", "Macros.", "SmartArt."],
  0, "Mala Direta (guia Correspondências).",
  "Correspondências: Mala Direta, envelopes, etiquetas.");

Q(I, "q12-inf-16", "Excel – Funções",
  "No Excel, a fórmula =SOMA(A1:A4), com A1=2, A2=4, A3=6 e A4=8, resulta em",
  ["8.", "14.", "20.", "5.", "2."],
  2, "2+4+6+8 = 20.",
  "SOMA soma o intervalo.");

Q(I, "q12-inf-17", "Excel – Funções",
  "No Excel, com A1=2, A2=4, A3=6 e A4=8, a fórmula =MÉDIA(A1:A4) resulta em",
  ["4.", "5.", "6.", "20.", "8."],
  1, "20 / 4 = 5.",
  "MÉDIA: soma ÷ quantidade de números.");

Q(I, "q12-inf-18", "Excel – Funções",
  "No Excel, a fórmula =SOMA(A1;A4), com A1=2, A2=4, A3=6 e A4=8, resulta em",
  ["20.", "10.", "8.", "2.", "14."],
  1, "Ponto e vírgula = \"e\": soma só A1 e A4 (2+8=10). Dois-pontos = intervalo.",
  "; separa argumentos; : indica intervalo.");

Q(I, "q12-inf-19", "Excel – Funções",
  "No Excel, a função que conta quantas células de um intervalo atendem a um critério é",
  ["CONT.VALORES.", "CONT.SE.", "SOMASE.", "CONT.NÚM.", "PROCV."],
  1, "CONT.SE(intervalo; critério).",
  "CONT.SE conta com critério; SOMASE soma com critério; CONT.NÚM conta números; CONT.VALORES conta não vazias.");

Q(I, "q12-inf-20", "Excel – Funções",
  "Em =SE(B2>=7;\"Aprovado\";\"Reprovado\"), se B2 contém 6,5, o resultado é",
  ["Aprovado.", "Reprovado.", "VERDADEIRO.", "#VALOR!", "6,5."],
  1, "6,5 não é ≥ 7: retorna o valor_se_falso.",
  "SE(teste; valor_se_verdadeiro; valor_se_falso).");

Q(I, "q12-inf-21", "Excel – Funções",
  "No Excel, a função =MÁXIMO(C1:C5) retorna",
  ["a soma de C1 a C5.", "o maior valor do intervalo.", "a quantidade de células.", "o valor mais frequente.", "o menor valor."],
  1, "MÁXIMO: maior; MÍNIMO: menor; MAIOR(int;k): k-ésimo maior.",
  "MÁXIMO, MÍNIMO, MAIOR, MENOR.");

Q(I, "q12-inf-22", "Excel – Referências",
  "A fórmula =A1*$B$1, digitada em C1 e copiada para C2, passa a ser",
  ["=A2*$B$2", "=A2*$B$1", "=A1*$B$1", "=B2*$C$1", "=A2*B1"],
  1, "Referência relativa (A1) muda; absoluta ($B$1) não.",
  "$ fixa linha/coluna. $B$1: absoluta.");

Q(I, "q12-inf-23", "Excel – Referências",
  "A fórmula =$A1+B$1, em C2, copiada para D3, fica",
  ["=$A2+C$1", "=$A1+B$1", "=$A2+B$1", "=B2+C$1", "=$A3+C$2"],
  0, "Uma coluna e uma linha para baixo/direita: $A1 → $A2 (coluna fixa, linha muda); B$1 → C$1 (coluna muda, linha fixa).",
  "Referência mista: $ antes da letra fixa coluna; antes do número fixa linha.");

Q(I, "q12-inf-24", "Excel",
  "No Excel, o erro #DIV/0! indica",
  ["referência inválida.", "divisão por zero.", "nome de função errado.", "valor não disponível.", "texto em vez de número."],
  1, "#DIV/0!: divisão por zero. #REF!: referência inválida. #NOME?: nome errado. #N/D: não disponível. #VALOR!: tipo errado.",
  "Erros comuns do Excel.");

Q(I, "q12-inf-25", "Excel",
  "No Excel, a fórmula =CONCATENAR(\"TJ\";\"-\";\"SP\") resulta em",
  ["TJSP", "TJ-SP", "TJ - SP", "#VALOR!", "TJ;-;SP"],
  1, "Junta os textos na ordem: TJ-SP. (Equivale a =\"TJ\"&\"-\"&\"SP\".)",
  "CONCATENAR ou &: unem textos.");

Q(I, "q12-inf-26", "Excel",
  "No Excel, para inserir a data atual em uma célula por fórmula, usa-se",
  ["=AGORA()", "=HOJE()", "=DATA()", "=DIA()", "=ANO()"],
  1, "HOJE(): data atual. AGORA(): data e hora.",
  "HOJE() e AGORA().");

Q(I, "q12-inf-27", "Correio eletrônico",
  "Ao enviar um e-mail para vários destinatários, o campo que OCULTA os endereços dos demais é",
  ["Para.", "Cc.", "Cco.", "Assunto.", "Responder a todos."],
  2, "Cco (cópia oculta): ninguém vê quem está em Cco.",
  "Para / Cc (cópia visível) / Cco (cópia oculta).");

Q(I, "q12-inf-28", "Correio eletrônico",
  "Ao usar \"Encaminhar\" em uma mensagem com anexo, em regra,",
  ["o anexo é removido.", "o anexo é mantido e é preciso indicar novo destinatário.", "a mensagem vai ao remetente original.", "a mensagem é excluída.", "o anexo é compactado."],
  1, "Encaminhar mantém anexos; Responder normalmente não.",
  "Responder: sem anexos; Encaminhar: com anexos.");

Q(I, "q12-inf-29", "Correio eletrônico",
  "O protocolo usado para ENVIO de e-mails é",
  ["POP3.", "IMAP.", "SMTP.", "HTTP.", "FTP."],
  2, "SMTP envia; POP3 e IMAP recebem (IMAP sincroniza no servidor).",
  "SMTP: envio. POP3/IMAP: recebimento.");

Q(I, "q12-inf-30", "Correio eletrônico",
  "Comparado ao POP3, o protocolo IMAP",
  ["só funciona offline.", "mantém as mensagens no servidor, sincronizando entre dispositivos.", "serve para enviar e-mails.", "apaga sempre as mensagens do servidor.", "é usado para páginas web."],
  1, "IMAP sincroniza; POP3 tradicionalmente baixa e remove.",
  "IMAP: mensagens no servidor; POP3: baixa para o dispositivo.");

Q(I, "q12-inf-31", "Navegadores",
  "Nos navegadores Chrome e Edge, o atalho Ctrl + Shift + T",
  ["abre nova aba anônima.", "reabre a última aba fechada.", "abre o histórico.", "abre os downloads.", "fecha todas as abas."],
  1, "Ctrl+Shift+T reabre aba fechada. Ctrl+Shift+N: anônima (Chrome).",
  "Ctrl+T nova aba; Ctrl+W fecha; Ctrl+Shift+T reabre; Ctrl+H histórico; Ctrl+J downloads.");

Q(I, "q12-inf-32", "Navegadores",
  "No navegador, o atalho Ctrl + H abre",
  ["os favoritos.", "o histórico.", "os downloads.", "as configurações.", "a página inicial."],
  1, "Ctrl+H: histórico. Ctrl+J: downloads. Ctrl+D: adicionar favorito.",
  "Atalhos comuns de navegadores.");

Q(I, "q12-inf-33", "Navegadores",
  "Os cookies são",
  ["vírus que se espalham pela rede.", "pequenos arquivos que os sites armazenam no navegador com informações da navegação.", "programas antivírus.", "extensões do navegador.", "senhas criptografadas do sistema."],
  1, "Cookies guardam preferências e sessões.",
  "Cookies: dados salvos pelo site no navegador.");

Q(I, "q12-inf-34", "Internet",
  "O \"S\" do protocolo HTTPS indica que",
  ["o site é do governo.", "a comunicação é protegida por criptografia (TLS/SSL).", "o site é mais rápido.", "o site é gratuito.", "o site não usa cookies."],
  1, "HTTPS = HTTP + camada de segurança (TLS), indicada pelo cadeado.",
  "HTTPS: criptografia, porta padrão 443.");

Q(I, "q12-inf-35", "Internet",
  "O serviço que traduz nomes de domínio (como www.tjsp.jus.br) em endereços IP é o",
  ["DHCP.", "DNS.", "FTP.", "SMTP.", "VPN."],
  1, "DNS: nomes → IP. DHCP: atribui IP automaticamente.",
  "DNS resolve nomes; DHCP distribui IPs.");

Q(I, "q12-inf-36", "Internet",
  "Uma rede privada de uma organização, que usa as tecnologias da internet e é acessível apenas internamente, é a",
  ["extranet.", "intranet.", "internet.", "WAN pública.", "deep web."],
  1, "Intranet: interna. Extranet: parte da intranet liberada a parceiros externos.",
  "Intranet × extranet × internet.");

Q(I, "q12-inf-37", "Segurança da informação",
  "O golpe em que o criminoso envia mensagem se passando por instituição confiável para capturar senhas e dados é o",
  ["spam.", "phishing.", "worm.", "backup.", "firewall."],
  1, "Phishing = \"pescaria\" de dados com mensagem falsa.",
  "Phishing: engenharia social para roubar dados.");

Q(I, "q12-inf-38", "Segurança da informação",
  "O malware que sequestra os dados, criptografando-os, e exige pagamento para liberá-los é o",
  ["spyware.", "ransomware.", "adware.", "keylogger.", "cavalo de Troia."],
  1, "Ransom = resgate.",
  "Ransomware: criptografa e pede resgate.");

Q(I, "q12-inf-39", "Segurança da informação",
  "O programa malicioso que se propaga sozinho pela rede, explorando vulnerabilidades, sem precisar de um arquivo hospedeiro, é o",
  ["vírus.", "worm.", "spyware.", "trojan.", "rootkit."],
  1, "Worm se autorreplica pela rede; vírus precisa de hospedeiro e execução.",
  "Worm × vírus.");

Q(I, "q12-inf-40", "Segurança da informação",
  "O programa que registra as teclas digitadas pelo usuário para capturar senhas é o",
  ["keylogger.", "firewall.", "adware.", "antivírus.", "proxy."],
  0, "Keylogger: espião de teclado; screenlogger: captura tela.",
  "Spyware: keylogger, screenlogger.");

Q(I, "q12-inf-41", "Segurança da informação",
  "O firewall tem como principal função",
  ["remover vírus de arquivos.", "controlar o tráfego de rede, permitindo ou bloqueando conexões conforme regras.", "fazer backup.", "criptografar o disco.", "acelerar a internet."],
  1, "Firewall filtra conexões; não é antivírus.",
  "Firewall: filtro de tráfego.");

Q(I, "q12-inf-42", "Segurança da informação",
  "A autenticação em dois fatores (2FA) consiste em",
  ["usar duas senhas iguais.", "combinar dois tipos de verificação diferentes, como senha e código enviado ao celular.", "trocar a senha a cada dois dias.", "ter dois antivírus.", "usar dois navegadores."],
  1, "Algo que você sabe + algo que você tem/é.",
  "Fatores: conhecimento (senha), posse (celular/token), inerência (biometria).");

Q(I, "q12-inf-43", "Segurança da informação",
  "O princípio da segurança da informação que garante que a informação não foi alterada indevidamente é a",
  ["confidencialidade.", "integridade.", "disponibilidade.", "autenticidade.", "irretratabilidade."],
  1, "Integridade: sem alteração indevida. Confidencialidade: só autorizados acessam. Disponibilidade: acessível quando preciso.",
  "Tríade CID: confidencialidade, integridade, disponibilidade.");

Q(I, "q12-inf-44", "Backup",
  "O tipo de backup que copia apenas os arquivos alterados desde o último backup de QUALQUER tipo, marcando-os como copiados, é o",
  ["completo.", "incremental.", "diferencial.", "espelho.", "cópia simples."],
  1, "Incremental: desde o último backup (qualquer). Diferencial: desde o último COMPLETO.",
  "Backup completo, incremental e diferencial.");

Q(I, "q12-inf-45", "Backup",
  "Na restauração, qual combinação é necessária quando se usa backup completo semanal e DIFERENCIAL diário?",
  ["Apenas o último diferencial.", "O último completo e o último diferencial.", "O completo e todos os diferenciais.", "Apenas o completo.", "Todos os incrementais."],
  1, "Diferencial acumula desde o completo: basta o completo + o último diferencial. (Com incremental: completo + todos os incrementais.)",
  "Restauração: completo + último diferencial / completo + todos os incrementais.");

Q(I, "q12-inf-46", "Computação em nuvem",
  "Serviços como Google Drive, OneDrive e Dropbox são exemplos de",
  ["armazenamento em nuvem.", "sistemas operacionais.", "antivírus.", "navegadores.", "redes sociais."],
  0, "Armazenamento online sincronizado.",
  "Nuvem: dados em servidores remotos acessados pela internet.");

Q(I, "q12-inf-47", "Hardware",
  "A memória volátil, que perde o conteúdo quando o computador é desligado, é a",
  ["ROM.", "RAM.", "SSD.", "HD.", "pen drive."],
  1, "RAM é volátil; ROM, SSD e HD não.",
  "RAM: trabalho temporário; ROM: firmware.");

Q(I, "q12-inf-48", "Windows 10",
  "No Windows 10, Ctrl + Z, Ctrl + Y, Ctrl + C, Ctrl + X e Ctrl + V correspondem, respectivamente, a",
  ["desfazer, refazer, copiar, recortar e colar.", "refazer, desfazer, colar, copiar e recortar.", "desfazer, colar, copiar, recortar e refazer.", "salvar, abrir, copiar, colar e recortar.", "copiar, colar, desfazer, refazer e recortar."],
  0, "Atalhos universais de edição.",
  "Z desfaz; Y refaz; C copia; X recorta; V cola.");

Q(I, "q12-inf-49", "Windows 10",
  "Para selecionar vários arquivos NÃO adjacentes no Explorador, clica-se em cada um mantendo pressionada a tecla",
  ["Shift.", "Ctrl.", "Alt.", "Tab.", "Windows."],
  1, "Ctrl: seleção alternada; Shift: intervalo contínuo.",
  "Ctrl + clique: não adjacentes; Shift + clique: sequência.");

Q(I, "q12-inf-50", "Excel – Funções",
  "No Excel, a função PROCV é usada para",
  ["procurar um valor na primeira coluna de uma tabela e retornar um valor de outra coluna na mesma linha.", "somar valores com critério.", "contar células vazias.", "arredondar valores.", "converter texto em número."],
  0, "PROCV(valor; matriz; nº_coluna; [procurar_intervalo]).",
  "PROCV busca vertical; PROCH horizontal; PROCX (nova).");

// ===================== ATUALIDADES =====================
Q(T, "q12-atu-1", "Atualidades – Eleições 2026",
  "Nas eleições gerais brasileiras de 2026, além de Presidente, Governadores e Deputados, os eleitores escolheram",
  ["Prefeitos e Vereadores.", "dois terços do Senado, ou seja, duas vagas por Estado.", "um terço do Senado.", "juízes de paz.", "ministros do STF."],
  1, "O Senado renova alternadamente 1/3 e 2/3; em 2026 foram 2/3 (54 vagas, 2 por unidade federativa). Prefeitos e vereadores são eleitos em anos de eleição municipal.",
  "CF, art. 46, § 2º: A representação de cada Estado e do Distrito Federal será renovada de quatro em quatro anos, alternadamente, por um e dois terços.");

Q(T, "q12-atu-2", "Atualidades – Eleições 2026",
  "Segundo a Constituição, o voto é facultativo para",
  ["maiores de 60 anos.", "analfabetos, maiores de 70 anos e maiores de 16 e menores de 18 anos.", "servidores públicos.", "pessoas com deficiência.", "residentes no exterior."],
  1, "Facultativo: analfabetos, maiores de 70 e jovens de 16 a 17 anos.",
  "CF, art. 14, § 1º: O alistamento eleitoral e o voto são: I - obrigatórios para os maiores de dezoito anos; II - facultativos para: a) os analfabetos; b) os maiores de setenta anos; c) os maiores de dezesseis e menores de dezoito anos.");

Q(T, "q12-atu-3", "Atualidades – Imposto de Renda",
  "A partir de 2026, passou a valer no Brasil a isenção do Imposto de Renda para quem ganha até",
  ["R$ 2.824 por mês.", "R$ 5.000 por mês.", "R$ 7.500 por mês.", "R$ 10.000 por mês.", "R$ 3.036 por mês."],
  1, "A Lei 15.270/2025 isentou rendimentos de até R$ 5 mil mensais, com redução gradual até R$ 7.350, e criou tributação mínima para altas rendas.",
  "Isenção do IR até R$ 5.000/mês a partir de janeiro de 2026, com desconto parcial até R$ 7.350.");

Q(T, "q12-atu-4", "Atualidades – Meio ambiente",
  "A COP30, conferência do clima da ONU realizada em novembro de 2025, ocorreu em",
  ["Rio de Janeiro.", "Belém (PA).", "Manaus (AM).", "Brasília (DF).", "São Paulo (SP)."],
  1, "Belém sediou a COP30, a primeira na Amazônia.",
  "COP30: Belém, Pará, novembro de 2025.");

Q(T, "q12-atu-5", "Atualidades – Internacional",
  "As eleições de meio de mandato (midterms) dos Estados Unidos, em novembro de 2026, renovaram",
  ["a Presidência da República.", "toda a Câmara dos Representantes e cerca de um terço do Senado.", "somente os governadores.", "a Suprema Corte.", "apenas o Senado inteiro."],
  1, "Midterms: toda a Câmara (435 cadeiras) e cerca de 1/3 do Senado, além de vários governos estaduais.",
  "Eleições de meio de mandato nos EUA: Câmara inteira e 1/3 do Senado.");

Q(T, "q12-atu-6", "Atualidades – Meio ambiente",
  "O Acordo de Paris, principal tratado climático em vigor, tem como meta central",
  ["zerar o uso de petróleo até 2030.", "limitar o aquecimento global a bem menos de 2 °C, buscando 1,5 °C, em relação aos níveis pré-industriais.", "proibir carros a combustão.", "reflorestar toda a Amazônia.", "taxar todas as indústrias."],
  1, "Meta: bem abaixo de 2 °C, com esforços para 1,5 °C.",
  "Acordo de Paris (2015): limitar o aumento da temperatura média global a bem menos de 2 °C, com esforços para 1,5 °C.");

Q(T, "q12-atu-7", "Atualidades – Tecnologia",
  "A Lei Geral de Proteção de Dados (LGPD), relevante para o trabalho com processos e cadastros, é a",
  ["Lei 12.965/2014.", "Lei 13.709/2018.", "Lei 8.429/1992.", "Lei 13.146/2015.", "Lei 9.099/1995."],
  1, "LGPD = Lei 13.709/2018; o Marco Civil da Internet é a 12.965/2014.",
  "Lei 13.709/2018 (LGPD), fiscalizada pela ANPD.");

Q(T, "q12-atu-8", "Atualidades – Tecnologia",
  "O uso de inteligência artificial no Poder Judiciário brasileiro é regulamentado, no âmbito nacional, por resoluções do",
  ["Congresso Nacional.", "Conselho Nacional de Justiça (CNJ).", "Tribunal de Contas da União.", "Ministério da Justiça.", "STF, por súmula vinculante."],
  1, "O CNJ é quem regulamenta, por resoluções, o uso de inteligência artificial no Judiciário; a norma mais recente, de 2025, substituiu a de 2020.",
  "CNJ: órgão de controle administrativo do Judiciário, que edita resoluções sobre tecnologia e IA.");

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
