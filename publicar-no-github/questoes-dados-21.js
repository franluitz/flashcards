// =============================================================
// QUESTÕES INÉDITAS – LOTE 21: Língua Portuguesa – mais 10 de cada tema
// (pronomes, verbos, sentido figurado e interpretação de texto).
// Estilo VUNESP, textos e alternativas escritos para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

// ---------------- PRONOMES E COESÃO ----------------
Q(P, "q21-pr-1", "Pronomes – este × aquele na retomada",
  "Leia: “O juiz e o promotor discordaram: este defendia a condenação; aquele, a absolvição.”\nO pronome “este” refere-se a",
  ["o promotor.", "o juiz.", "o juiz e o promotor.", "o réu.", "a condenação."],
  0, "Quando se retomam dois termos já citados, “este” se refere ao mais próximo (o promotor) e “aquele” ao mais distante (o juiz).",
  "Este = o mais próximo. Aquele = o mais distante.");

Q(P, "q21-pr-2", "Pronomes – demonstrativos este e esse",
  "Assinale a alternativa em que o demonstrativo está empregado de acordo com a norma-padrão.",
  ["Meu conselho é este: leia a lei seca todos os dias.", "Nesse momento em que falo, a sessão está começando.", "Esta caneta aí na sua mão é minha.", "Nesse ano em que estamos, haverá concurso.", "Essa sala em que estou agora é muito fria."],
  0, "“Este” anuncia o que ainda vai ser dito (meu conselho é este:), indica o tempo presente (neste momento, neste ano) e o que está perto de quem fala (esta sala onde estou). “Esse” indica o que está perto de quem ouve (essa caneta aí na sua mão).",
  "Este: aqui, agora, o que vou dizer. Esse: aí, com você, o que já foi dito.");

Q(P, "q21-pr-3", "Pronomes – oblíquos o, a, lhe",
  "Assinale a alternativa em que a substituição do termo destacado pelo pronome está correta.",
  ["O juiz ouviu a testemunha. → O juiz ouviu-a.", "O servidor obedeceu ao chefe. → O servidor obedeceu-o.", "Vi o réu na sala. → Vi-lhe na sala.", "Conheço a advogada. → Conheço-lhe.", "Respondi ao e-mail. → Respondi-lhe."],
  0, "“O” e “a” substituem objeto direto (ouviu a testemunha → ouviu-a; vi o réu → vi-o; conheço a advogada → conheço-a). “Lhe” substitui objeto indireto de pessoa (obedeceu ao chefe → obedeceu-lhe). Para coisa, usa-se “a ele”: respondi a ele.",
  "Objeto direto → o, a. Objeto indireto (pessoa) → lhe.");

Q(P, "q21-pr-4", "Pronomes – lo, no",
  "Assinale a alternativa em que a substituição do termo destacado pelo pronome está correta.",
  ["Vamos analisar o caso. → Vamos analisá-lo.", "Vamos analisar o caso. → Vamos analisar-o.", "Fizemos o relatório. → Fizemos-o.", "Eles entregam o documento. → Eles entregam-o.", "Fiz o pedido. → Fiz-lo."],
  0, "Depois de verbo terminado em r, s ou z, essas letras caem e o pronome vira lo, la (analisar → analisá-lo; fizemos → fizemo-lo; fiz → fi-lo). Depois de som nasal (am, em, ão, õe), vira no, na: entregam-no.",
  "R, S, Z caem → lo/la. Som nasal → no/na.");

Q(P, "q21-pr-5", "Pronomes – relativo “cujo”",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O autor cuja petição foi indeferida recorreu.", "O autor cuja a petição foi indeferida recorreu.", "O autor que a petição foi indeferida recorreu.", "O servidor cujo o nome foi publicado tomou posse.", "A testemunha cuja depoimento foi gravado saiu."],
  0, "“Cujo” indica posse (a petição do autor), nunca é seguido de artigo e concorda com a coisa possuída: cuja petição, cujo nome, cujo depoimento.",
  "Cujo/cuja + coisa possuída, sem artigo.");

