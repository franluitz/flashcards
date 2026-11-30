// =============================================================
// QUESTÕES INÉDITAS – LOTE 10: Direito Processual Civil (CPC, Leis 9.099/95 e 12.153/09)
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const C = "Direito Processual Civil";
const A = n => "CPC, " + n, J = n => "Lei 9.099/95, " + n, F = n => "Lei 12.153/09, " + n;

Q(C, "q10-pci-1", A("art. 2º"),
  "Segundo o CPC, o processo começa",
  ["por impulso oficial e se desenvolve por iniciativa da parte.", "por iniciativa da parte e se desenvolve por impulso oficial, salvo as exceções previstas em lei.", "com a citação do réu.", "com o despacho do juiz.", "com a distribuição."],
  1, "Inércia (começa pela parte) + impulso oficial (desenvolve-se de ofício).",
  "Art. 2º O processo começa por iniciativa da parte e se desenvolve por impulso oficial, salvo as exceções previstas em lei.", false);

Q(C, "q10-pci-2", A("art. 10"),
  "O juiz não pode decidir com base em fundamento a respeito do qual não se tenha dado às partes oportunidade de se manifestar,",
  ["salvo matéria de ordem pública.", "ainda que se trate de matéria sobre a qual deva decidir de ofício.", "salvo em grau de recurso.", "salvo na sentença.", "salvo se a parte for revel."],
  1, "Vedação à decisão-surpresa, mesmo em matéria cognoscível de ofício.",
  "Art. 10. O juiz não pode decidir, em grau algum de jurisdição, com base em fundamento a respeito do qual não se tenha dado às partes oportunidade de se manifestar, ainda que se trate de matéria sobre a qual deva decidir de ofício.", false);

Q(C, "q10-pci-3", A("art. 144"),
  "Há IMPEDIMENTO do juiz, sendo-lhe vedado exercer suas funções no processo,",
  ["quando for amigo íntimo de qualquer das partes.", "em que figure como parte cliente do escritório de advocacia de seu cônjuge, ainda que patrocinado por advogado de outro escritório.", "quando receber presentes de pessoas interessadas.", "quando for credor de qualquer das partes.", "quando aconselhar alguma das partes."],
  1, "Art. 144 = impedimento (objetivo). Amizade, presentes, credor e aconselhamento = suspeição (art. 145). (TJ-SP.)",
  "Art. 144. Há impedimento do juiz, sendo-lhe vedado exercer suas funções no processo: (...) VIII - em que figure como parte cliente do escritório de advocacia de seu cônjuge, companheiro ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, mesmo que patrocinado por advogado de outro escritório;");

Q(C, "q10-pci-4", A("art. 145, § 1º"),
  "O juiz poderá declarar-se suspeito",
  ["somente com motivo expresso.", "por motivo de foro íntimo, sem necessidade de declarar suas razões.", "apenas a pedido da parte.", "somente antes da citação.", "com autorização do tribunal."],
  1, "Foro íntimo dispensa declarar as razões.",
  "§ 1º Poderá o juiz declarar-se suspeito por motivo de foro íntimo, sem necessidade de declarar suas razões.");

Q(C, "q10-pci-5", A("art. 146"),
  "A parte alegará o impedimento ou a suspeição do juiz no prazo de",
  ["5 dias.", "10 dias.", "15 dias, a contar do conhecimento do fato, em petição específica.", "30 dias.", "a qualquer tempo, na contestação."],
  2, "15 dias do conhecimento do fato, em petição específica dirigida ao juiz.",
  "Art. 146. No prazo de 15 (quinze) dias, a contar do conhecimento do fato, a parte alegará o impedimento ou a suspeição, em petição específica dirigida ao juiz do processo, na qual indicará o fundamento da recusa (...).");

Q(C, "q10-pci-6", A("art. 148"),
  "Aplicam-se os motivos de impedimento e de suspeição",
  ["apenas ao juiz.", "também ao membro do MP, aos auxiliares da justiça e aos demais sujeitos imparciais do processo.", "apenas aos peritos.", "às partes.", "aos advogados."],
  1, "Inclui escrivão, chefe de secretaria, perito etc.",
  "Art. 148. Aplicam-se os motivos de impedimento e de suspeição: I - ao membro do Ministério Público; II - aos auxiliares da justiça; III - aos demais sujeitos imparciais do processo.");

Q(C, "q10-pci-7", A("art. 152"),
  "Incumbe ao escrivão ou ao chefe de secretaria, entre outras atribuições,",
  ["proferir despachos de mero expediente sempre.", "redigir, na forma legal, os ofícios, mandados e cartas precatórias, e comparecer às audiências.", "julgar embargos de declaração.", "citar pessoalmente o réu.", "fixar honorários."],
  1, "Atribuições do art. 152. (TJ-SP.)",
  "Art. 152. Incumbe ao escrivão ou ao chefe de secretaria: I - redigir, na forma legal, os ofícios, os mandados, as cartas precatórias e os demais atos que pertençam ao seu ofício; II - efetivar as ordens judiciais, realizar citações e intimações, bem como praticar todos os demais atos que lhe forem atribuídos pelas normas de organização judiciária; III - comparecer às audiências (...); IV - manter sob sua guarda e responsabilidade os autos (...); V - fornecer certidão de qualquer ato ou termo do processo (...); VI - praticar, de ofício, os atos meramente ordinatórios.");

Q(C, "q10-pci-8", A("art. 152, IV"),
  "O escrivão manterá sob sua guarda os autos, não permitindo que saiam do cartório, EXCETO quando",
  ["o advogado pedir verbalmente.", "tiverem de seguir à conclusão do juiz, com vista a procurador, à Defensoria, ao MP ou à Fazenda, ou à contadoria ou partidor, ou ao perito.", "a parte quiser ler em casa.", "for fim de expediente.", "o oficial de justiça solicitar."],
  1, "Hipóteses do inciso IV. (TJ-SP.)",
  "IV - manter sob sua guarda e responsabilidade os autos, não permitindo que saiam do cartório, exceto: a) quando tenham de seguir à conclusão do juiz; b) com vista a procurador, à Defensoria Pública, ao Ministério Público ou à Fazenda Pública; c) quando devam ser remetidos ao contabilista ou ao partidor; d) quando forem remetidos a outro juízo em razão da modificação da competência;");

