// =============================================================
// QUESTÕES INÉDITAS – LOTE 24: casos no estilo da prova atual (VUNESP)
// Direito Processual Civil e Direito Constitucional
// A 1ª alternativa da lista é a CERTA (S_CASO, em questoes-dados-23.js,
// distribui o gabarito entre A e E).
// =============================================================
(function () {
const C = "Direito Processual Civil", K = "Direito Constitucional";
const A = n => "CPC, " + n, F = n => "CF/88, " + n;
let S = window.S_CASO("q24-cpc-");

// ===================== PROCESSO CIVIL =====================
S(C, A("arts. 98 e 99"),
"Yara, pessoa natural, pediu gratuidade da justiça na petição inicial e declarou não ter recursos. É assistida por advogado particular. O réu afirmou que a contratação de advogado, por si só, impediria o benefício e que caberia a Yara provar, desde logo, a sua pobreza. À luz do Código de Processo Civil, o réu está",
["errado nos dois pontos, pois o advogado particular não impede o benefício e a alegação da pessoa natural presume-se verdadeira.",
 "errado apenas quanto ao advogado, pois a insuficiência de recursos deve ser provada por documentos juntados com a petição inicial.",
 "errado apenas quanto à prova, pois a assistência por advogado particular, por si só, impede a concessão da gratuidade da justiça.",
 "certo nos dois pontos, pois o benefício se destina a quem é assistido pela Defensoria Pública do Estado.",
 "certo quanto à prova, salvo se Yara for pessoa jurídica, hipótese em que a alegação se presume verdadeira."],
"Pessoa NATURAL: presunção de veracidade. Pessoa JURÍDICA: precisa comprovar. Advogado particular NÃO impede.",
"Art. 99, § 3º Presume-se verdadeira a alegação de insuficiência deduzida exclusivamente por pessoa natural. § 4º A assistência do requerente por advogado particular não impede a concessão de gratuidade da justiça.");

S(C, A("arts. 144 e 145"),
"O juiz Zeno recebeu dois processos: em um, a autora é instituição de ensino em que ele dá aulas, contratado como professor; no outro, o réu é seu credor. De acordo com o Código de Processo Civil, Zeno está",
["impedido no primeiro processo e é suspeito no segundo.",
 "impedido nos dois processos, em razão do vínculo.",
 "suspeito no primeiro processo e impedido no segundo.",
 "suspeito nos dois processos, em razão do vínculo.",
 "impedido no primeiro processo e livre para atuar no segundo."],
"Instituição de ensino com relação de emprego ou de prestação de serviços = IMPEDIMENTO (144, VII). Parte CREDORA ou DEVEDORA do juiz = SUSPEIÇÃO (145, III).",
"Art. 144. Há impedimento do juiz (...): VII - em que figure como parte instituição de ensino com a qual tenha relação de emprego ou decorrente de contrato de prestação de serviços. Art. 145. Há suspeição do juiz: III - quando qualquer das partes for sua credora ou devedora (...).");

S(C, A("art. 146"),
"Dona Alzira descobriu que o juiz da sua causa é amigo íntimo do réu. O advogado dela pretende alegar o fato, mas não sabe até quando nem como. De acordo com o Código de Processo Civil, a suspeição deverá ser alegada no prazo de",
["15 dias, a contar do conhecimento do fato, em petição específica dirigida ao juiz do processo.",
 "15 dias, a contar da citação do réu, em petição específica dirigida ao presidente do tribunal.",
 "5 dias, a contar do conhecimento do fato, em petição específica dirigida ao juiz do processo.",
 "15 dias, a contar do conhecimento do fato, por meio de agravo de instrumento ao tribunal.",
 "10 dias, a contar do conhecimento do fato, em preliminar da primeira manifestação nos autos."],
"15 dias do CONHECIMENTO do fato, em petição específica dirigida ao PRÓPRIO JUIZ. Se ele não reconhecer, manda autuar em apartado, apresenta razões em 15 dias e remete ao tribunal.",
"Art. 146. No prazo de 15 (quinze) dias, a contar do conhecimento do fato, a parte alegará o impedimento ou a suspeição, em petição específica dirigida ao juiz do processo, na qual indicará o fundamento da recusa (...).");

S(C, A("arts. 212, 213 e 216"),
"Em um processo eletrônico, o último dia do prazo caiu numa sexta-feira. O advogado enviou a petição às 23h40, pelo horário vigente no juízo. A parte contrária alegou intempestividade, porque os atos processuais devem ser praticados das 6 às 20 horas. A alegação",
["não procede, pois o ato eletrônico pode ser praticado até as 24 horas do último dia do prazo.",
 "não procede, pois o ato eletrônico pode ser praticado até as 24 horas do dia útil seguinte.",
 "procede, pois a regra das 6 às 20 horas vale para os atos físicos e para os eletrônicos.",
 "procede, pois o peticionamento eletrônico se encerra com o fechamento do expediente do fórum.",
 "não procede, desde que haja autorização judicial para a prática do ato fora do horário."],
"6 às 20 h = atos presenciais (art. 212). ELETRÔNICO = até as 24 h do último dia, no horário do juízo perante o qual o ato deve ser praticado (art. 213).",
"Art. 213. A prática eletrônica de ato processual pode ocorrer em qualquer horário até as 24 (vinte e quatro) horas do último dia do prazo. Parágrafo único. O horário vigente no juízo perante o qual o ato deve ser praticado será considerado para fins de atendimento do prazo.");

S(C, A("arts. 219 e 224"),
"A decisão foi DISPONIBILIZADA no Diário da Justiça eletrônico na quinta-feira, dia 5. Não há feriados no período. O prazo para a parte se manifestar é de 5 dias. Conforme o Código de Processo Civil, o prazo começa a ser contado no dia",
["9, segunda-feira, e termina no dia 13, sexta-feira.",
 "6, sexta-feira, e termina no dia 12, quinta-feira.",
 "9, segunda-feira, e termina no dia 16, segunda-feira.",
 "5, quinta-feira, e termina no dia 11, quarta-feira.",
 "7, sábado, e termina no dia 11, quarta-feira."],
"Disponibilização na quinta (5) = PUBLICAÇÃO no primeiro dia útil seguinte, sexta (6). A contagem começa no primeiro dia útil que seguir à publicação: segunda (9). Contam-se só dias úteis: 9, 10, 11, 12 e 13.",
"Art. 224, § 2º Considera-se como data de publicação o primeiro dia útil seguinte ao da disponibilização da informação no Diário da Justiça eletrônico. § 3º A contagem do prazo terá início no primeiro dia útil que seguir ao da publicação. Art. 219. Na contagem de prazo em dias (...) computar-se-ão somente os dias úteis.");

S(C, A("arts. 220 e 313"),
"No dia 10 de janeiro, um advogado compareceu ao fórum e estranhou o balcão aberto, pois acreditava que o cartório estivesse em recesso. O escrevente deverá esclarecer que, entre 20 de dezembro e 20 de janeiro, inclusive,",
["suspende-se o curso dos prazos e não se realizam audiências, mas os auxiliares da Justiça exercem suas atribuições, ressalvadas férias individuais e feriados.",
 "interrompe-se o curso dos prazos e não se realizam audiências, permanecendo em atividade somente os juízes e os servidores designados para o plantão judiciário.",
 "suspende-se o curso dos prazos, mas as audiências e as sessões de julgamento já designadas realizam-se normalmente, com a presença dos servidores.",
 "suspende-se o curso dos prazos apenas para os advogados privados, continuando a correr para o Ministério Público e para a Fazenda Pública.",
 "interrompe-se o curso dos prazos, que recomeçam a contar por inteiro no primeiro dia útil seguinte ao término do período de recesso."],
"Prazos SUSPENSOS (voltam de onde pararam), sem audiências nem sessões. Mas juízes, MP, Defensoria e auxiliares da Justiça trabalham.",
"Art. 220. Suspende-se o curso do prazo processual nos dias compreendidos entre 20 de dezembro e 20 de janeiro, inclusive. § 1º Ressalvadas as férias individuais e os feriados instituídos por lei, os juízes, os membros do Ministério Público, da Defensoria Pública e da Advocacia Pública e os auxiliares da Justiça exercerão suas atribuições durante o período previsto no caput. § 2º Durante a suspensão do prazo, não se realizarão audiências nem sessões de julgamento.");

S(C, A("arts. 221, 223 e 313"),
"Durante o prazo de 15 dias para se manifestar sobre a contestação (réplica), foi noticiada nos autos a morte de Bernardo, autor da ação, cujo direito é transmissível aos herdeiros. Já haviam corrido 6 dias do prazo. Regularizada a sucessão, é correto afirmar que o prazo para a manifestação",
["terá sido suspenso, sendo restituídos os 9 dias que faltavam para a sua complementação.",
 "terá sido interrompido, sendo restituídos integralmente os 15 dias aos sucessores.",
 "terá continuado a correr, cabendo aos herdeiros alegar justa causa para falar nos autos.",
 "terá sido suspenso, sendo restituídos integralmente os 15 dias aos sucessores.",
 "terá sido prorrogado, sendo acrescidos 15 dias aos 9 que faltavam para o término."],
"Morte da parte SUSPENDE o processo (art. 313, I), e o prazo volta só pelo tempo que FALTAVA (art. 221): 15 - 6 = 9. Atenção: se fosse prazo de RECURSO, valeria a regra especial do art. 1.004 (o prazo é restituído e corre novamente depois da intimação).",
"Art. 221. Suspende-se o curso do prazo por obstáculo criado em detrimento da parte ou ocorrendo qualquer das hipóteses do art. 313, devendo o prazo ser restituído por tempo igual ao que faltava para sua complementação.");

S(C, A("art. 1.004"),
"Durante o prazo para apelar da sentença que lhe foi desfavorável, a autora Carmem perdeu o advogado, vítima de um acidente fatal. Ela não havia constituído outro procurador. De acordo com a regra específica do Código de Processo Civil sobre recursos, o prazo",
["será restituído em proveito de Carmem, contra quem começará a correr novamente depois da intimação.",
 "será suspenso em proveito de Carmem, contra quem voltará a correr pelo tempo que faltava.",
 "será prorrogado por mais 15 dias, independentemente de intimação ou de requerimento.",
 "será restituído em proveito de Carmem, contra quem começará a correr novamente na data do falecimento.",
 "não se altera, pois cabe à parte vigiar o andamento do processo e constituir novo advogado."],
"A prova de 2025 cobrou esta regra. No prazo de RECURSO: morte da parte ou do ADVOGADO, ou força maior, RESTITUI o prazo, que corre NOVAMENTE depois da INTIMAÇÃO. Não confunda com \"suspende\" ou \"interrompe\".",
"Art. 1.004. Se, durante o prazo para a interposição do recurso, sobrevier o falecimento da parte ou de seu advogado ou ocorrer motivo de força maior que suspenda o curso do processo, será tal prazo restituído em proveito da parte, do herdeiro ou do sucessor, contra quem começará a correr novamente depois da intimação.");

S(C, A("arts. 229 e 183"),
"Em processo ELETRÔNICO, são réus o Município de Flor Azul e a empresa Delta Ltda., com procuradores de escritórios distintos. O escrevente precisa certificar os prazos para manifestação. É correto afirmar que terá prazo em dobro",
["apenas o Município, pois o benefício dos litisconsortes com procuradores diferentes não se aplica a autos eletrônicos.",
 "apenas a empresa, pois o benefício da Fazenda Pública não se aplica quando houver litisconsórcio com particular.",
 "tanto o Município quanto a empresa, pois são litisconsortes com procuradores vinculados a escritórios de advocacia distintos.",
 "nenhum dos dois, pois os prazos em dobro foram extintos nos processos que tramitam em autos eletrônicos.",
 "apenas o Município, desde que comprove, em cada caso, a necessidade do prazo maior para se manifestar."],
"Litisconsortes com procuradores de escritórios distintos: dobro, EXCETO em autos ELETRÔNICOS (229, § 2º). Fazenda Pública: dobro sempre, salvo prazo próprio expresso (183).",
"Art. 229, § 2º Não se aplica o disposto no caput aos processos em autos eletrônicos. Art. 183. A União, os Estados, o Distrito Federal, os Municípios e suas respectivas autarquias e fundações de direito público gozarão de prazo em dobro para todas as suas manifestações processuais, cuja contagem terá início a partir da intimação pessoal.");

S(C, A("arts. 228 e 230"),
"Na segunda-feira, às 14 h, a escrevente Débora recebeu petição que deveria juntar aos autos e, no mesmo dia, tomou ciência da ordem do juiz para expedir um mandado. De acordo com o Código de Processo Civil, os prazos que Débora tem para remeter os autos conclusos e para executar os atos processuais são, correta e respectivamente, de",
["1 dia e 5 dias.", "5 dias e 1 dia.", "24 horas e 48 horas.", "2 dias e 10 dias.", "5 dias e 15 dias."],
"Serventuário: CONCLUSÃO em 1 dia; EXECUÇÃO dos atos em 5 dias. As Normas da Corregedoria repetem os mesmos números (art. 97).",
"Art. 228. Incumbirá ao serventuário remeter os autos conclusos no prazo de 1 (um) dia e executar os atos processuais no prazo de 5 (cinco) dias, contado da data em que: I - houver concluído o ato processual anterior, se lhe foi imposto pela lei; II - tiver ciência da ordem, quando determinada pelo juiz.");

S(C, A("arts. 244 e 245"),
"O oficial de justiça foi citar Edson e encontrou-o no velório da esposa, falecida na véspera. No mesmo dia, foi citar Fábia e a encontrou assistindo a um culto religioso. Não havia risco de perecimento do direito em nenhum dos casos. O oficial",
["não deveria citar nenhum dos dois naquele momento.",
 "poderia citar os dois, desde que certificasse o ocorrido.",
 "poderia citar Edson, mas não Fábia, enquanto durasse o culto.",
 "poderia citar Fábia, mas não Edson, nos 7 dias seguintes à morte.",
 "não deveria citar Edson nos 15 dias seguintes à morte da esposa."],
"Salvo para evitar perecimento do direito, não se cita: quem PARTICIPA de culto; cônjuge, companheiro ou parente do MORTO no dia e nos 7 dias seguintes; NOIVOS nos 3 primeiros dias após o casamento; DOENTE em estado grave.",
"Art. 244. Não se fará a citação, salvo para evitar o perecimento do direito: I - de quem estiver participando de ato de culto religioso; II - de cônjuge, de companheiro ou de qualquer parente do morto, consanguíneo ou afim, em linha reta ou na linha colateral em segundo grau, no dia do falecimento e nos 7 (sete) dias seguintes; III - de noivos, nos 3 (três) primeiros dias seguintes ao casamento; IV - de doente, enquanto grave o seu estado.");

S(C, A("arts. 246 e 247"),
"A empresa Gama S.A. recebeu, por meio eletrônico, a citação para uma ação. Passados três dias úteis, não confirmou o recebimento nem justificou a omissão. Mais tarde, foi citada pelo correio. De acordo com o Código de Processo Civil, Gama S.A. deverá, na primeira oportunidade de falar nos autos,",
["apresentar justa causa para a falta de confirmação, sob pena de multa de até 5% do valor da causa.",
 "apresentar justa causa para a falta de confirmação, sob pena de multa de até 10% do valor da causa.",
 "apresentar justa causa para a falta de confirmação, sob pena de serem presumidos verdadeiros os fatos.",
 "apresentar a contestação, pois o prazo teve início no terceiro dia útil após o envio eletrônico.",
 "arguir a nulidade da citação eletrônica, que só é admitida para empresas públicas e entes públicos."],
"Citação PREFERENCIALMENTE eletrônica. Sem confirmação em 3 dias úteis: correio, oficial, escrivão (se comparecer) ou edital. Sem justa causa: ato atentatório à dignidade da justiça, multa de até CINCO por cento do valor da causa.",
"Art. 246, § 1º-B. Na primeira oportunidade de falar nos autos, o réu citado nas formas previstas nos incisos I, II, III e IV do § 1º-A deste artigo deverá apresentar justa causa para a ausência de confirmação do recebimento da citação enviada eletronicamente. § 1º-C. Considera-se ato atentatório à dignidade da justiça, passível de multa de até 5% (cinco por cento) do valor da causa (...).");

S(C, A("arts. 252 a 254"),
"O oficial de justiça procurou Hugo por duas vezes em seu domicílio, sem o encontrar, e suspeitou de ocultação. Intimou então a vizinha de que voltaria no dia útil imediato, na hora que designou. No retorno, Hugo não estava, e a citação foi feita com hora certa. Depois disso, o escrivão ou chefe de secretaria deverá",
["enviar a Hugo carta, telegrama ou correspondência eletrônica, no prazo de 10 dias, contado da juntada do mandado aos autos.",
 "enviar a Hugo carta, telegrama ou correspondência eletrônica, no prazo de 5 dias, contado da juntada do mandado aos autos.",
 "publicar edital com a notícia da citação, no prazo de 10 dias, contado da juntada do mandado aos autos do processo.",
 "remeter os autos à conclusão para nomeação de curador especial, independentemente de comunicação a Hugo.",
 "certificar a nulidade do ato, pois a citação com hora certa exige três tentativas prévias e a intimação de um familiar."],
"DUAS vezes + suspeita de ocultação; intima qualquer pessoa da família ou, em sua falta, VIZINHO; volta no DIA ÚTIL IMEDIATO. Depois, carta em 10 dias da juntada do mandado.",
"Art. 252. Quando, por 2 (duas) vezes, o oficial de justiça houver procurado o citando em seu domicílio ou residência sem o encontrar, deverá, havendo suspeita de ocultação, intimar qualquer pessoa da família ou, em sua falta, qualquer vizinho (...). Art. 254. Feita a citação com hora certa, o escrivão ou chefe de secretaria enviará ao réu (...), no prazo de 10 (dez) dias, contado da data da juntada do mandado aos autos, carta, telegrama ou correspondência eletrônica, dando-lhe de tudo ciência.");

S(C, A("arts. 300, 303 e 304"),
"Com urgência contemporânea à propositura da ação, Íris requereu apenas tutela antecipada antecedente para realizar uma cirurgia. A medida foi concedida e o plano de saúde não interpôs recurso. Dois anos e meio depois da ciência da decisão que extinguiu o processo, o plano ajuizou ação para rever a tutela estabilizada. A ação do plano",
["não deveria ser admitida, pois o direito de rever a tutela estabilizada se extingue após 2 anos da ciência da decisão que extinguiu o processo.",
 "deveria ser admitida, pois o direito de rever a tutela estabilizada se extingue somente após 5 anos da ciência da decisão que extinguiu o processo.",
 "não deveria ser admitida, pois a decisão que concede a tutela antecipada antecedente faz coisa julgada se não houver recurso.",
 "deveria ser admitida, pois a tutela provisória de urgência pode ser revista a qualquer tempo, por ter natureza precária.",
 "não deveria ser admitida, pois o direito de rever a tutela estabilizada se extingue após 1 ano da ciência da decisão extintiva."],
"Sem recurso, a tutela antecipada antecedente torna-se ESTÁVEL. Não faz coisa julgada, mas só pode ser revista em até 2 ANOS da ciência da decisão que extinguiu o processo.",
"Art. 304. A tutela antecipada, concedida nos termos do art. 303, torna-se estável se da decisão que a conceder não for interposto o respectivo recurso. (...) § 5º O direito de rever, reformar ou invalidar a tutela antecipada, previsto no § 2º deste artigo, extingue-se após 2 (dois) anos, contados da ciência da decisão que extinguiu o processo, nos termos do § 1º.");

S(C, A("art. 311"),
"Jair propôs ação com base apenas em documentos e em tese firmada em súmula vinculante, sem alegar nenhum perigo de dano. Pediu a tutela provisória liminarmente. O juiz, à luz do Código de Processo Civil,",
["pode conceder a tutela da evidência liminarmente, pois ela dispensa a demonstração de perigo de dano.",
 "não pode conceder a tutela da evidência, pois ela depende da demonstração de perigo de dano.",
 "pode conceder a tutela da evidência, mas somente depois de decorrido o prazo da contestação do réu.",
 "pode conceder a tutela de urgência de natureza cautelar, por se tratar de prova documental.",
 "não pode conceder tutela provisória, reservada aos casos de abuso do direito de defesa."],
"EVIDÊNCIA dispensa perigo de dano ou risco ao resultado útil. Liminar cabe em duas hipóteses: prova documental + tese em repetitivo ou SÚMULA VINCULANTE (II) e pedido reipersecutório com contrato de depósito (III).",
"Art. 311. A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, quando: (...) II - as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante. (...) Parágrafo único. Nas hipóteses dos incisos II e III, o juiz poderá decidir liminarmente.");

S(C, A("arts. 321, 330 e 331"),
"Ao examinar a petição inicial de Lúcia, o juiz notou a falta do valor da causa. Sem dar nenhuma oportunidade de correção, indeferiu a petição. Lúcia apelou. Com base no Código de Processo Civil, é correto afirmar que o juiz",
["errou, pois deveria ter mandado emendar em 15 dias, e, interposta a apelação, pode retratar-se em 5 dias.",
 "errou, pois deveria ter mandado emendar em 10 dias, e, interposta a apelação, pode retratar-se em 5 dias.",
 "errou, pois deveria ter mandado emendar em 15 dias, mas, interposta a apelação, já não pode retratar-se.",
 "acertou, pois a falta de requisito essencial autoriza o indeferimento imediato da petição inicial.",
 "errou, pois deveria ter mandado emendar em 5 dias, e, interposta a apelação, pode retratar-se em 15 dias."],
"EMENDA: 15 dias, com indicação precisa do que corrigir. Apelação contra o indeferimento: juízo de RETRATAÇÃO em 5 dias.",
"Art. 321. O juiz, ao verificar que a petição inicial não preenche os requisitos dos arts. 319 e 320 (...) determinará que o autor, no prazo de 15 (quinze) dias, a emende ou a complete, indicando com precisão o que deve ser corrigido ou completado. Art. 331. Indeferida a petição inicial, o autor poderá apelar, facultado ao juiz, no prazo de 5 (cinco) dias, retratar-se.");

S(C, A("art. 334"),
"Na petição inicial, Moacir declarou não ter interesse na audiência de conciliação. O réu nada disse sobre o assunto. Designada a audiência, Moacir não compareceu e não se justificou, convencido de que sua manifestação bastava. A ausência de Moacir",
["é ato atentatório à dignidade da justiça, com multa de até 2% da vantagem econômica pretendida ou do valor da causa.",
 "é ato atentatório à dignidade da justiça, com multa de até 5% da vantagem econômica pretendida ou do valor da causa.",
 "não gera consequência, pois o desinteresse manifestado por uma das partes basta para dispensar a audiência.",
 "acarreta a extinção do processo sem resolução do mérito, por abandono da causa pelo autor da demanda.",
 "acarreta a presunção de veracidade dos fatos que vierem a ser alegados pelo réu na sua contestação."],
"A audiência só NÃO se realiza se AMBAS as partes manifestarem desinteresse, expressamente (ou se não couber autocomposição). Falta injustificada: multa de até 2%, revertida para a União ou o Estado.",
"Art. 334, § 4º A audiência não será realizada: I - se ambas as partes manifestarem, expressamente, desinteresse na composição consensual; II - quando não se admitir a autocomposição. (...) § 8º O não comparecimento injustificado do autor ou do réu à audiência de conciliação é considerado ato atentatório à dignidade da justiça e será sancionado com multa de até dois por cento da vantagem econômica pretendida ou do valor da causa, revertida em favor da União ou do Estado.");

S(C, A("arts. 336, 337 e 343"),
"Citada em ação de cobrança, Neide quer alegar incompetência absoluta e relativa do juízo e, ainda, formular pedido próprio contra o autor, conexo com a ação principal. De acordo com o Código de Processo Civil, Neide deverá",
["alegar as duas incompetências como preliminar da contestação e propor reconvenção na mesma peça.",
 "alegar a incompetência absoluta em preliminar e a relativa em exceção, propondo reconvenção em apartado.",
 "alegar as duas incompetências em exceção apartada e propor reconvenção na contestação.",
 "alegar as duas incompetências como preliminar da contestação e ajuizar ação autônoma, vedada a reconvenção.",
 "alegar somente a incompetência relativa, pois a absoluta deve ser declarada de ofício pelo juiz."],
"No CPC atual acabou a exceção de incompetência: ABSOLUTA e RELATIVA vão em PRELIMINAR. A reconvenção é proposta NA CONTESTAÇÃO (e pode ser feita mesmo sem contestar).",
"Art. 337. Incumbe ao réu, antes de discutir o mérito, alegar: (...) II - incompetência absoluta e relativa. Art. 343. Na contestação, é lícito ao réu propor reconvenção para manifestar pretensão própria, conexa com a ação principal ou com o fundamento da defesa.");

S(C, A("arts. 344 a 346"),
"Dois réus foram citados na mesma ação. Osmar contestou e negou o fato comum a ambos; Pilar não contestou e não tem advogado nos autos. Já na fase de instrução, Pilar constituiu advogado e quis participar. É correto afirmar que",
["a revelia não produz contra Pilar o efeito de presunção de veracidade, e ela pode intervir em qualquer fase, no estado em que o processo se encontrar.",
 "a revelia produz contra Pilar o efeito de presunção de veracidade, e ela pode intervir em qualquer fase, com a reabertura do seu prazo de contestação.",
 "a revelia não produz contra Pilar o efeito de presunção de veracidade, mas ela somente pode intervir até a decisão de saneamento do processo.",
 "a revelia produz contra Pilar o efeito de presunção de veracidade, e ela não pode mais intervir, por estar preclusa a sua participação nos autos.",
 "a revelia deixa de existir com a contestação de Osmar, devendo os atos praticados sem a participação de Pilar ser anulados pelo juiz."],
"Havendo pluralidade de réus, se ALGUM deles contestar, a presunção não ocorre. E o revel pode intervir em QUALQUER fase, recebendo o processo no ESTADO em que estiver.",
"Art. 345. A revelia não produz o efeito mencionado no art. 344 se: I - havendo pluralidade de réus, algum deles contestar a ação (...). Art. 346, parágrafo único. O revel poderá intervir no processo em qualquer fase, recebendo-o no estado em que se encontrar.");

S(C, A("arts. 523 e 528"),
"Querubim tem dois títulos judiciais contra Renato: em um processo, condenação definitiva ao pagamento de quantia certa; em outro, prestações alimentícias vencidas nos três meses anteriores. Requerido o cumprimento, Renato será intimado para pagar no prazo de",
["15 dias, no primeiro caso, sob pena de multa de 10% e honorários de 10%, e de 3 dias, no segundo, sob pena de protesto e prisão.",
 "3 dias, no primeiro caso, sob pena de multa de 10% e honorários de 10%, e de 15 dias, no segundo, sob pena de protesto e prisão.",
 "15 dias, no primeiro caso, sob pena de multa de 20% e honorários de 10%, e de 3 dias, no segundo, sob pena de protesto e prisão.",
 "15 dias, no primeiro caso, sob pena de multa de 10% e honorários de 10%, e de 5 dias, no segundo, sob pena de protesto e prisão.",
 "5 dias, no primeiro caso, sob pena de penhora imediata dos bens, e de 3 dias, no segundo, sob pena somente de protesto."],
"Quantia certa: 15 dias + multa 10% + honorários 10%. Alimentos: 3 dias para pagar, provar que pagou ou justificar; senão, protesto e prisão de 1 a 3 meses, em regime fechado.",
"Art. 523. (...) o cumprimento definitivo da sentença far-se-á a requerimento do exequente, sendo o executado intimado para pagar o débito, no prazo de 15 (quinze) dias, acrescido de custas, se houver. § 1º (...) o débito será acrescido de multa de dez por cento e, também, de honorários de advogado de dez por cento. Art. 528. (...) o juiz (...) mandará intimar o executado pessoalmente para, em 3 (três) dias, pagar o débito, provar que o fez ou justificar a impossibilidade de efetuá-lo.");

S(C, A("arts. 1.003, 1.023 e 1.026"),
"Publicada a sentença, Silvana notou uma omissão e opôs embargos de declaração no 4º dia útil do prazo. Julgados os embargos, quer apelar. De acordo com o Código de Processo Civil, os embargos foram",
["tempestivos e interromperam o prazo da apelação, que recomeça por inteiro, com 15 dias.",
 "tempestivos e suspenderam o prazo da apelação, que prossegue pelos 11 dias restantes.",
 "intempestivos, pois o prazo é de 48 horas, e não alteraram o prazo da apelação.",
 "tempestivos, mas não alteraram o prazo da apelação, por não terem efeito suspensivo.",
 "tempestivos e interromperam o prazo da apelação, que recomeça por inteiro, com 10 dias."],
"Embargos de declaração: 5 dias, sem preparo. NÃO têm efeito suspensivo, mas INTERROMPEM o prazo dos demais recursos (recomeça do zero). Demais recursos: 15 dias.",
"Art. 1.003, § 5º Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias. Art. 1.026. Os embargos de declaração não possuem efeito suspensivo e interrompem o prazo para a interposição de recurso.");

S(C, A("arts. 1.009 e 1.015"),
"No curso do processo, o juiz proferiu duas decisões interlocutórias: indeferiu a tutela provisória pedida por Tânia e indeferiu a oitiva de uma testemunha, questão que não comporta agravo de instrumento. É correto afirmar que Tânia",
["poderá agravar de instrumento quanto à tutela e deverá suscitar a questão da testemunha em preliminar de apelação ou nas contrarrazões.",
 "poderá agravar de instrumento quanto à tutela e deverá interpor agravo retido quanto à testemunha, para evitar a preclusão da matéria.",
 "poderá agravar de instrumento quanto às duas decisões, pois toda decisão interlocutória é recorrível de imediato por esse meio.",
 "deverá suscitar as duas questões em preliminar de apelação, pois decisões interlocutórias não admitem recurso imediato ao tribunal.",
 "poderá agravar de instrumento quanto à testemunha e deverá suscitar a questão da tutela em preliminar de apelação ou contrarrazões."],
"Agravo de instrumento só no rol do art. 1.015 (a primeira hipótese é TUTELA PROVISÓRIA). O que não cabe em agravo NÃO preclui: vai em preliminar de apelação ou contrarrazões. Agravo retido não existe mais.",
"Art. 1.009, § 1º As questões resolvidas na fase de conhecimento, se a decisão a seu respeito não comportar agravo de instrumento, não são cobertas pela preclusão e devem ser suscitadas em preliminar de apelação (...) ou nas contrarrazões. Art. 1.015. Cabe agravo de instrumento contra as decisões interlocutórias que versarem sobre: I - tutelas provisórias.");

S(C, "Lei 9.099/95, arts. 9º e 41",
"Seu Ubirajara ajuizou, sem advogado, ação de 15 salários mínimos no Juizado Especial Cível. A sentença julgou o pedido improcedente, e ele voltou ao balcão perguntando se poderia recorrer sozinho. O escrevente deverá informar que",
["ele podia ajuizar a ação sem advogado, mas no recurso as partes serão obrigatoriamente representadas por advogado.",
 "ele podia ajuizar a ação sem advogado e também pode recorrer sozinho, pois a causa não supera 20 salários mínimos.",
 "ele não podia ajuizar a ação sem advogado, pois a dispensa se limita às causas de até 10 salários mínimos.",
 "ele podia ajuizar a ação sem advogado, mas, no Juizado Especial Cível, não cabe recurso contra a sentença.",
 "ele podia ajuizar a ação sem advogado, mas o recurso depende de autorização do juiz togado que sentenciou."],
"Até 20 salários mínimos: advogado FACULTATIVO. Acima de 20 (até 40): OBRIGATÓRIO. No RECURSO: sempre obrigatório.",
"Art. 9º Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas de valor superior, a assistência é obrigatória. Art. 41, § 2º No recurso, as partes serão obrigatoriamente representadas por advogado.");

S(C, "Lei 9.099/95, arts. 20 e 51",
"Na sessão de conciliação do Juizado Especial Cível, duas ausências foram certificadas, em processos diferentes: em um, faltou o réu Valdir; em outro, faltou a autora Wanda. Nenhum dos dois se justificou. As consequências são, correta e respectivamente,",
["presunção de veracidade dos fatos alegados no pedido, salvo convicção contrária do juiz, e extinção do processo.",
 "extinção do processo e presunção de veracidade dos fatos alegados na contestação, salvo prova em contrário.",
 "redesignação da sessão, por uma única vez, e extinção do processo, dispensada, nos dois casos, a intimação pessoal das partes.",
 "presunção de veracidade dos fatos alegados no pedido, sem ressalva, e remessa dos autos à vara cível comum.",
 "condução coercitiva do réu para a nova sessão e arquivamento provisório do processo pelo prazo de 30 dias."],
"Faltou o RÉU: REVELIA (salvo se o contrário resultar da convicção do juiz). Faltou o AUTOR: EXTINÇÃO. Vale para a conciliação e para a instrução.",
"Art. 20. Não comparecendo o demandado à sessão de conciliação ou à audiência de instrução e julgamento, reputar-se-ão verdadeiros os fatos alegados no pedido inicial, salvo se o contrário resultar da convicção do Juiz. Art. 51. Extingue-se o processo (...): I - quando o autor deixar de comparecer a qualquer das audiências do processo.");

S(C, "Lei 12.153/2009, arts. 2º, 5º e 7º",
"A microempresa Pão Quente ME ajuizou, no Juizado Especial da Fazenda Pública, ação de 50 salários mínimos contra o Município. A sentença foi favorável à empresa, e o Município alegou que teria prazo em dobro para recorrer e que a sentença se sujeitaria a reexame necessário. As alegações do Município estão",
["erradas, pois não há prazo diferenciado para as pessoas jurídicas de direito público nem reexame necessário nesse Juizado.",
 "certas, pois a Fazenda Pública conserva no Juizado as prerrogativas que o Código de Processo Civil lhe assegura.",
 "erradas apenas quanto ao prazo, pois o reexame necessário é condição de eficácia da sentença contra o Município.",
 "erradas apenas quanto ao reexame necessário, pois o prazo em dobro se aplica em qualquer grau de jurisdição.",
 "prejudicadas, pois microempresa não pode ser autora no Juizado Especial da Fazenda Pública, o que torna nula a sentença."],
"JEFP: causas até 60 salários mínimos; autores: pessoas físicas, MICROEMPRESAS e empresas de pequeno porte. SEM prazo diferenciado (art. 7º) e SEM reexame necessário (art. 11).",
"Art. 7º Não haverá prazo diferenciado para a prática de qualquer ato processual pelas pessoas jurídicas de direito público, inclusive a interposição de recursos (...). Art. 11. Nas causas de que trata esta Lei, não haverá reexame necessário.");

// ===================== CONSTITUCIONAL =====================
S = window.S_CASO("q24-con-");

S(K, F("art. 5º, XI"),
"Policiais com mandado judicial de busca chegaram à casa de Alceu às 22 h. Do lado de fora, ouviram gritos vindos da casa ao lado, onde Benta, moradora, pedia socorro depois de cair da escada. Nenhum morador deu consentimento. De acordo com a Constituição Federal, os policiais",
["não poderiam entrar na casa de Alceu naquele horário, mas poderiam entrar na casa de Benta para prestar socorro.",
 "poderiam entrar na casa de Alceu, por haver mandado judicial, mas não na casa de Benta, por falta de mandado.",
 "poderiam entrar nas duas casas, pois a determinação judicial e o socorro autorizam o ingresso a qualquer hora.",
 "não poderiam entrar em nenhuma das casas durante a noite, pois a casa é asilo inviolável do indivíduo.",
 "poderiam entrar na casa de Benta somente depois de obter autorização judicial, ainda que por meio eletrônico."],
"A qualquer hora: consentimento, FLAGRANTE, DESASTRE ou SOCORRO. Só DURANTE O DIA: determinação judicial.",
"XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial;");

S(K, F("art. 5º, XVI"),
"Um grupo de moradores planeja se reunir, de forma pacífica e sem armas, em uma praça pública. A prefeitura exigiu que pedissem autorização e pagassem uma taxa. Outra reunião já estava marcada para o dia seguinte, no mesmo local. É correto afirmar que os moradores",
["podem reunir-se independentemente de autorização, bastando prévio aviso à autoridade competente.",
 "podem reunir-se desde que obtenham autorização, sendo indevida apenas a cobrança da taxa.",
 "podem reunir-se independentemente de autorização e também de qualquer aviso prévio à autoridade.",
 "não podem reunir-se, pois a existência de outra reunião no mesmo local impede novo encontro.",
 "podem reunir-se desde que o pedido de autorização seja feito com antecedência de dois dias."],
"AVISO sim, AUTORIZAÇÃO não. Só não pode FRUSTRAR outra reunião anteriormente convocada para o mesmo local (a do caso era no dia seguinte).",
"XVI - todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente;");

S(K, F("art. 5º, XIX e XX"),
"Uma associação de bairro foi acusada de desvio de finalidade. O juiz, em decisão liminar, SUSPENDEU suas atividades e, na mesma decisão, determinou a sua DISSOLUÇÃO compulsória. À luz da Constituição Federal, a decisão liminar está",
["correta quanto à suspensão e errada quanto à dissolução, que exige trânsito em julgado.",
 "errada quanto à suspensão e correta quanto à dissolução, que dispensa o trânsito em julgado.",
 "errada nos dois pontos, pois suspensão e dissolução exigem o trânsito em julgado.",
 "correta nos dois pontos, pois basta a existência de decisão judicial fundamentada.",
 "errada nos dois pontos, pois só a assembleia dos associados pode suspender ou dissolver."],
"SUSPENDER: basta decisão judicial. DISSOLVER compulsoriamente: decisão judicial com TRÂNSITO EM JULGADO.",
"XIX - as associações só poderão ser compulsoriamente dissolvidas ou ter suas atividades suspensas por decisão judicial, exigindo-se, no primeiro caso, o trânsito em julgado;");

S(K, F("art. 5º, XLII a XLIV"),
"Em aula, o professor citou três condutas: racismo, tortura e ação de grupos armados civis contra a ordem constitucional e o Estado Democrático. Segundo a Constituição Federal, são imprescritíveis",
["apenas o racismo e a ação de grupos armados.",
 "apenas o racismo e a tortura.",
 "apenas a tortura e a ação de grupos armados.",
 "o racismo, a tortura e a ação de grupos armados.",
 "apenas a ação de grupos armados."],
"IMPRESCRITÍVEIS: racismo e grupos armados (\"RAÇÃO\"). Tortura, tráfico, terrorismo e hediondos (3T + H): inafiançáveis e insuscetíveis de graça ou anistia, mas PRESCREVEM. Todos são inafiançáveis.",
"XLII - a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei; (...) XLIV - constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático;");

S(K, F("art. 5º, LXVIII a LXXIII"),
"Considere os casos: (1) Dalva quer retificar informação errada a seu respeito em banco de dados de órgão público, já tendo havido recusa administrativa; (2) Élio não consegue exercer direito constitucional por falta de norma regulamentadora; (3) Flora, cidadã, quer anular ato lesivo ao patrimônio histórico. As ações cabíveis são, correta e respectivamente,",
["habeas data, mandado de injunção e ação popular.",
 "mandado de segurança, mandado de injunção e ação civil pública.",
 "habeas data, mandado de segurança e ação popular.",
 "mandado de injunção, habeas data e ação popular.",
 "habeas data, ação popular e mandado de injunção."],
"Dado PESSOAL do impetrante = habeas data. FALTA DE NORMA = injunção. CIDADÃO + ato lesivo (patrimônio público, moralidade, meio ambiente, patrimônio histórico e cultural) = ação popular.",
"LXXI - conceder-se-á mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais (...); LXXII - conceder-se-á habeas data: a) para assegurar o conhecimento de informações relativas à pessoa do impetrante (...); b) para a retificação de dados (...); LXXIII - qualquer cidadão é parte legítima para propor ação popular (...);");

S(K, F("art. 5º, LXX"),
"Três entidades pretendem impetrar mandado de segurança coletivo em defesa de seus membros: um partido político com um único deputado federal; uma associação constituída há oito meses; e um sindicato constituído há seis meses. De acordo com a Constituição Federal, têm legitimidade",
["o partido político e o sindicato, apenas.",
 "o partido político e a associação, apenas.",
 "a associação e o sindicato, apenas.",
 "o partido político, apenas.",
 "o partido político, a associação e o sindicato."],
"PARTIDO: representação no Congresso (um parlamentar basta). SINDICATO e entidade de classe: sem exigência de tempo. ASSOCIAÇÃO: legalmente constituída e em funcionamento há pelo menos 1 ANO. O examinador costuma trocar \"Congresso Nacional\" por \"Assembleia Legislativa\".",
"LXX - o mandado de segurança coletivo pode ser impetrado por: a) partido político com representação no Congresso Nacional; b) organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados;");

S(K, F("art. 7º, XIII e XV"),
"Admitida por uma padaria, Gislaine perguntou ao sindicato qual é a duração normal do trabalho e quantos dias de repouso semanal remunerado a Constituição Federal passou a prever com a Emenda Constitucional nº 141, de 2026. Quanto ao texto permanente do art. 7º, a resposta correta é jornada não superior a 8 horas diárias e",
["40 horas semanais, com 2 dias de repouso, um dos quais preferencialmente aos domingos.",
 "44 horas semanais, com 1 dia de repouso, preferencialmente aos domingos.",
 "40 horas semanais, com 1 dia de repouso, preferencialmente aos domingos.",
 "36 horas semanais, com 2 dias de repouso, um dos quais preferencialmente aos domingos.",
 "44 horas semanais, com 2 dias de repouso, um dos quais obrigatoriamente aos domingos."],
"ATUALIZAÇÃO: a EC 141, de 16/10/2026, trocou 44 por 40 HORAS e previu DOIS dias de repouso. A redução é gradual: máximo de 42 horas dois meses após a publicação e de 40 horas um ano depois disso. PDFs antigos ainda trazem 44 horas. Confira no seu edital qual versão será cobrada.",
"XIII - duração do trabalho normal não superior a 8 (oito) horas diárias e 40 (quarenta) horas semanais, facultada a compensação de horários e a redução da jornada, mediante acordo ou convenção coletiva; XV - repouso semanal remunerado de 2 (dois) dias, um dos quais preferencialmente aos domingos (EC nº 141/2026, trechos).");

S(K, F("art. 7º, XXIX e XXXIII"),
"Hélio foi dispensado há dois anos e seis meses e quer cobrar horas extras. Seu filho, de 15 anos, recebeu convite para trabalhar em um mercado, sem ser aprendiz. De acordo com a Constituição Federal,",
["a ação de Hélio está prescrita, e o filho não pode aceitar o convite.",
 "a ação de Hélio não está prescrita, e o filho não pode aceitar o convite.",
 "a ação de Hélio está prescrita, e o filho pode aceitar, se o trabalho for diurno.",
 "a ação de Hélio não está prescrita, e o filho pode aceitar, se o trabalho for diurno.",
 "a ação de Hélio está prescrita, e o filho pode aceitar, com autorização dos pais."],
"Prescrição: cobra os últimos CINCO anos, mas a ação deve ser proposta até DOIS anos após o fim do contrato. Menor: qualquer trabalho só a partir de 16; de 14 a 16, só como APRENDIZ; noturno, perigoso ou insalubre, só com 18.",
"XXIX - ação, quanto aos créditos resultantes das relações de trabalho, com prazo prescricional de cinco anos para os trabalhadores urbanos e rurais, até o limite de dois anos após a extinção do contrato de trabalho; XXXIII - proibição de trabalho noturno, perigoso ou insalubre a menores de dezoito e de qualquer trabalho a menores de dezesseis anos, salvo na condição de aprendiz, a partir de quatorze anos;");

S(K, F("art. 8º"),
"Dois sindicatos da mesma categoria profissional querem atuar na mesma cidade. Um trabalhador aposentado, filiado a um deles, foi impedido de votar e de se candidatar. Com base na Constituição Federal, é correto afirmar que",
["é vedada a criação de mais de um sindicato da categoria na mesma base territorial, e o aposentado filiado pode votar e ser votado.",
 "é livre a criação de mais de um sindicato da categoria na mesma base territorial, e o aposentado filiado pode votar e ser votado.",
 "é vedada a criação de mais de um sindicato da categoria na mesma base territorial, e o aposentado filiado pode votar, mas não ser votado.",
 "é vedada a criação de mais de um sindicato da categoria no mesmo Estado, e o aposentado filiado não pode votar nem ser votado.",
 "é livre a criação de mais de um sindicato da categoria, desde que autorizada pelo Estado, e o aposentado filiado pode votar."],
"UNICIDADE sindical: base territorial não inferior à área de um MUNICÍPIO. Aposentado filiado: vota E é votado (inciso VII). O Estado não autoriza a fundação de sindicato, ressalvado o registro.",
"II - é vedada a criação de mais de uma organização sindical, em qualquer grau, representativa de categoria profissional ou econômica, na mesma base territorial (...) não podendo ser inferior à área de um Município; VII - o aposentado filiado tem direito a votar e ser votado nas organizações sindicais;");

S(K, F("art. 12"),
"Iara nasceu na França, filha de mãe brasileira que lá estudava por conta própria, e foi registrada na repartição brasileira competente. João nasceu em São Paulo, filho de pai e mãe argentinos que estavam no Brasil a serviço do governo argentino. De acordo com a Constituição Federal,",
["Iara é brasileira nata, e João não é brasileiro nato.",
 "Iara e João são brasileiros natos.",
 "Iara é brasileira naturalizada, e João é brasileiro nato.",
 "Iara não é brasileira nata, e João é brasileiro nato.",
 "nem Iara nem João são brasileiros natos."],
"Nascido no exterior de pai OU mãe brasileira + REGISTRO na repartição competente = NATO. Nascido no Brasil é nato, SALVO se os pais estrangeiros estiverem a serviço de SEU país.",
"Art. 12. São brasileiros: I - natos: a) os nascidos na República Federativa do Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país; (...) c) os nascidos no estrangeiro de pai brasileiro ou de mãe brasileira, desde que sejam registrados em repartição brasileira competente ou venham a residir na República Federativa do Brasil e optem, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira;");

S(K, F("art. 12, § 3º"),
"Karl, alemão, naturalizou-se brasileiro. Ele sonha em seguir carreira pública e enumerou quatro cargos: Ministro do Supremo Tribunal Federal, Deputado Federal, oficial das Forças Armadas e Ministro da Defesa. Segundo a Constituição Federal, Karl poderá ocupar",
["o cargo de Deputado Federal, desde que não pretenda a presidência da Câmara.",
 "os cargos de Deputado Federal e de Ministro da Defesa, sem restrições.",
 "os cargos de Deputado Federal e de oficial das Forças Armadas, sem restrições.",
 "nenhum dos quatro cargos, por serem todos privativos de brasileiro nato.",
 "o cargo de Ministro do Supremo Tribunal Federal, se residente há mais de 30 anos."],
"Privativos de nato: Presidente e Vice, PRESIDENTE da Câmara, PRESIDENTE do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas e Ministro da Defesa. Ser deputado pode; PRESIDIR a Câmara, não.",
"§ 3º São privativos de brasileiro nato os cargos: I - de Presidente e Vice-Presidente da República; II - de Presidente da Câmara dos Deputados; III - de Presidente do Senado Federal; IV - de Ministro do Supremo Tribunal Federal; V - da carreira diplomática; VI - de oficial das Forças Armadas; VII - de Ministro de Estado da Defesa.");

S(K, F("art. 37, III e IV"),
"O edital de um concurso fixou validade de 2 anos, prorrogável. Ainda dentro do prazo improrrogável, o órgão abriu novo concurso para o mesmo cargo e começou a convocar os novos aprovados, deixando Leila, aprovada no primeiro, para depois. A conduta do órgão está",
["errada, pois o aprovado no concurso anterior deve ser convocado com prioridade sobre os novos concursados.",
 "errada, pois é proibida a abertura de novo concurso enquanto não terminar a validade do concurso anterior.",
 "certa, pois a abertura de novo concurso extingue automaticamente a validade do concurso anterior.",
 "certa, pois a ordem de convocação entre os concursos é decisão discricionária da Administração.",
 "errada, pois a validade máxima de um concurso é de 1 ano, prorrogável uma vez por igual período."],
"A Constituição NÃO proíbe abrir novo concurso; garante PRIORIDADE ao aprovado no anterior, durante o prazo improrrogável. Validade: ATÉ 2 anos, prorrogável UMA vez, por igual período.",
"III - o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período; IV - durante o prazo improrrogável previsto no edital de convocação, aquele aprovado em concurso público de provas ou de provas e títulos será convocado com prioridade sobre novos concursados para assumir cargo ou emprego, na carreira;");

S(K, F("art. 37, XVI"),
"Márcio é escrevente técnico judiciário e foi aprovado para um cargo de professor na rede estadual, com horários compatíveis. Um colega disse que a acumulação seria ilegal, porque o cargo de escrevente não é técnico nem científico. Conforme a redação ATUAL da Constituição Federal, o colega está",
["errado, pois é permitido acumular um cargo de professor com outro de qualquer natureza.",
 "certo, pois só é permitido acumular um cargo de professor com outro técnico ou científico.",
 "errado, pois a compatibilidade de horários autoriza a acumulação de quaisquer dois cargos.",
 "certo, pois a acumulação remunerada só é permitida entre dois cargos de professor.",
 "errado, desde que Márcio renuncie à remuneração de um dos dois cargos que ocupará."],
"ATUALIZAÇÃO: a EC 138, de 19/12/2025, trocou \"outro técnico ou científico\" por \"outro DE QUALQUER NATUREZA\". Continua exigida a COMPATIBILIDADE DE HORÁRIOS. Material antigo está desatualizado neste ponto.",
"XVI - é vedada a acumulação remunerada de cargos públicos, exceto, quando houver compatibilidade de horários (...): a) a de dois cargos de professor; b) a de um cargo de professor com outro de qualquer natureza (redação da EC nº 138/2025); c) a de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas;");

S(K, F("art. 37, § 6º"),
"O motorista de uma concessionária de transporte coletivo, nessa qualidade, atropelou um ciclista. A empresa alegou que é pessoa jurídica de direito privado e que só responderia se a vítima provasse a culpa do motorista. À luz da Constituição Federal, a empresa",
["responde independentemente de prova de culpa, assegurado o direito de regresso contra o motorista em caso de dolo ou culpa.",
 "responde somente se provada a culpa do motorista, pois a responsabilidade objetiva se restringe às pessoas de direito público.",
 "responde independentemente de prova de culpa, assegurado o direito de regresso contra o motorista apenas em caso de dolo.",
 "não responde, pois a obrigação de indenizar é do poder concedente, que delegou a prestação do serviço de transporte.",
 "responde de forma solidária com o motorista, que também será condenado sem necessidade de prova de dolo ou culpa."],
"Responsabilidade OBJETIVA: direito público E direito privado prestadoras de SERVIÇO PÚBLICO. O agente responde de forma SUBJETIVA, em regresso: dolo OU culpa.",
"§ 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.");

S(K, F("art. 38"),
"Dois servidores estaduais foram eleitos no mesmo Município: Nadir, prefeita, e Orestes, vereador. O horário das sessões da Câmara é compatível com o expediente de Orestes. De acordo com a Constituição Federal, é correto afirmar que",
["Nadir será afastada do cargo, podendo optar pela remuneração, e Orestes poderá acumular as vantagens do cargo com a remuneração do mandato.",
 "Nadir será afastada do cargo, recebendo obrigatoriamente o subsídio de prefeita, e Orestes também será afastado, podendo optar pela remuneração.",
 "Nadir e Orestes serão afastados de seus cargos, podendo ambos optar pela remuneração que lhes for mais vantajosa durante o mandato.",
 "Nadir poderá acumular as vantagens do cargo com o subsídio de prefeita, e Orestes será afastado, podendo optar pela remuneração.",
 "Nadir e Orestes poderão acumular o exercício do cargo com o mandato, desde que comprovada a compatibilidade de horários de ambos."],
"PREFEITO: afasta + OPTA pela remuneração. VEREADOR com compatibilidade: ACUMULA as duas; sem compatibilidade: igual ao prefeito. Mandato federal, estadual ou distrital: sempre afasta.",
"Art. 38. (...) II - investido no mandato de Prefeito, será afastado do cargo, emprego ou função, sendo-lhe facultado optar pela sua remuneração; III - investido no mandato de Vereador, havendo compatibilidade de horários, perceberá as vantagens de seu cargo, emprego ou função, sem prejuízo da remuneração do cargo eletivo, e, não havendo compatibilidade, será aplicada a norma do inciso anterior;");

S(K, F("art. 41"),
"Pérola, servidora estável, foi demitida. Quintino, também estável, foi nomeado para a vaga dela. A demissão de Pérola foi invalidada por sentença judicial. Segundo a Constituição Federal, Pérola será reintegrada, e Quintino será",
["reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade.",
 "reconduzido ao cargo de origem, com direito a indenização, aproveitado em outro cargo ou posto em disponibilidade.",
 "exonerado de ofício, sem direito a indenização, por ter ocupado o cargo de forma irregular desde a sua nomeação.",
 "mantido no cargo, devendo Pérola ficar em disponibilidade até a abertura de nova vaga na mesma carreira.",
 "posto em disponibilidade, com remuneração integral, até o seu adequado aproveitamento em outro cargo."],
"Ocupante ESTÁVEL da vaga: RECONDUZIDO sem indenização, aproveitado ou em DISPONIBILIDADE com remuneração PROPORCIONAL ao tempo de serviço. Estabilidade: após 3 anos de efetivo exercício.",
"§ 2º Invalidada por sentença judicial a demissão do servidor estável, será ele reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço.");
})();