Q(P, "q21-pr-6", "Pronomes – onde × aonde",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Aonde você vai depois da audiência?", "Aonde fica o arquivo geral?", "A cidade aonde moro é tranquila.", "Não sei aonde está o processo.", "O servidor não encontrou o lugar aonde estava o malote."],
  0, "“Aonde” (a + onde) é usado com verbos de movimento que pedem “a”: ir aonde, chegar aonde. Com verbos de permanência (ficar, morar, estar), usa-se “onde”.",
  "Aonde = movimento (ir a). Onde = lugar fixo (estar em).");

Q(P, "q21-pr-7", "Pronomes de tratamento – concordância",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Vossa Excelência deve assinar o seu despacho hoje.", "Vossa Excelência deveis assinar o vosso despacho hoje.", "Vossa Excelência deve assinar o vosso despacho hoje.", "Vossa Excelência deveis assinar o seu despacho hoje.", "Vossa Senhoria estais convocado para a reunião."],
  0, "Apesar do “Vossa”, os pronomes de tratamento levam o verbo e os possessivos para a 3ª pessoa: Vossa Excelência deve… o seu despacho.",
  "Vossa Excelência + verbo na 3ª pessoa + seu/sua.");

Q(P, "q21-pr-8", "Pronomes de tratamento – Vossa × Sua",
  "Ao mencionar o desembargador em conversa com outro servidor, sem se dirigir diretamente ao magistrado, deve-se usar",
  ["Sua Excelência.", "Vossa Excelência.", "Vossa Senhoria.", "Vossa Magnificência.", "Vossa Eminência."],
  0, "“Vossa” é usado quando se fala com a autoridade; “Sua” quando se fala sobre ela. Magistrados recebem “Excelência”. “Magnificência” é para reitores e “Eminência” para cardeais.",
  "Vossa = falo com ele. Sua = falo dele.");

Q(P, "q21-pr-9", "Pronomes – retomada (coesão)",
  "Leia: “O tribunal lançou um aplicativo. Ele permite consultar processos e receber avisos pelo celular.”\nO pronome “Ele” retoma",
  ["um aplicativo.", "o tribunal.", "processos.", "o celular.", "avisos."],
  0, "Quem permite consultar processos e receber avisos pelo celular é o aplicativo. Pelo gênero, “Ele” poderia retomar “tribunal” ou “aplicativo”, e é o sentido que decide.",
  "Para achar o referente, teste o sentido, não só o gênero e o número.");

Q(P, "q21-pr-10", "Pronomes – eu × mim",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Não há nenhum desentendimento entre mim e ela.", "Esse assunto fica entre eu e você.", "Ele trouxe o documento para mim assinar.", "Ninguém viu ela na sala de audiências.", "Deixe eu explicar o procedimento."],
  0, "Depois de preposição, usa-se o oblíquo tônico: entre mim e ela, entre mim e você. Antes de infinitivo, quando o pronome é sujeito, usa-se “eu” (para eu assinar). Como objeto direto, usa-se o oblíquo átono: viu-a, deixe-me explicar.",
  "Preposição + mim. Para eu + infinitivo. Viu-a, deixe-me.");

// ---------------- VERBOS ----------------
Q(P, "q21-vb-1", "Verbos – ver e vir no futuro do subjuntivo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Quando eu vir o resultado, avisarei a todos.", "Quando eu ver o resultado, avisarei a todos.", "Se ele vir amanhã, assinará o termo.", "Se nós vermos o réu, chamaremos a escolta.", "Quando vocês verem o edital, confiram os prazos."],
  0, "No futuro do subjuntivo, “ver” fica: quando eu vir, nós virmos, eles virem. “Vir” fica: se ele vier, nós viermos, eles vierem.",
  "Ver → quando eu vir. Vir → quando eu vier.");