Q(C, "q10-pci-9", A("art. 155"),
  "O escrivão e o chefe de secretaria são responsáveis, civil e regressivamente, quando",
  ["o juiz errar.", "sem justo motivo, se recusarem a cumprir no prazo os atos impostos por lei ou pelo juiz, ou praticarem ato nulo com dolo ou culpa.", "a parte perder a ação.", "o processo demorar.", "houver greve."],
  1, "Responsabilidade REGRESSIVA por recusa injustificada ou ato nulo com dolo/culpa. (TJ-SP.)",
  "Art. 155. O escrivão, o chefe de secretaria e o oficial de justiça são responsáveis, civil e regressivamente, quando: I - sem justo motivo, se recusarem a cumprir no prazo os atos impostos pela lei ou pelo juiz a que estão subordinados; II - praticarem ato nulo com dolo ou culpa.");

Q(C, "q10-pci-10", A("art. 189"),
  "Tramitam em segredo de justiça os processos",
  ["em que figure a Fazenda Pública.", "que versem sobre casamento, separação, divórcio, união estável, filiação, alimentos e guarda de crianças e adolescentes.", "de cobrança de aluguel.", "de usucapião.", "de execução fiscal."],
  1, "Art. 189: interesse público/social, família, intimidade e arbitragem com confidencialidade. (TJ-SP.)",
  "Art. 189. Os atos processuais são públicos, todavia tramitam em segredo de justiça os processos: I - em que o exija o interesse público ou social; II - que versem sobre casamento, separação de corpos, divórcio, separação, união estável, filiação, alimentos e guarda de crianças e adolescentes; III - em que constem dados protegidos pelo direito constitucional à intimidade; IV - que versem sobre arbitragem, inclusive sobre cumprimento de carta arbitral (...).");

Q(C, "q10-pci-11", A("art. 189, § 2º"),
  "O terceiro que demonstrar interesse jurídico em processo de divórcio em segredo de justiça pode",
  ["consultar todos os autos.", "requerer ao juiz certidão do dispositivo da sentença, bem como de inventário e partilha resultantes.", "retirar os autos.", "nada pode obter.", "obter cópia integral."],
  1, "Só certidão do DISPOSITIVO e de inventário/partilha.",
  "§ 2º O terceiro que demonstrar interesse jurídico pode requerer ao juiz certidão do dispositivo da sentença, bem como de inventário e de partilha resultantes de divórcio ou separação.");

Q(C, "q10-pci-12", A("art. 203, § 4º"),
  "Os atos meramente ordinatórios, como a juntada e a vista obrigatória,",
  ["dependem de despacho do juiz.", "independem de despacho, devendo ser praticados de ofício pelo servidor e revistos pelo juiz quando necessário.", "são praticados pelo advogado.", "exigem decisão interlocutória.", "dependem de requerimento da parte."],
  1, "Atos ordinatórios: de ofício pelo servidor. (TJ-SP.)",
  "§ 4º Os atos meramente ordinatórios, como a juntada e a vista obrigatória, independem de despacho, devendo ser praticados de ofício pelo servidor e revistos pelo juiz quando necessário.");

Q(C, "q10-pci-13", A("art. 203, § 1º"),
  "Sentença é o pronunciamento por meio do qual o juiz, com fundamento nos arts. 485 e 487,",
  ["resolve qualquer questão incidente.", "põe fim à fase cognitiva do procedimento comum, bem como extingue a execução.", "impulsiona o processo.", "decide pedido de tutela.", "determina citação."],
  1, "Conceito de sentença no CPC.",
  "§ 1º Ressalvadas as disposições expressas dos procedimentos especiais, sentença é o pronunciamento por meio do qual o juiz, com fundamento nos arts. 485 e 487, põe fim à fase cognitiva do procedimento comum, bem como extingue a execução.");

Q(C, "q10-pci-14", A("art. 212"),
  "Os atos processuais serão realizados em dias úteis, das",
  ["8 às 18 horas.", "6 às 20 horas.", "7 às 19 horas.", "6 às 22 horas.", "9 às 17 horas."],
  1, "6h às 20h; atos iniciados antes podem ser concluídos depois se o adiamento prejudicar. (TJ-SP.)",
  "Art. 212. Os atos processuais serão realizados em dias úteis, das 6 (seis) às 20 (vinte) horas. § 1º Serão concluídos após as 20 (vinte) horas os atos iniciados antes, quando o adiamento prejudicar a diligência ou causar grave dano.");

Q(C, "q10-pci-15", A("art. 213"),
  "A prática eletrônica de ato processual pode ocorrer",
  ["só no horário forense.", "em qualquer horário até as 24 horas do último dia do prazo.", "até as 18 horas.", "até as 20 horas.", "somente em dias úteis até as 23h."],
  1, "Até as 24 horas do último dia; vale o horário do juízo.",
  "Art. 213. A prática eletrônica de ato processual pode ocorrer em qualquer horário até as 24 (vinte e quatro) horas do último dia do prazo. Parágrafo único. O horário vigente no juízo perante o qual o ato deve ser praticado será considerado para fins de atendimento do prazo.");

Q(C, "q10-pci-16", A("art. 215"),
  "Processam-se durante as férias forenses e não se suspendem pela superveniência delas",
  ["as ações de cobrança.", "os procedimentos de jurisdição voluntária, os necessários à conservação de direitos, a ação de alimentos e os processos de nomeação ou remoção de tutor e curador.", "as execuções fiscais.", "os inventários.", "as ações possessórias de força velha."],
  1, "Art. 215.",
  "Art. 215. Processam-se durante as férias forenses, onde as houver, e não se suspendem pela superveniência delas: I - os procedimentos de jurisdição voluntária e os necessários à conservação de direitos, quando puderem ser prejudicados pelo adiamento; II - a ação de alimentos e os processos de nomeação ou remoção de tutor e curador; III - os processos que a lei determinar.", false);

