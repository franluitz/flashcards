// =============================================================
// PORTUGUÊS POR TEMA – LOTE 6 (estilo VUNESP)
// Temas do material de Português do TJ-SP: coesão, semântica,
// classes de palavras, verbos, vozes, “se”, concordância, regência,
// crase e pontuação. Cartões inéditos, escritos para o app.
// =============================================================
(function () {
const q = (t, id, ref, af, c, lei, exp) => ({ id, d: "Língua Portuguesa", t, ref, af, c, lei, exp });
const CO = "Coesão textual", IT = "Interpretação de texto", SA = "Sinônimos e antônimos",
      CL = "Classes de palavras", PR = "Pronomes", CP = "Colocação pronominal",
      MT = "Modos e tempos verbais", VZ = "Vozes verbais e funções do “se”",
      PP = "Preposição", CJ = "Conjunção", CC = "Concordância verbal e nominal",
      RG = "Regência verbal e nominal", CR = "Crase", PO = "Pontuação";

CARTOES.push(

// ---------------- COESÃO ----------------
q(CO, "pt6-co1", "Anáfora", "Em “O escrevente revisou o processo e o devolveu ao cartório”, o pronome “o” retoma “o processo”, num caso de anáfora.", true, "Anáfora: o termo coesivo retoma algo já dito.", "Correto: retoma um termo anterior."),
q(CO, "pt6-co2", "Catáfora", "Em “O juiz exigiu apenas isto: pontualidade”, o pronome “isto” antecipa uma informação, num caso de catáfora.", true, "Catáfora: o termo coesivo anuncia algo que ainda vai aparecer.", "Correto: “isto” aponta para a frente."),
q(CO, "pt6-co3", "Este × esse no texto", "Para retomar algo que acabou de ser dito no texto, o uso padrão é “este”, e para anunciar o que ainda será dito, “esse”.", false, "Esse/isso = retoma o que já foi dito. Este/isto = anuncia o que vem.", "É o contrário: “esse” retoma, “este” anuncia."),
q(CO, "pt6-co4", "Este e aquele em enumeração", "Em “Pedro e Ana foram aprovados; este em 1º lugar, aquele em 5º”, “este” refere-se a Ana e “aquele” a Pedro.", true, "Em dois termos citados, “este” = o mais próximo (último); “aquele” = o mais distante (primeiro).", "Correto."),
q(CO, "pt6-co5", "Elipse", "Em “Os réus chegaram cedo. Sentaram-se no fundo da sala”, há elipse do sujeito na segunda oração.", true, "Elipse: omissão de termo facilmente recuperável pelo contexto.", "Correto: o sujeito “os réus” está oculto."),
q(CO, "pt6-co6", "Verbo vicário", "Em “Ninguém estudou tanto quanto ela fez”, o verbo “fazer” substitui “estudar”, funcionando como verbo vicário.", true, "Verbos vicários (fazer, ser) substituem outro verbo já usado.", "Correto."),
q(CO, "pt6-co7", "Nominalização", "Em “O tribunal reformou a sentença. A reforma surpreendeu as partes”, o substantivo “reforma” retoma a ação do verbo anterior.", true, "Nominalização: um nome retoma o processo expresso por um verbo.", "Correto."),
q(CO, "pt6-co8", "Hiperônimo como retomada", "Em “Comprei rosas e cravos. As flores enfeitaram a sala”, “flores” retoma os termos anteriores por meio de um hiperônimo.", true, "Hiperônimo = termo geral (flor); hipônimo = termo específico (rosa).", "Correto."),
q(CO, "pt6-co9", "Coesão sequencial", "Conjunções como “portanto”, “entretanto” e “porque” são recursos de coesão sequencial, pois ligam partes do texto e indicam a relação entre elas.", true, "Coesão sequencial: conectivos que fazem o texto progredir.", "Correto."),
q(CO, "pt6-co10", "Advérbio dêitico", "Em “Moro em Campinas há dez anos; lá conheci meus melhores amigos”, “lá” é um advérbio que retoma “Campinas”.", true, "Advérbios de lugar (aqui, aí, lá, onde) também fazem referência.", "Correto."),

// ---------------- INTERPRETAÇÃO / SEMÂNTICA ----------------
q(IT, "pt6-it1", "Inferência", "Inferir é concluir algo que não está escrito literalmente, mas que pode ser deduzido com segurança a partir do texto.", true, "Inferência: conclusão autorizada pelo texto, sem extrapolar.", "Correto."),
q(IT, "pt6-it2", "Extrapolação", "Em questões de interpretação, a alternativa que acrescenta opiniões ou dados que o texto não permite concluir costuma ser a correta.", false, "Extrapolar = ir além do texto. É uma das armadilhas mais comuns.", "Essa alternativa costuma estar ERRADA."),
q(IT, "pt6-it3", "Dedução × indução", "No raciocínio dedutivo, parte-se de uma regra geral para chegar a um caso particular; no indutivo, parte-se de casos particulares para uma generalização.", true, "Dedução: geral → particular. Indução: particular → geral.", "Correto."),
q(SA, "pt6-sa1", "Denotação", "Em “O coração do atleta parou por alguns segundos”, a palavra “coração” está em sentido denotativo.", true, "Denotação = sentido literal, de dicionário.", "Correto: é o órgão mesmo."),
q(SA, "pt6-sa2", "Conotação", "Em “Ela é o coração da equipe”, a palavra “coração” está em sentido denotativo.", false, "Conotação = sentido figurado, que depende do contexto.", "Está em sentido CONOTATIVO (centro, essência)."),
q(SA, "pt6-sa3", "Homônimos", "“Cela” (cômodo da prisão) e “sela” (arreio do cavalo) são homônimos homófonos: mesma pronúncia, grafias e sentidos diferentes.", true, "Homófonos: mesmo som, grafia diferente (cela/sela, concerto/conserto).", "Correto."),
q(SA, "pt6-sa4", "Parônimos", "“Eminente” (ilustre) e “iminente” (prestes a acontecer) são parônimos.", true, "Parônimos: palavras parecidas na escrita e na pronúncia, com sentidos diferentes.", "Correto."),
q(SA, "pt6-sa5", "Polissemia", "Polissemia é a propriedade de uma mesma palavra ter vários sentidos, como “ponto” em “ponto de ônibus” e “ponto final”.", true, "Polissemia: uma palavra, vários sentidos relacionados.", "Correto."),
q(SA, "pt6-sa6", "Ratificar × retificar", "“Retificar” significa confirmar, e “ratificar” significa corrigir.", false, "Ratificar = confirmar. Retificar = corrigir (reta).", "Está invertido."),
q(SA, "pt6-sa7", "Hiponímia", "“Mamífero” é hipônimo de “cão”.", false, "Hipônimo é o termo mais específico: “cão” é hipônimo de “mamífero”.", "“Mamífero” é HIPERÔNIMO de “cão”."),

// ---------------- CLASSES DE PALAVRAS ----------------
q(CL, "pt6-cl1", "Um: artigo ou numeral", "Em “Comprei um livro, e não dois”, a palavra “um” é numeral.", true, "Quando há ideia de quantidade exata (em oposição a dois, três), “um” é numeral.", "Correto."),
q(CL, "pt6-cl2", "Os milhares", "O padrão é dizer “as milhares de pessoas”, concordando com “pessoas”.", false, "“Milhar” e “milhão” são masculinos: “os milhares de pessoas”.", "O correto é “OS milhares”."),
q(CL, "pt6-cl3", "Gênero do substantivo", "“A alface”, “o telefonema” e “o champanha” estão de acordo com a norma-padrão.", true, "Alface é feminino; telefonema, champanha e grama (peso) são masculinos.", "Correto."),
q(CL, "pt6-cl4", "Mudança de sentido pelo gênero", "“O cabeça” e “a cabeça” têm o mesmo sentido; muda apenas o gênero.", false, "O cabeça = líder; a cabeça = parte do corpo. O gênero muda o sentido.", "O sentido muda."),
q(CL, "pt6-cl5", "Plural de compostos", "O plural de “guarda-chuva” é “guarda-chuvas”, e o de “couve-flor” é “couves-flores”.", true, "Verbo + substantivo: só o substantivo varia. Substantivo + substantivo: os dois variam.", "Correto."),
q(CL, "pt6-cl6", "Adjetivo de cor composto", "O plural de “camisa azul-marinho” é “camisas azuis-marinhos”.", false, "“Azul-marinho” e “azul-celeste” são invariáveis.", "O correto é “camisas azul-marinho”."),
q(CL, "pt6-cl7", "Locução adjetiva", "Em “anel de ouro”, a expressão “de ouro” é uma locução adjetiva, pois caracteriza o substantivo.", true, "Locução adjetiva caracteriza substantivo; locução adverbial modifica verbo, adjetivo ou advérbio.", "Correto."),
q(CL, "pt6-cl8", "Meio (advérbio)", "Na frase “A porta estava meia aberta”, a concordância está correta.", false, "“Meio” como advérbio (= um pouco) é invariável: meio aberta.", "O correto é “meio aberta”."),
q(CL, "pt6-cl9", "Bastante", "Em “Havia bastantes provas nos autos”, “bastantes” está correto, pois funciona como adjetivo (= muitas).", true, "Bastante junto de substantivo varia; junto de verbo/adjetivo, não varia.", "Correto."),
q(CL, "pt6-cl10", "Palavras denotativas", "Palavras como “até”, “inclusive”, “só” e “eis” são palavras denotativas, sem classificação entre as dez classes gramaticais.", true, "Palavras denotativas indicam inclusão, exclusão, designação, realce etc.", "Correto."),

// ---------------- PRONOMES ----------------
q(PR, "pt6-pr1", "Cujo", "A frase “O autor cujo o livro li é paulista” está de acordo com a norma-padrão.", false, "“Cujo” não admite artigo depois dele.", "O correto é “cujo livro”."),
q(PR, "pt6-pr2", "Onde", "Em “A reunião onde discutimos o orçamento foi longa”, o uso de “onde” é adequado à norma-padrão.", false, "“Onde” só se usa para lugar físico. Para outros casos: “em que”, “na qual”.", "Prefira “em que” ou “na qual”."),
q(PR, "pt6-pr3", "Pronome de tratamento", "Ao falar diretamente com um juiz, usa-se “Vossa Excelência”; ao falar sobre ele com outra pessoa, usa-se “Sua Excelência”.", true, "Vossa = com quem se fala. Sua = de quem se fala.", "Correto."),
q(PR, "pt6-pr4", "Concordância com pronome de tratamento", "A frase “Vossa Excelência deveis assinar o despacho” está correta.", false, "Pronomes de tratamento levam o verbo para a 3ª pessoa.", "O correto é “Vossa Excelência deve assinar”."),

// ---------------- COLOCAÇÃO ----------------
q(CP, "pt6-cp1", "Palavra negativa", "Na frase “Não entregaram-me os autos”, a colocação pronominal está correta.", false, "Palavras negativas atraem o pronome: próclise.", "O correto é “Não me entregaram os autos”."),
q(CP, "pt6-cp2", "Início de frase", "Pela norma-padrão, não se inicia frase com pronome oblíquo átono: “Me disseram que…” deve ser “Disseram-me que…”.", true, "Início de período: ênclise.", "Correto."),
q(CP, "pt6-cp3", "Mesóclise", "Com verbo no futuro do presente, sem palavra atrativa, usa-se a mesóclise: “Entregar-lhe-ei o ofício amanhã”.", true, "Mesóclise só com futuro do presente ou do pretérito, sem fator de próclise.", "Correto."),
q(CP, "pt6-cp4", "Ênclise com futuro", "A forma “Entregarei-lhe o ofício” é aceita pela norma-padrão.", false, "Nunca há ênclise com futuro do presente ou do pretérito.", "Use mesóclise ou próclise."),
q(CP, "pt6-cp5", "Ênclise com particípio", "A forma “Tinha entregado-lhe o ofício” está correta.", false, "Não se usa pronome depois de particípio.", "O correto é “Tinha-lhe entregado” ou “Tinha entregado a ele”."),

// ---------------- VERBOS ----------------
q(MT, "pt6-mt1", "Particípio abundante", "Com os auxiliares “ter” e “haver”, usa-se em regra o particípio regular: “O juiz tinha aceitado o pedido”.", true, "Ter/haver + particípio regular (-ado/-ido). Ser/estar + irregular.", "Correto."),
q(MT, "pt6-mt2", "Particípio irregular", "Na voz passiva, usa-se em regra o particípio irregular: “O pedido foi aceito”.", true, "Ser/estar + particípio irregular (aceito, entregue, preso).", "Correto."),
q(MT, "pt6-mt3", "Haver impessoal", "A frase “Haviam muitas pessoas na audiência” está correta.", false, "“Haver” no sentido de existir é impessoal: fica no singular.", "O correto é “Havia muitas pessoas”."),
q(MT, "pt6-mt4", "Fazer impessoal", "A frase “Fazem dois anos que ele trabalha no fórum” está de acordo com a norma-padrão.", false, "“Fazer” indicando tempo decorrido é impessoal.", "O correto é “Faz dois anos”."),
q(MT, "pt6-mt5", "Locução com haver", "Na frase “Deve haver soluções para o caso”, o verbo “dever” fica no singular porque o verbo principal é impessoal.", true, "O auxiliar acompanha a impessoalidade de haver/fazer.", "Correto."),
q(MT, "pt6-mt6", "Verbo defectivo", "Os verbos “abolir” e “falir” não são conjugados em todas as pessoas: não se diz “eu abulo” nem “eu falo” (de falir).", true, "Verbos defectivos têm conjugação incompleta.", "Correto."),

// ---------------- VOZES E “SE” ----------------
q(VZ, "pt6-vz1", "Se apassivador", "Na frase “Vendem-se imóveis”, o “se” é pronome apassivador e o verbo concorda com “imóveis”.", true, "Verbo transitivo direto + se = voz passiva sintética; o verbo concorda com o sujeito.", "Correto."),
q(VZ, "pt6-vz2", "Índice de indeterminação", "A frase “Precisam-se de funcionários” está correta.", false, "Com verbo que exige preposição (precisar DE), o “se” indetermina o sujeito e o verbo fica no singular.", "O correto é “Precisa-se de funcionários”."),
q(VZ, "pt6-vz3", "Passiva analítica", "Ao passar “O juiz assinou a sentença” para a voz passiva, obtém-se “A sentença foi assinada pelo juiz”.", true, "Passiva analítica: ser + particípio; o objeto vira sujeito.", "Correto."),
q(VZ, "pt6-vz4", "Correspondência de tempo", "Na transposição para a passiva, o tempo do verbo “ser” deve corresponder ao da ativa: “assinava” → “era assinada”.", true, "Mantém-se o tempo e o modo do verbo original.", "Correto."),

// ---------------- PREPOSIÇÃO E CONJUNÇÃO ----------------
q(PP, "pt6-pp1", "Ao encontro de × de encontro a", "“A decisão veio de encontro aos nossos interesses” significa que a decisão nos favoreceu.", false, "Ao encontro de = a favor. De encontro a = contra.", "Significa que a decisão foi CONTRA os interesses."),
q(PP, "pt6-pp2", "Em vez de × ao invés de", "“Ao invés de” só deve ser usado quando há oposição: “Ao invés de subir, desceu”.", true, "Ao invés de = ao contrário de. Em vez de = no lugar de (serve para tudo).", "Correto."),
q(CJ, "pt6-cj1", "Pois explicativo × conclusivo", "Em “Estudou muito; passará, pois, no concurso”, o “pois” entre vírgulas, depois do verbo, tem valor conclusivo.", true, "Pois deslocado (entre vírgulas, após o verbo) = conclusivo. Pois antes do verbo = explicativo.", "Correto."),
q(CJ, "pt6-cj2", "E com valor adversativo", "Em “Estudou o ano inteiro e não foi aprovado”, o “e” tem valor de “mas”.", true, "O “e” pode ter sentido adversativo, conforme o contexto.", "Correto."),
q(CJ, "pt6-cj3", "Embora", "“Embora” introduz oração com ideia de causa.", false, "Embora, ainda que, mesmo que = concessão.", "É CONCESSIVA."),

// ---------------- CONCORDÂNCIA ----------------
q(CC, "pt6-cc1", "Mais de um", "Com a expressão “mais de um”, o verbo fica em regra no singular: “Mais de um candidato faltou”.", true, "“Mais de um” → singular (plural só com reciprocidade ou repetição).", "Correto."),
q(CC, "pt6-cc2", "Porcentagem", "Em “30% dos servidores aderiram à greve”, o verbo pode concordar com o termo que acompanha a porcentagem.", true, "Com porcentagem seguida de especificador, o verbo concorda com o número ou com o especificador.", "Correto."),
q(CC, "pt6-cc3", "Quem", "Na frase “Fui eu quem resolveu o problema”, a concordância está correta.", true, "Com “quem”, o verbo fica na 3ª pessoa do singular ou concorda com o antecedente (“quem resolvi”).", "Correto: as duas formas são aceitas."),
q(CC, "pt6-cc4", "Que", "Na frase “Fomos nós que resolveu o problema”, a concordância está correta.", false, "Com o relativo “que”, o verbo concorda com o antecedente.", "O correto é “nós que resolvemos”."),
q(CC, "pt6-cc5", "Anexo", "A frase “Seguem anexo as cópias” está de acordo com a norma-padrão.", false, "“Anexo” é adjetivo e concorda com o substantivo. “Em anexo” é invariável.", "O correto é “Seguem anexas as cópias” ou “Seguem em anexo as cópias”."),
q(CC, "pt6-cc6", "É proibido entrada", "“É proibido entrada” e “É proibida a entrada” estão ambas corretas.", true, "Sem determinante, a expressão fica invariável; com artigo, concorda.", "Correto."),
q(CC, "pt6-cc7", "Quite", "Na frase “Os candidatos estão quite com a Justiça Eleitoral”, a concordância está correta.", false, "“Quite” concorda com o substantivo: quites.", "O correto é “estão quites”."),
q(CC, "pt6-cc8", "Só × sós", "Em “Elas ficaram sós na sala”, “sós” está correto porque significa “sozinhas”.", true, "Só = sozinho (varia). Só = somente (não varia). “A sós” é invariável.", "Correto."),
q(CC, "pt6-cc9", "Verbo ser", "Na frase “Tudo são flores”, o verbo “ser” pode concordar com o predicativo no plural.", true, "Com sujeito tudo, isto, aquilo, o “ser” costuma concordar com o predicativo.", "Correto."),

// ---------------- REGÊNCIA ----------------
q(RG, "pt6-rg1", "Assistir (ver)", "Na frase “Assisti o julgamento pela televisão”, a regência está de acordo com a norma-padrão.", false, "Assistir (= ver) pede a preposição “a”.", "O correto é “Assisti ao julgamento”."),
q(RG, "pt6-rg2", "Aspirar (desejar)", "Em “Ele aspira ao cargo de escrevente”, a regência está correta.", true, "Aspirar = desejar → aspirar a. Aspirar = inspirar → transitivo direto.", "Correto."),
q(RG, "pt6-rg3", "Preferir", "A frase “Prefiro estudar do que trabalhar” está de acordo com a norma-padrão.", false, "Preferir algo A algo; não se usa “do que” nem “mais”.", "O correto é “Prefiro estudar a trabalhar”."),
q(RG, "pt6-rg4", "Obedecer", "Em “Todos devem obedecer o regimento”, a regência está correta.", false, "Obedecer e desobedecer pedem a preposição “a”.", "O correto é “obedecer ao regimento”."),
q(RG, "pt6-rg5", "Implicar (acarretar)", "Em “A decisão implicou em mudanças”, a regência segue a norma-padrão.", false, "Implicar (= acarretar) é transitivo direto.", "O correto é “implicou mudanças”."),
q(RG, "pt6-rg6", "Pagar e perdoar", "Com pessoa, “pagar” e “perdoar” pedem a preposição “a”: “Paguei ao funcionário”, “Perdoou ao amigo”.", true, "Coisa = objeto direto; pessoa = objeto indireto.", "Correto."),
q(RG, "pt6-rg7", "Lembrar-se", "A frase “Lembrei-me o prazo” está correta.", false, "Pronominal (lembrar-se) pede “de”. Sem pronome: “Lembrei o prazo”.", "O correto é “Lembrei-me do prazo”."),

// ---------------- CRASE ----------------
q(CR, "pt6-cr1", "Antes de verbo", "Na frase “Começou à chover”, o uso do acento grave está correto.", false, "Não há crase antes de verbo.", "O correto é “Começou a chover”."),
q(CR, "pt6-cr2", "Antes de masculino", "Em “Fez um pedido à juiz”, o acento grave está correto.", false, "Não há crase antes de palavra masculina (salvo “à moda de” subentendida).", "O correto é “ao juiz”."),
q(CR, "pt6-cr3", "Possessivo feminino", "Antes de pronome possessivo feminino singular, a crase é facultativa: “Entreguei o ofício a/à sua secretária”.", true, "Possessivo feminino singular: crase facultativa.", "Correto."),
q(CR, "pt6-cr4", "Até a", "Em “Caminhou até à praça”, a crase é facultativa.", true, "Depois de “até”, o acento é facultativo.", "Correto."),
q(CR, "pt6-cr5", "Macete da troca", "Para testar a crase, troca-se a palavra feminina por uma masculina: se aparecer “ao”, há crase. Ex.: “Fui à reunião” → “Fui ao encontro”.", true, "Troca por masculino: “ao” confirma a crase.", "Correto."),
q(CR, "pt6-cr6", "Horas", "Na frase “A audiência começa às 14h”, o acento grave está correto.", true, "Indicação de horas exatas: crase.", "Correto."),

// ---------------- PONTUAÇÃO ----------------
q(PO, "pt6-po1", "Sujeito e verbo", "A frase “Os candidatos aprovados no concurso, tomarão posse em março” está corretamente pontuada.", false, "Não se separa o sujeito do verbo com vírgula, mesmo que o sujeito seja longo.", "A vírgula é ERRO."),
q(PO, "pt6-po2", "Vocativo", "Em “Senhor juiz, peço a palavra”, a vírgula isola o vocativo.", true, "Vocativo é sempre isolado por vírgula.", "Correto."),
q(PO, "pt6-po3", "Aposto explicativo", "Em “São Paulo, a maior cidade do país, sedia o TJ-SP”, as vírgulas isolam um aposto explicativo.", true, "Aposto explicativo fica entre vírgulas.", "Correto.")
);
})();