Q(P, "q21-vb-2", "Verbos – intervir",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O juiz interveio na discussão entre os advogados.", "O juiz interviu na discussão entre os advogados.", "Os promotores interviram no debate.", "Se o Ministério Público intervir, o prazo será maior.", "O defensor intervia sempre que necessário."],
  0, "“Intervir” se conjuga como “vir”: ele veio → ele interveio; eles vieram → intervieram; se ele vier → se ele intervier; ele vinha → intervinha.",
  "Intervir = inter + vir: interveio, intervier, intervinha.");

Q(P, "q21-vb-3", "Verbos – derivados de ter",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["A polícia deteve o suspeito na saída do fórum.", "A polícia deteu o suspeito na saída do fórum.", "Se o tribunal manter a decisão, o réu recorrerá.", "Os seguranças deteram o invasor.", "Caso o juiz reter o passaporte, o réu não viajará."],
  0, "Deter, manter, reter, conter e obter seguem “ter”: ele teve → deteve; eles tiveram → detiveram; se ele tiver → se mantiver, se retiver.",
  "Derivados de ter: deteve, mantiver, retiver, obtiveram.");

Q(P, "q21-vb-4", "Verbos – voz passiva analítica",
  "Leia: “O juiz proferiu a sentença no fim da tarde.”\nNa voz passiva, a frase fica:",
  ["A sentença foi proferida pelo juiz no fim da tarde.", "A sentença é proferida pelo juiz no fim da tarde.", "A sentença tinha sido proferida pelo juiz no fim da tarde.", "A sentença era proferida pelo juiz no fim da tarde.", "O juiz foi proferido pela sentença no fim da tarde."],
  0, "O objeto direto (a sentença) vira sujeito, o sujeito vira agente da passiva (pelo juiz), e o verbo “ser” assume o tempo do verbo original: proferiu (pretérito perfeito) → foi proferida.",
  "Na passiva, o verbo “ser” fica no mesmo tempo do verbo da ativa.");

Q(P, "q21-vb-5", "Verbos – voz passiva sintética",
  "Leia: “Analisaram-se os documentos antes da audiência.”\nA reescrita que mantém o sentido e a voz passiva é:",
  ["Os documentos foram analisados antes da audiência.", "Os documentos são analisados antes da audiência.", "Os documentos analisaram antes da audiência.", "Os documentos serão analisados antes da audiência.", "Os documentos tinham analisado antes da audiência."],
  0, "“Analisaram-se” está no pretérito perfeito, na passiva sintética (com “se”). Na passiva analítica: foram analisados. As outras mudam o tempo ou tiram a ideia de passiva.",
  "Analisaram-se = foram analisados (mesmo tempo).");

Q(P, "q21-vb-6", "Verbos – particípio",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O oficial tinha trazido o mandado assinado.", "O oficial tinha trago o mandado assinado.", "O servidor havia chego cedo ao fórum.", "A ata tinha sido escrevida durante a sessão.", "O relatório tinha sido fazido pelo assessor."],
  0, "Os particípios corretos são trazido, chegado, escrito e feito. “Trago” é presente do indicativo (eu trago), e “chego” também (eu chego). “Escrevido” e “fazido” não existem.",
  "Trazido, chegado, escrito, feito, dito, posto.");

Q(P, "q21-vb-7", "Verbos – imperativo",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["Leia o edital e confira seu nome na lista.", "Lê o edital e confira seu nome na lista.", "Leia o edital e confere teu nome na lista.", "Não faz isso, senhor, aguarde sua vez.", "Vem aqui e sente-se, por favor."],
  0, "Não se misturam tratamentos: com “você/senhor”, usa-se o imperativo de 3ª pessoa (leia, confira, não faça, venha, sente-se). Com “tu”, usa-se lê, confere, vem. O imperativo negativo vem do subjuntivo: não faça.",
  "Você: leia, confira, venha, não faça. Tu: lê, confere, vem, não faças.");