Q(C, "q10-pci-17", A("art. 219"),
  "Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão",
  ["todos os dias corridos.", "somente os dias úteis.", "os dias úteis e sábados.", "dias corridos, exceto feriados.", "dias úteis apenas para a Fazenda."],
  1, "CPC: dias ÚTEIS (só para prazos processuais). (Muito cobrado.)",
  "Art. 219. Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis. Parágrafo único. O disposto neste artigo aplica-se somente aos prazos processuais.");

Q(C, "q10-pci-18", A("art. 220"),
  "Suspende-se o curso do prazo processual nos dias compreendidos entre",
  ["1º de dezembro e 31 de janeiro.", "20 de dezembro e 20 de janeiro, inclusive.", "15 de dezembro e 15 de janeiro.", "24 de dezembro e 6 de janeiro.", "20 de dezembro e 6 de janeiro."],
  1, "Recesso de 20/12 a 20/1; sem audiências nem sessões, mas juízes e servidores trabalham. (TJ-SP.)",
  "Art. 220. Suspende-se o curso do prazo processual nos dias compreendidos entre 20 de dezembro e 20 de janeiro, inclusive. (...) § 2º Durante a suspensão do prazo, não se realizarão audiências nem sessões de julgamento.");

Q(C, "q10-pci-19", A("art. 224"),
  "Salvo disposição em contrário, os prazos serão contados",
  ["incluindo o dia do começo e excluindo o do vencimento.", "excluindo o dia do começo e incluindo o dia do vencimento.", "incluindo os dois.", "excluindo os dois.", "a partir da juntada sempre."],
  1, "Exclui o começo, inclui o vencimento. Publicação = 1º dia útil após a disponibilização no DJE.",
  "Art. 224. Salvo disposição em contrário, os prazos serão contados excluindo o dia do começo e incluindo o dia do vencimento. (...) § 2º Considera-se como data de publicação o primeiro dia útil seguinte ao da disponibilização da informação no Diário da Justiça eletrônico.");

Q(C, "q10-pci-20", A("art. 226"),
  "O juiz proferirá os despachos no prazo de ______, as decisões interlocutórias em ______ e as sentenças em ______.",
  ["5 dias — 10 dias — 30 dias", "2 dias — 5 dias — 10 dias", "1 dia — 5 dias — 30 dias", "5 dias — 15 dias — 30 dias", "10 dias — 10 dias — 30 dias"],
  0, "Juiz: 5 / 10 / 30 dias. Servidor (art. 228): 1 dia para remeter conclusos e 5 dias para executar atos.",
  "Art. 226. O juiz proferirá: I - os despachos no prazo de 5 (cinco) dias; II - as decisões interlocutórias no prazo de 10 (dez) dias; III - as sentenças no prazo de 30 (trinta) dias.");

Q(C, "q10-pci-21", A("art. 228"),
  "Incumbirá ao serventuário remeter os autos conclusos no prazo de ______ e executar os atos processuais no prazo de ______.",
  ["1 dia — 5 dias", "2 dias — 10 dias", "24 horas — 48 horas", "5 dias — 10 dias", "1 dia — 3 dias"],
  0, "1 dia e 5 dias, contados de quando tiver concluído o ato anterior ou tiver ciência da ordem. (TJ-SP.)",
  "Art. 228. Incumbirá ao serventuário remeter os autos conclusos no prazo de 1 (um) dia e executar os atos processuais no prazo de 5 (cinco) dias, contado da data em que: I - houver concluído o ato processual anterior, se lhe foi imposto pela lei; II - tiver ciência da ordem, quando determinada pelo juiz.");

Q(C, "q10-pci-22", A("art. 229"),
  "Os litisconsortes que tiverem diferentes procuradores, de escritórios distintos, terão prazos contados em dobro,",
  ["em qualquer processo.", "exceto em processos em autos eletrônicos.", "apenas em autos eletrônicos.", "somente para recorrer.", "somente se pedirem."],
  1, "Dobro em autos FÍSICOS; não se aplica a autos eletrônicos. (TJ-SP.)",
  "Art. 229. Os litisconsortes que tiverem diferentes procuradores, de escritórios de advocacia distintos, terão prazos contados em dobro para todas as suas manifestações, em qualquer juízo ou tribunal, independentemente de requerimento. (...) § 2º Não se aplica o disposto no caput aos processos em autos eletrônicos.");

Q(C, "q10-pci-23", A("art. 183"),
  "A Fazenda Pública gozará de prazo em dobro para todas as suas manifestações processuais,",
  ["contado da publicação no DJE.", "cuja contagem terá início a partir da intimação pessoal.", "somente para contestar.", "salvo para recorrer.", "apenas em autos físicos."],
  1, "Dobro + intimação pessoal (carga, remessa ou meio eletrônico). Não se aplica se a lei fixar prazo próprio.",
  "Art. 183. A União, os Estados, o Distrito Federal, os Municípios e suas respectivas autarquias e fundações de direito público gozarão de prazo em dobro para todas as suas manifestações processuais, cuja contagem terá início a partir da intimação pessoal.", false);

Q(C, "q10-pci-24", A("art. 231"),
  "Quando a citação for feita pelo correio, considera-se dia do começo do prazo",
  ["a data do recebimento da carta.", "a data de juntada aos autos do aviso de recebimento.", "a data da expedição.", "o dia seguinte ao recebimento.", "a data da publicação."],
  1, "Correio: juntada do AR. Oficial de justiça: juntada do mandado cumprido. Eletrônica: 5º dia útil após a confirmação.",
  "Art. 231. Salvo disposição em sentido diverso, considera-se dia do começo do prazo: I - a data de juntada aos autos do aviso de recebimento, quando a citação ou a intimação for pelo correio; II - a data de juntada aos autos do mandado cumprido, quando a citação ou a intimação for por oficial de justiça; (...)", false);

Q(C, "q10-pci-25", A("art. 236, § 3º"),
  "Admite-se a prática de atos processuais por meio de videoconferência,",
  ["apenas no processo penal.", "inclusive a realização de audiência e sessão de julgamento.", "somente para ouvir testemunhas no exterior.", "nunca.", "somente com acordo das partes."],
  1, "Videoconferência admitida, inclusive audiências.",
  "§ 3º Admite-se a prática de atos processuais por meio de videoconferência ou outro recurso tecnológico de transmissão de sons e imagens em tempo real.", false);

Q(C, "q10-pci-26", A("art. 238"),
  "Citação é o ato pelo qual são convocados",
  ["apenas as testemunhas.", "o réu, o executado ou o interessado para integrar a relação processual.", "os peritos.", "as partes para audiência.", "os advogados."],
  1, "Conceito de citação; intimação dá ciência de atos (art. 269).",
  "Art. 238. Citação é o ato pelo qual são convocados o réu, o executado ou o interessado para integrar a relação processual.", false);

Q(C, "q10-pci-27", A("art. 239, § 1º"),
  "O comparecimento espontâneo do réu ou do executado",
  ["não supre a citação.", "supre a falta ou a nulidade da citação, fluindo a partir dele o prazo para contestação ou embargos.", "gera revelia.", "exige nova citação.", "extingue o processo."],
  1, "Comparecimento espontâneo supre a citação.",
  "§ 1º O comparecimento espontâneo do réu ou do executado supre a falta ou a nulidade da citação, fluindo a partir desta data o prazo para apresentação de contestação ou de embargos à execução.", false);

Q(C, "q10-pci-28", A("art. 244"),
  "Não se fará a citação, salvo para evitar o perecimento do direito,",
  ["de quem estiver em casa.", "de quem estiver participando de ato de culto religioso, de cônjuge de pessoa falecida nos 7 dias seguintes ao falecimento, de noivos nos 3 primeiros dias seguintes ao casamento e de doente em estado grave.", "aos sábados.", "de servidor público em expediente.", "de quem tiver advogado."],
  1, "Culto; luto (7 dias); núpcias (3 dias); doente grave.",
  "Art. 244. Não se fará a citação, salvo para evitar o perecimento do direito: I - de quem estiver participando de ato de culto religioso; II - de cônjuge, de companheiro ou de qualquer parente do morto (...), no dia do falecimento e nos 7 (sete) dias seguintes; III - de noivos, nos 3 (três) primeiros dias seguintes ao casamento; IV - de doente, enquanto grave o seu estado.", false);

Q(C, "q10-pci-29", A("art. 246"),
  "Segundo o CPC, a citação será feita preferencialmente",
  ["por oficial de justiça.", "por meio eletrônico, no prazo de até 2 dias úteis da decisão que a determinar.", "por edital.", "pelo correio.", "pelo escrivão."],
  1, "Preferencialmente ELETRÔNICA, em até 2 dias úteis. (TJ-SP.)",
  "Art. 246. A citação será feita preferencialmente por meio eletrônico, no prazo de até 2 (dois) dias úteis, contado da decisão que a determinar, por meio dos endereços eletrônicos indicados pelo citando no banco de dados do Poder Judiciário (...).");

Q(C, "q10-pci-30", A("art. 252"),
  "Quando, por 2 vezes, o oficial de justiça houver procurado o citando sem o encontrar, havendo suspeita de ocultação,",
  ["cita-se por edital.", "intima qualquer pessoa da família ou vizinho de que voltará no dia útil imediato para efetuar a citação com hora certa.", "devolve o mandado.", "prende o citando.", "cita pelo correio."],
  1, "Citação com hora certa: 2 tentativas + suspeita de ocultação.",
  "Art. 252. Quando, por 2 (duas) vezes, o oficial de justiça houver procurado o citando em seu domicílio ou residência sem o encontrar, deverá, havendo suspeita de ocultação, intimar qualquer pessoa da família ou, em sua falta, qualquer vizinho de que, no dia útil imediato, voltará a fim de efetuar a citação, na hora que designar.", false);

Q(C, "q10-pci-31", A("art. 257, III"),
  "Na citação por edital, o prazo fixado pelo juiz variará entre",
  ["10 e 30 dias.", "20 e 60 dias, fluindo da data da publicação única ou, havendo mais de uma, da primeira.", "15 e 45 dias.", "30 e 90 dias.", "5 e 15 dias."],
  1, "Edital no CPC: 20 a 60 dias. (No CPP é fixo de 15 dias.)",
  "III - a determinação, pelo juiz, do prazo, que variará entre 20 (vinte) e 60 (sessenta) dias, fluindo da data da publicação única ou, havendo mais de uma, da primeira;", false);

Q(C, "q10-pci-32", A("art. 260"),
  "São requisitos da carta precatória, de ordem e rogatória, entre outros,",
  ["a assinatura do advogado.", "a indicação dos juízes de origem e de cumprimento do ato, o inteiro teor da petição e do despacho, a menção do ato a ser praticado e o encerramento com a assinatura do juiz.", "o pagamento prévio de custas no juízo deprecado.", "a qualificação das testemunhas.", "a cópia integral dos autos."],
  1, "Requisitos do art. 260.",
  "Art. 260. São requisitos das cartas de ordem, precatória e rogatória: I - a indicação dos juízes de origem e de cumprimento do ato; II - o inteiro teor da petição, do despacho judicial e do instrumento do mandato conferido ao advogado; III - a menção do ato processual que lhe constitui o objeto; IV - o encerramento com a assinatura do juiz.", false);

Q(C, "q10-pci-33", A("art. 262"),
  "A carta tem caráter itinerante, o que significa que",
  ["deve ser cumprida apenas no juízo indicado.", "antes ou depois de lhe ser ordenado o cumprimento, poderá ser apresentada a juízo diverso do que dela consta, para praticar o ato.", "depende de nova expedição para cada comarca.", "vence em 30 dias.", "só pode ser física."],
  1, "Carta itinerante: pode ser remetida diretamente a outro juízo.",
  "Art. 262. A carta tem caráter itinerante, podendo, antes ou depois de lhe ser ordenado o cumprimento, ser encaminhada a juízo diverso do que dela consta, a fim de se praticar o ato.", false);