Q(P, "q21-vb-8", "Verbos – pretérito mais-que-perfeito",
  "Leia: “Quando o juiz chegou, a sessão já começara.”\nSem alteração de sentido, “começara” pode ser substituído por",
  ["tinha começado.", "começou.", "começaria.", "começava.", "começasse."],
  0, "“Começara” é o pretérito mais-que-perfeito simples: um fato passado anterior a outro fato passado (a sessão começou antes da chegada do juiz). A forma composta é “tinha (ou havia) começado”.",
  "Mais-que-perfeito: fizera = tinha feito.");

Q(P, "q21-vb-9", "Verbos – modo subjuntivo",
  "Leia: “Talvez o desembargador decida o recurso ainda hoje.”\nA forma verbal “decida” expressa",
  ["possibilidade.", "certeza.", "ordem.", "fato passado.", "hábito."],
  0, "O subjuntivo expressa hipótese, dúvida, desejo, possibilidade. Junto de “talvez”, indica que a decisão é apenas possível. O indicativo é o modo da certeza (ele decide, decidiu).",
  "Indicativo = certeza. Subjuntivo = hipótese. Imperativo = ordem.");

Q(P, "q21-vb-10", "Verbos – reaver e precaver",
  "Assinale a alternativa em conformidade com a norma-padrão.",
  ["O autor reouve os bens apreendidos.", "O autor reaveu os bens apreendidos.", "Eu me precavenho contra fraudes.", "Espero que ele reaveja o dinheiro.", "Os herdeiros reaveram a casa da família."],
  0, "“Reaver” segue “haver” só nas formas em que aparece o “v”: reouve (houve), reouveram (houveram). Não existem “reavejo” nem “reaveja”. “Precaver” é defectivo e não tem a 1ª pessoa do presente (“precavenho” não existe): usa-se “eu me previno” ou “eu me acautelo”.",
  "Reaver: reouve, reouveram. Precaver: não existe “precavenho”.");

// ---------------- SENTIDO PRÓPRIO E FIGURADO ----------------
Q(P, "q21-fg-1", "Sentido figurado – metáfora",
  "Leia: “Naquela manhã de segunda-feira, o fórum era um formigueiro.”\nNa frase, há",
  ["metáfora.", "metonímia.", "eufemismo.", "ironia.", "pleonasmo."],
  0, "A metáfora é uma comparação sem conectivo: o fórum é chamado de formigueiro pela quantidade de gente em movimento. Com “como” (era como um formigueiro), seria uma comparação.",
  "Metáfora = comparação sem “como”.");

Q(P, "q21-fg-2", "Sentido figurado – eufemismo",
  "Leia: “Segundo a sentença, a testemunha faltou com a verdade.”\nA expressão “faltou com a verdade” é um exemplo de",
  ["eufemismo.", "hipérbole.", "metonímia.", "antítese.", "catacrese."],
  0, "Eufemismo é suavizar uma ideia desagradável: em vez de dizer que a testemunha mentiu, diz-se que “faltou com a verdade”. Outros exemplos: “partiu” (morreu), “pessoa de idade” (idosa).",
  "Eufemismo = suavizar.");

Q(P, "q21-fg-3", "Sentido figurado – ironia",
  "Leia: “Que pontualidade admirável! O advogado chegou apenas duas horas atrasado.”\nNa frase, há",
  ["ironia.", "eufemismo.", "metáfora.", "comparação.", "personificação."],
  0, "Na ironia, diz-se o contrário do que se pensa, para criticar ou zombar: elogiar a “pontualidade” de quem chegou duas horas atrasado.",
  "Ironia = dizer o contrário do que se pensa.");