Q(C, "q10-pci-34", A("art. 269"),
  "Intimação é o ato pelo qual se dá ciência a alguém",
  ["para integrar a relação processual.", "dos atos e dos termos do processo.", "da propositura da ação.", "da penhora apenas.", "da sentença apenas."],
  1, "Intimação = ciência de atos e termos. Citação = integrar a relação.",
  "Art. 269. Intimação é o ato pelo qual se dá ciência a alguém dos atos e dos termos do processo.", false);

Q(C, "q10-pci-35", A("art. 272, § 2º"),
  "Sob pena de nulidade, é indispensável que da publicação constem",
  ["o endereço das partes.", "os nomes das partes e de seus advogados, com o respectivo número de inscrição na OAB, ou, se assim requerido, da sociedade de advogados.", "o valor da causa.", "a assinatura do juiz.", "o CPF das partes."],
  1, "Nomes das partes e advogados + OAB.",
  "§ 2º Sob pena de nulidade, é indispensável que da publicação constem os nomes das partes e de seus advogados, com o respectivo número de inscrição na Ordem dos Advogados do Brasil, ou, se assim requerido, da sociedade de advogados.", false);

Q(C, "q10-pci-36", A("art. 319"),
  "NÃO é requisito da petição inicial previsto no art. 319 do CPC:",
  ["o juízo a que é dirigida.", "o valor da causa.", "o pedido com suas especificações.", "a opção pela realização ou não de audiência de conciliação.", "o rol de testemunhas obrigatório."],
  4, "O rol de testemunhas não é requisito da inicial no CPC; as provas são apenas indicadas.",
  "Art. 319. A petição inicial indicará: I - o juízo a que é dirigida; II - os nomes, os prenomes, o estado civil (...); III - o fato e os fundamentos jurídicos do pedido; IV - o pedido com as suas especificações; V - o valor da causa; VI - as provas com que o autor pretende demonstrar a verdade dos fatos alegados; VII - a opção do autor pela realização ou não de audiência de conciliação ou de mediação.", false);

Q(C, "q10-pci-37", A("art. 321"),
  "Verificando que a petição inicial tem defeitos sanáveis, o juiz determinará que o autor a emende no prazo de",
  ["5 dias.", "10 dias.", "15 dias, indicando com precisão o que deve ser corrigido.", "30 dias.", "48 horas."],
  2, "Emenda: 15 dias; sem cumprimento, indeferimento.",
  "Art. 321. O juiz, ao verificar que a petição inicial não preenche os requisitos dos arts. 319 e 320 ou que apresenta defeitos e irregularidades capazes de dificultar o julgamento de mérito, determinará que o autor, no prazo de 15 (quinze) dias, a emende ou a complete, indicando com precisão o que deve ser corrigido ou completado.", false);

Q(C, "q10-pci-38", A("art. 334"),
  "A audiência de conciliação ou mediação será designada com antecedência mínima de ______, devendo o réu ser citado com pelo menos ______ de antecedência.",
  ["15 dias — 10 dias", "30 dias — 20 dias", "20 dias — 15 dias", "60 dias — 30 dias", "10 dias — 5 dias"],
  1, "30 dias de antecedência; citação com 20 dias. (TJ-SP.)",
  "Art. 334. Se a petição inicial preencher os requisitos essenciais e não for o caso de improcedência liminar do pedido, o juiz designará audiência de conciliação ou de mediação com antecedência mínima de 30 (trinta) dias, devendo ser citado o réu com pelo menos 20 (vinte) dias de antecedência.");

Q(C, "q10-pci-39", A("art. 334, § 8º"),
  "O não comparecimento injustificado do autor ou do réu à audiência de conciliação",
  ["gera revelia.", "é ato atentatório à dignidade da justiça, sancionado com multa de até 2% da vantagem pretendida ou do valor da causa.", "extingue o processo.", "não tem consequência.", "gera multa de 10%."],
  1, "Multa de até 2%, revertida à União ou ao Estado.",
  "§ 8º O não comparecimento injustificado do autor ou do réu à audiência de conciliação é considerado ato atentatório à dignidade da justiça e será sancionado com multa de até dois por cento da vantagem econômica pretendida ou do valor da causa, revertida em favor da União ou do Estado.");

Q(C, "q10-pci-40", A("art. 335"),
  "O réu poderá oferecer contestação, por petição, no prazo de",
  ["10 dias.", "15 dias.", "20 dias.", "30 dias.", "5 dias."],
  1, "Contestação: 15 dias (úteis). (Muito cobrado.)",
  "Art. 335. O réu poderá oferecer contestação, por petição, no prazo de 15 (quinze) dias, cujo termo inicial será a data: I - da audiência de conciliação ou de mediação, ou da última sessão de conciliação, quando qualquer parte não comparecer ou, comparecendo, não houver autocomposição; (...)");

Q(C, "q10-pci-41", A("art. 344"),
  "Se o réu não contestar a ação, será considerado revel e",
  ["o processo será extinto.", "presumir-se-ão verdadeiras as alegações de fato formuladas pelo autor.", "será condenado automaticamente.", "perderá o direito de recorrer.", "será intimado novamente."],
  1, "Efeito material da revelia: presunção de veracidade dos FATOS.",
  "Art. 344. Se o réu não contestar a ação, será considerado revel e presumir-se-ão verdadeiras as alegações de fato formuladas pelo autor.", false);

Q(C, "q10-pci-42", A("art. 485, III"),
  "O juiz não resolverá o mérito quando, por não promover os atos e as diligências que lhe incumbir, o autor abandonar a causa por mais de",
  ["10 dias.", "15 dias.", "30 dias.", "60 dias.", "1 ano."],
  2, "Abandono pelo autor: mais de 30 dias. Paralisação por negligência das partes: mais de 1 ano. (TJ-SP.)",
  "Art. 485. O juiz não resolverá o mérito quando: (...) II - o processo ficar parado durante mais de 1 (um) ano por negligência das partes; III - por não promover os atos e as diligências que lhe incumbir, o autor abandonar a causa por mais de 30 (trinta) dias;");

Q(C, "q10-pci-43", A("art. 485, § 1º"),
  "Nos casos de paralisação ou abandono (art. 485, II e III), antes de extinguir o processo, a parte será intimada pessoalmente para suprir a falta no prazo de",
  ["48 horas.", "5 dias.", "10 dias.", "15 dias.", "30 dias."],
  1, "Intimação pessoal com 5 dias.",
  "§ 1º Nas hipóteses descritas nos incisos II e III, a parte será intimada pessoalmente para suprir a falta no prazo de 5 (cinco) dias.", false);

Q(C, "q10-pci-44", A("art. 487"),
  "Haverá resolução de mérito quando o juiz",
  ["indeferir a petição inicial.", "decidir, de ofício ou a requerimento, sobre a ocorrência de decadência ou prescrição.", "reconhecer a litispendência.", "verificar ausência de legitimidade.", "homologar a desistência da ação."],
  1, "Prescrição e decadência = mérito. As demais são sem mérito (art. 485).",
  "Art. 487. Haverá resolução de mérito quando o juiz: I - acolher ou rejeitar o pedido formulado na ação ou na reconvenção; II - decidir, de ofício ou a requerimento, sobre a ocorrência de decadência ou prescrição; III - homologar: a) o reconhecimento da procedência do pedido (...); b) a transação; c) a renúncia à pretensão (...).", false);

Q(C, "q10-pci-45", A("art. 994"),
  "NÃO é recurso previsto no art. 994 do CPC:",
  ["apelação.", "agravo de instrumento.", "embargos infringentes.", "embargos de declaração.", "embargos de divergência."],
  2, "O CPC/2015 extinguiu os embargos infringentes (substituídos pela técnica do art. 942). No CPP eles ainda existem.",
  "Art. 994. São cabíveis os seguintes recursos: I - apelação; II - agravo de instrumento; III - agravo interno; IV - embargos de declaração; V - recurso ordinário; VI - recurso especial; VII - recurso extraordinário; VIII - agravo em recurso especial ou extraordinário; IX - embargos de divergência.");

Q(C, "q10-pci-46", A("art. 1.003, § 5º"),
  "Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de",
  ["5 dias.", "10 dias.", "15 dias.", "30 dias.", "8 dias."],
  2, "15 dias; embargos de declaração: 5 dias. (Muito cobrado.)",
  "§ 5º Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias.");

Q(C, "q10-pci-47", A("art. 1.023"),
  "Os embargos de declaração no CPC serão opostos, em petição dirigida ao juiz, no prazo de",
  ["2 dias.", "5 dias, com indicação do erro, obscuridade, contradição ou omissão, e não se sujeitam a preparo.", "10 dias.", "15 dias.", "3 dias."],
  1, "CPC: 5 dias, sem preparo. CPP: 2 dias.",
  "Art. 1.023. Os embargos serão opostos, no prazo de 5 (cinco) dias, em petição dirigida ao juiz, com indicação do erro, obscuridade, contradição ou omissão, e não se sujeitam a preparo.");

Q(C, "q10-pci-48", A("art. 1.026"),
  "Os embargos de declaração",
  ["suspendem o prazo para outros recursos.", "não possuem efeito suspensivo e interrompem o prazo para a interposição de recurso.", "suspendem a eficácia da decisão sempre.", "não interrompem prazo.", "só cabem contra sentença."],
  1, "INTERROMPEM o prazo (recomeça do zero); sem efeito suspensivo automático.",
  "Art. 1.026. Os embargos de declaração não possuem efeito suspensivo e interrompem o prazo para a interposição de recurso.", false);

Q(C, "q10-pci-49", A("art. 1.007, § 4º"),
  "O recorrente que não comprovar o recolhimento do preparo no ato de interposição do recurso",
  ["terá o recurso imediatamente considerado deserto.", "será intimado para realizar o recolhimento em dobro, sob pena de deserção.", "pagará multa de 10%.", "terá novo prazo de 15 dias para pagar simples.", "perderá o direito de recorrer de outras decisões."],
  1, "Sem comprovação: recolhe EM DOBRO. Preparo INSUFICIENTE: complementa em 5 dias (§ 2º).",
  "§ 4º O recorrente que não comprovar, no ato de interposição do recurso, o recolhimento do preparo, inclusive porte de remessa e de retorno, será intimado, na pessoa de seu advogado, para realizar o recolhimento em dobro, sob pena de deserção.");

Q(C, "q10-pci-50", A("art. 1.010, § 3º"),
  "Interposta a apelação, após as formalidades, os autos serão remetidos ao tribunal",
  ["após juízo de admissibilidade do juiz de primeiro grau.", "pelo juiz, independentemente de juízo de admissibilidade.", "somente após o preparo conferido pelo juiz.", "pelo advogado.", "após 30 dias."],
  1, "O juiz de 1º grau NÃO faz admissibilidade da apelação.",
  "§ 3º Após as formalidades previstas nos §§ 1º e 2º, os autos serão remetidos ao tribunal pelo juiz, independentemente de juízo de admissibilidade.", false);

Q(C, "q10-pci-51", A("art. 1.015"),
  "Cabe agravo de instrumento contra decisão interlocutória que versar sobre",
  ["qualquer matéria.", "tutelas provisórias.", "indeferimento de prova testemunhal.", "competência relativa.", "valor da causa."],
  1, "Rol do art. 1.015: tutela provisória, mérito do processo, rejeição de convenção de arbitragem, gratuidade etc. (TJ-SP.)",
  "Art. 1.015. Cabe agravo de instrumento contra as decisões interlocutórias que versarem sobre: I - tutelas provisórias; II - mérito do processo; III - rejeição da alegação de convenção de arbitragem; (...) V - rejeição do pedido de gratuidade da justiça ou acolhimento do pedido de sua revogação; (...)");