Q(P, "q21-fg-4", "Sentido figurado – personificação",
  "Leia: “Esquecido na estante, o processo esperava, paciente, por um despacho.”\nNa frase, há",
  ["personificação.", "hipérbole.", "metonímia.", "eufemismo.", "pleonasmo."],
  0, "Personificação (ou prosopopeia) é atribuir ações ou sentimentos humanos a seres inanimados: o processo “esperava, paciente”.",
  "Personificação = coisa agindo ou sentindo como gente.");

Q(P, "q21-fg-5", "Sentido figurado – comparação",
  "Leia: “O depoimento da perita foi claro como água.”\nNa frase, há",
  ["comparação.", "metáfora.", "metonímia.", "ironia.", "eufemismo."],
  0, "A comparação aproxima dois elementos com um conectivo (como, tal qual, feito, assim como). Sem o “como” (“o depoimento foi água cristalina”), haveria metáfora.",
  "Comparação = com conectivo (como, tal qual).");

Q(P, "q21-fg-6", "Sentido figurado – antítese",
  "Leia: “Naquele corredor do fórum, alegria e tristeza dividiam os mesmos bancos.”\nNa frase, há",
  ["antítese.", "eufemismo.", "metonímia.", "hipérbole.", "catacrese."],
  0, "Antítese é a aproximação de palavras de sentidos opostos: alegria × tristeza. Ela realça o contraste entre as pessoas que esperam no corredor.",
  "Antítese = opostos lado a lado.");

Q(P, "q21-fg-7", "Sentido figurado – catacrese",
  "Leia: “O pé da mesa do cartório quebrou durante a mudança.”\nA expressão “pé da mesa” é um exemplo de",
  ["catacrese.", "ironia.", "eufemismo.", "antítese.", "hipérbole."],
  0, "Catacrese é uma metáfora tão usada que já virou o nome comum da coisa, por falta de outro termo: pé da mesa, braço da cadeira, céu da boca, dente de alho.",
  "Catacrese = metáfora que virou nome comum.");

Q(P, "q21-fg-8", "Sentido próprio e figurado – “pesado”",
  "Assinale a alternativa em que a palavra “pesado” está em sentido figurado.",
  ["O clima na reunião ficou pesado depois da discussão.", "A caixa de processos era pesada demais para uma pessoa.", "O cofre pesado foi removido com um guincho.", "O malote pesado chegou pelo correio.", "O servidor carregou um fardo pesado de papéis."],
  0, "Em “clima pesado”, a palavra significa tenso, desagradável: sentido figurado. Nas outras, “pesado” indica peso físico: sentido próprio, literal.",
  "Sentido próprio = literal. Sentido figurado = ampliado, por semelhança.");

Q(P, "q21-fg-9", "Sentido figurado – expressão “abrir mão”",
  "Leia: “Depois do acordo, o autor abriu mão do recurso.”\nNo contexto, a expressão “abriu mão” significa",
  ["renunciou.", "interpôs.", "assinou.", "recebeu.", "adiou."],
  0, "“Abrir mão de algo” é desistir, renunciar. A expressão tem sentido figurado: ninguém abre as mãos fisicamente.",
  "Abrir mão = renunciar.");

Q(P, "q21-fg-10", "Sentido figurado – sinestesia",
  "Leia: “Do fundo da sala, ouviu-se um grito amargo.”\nNa expressão “grito amargo”, há",
  ["sinestesia.", "pleonasmo.", "eufemismo.", "catacrese.", "ironia."],
  0, "Sinestesia é a mistura de sensações de sentidos diferentes: o grito (audição) é descrito como amargo (paladar).",
  "Sinestesia = mistura de sentidos (voz doce, cor quente).");