Q(C, "q10-pci-52", A("art. 98"),
  "A pessoa natural ou jurídica, brasileira ou estrangeira, com insuficiência de recursos para pagar custas e honorários",
  ["não tem direito à gratuidade se for pessoa jurídica.", "tem direito à gratuidade da justiça, na forma da lei.", "só tem gratuidade se assistida pela Defensoria.", "precisa de prova documental de miséria.", "só tem gratuidade em ações de família."],
  1, "Gratuidade para pessoa natural OU jurídica; presume-se verdadeira a alegação da pessoa natural.",
  "Art. 98. A pessoa natural ou jurídica, brasileira ou estrangeira, com insuficiência de recursos para pagar as custas, as despesas processuais e os honorários advocatícios tem direito à gratuidade da justiça, na forma da lei.", false);

Q(C, "q10-pci-53", J("art. 3º"),
  "O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cujo valor não exceda",
  ["20 salários mínimos.", "40 salários mínimos.", "60 salários mínimos.", "100 salários mínimos.", "10 salários mínimos."],
  1, "JEC estadual: até 40 SM. Juizado da Fazenda: até 60 SM. Sem advogado: até 20 SM.",
  "Art. 3º O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas: I - as causas cujo valor não exceda a quarenta vezes o salário mínimo; (...)");

Q(C, "q10-pci-54", J("art. 8º"),
  "NÃO poderá ser parte no Juizado Especial Cível:",
  ["a microempresa, como autora.", "o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil.", "a pessoa física capaz.", "a OSCIP, como autora.", "a sociedade de crédito ao microempreendedor."],
  1, "Exclusões do art. 8º. (TJ-SP.)",
  "Art. 8º Não poderão ser partes, no processo instituído por esta Lei, o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil.");

Q(C, "q10-pci-55", J("art. 9º"),
  "Nas causas de valor até 20 salários mínimos no JEC, as partes",
  ["devem estar sempre assistidas por advogado.", "comparecerão pessoalmente, podendo ser assistidas por advogado; acima desse valor, a assistência é obrigatória.", "devem ser representadas pela Defensoria.", "não podem ter advogado.", "precisam de procurador com poderes especiais."],
  1, "Até 20 SM: advogado facultativo. Acima: obrigatório. Recurso: sempre com advogado.",
  "Art. 9º Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas de valor superior, a assistência é obrigatória.");

Q(C, "q10-pci-56", J("art. 10"),
  "No Juizado Especial Cível,",
  ["admite-se qualquer intervenção de terceiro.", "não se admitirá intervenção de terceiro nem assistência; admite-se o litisconsórcio.", "admite-se assistência, mas não litisconsórcio.", "é obrigatória a denunciação da lide.", "admite-se oposição."],
  1, "Sem intervenção de terceiros e sem assistência; litisconsórcio ok (desconsideração da PJ é admitida — art. 1.062 do CPC).",
  "Art. 10. Não se admitirá, no processo, qualquer forma de intervenção de terceiro nem de assistência. Admitir-se-á o litisconsórcio.");

Q(C, "q10-pci-57", J("art. 12-A"),
  "Na contagem de prazo em dias para a prática de qualquer ato processual no Juizado Especial Cível, inclusive para recorrer,",
  ["contam-se dias corridos.", "computar-se-ão somente os dias úteis.", "contam-se em dobro.", "aplica-se a regra do CPP.", "conta-se em horas."],
  1, "Art. 12-A: dias ÚTEIS também no JEC. (TJ-SP.)",
  "Art. 12-A. Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, para a prática de qualquer ato processual, inclusive para a interposição de recursos, computar-se-ão somente os dias úteis.");

Q(C, "q10-pci-58", J("art. 41"),
  "Da sentença do Juizado Especial Cível, excetuada a homologatória de conciliação ou laudo arbitral, caberá",
  ["apelação ao Tribunal de Justiça.", "recurso para o próprio Juizado, julgado por turma de três juízes togados.", "agravo de instrumento.", "embargos infringentes.", "recurso especial."],
  1, "Recurso inominado, para a Turma Recursal; prazo de 10 dias; preparo em 48 horas.",
  "Art. 41. Da sentença, excetuada a homologatória de conciliação ou laudo arbitral, caberá recurso para o próprio Juizado. § 1º O recurso será julgado por uma turma composta por três Juízes togados, em exercício no primeiro grau de jurisdição, reunidos na sede do Juizado. § 2º No recurso, as partes serão obrigatoriamente representadas por advogado.", false);

Q(C, "q10-pci-59", J("art. 42"),
  "O recurso contra sentença do JEC será interposto no prazo de",
  ["5 dias.", "10 dias, contados da ciência da sentença, por petição escrita com razões e pedido.", "15 dias.", "30 dias.", "2 dias."],
  1, "10 dias; preparo nas 48 horas seguintes à interposição.",
  "Art. 42. O recurso será interposto no prazo de dez dias, contados da ciência da sentença, por petição escrita, da qual constarão as razões e o pedido do recorrente. § 1º O preparo será feito, independentemente de intimação, nas quarenta e oito horas seguintes à interposição, sob pena de deserção.", false);

Q(C, "q10-pci-60", J("art. 54"),
  "O acesso ao Juizado Especial Cível, em primeiro grau,",
  ["exige custas iniciais.", "independerá do pagamento de custas, taxas ou despesas.", "exige preparo prévio.", "depende de caução.", "só é gratuito para pobres."],
  1, "Primeiro grau gratuito; custas só em recurso ou litigância de má-fé.",
  "Art. 54. O acesso ao Juizado Especial independerá, em primeiro grau de jurisdição, do pagamento de custas, taxas ou despesas.", false);

Q(C, "q10-pci-61", F("art. 2º"),
  "É de competência dos Juizados Especiais da Fazenda Pública processar e julgar causas cíveis de interesse dos Estados e Municípios até o valor de",
  ["40 salários mínimos.", "60 salários mínimos.", "80 salários mínimos.", "100 salários mínimos.", "20 salários mínimos."],
  1, "Fazenda Pública: 60 SM; competência ABSOLUTA onde instalado. (TJ-SP.)",
  "Art. 2º É de competência dos Juizados Especiais da Fazenda Pública processar, conciliar e julgar causas cíveis de interesse dos Estados, do Distrito Federal, dos Territórios e dos Municípios, até o valor de 60 (sessenta) salários mínimos. (...) § 4º No foro onde estiver instalado Juizado Especial da Fazenda Pública, a sua competência é absoluta.");

Q(C, "q10-pci-62", F("art. 2º, § 1º"),
  "NÃO se incluem na competência do Juizado Especial da Fazenda Pública",
  ["as ações de cobrança contra o Município de até 30 SM.", "as ações de mandado de segurança, de desapropriação, de improbidade e as execuções fiscais.", "as causas de servidor sobre diferença salarial.", "as indenizações por danos morais de até 60 SM.", "as ações contra autarquias estaduais."],
  1, "Exclusões do § 1º.",
  "§ 1º Não se incluem na competência do Juizado Especial da Fazenda Pública: I – as ações de mandado de segurança, de desapropriação, de divisão e demarcação, populares, por improbidade administrativa, execuções fiscais e as demandas sobre direitos ou interesses difusos e coletivos; (...)");

Q(C, "q10-pci-63", F("art. 5º"),
  "Podem ser partes no Juizado Especial da Fazenda Pública, como autores,",
  ["as pessoas jurídicas de direito público.", "as pessoas físicas e as microempresas e empresas de pequeno porte.", "os Municípios.", "as empresas públicas federais.", "as grandes empresas."],
  1, "Autores: PF, ME e EPP. Réus: Estados, DF, Territórios e Municípios e suas autarquias, fundações e empresas públicas.",
  "Art. 5º Podem ser partes no Juizado Especial da Fazenda Pública: I – como autores, as pessoas físicas e as microempresas e empresas de pequeno porte (...); II – como réus, os Estados, o Distrito Federal, os Territórios e os Municípios, bem como autarquias, fundações e empresas públicas a eles vinculadas.");

Q(C, "q10-pci-64", F("art. 7º"),
  "No Juizado Especial da Fazenda Pública,",
  ["a Fazenda tem prazo em dobro.", "não haverá prazo diferenciado para a prática de qualquer ato processual pelas pessoas jurídicas de direito público, inclusive a interposição de recursos.", "a citação é por edital.", "há reexame necessário.", "a Fazenda tem prazo quádruplo para contestar."],
  1, "Sem prazo diferenciado e sem reexame necessário (art. 11).",
  "Art. 7º Não haverá prazo diferenciado para a prática de qualquer ato processual pelas pessoas jurídicas de direito público, inclusive a interposição de recursos, devendo a citação para a audiência de conciliação ser efetuada com antecedência mínima de 30 (trinta) dias.");

Q(C, "q10-pci-65", A("art. 77, § 2º"),
  "A violação ao dever de cumprir decisões judiciais constitui ato atentatório à dignidade da justiça, punível com multa de até",
  ["10% do valor da causa.", "20% do valor da causa, de acordo com a gravidade da conduta.", "2% do valor da causa.", "50% do valor da causa.", "1 salário mínimo."],
  1, "Até 20% do valor da causa. (Se irrisório, até 10 salários mínimos.)",
  "§ 2º A violação ao disposto nos incisos IV e VI constitui ato atentatório à dignidade da justiça, devendo o juiz, sem prejuízo das sanções criminais, civis e processuais cabíveis, aplicar ao responsável multa de até vinte por cento do valor da causa, de acordo com a gravidade da conduta.", false);

Q(C, "q10-pci-66", A("art. 107"),
  "O advogado tem direito de retirar os autos do cartório, pelo prazo legal, sempre que neles lhe couber falar, e, sendo o prazo comum às partes,",
  ["não pode retirá-los.", "os procuradores poderão retirá-los em conjunto ou mediante prévio ajuste; podem também retirá-los por 2 a 6 horas para cópias.", "o juiz decide quem leva.", "só o autor retira.", "retira por 15 dias."],
  1, "Prazo comum: retirada conjunta ou ajuste; carga rápida de 2 a 6 horas.",
  "§ 2º Sendo o prazo comum às partes, os procuradores poderão retirar os autos somente em conjunto ou mediante prévio ajuste, por petição nos autos. § 3º Na hipótese do § 2º, é lícito ao procurador retirar os autos para obtenção de cópias, pelo prazo de 2 (duas) a 6 (seis) horas, independentemente de ajuste e sem prejuízo da continuidade do prazo.", false);

Q(C, "q10-pci-67", A("art. 234"),
  "O advogado que não restituir os autos no prazo legal e, intimado, não os devolver em 3 dias,",
  ["é preso.", "perderá o direito à vista fora de cartório e incorrerá em multa de metade do salário mínimo.", "é suspenso da OAB automaticamente.", "perde a causa.", "nada sofre."],
  1, "Intimado: 3 dias; perde vista fora de cartório + multa de meio salário mínimo.",
  "§ 2º Se, intimado, o advogado não devolver os autos no prazo de 3 (três) dias, perderá o direito à vista fora de cartório e incorrerá em multa correspondente à metade do salário mínimo.", false);

Q(C, "q10-pci-68", A("art. 205, § 3º"),
  "Os despachos, as decisões interlocutórias, o dispositivo das sentenças e a ementa dos acórdãos",
  ["não são publicados.", "serão publicados no Diário de Justiça Eletrônico.", "são publicados apenas no mural.", "são lidos em audiência apenas.", "dependem de pedido."],
  1, "Publicação no DJE.",
  "§ 3º Os despachos, as decisões interlocutórias, o dispositivo das sentenças e a ementa dos acórdãos serão publicados no Diário de Justiça Eletrônico.", false);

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