// ---------------- INTERPRETAÇÃO DE TEXTO ----------------
const T1 = "Leia o texto.\n“A digitalização dos processos reduziu o uso de papel nos tribunais, mas trouxe novos desafios. Servidores precisaram aprender sistemas, e pessoas sem acesso à internet passaram a depender dos balcões de atendimento. A tecnologia, portanto, não elimina a necessidade de atenção às pessoas: apenas muda a forma como ela deve ser oferecida.”\n\n";
Q(P, "q21-it-1", "Interpretação de texto – ideia central",
  T1 + "A ideia central do texto é que",
  ["a digitalização exige que o atendimento às pessoas seja repensado, e não abandonado.", "a digitalização resolveu todos os problemas dos tribunais.", "o uso de papel deveria voltar a ser a regra nos tribunais.", "os servidores resistem ao uso de novas tecnologias.", "as pessoas sem internet perderam o acesso à Justiça."],
  0, "O texto reconhece os ganhos da digitalização, aponta novos desafios e conclui (“portanto”) que a atenção às pessoas continua necessária, só que de outra forma. As outras alternativas exageram ou contradizem o texto.",
  "A conclusão do texto costuma vir depois de “portanto”, “assim” ou “dessa forma”.");

Q(P, "q21-it-2", "Interpretação de texto – informação implícita",
  T1 + "De acordo com o texto, pessoas sem acesso à internet",
  ["continuam precisando de atendimento presencial.", "não podem mais ajuizar ações.", "foram dispensadas de acompanhar seus processos.", "recebem os processos em papel em casa.", "devem contratar um advogado obrigatoriamente."],
  0, "O texto diz que essas pessoas “passaram a depender dos balcões de atendimento”, ou seja, do atendimento presencial. Nada é dito sobre perda do direito de ação ou obrigação de contratar advogado.",
  "Responda com o que o texto diz ou permite concluir, e não com sua opinião.");

const T2 = "Leia o texto.\n“Ler a lei seca parece cansativo, e muitos candidatos preferem resumos. O problema é que a banca costuma trocar uma única palavra do artigo – ‘poderá’ por ‘deverá’, por exemplo – e quem só leu resumos não percebe a diferença. Resumos ajudam a revisar; não substituem o texto legal.”\n\n";
Q(P, "q21-it-3", "Interpretação de texto – tese",
  T2 + "A tese defendida pelo autor é a de que",
  ["a leitura do texto da lei é indispensável, e os resumos são apenas complemento.", "resumos são inúteis e devem ser abandonados.", "a banca não cobra a letra da lei.", "ler a lei seca é cansativo e, por isso, desnecessário.", "os candidatos devem decorar apenas os verbos dos artigos."],
  0, "O autor admite que resumos ajudam (“ajudam a revisar”), mas afirma que não substituem a lei. Dizer que são inúteis contraria o próprio texto.",
  "Cuidado com alternativas radicais (inúteis, nunca, sempre).");

Q(P, "q21-it-4", "Interpretação de texto – função do exemplo",
  T2 + "O trecho entre travessões tem a função de",
  ["ilustrar como a troca de uma só palavra muda o sentido do artigo.", "contradizer a ideia apresentada no início do texto.", "apresentar a opinião de um especialista.", "enumerar todas as pegadinhas da banca.", "explicar por que a lei seca é cansativa."],
  0, "A troca de “poderá” (faculdade) por “deverá” (obrigação) é um exemplo concreto da afirmação de que a banca troca uma única palavra do artigo.",
  "“Por exemplo” sinaliza ilustração de uma ideia já dita.");

Q(P, "q21-it-5", "Interpretação de texto – ponto de vista",
  T2 + "Sobre os resumos, o autor considera que são",
  ["úteis para revisar, mas insuficientes sozinhos.", "a melhor forma de estudar para a prova.", "prejudiciais em qualquer situação.", "mais completos que a própria lei.", "desnecessários para quem já leu a lei uma vez."],
  0, "A última frase resume a posição do autor: resumos “ajudam a revisar” (são úteis), mas “não substituem o texto legal” (não bastam sozinhos).",
  "O ponto de vista costuma estar na frase final, que fecha o raciocínio.");

const T3 = "Leia o texto.\n“Em um ano, o número de ações recebidas pela comarca cresceu 20%. Ainda assim, o prazo médio de julgamento caiu de 14 para 11 meses, graças à criação de um núcleo de conciliação que resolveu parte dos conflitos antes da sentença.”\n\n";
Q(P, "q21-it-6", "Interpretação de texto – compreensão",
  T3 + "Conclui-se do texto que",
  ["o aumento da demanda não impediu a redução do prazo médio de julgamento.", "o prazo médio de julgamento aumentou junto com o número de ações.", "o núcleo de conciliação atrasou os julgamentos.", "o número de ações recebidas caiu 20%.", "todos os conflitos passaram a ser resolvidos por acordo."],
  0, "Mesmo com 20% mais ações, o prazo caiu de 14 para 11 meses. O núcleo resolveu “parte dos conflitos”, e não todos.",
  "Atenção a palavras como “parte”, “alguns”, “todos”: elas mudam o sentido.");

Q(P, "q21-it-7", "Interpretação de texto – relação entre ideias",
  T3 + "A expressão “Ainda assim” introduz uma informação que",
  ["contrasta com o que seria esperado diante do aumento de ações.", "explica a causa do aumento de ações.", "conclui que o aumento foi positivo.", "repete a informação da frase anterior.", "indica a finalidade do núcleo de conciliação."],
  0, "Com mais ações, o esperado seria um prazo maior. “Ainda assim” (= mesmo assim, apesar disso) anuncia o contrário: o prazo caiu. É uma relação de concessão/oposição.",
  "Ainda assim = mesmo assim = apesar disso.");

Q(P, "q21-it-8", "Interpretação de texto – finalidade",
  "Leia o texto.\n“Fica o servidor abaixo identificado convocado a comparecer à Seção de Recursos Humanos no dia 10 de março, às 14 horas, munido de documento de identidade, para assinatura do termo de posse.”\n\nO texto tem como finalidade principal",
  ["convocar o servidor a comparecer em data e local determinados.", "narrar a posse de um servidor.", "descrever a Seção de Recursos Humanos.", "defender uma opinião sobre a posse.", "relatar uma reclamação do servidor."],
  0, "É um texto de comunicação oficial, com linguagem que orienta uma ação (“fica convocado a comparecer”), indica data, hora, local e o que levar.",
  "Pergunte: para que o texto foi escrito? Narrar, descrever, defender ou orientar?");

const T4 = "Leia o texto.\n“Dona Lurdes chegou ao balcão segurando uma pasta amarela com as duas mãos. – Moço, eu só quero saber se o meu processo ainda existe. O servidor sorriu, digitou o número e virou a tela para ela: existia, e andava.”\n\n";
Q(P, "q21-it-9", "Interpretação de texto – inferência",
  T4 + "A fala de Dona Lurdes permite inferir que ela",
  ["temia que seu processo tivesse sido esquecido ou perdido.", "queria desistir do processo.", "não sabia o número do processo.", "estava irritada com o servidor.", "pretendia trocar de advogado."],
  0, "Perguntar se o processo “ainda existe” revela o medo de que ele tivesse sumido ou parado. Nada indica irritação, desistência ou troca de advogado, e o servidor digitou o número, o que sugere que ela o tinha.",
  "Inferir é concluir o que o texto sugere, sem inventar o que ele não diz.");

Q(P, "q21-it-10", "Interpretação de texto – desfecho",
  T4 + "No final do texto, a expressão “existia, e andava” indica que",
  ["o processo estava em tramitação, o que respondia positivamente à dúvida.", "o processo tinha sido arquivado.", "o servidor não encontrou o processo.", "Dona Lurdes saiu andando sem resposta.", "o processo havia sido extinto."],
  0, "“Existia” responde à pergunta de Dona Lurdes; “andava” (em sentido figurado) mostra que o processo estava em movimento, tramitando. O desfecho é positivo.",
  "Processo que “anda” = processo em tramitação.");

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
