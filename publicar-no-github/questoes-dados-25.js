// =============================================================
// QUESTÕES INÉDITAS – LOTE 25: casos no estilo da prova atual (VUNESP)
// Improbidade, Estatuto dos Servidores SP, legislação interna do TJSP e
// Estatuto da Pessoa com Deficiência.
// A 1ª alternativa da lista é a CERTA (S_CASO, em questoes-dados-23.js,
// distribui o gabarito entre A e E).
// =============================================================
(function () {
const L = "Direito Administrativo", E = "Estatuto dos Servidores SP", EP = "Res. 963/2025 – eproc",
      T = "Res. 850/2021 – Teletrabalho", LC = "LC 1.111/2010 – Carreiras TJSP", N = "Normas da Corregedoria",
      R = "Regimento Interno TJSP", PD = "Estatuto da Pessoa com Deficiência";
const I = n => "Lei 8.429/92, " + n, A = n => "Lei SP 10.261/68, " + n;
let S = window.S_CASO("q25-adm-");

// ===================== IMPROBIDADE =====================
S(L, I("arts. 1º e 10"),
"Por NEGLIGÊNCIA, a diretora Selma deixou de conferir uma planilha e autorizou pagamento em duplicidade, o que causou prejuízo ao Município. Ficou provado que ela não teve intenção de causar o dano. Com base na Lei nº 8.429/1992, em sua redação atual, Selma",
["não praticou ato de improbidade, pois o ato que causa lesão ao erário exige conduta dolosa.",
 "praticou ato de improbidade, pois o ato que causa lesão ao erário admite as formas dolosa e culposa.",
 "praticou ato de improbidade, pois a lesão ao erário dispensa a análise da vontade do agente público.",
 "não praticou ato de improbidade, pois somente o enriquecimento ilícito é punido pela lei atual.",
 "praticou ato de improbidade, com a sanção reduzida de metade por se tratar de conduta culposa."],
"Desde a Lei 14.230/2021 não existe improbidade CULPOSA: as três modalidades (arts. 9º, 10 e 11) exigem DOLO, entendido como vontade livre e consciente de alcançar o resultado ilícito. Questões antigas ainda admitem a culpa no art. 10.",
"Art. 1º, § 1º Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei (...). § 2º Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 desta Lei, não bastando a voluntariedade do agente.");

S(L, I("art. 8º"),
"Condenado por enriquecer ilicitamente, o ex-secretário Ivan faleceu e deixou à filha herança de R$ 200.000,00. O valor a ser reparado é de R$ 500.000,00. De acordo com a Lei nº 8.429/1992, a filha de Ivan",
["responde pela obrigação de reparar até o limite do valor da herança.",
 "responde integralmente pela obrigação de reparar os R$ 500.000,00.",
 "não responde pela obrigação de reparar, pois a sanção é pessoal.",
 "responde pela reparação e pela multa civil, até o limite da herança.",
 "responde pela reparação somente se tiver participado do ato do pai."],
"O sucessor ou herdeiro responde APENAS pela obrigação de REPARAR, até o limite do valor da herança ou do patrimônio transferido.",
"Art. 8º O sucessor ou o herdeiro daquele que causar dano ao erário ou que se enriquecer ilicitamente estão sujeitos apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.");

S(L, I("arts. 9º, 10 e 11"),
"Considere três condutas dolosas: (1) Jorge usou, em obra particular, o trabalho de servidores da prefeitura; (2) Kelly frustrou a licitude de processo licitatório, acarretando perda patrimonial efetiva; (3) Lineu negou publicidade a atos oficiais fora das hipóteses de sigilo previstas em lei. As condutas são, correta e respectivamente, atos de improbidade que",
["importam enriquecimento ilícito, causam prejuízo ao erário e atentam contra os princípios.",
 "causam prejuízo ao erário, importam enriquecimento ilícito e atentam contra os princípios.",
 "importam enriquecimento ilícito, atentam contra os princípios e causam prejuízo ao erário.",
 "atentam contra os princípios, causam prejuízo ao erário e importam enriquecimento ilícito.",
 "causam prejuízo ao erário, causam prejuízo ao erário e atentam contra os princípios."],
"Quem GANHA é o agente = enriquecimento ilícito (9º, IV: usar servidores em obra particular). O erário PERDE e/ou terceiro ganha = prejuízo (10, VIII: frustrar licitação com perda patrimonial efetiva). Ninguém ganha nem perde dinheiro, mas viola dever = princípios (11, IV: publicidade).",
"Art. 9º, IV - utilizar, em obra ou serviço particular, (...) o trabalho de servidores, de empregados ou de terceiros contratados por essas entidades; Art. 10, VIII - frustrar a licitude de processo licitatório (...) acarretando perda patrimonial efetiva; Art. 11, IV - negar publicidade aos atos oficiais, exceto em razão de sua imprescindibilidade para a segurança da sociedade e do Estado ou de outras hipóteses instituídas em lei;");

S(L, I("art. 12"),
"Três agentes foram condenados por improbidade: Marina, por enriquecimento ilícito; Nestor, por causar prejuízo ao erário; e Olívia, por atentar contra os princípios da Administração. Quanto à suspensão dos direitos políticos, é correto afirmar que a lei a prevê para",
["Marina, por até 14 anos, e Nestor, por até 12 anos, mas não para Olívia.",
 "Marina, por até 12 anos, e Nestor, por até 14 anos, mas não para Olívia.",
 "Marina, por até 14 anos, Nestor, por até 12 anos, e Olívia, por até 4 anos.",
 "Marina, por até 10 anos, Nestor, por até 8 anos, e Olívia, por até 5 anos.",
 "Marina, por até 14 anos, mas não para Nestor nem para Olívia."],
"Art. 9º: até 14 anos. Art. 10: até 12 anos. Art. 11: só MULTA (até 24 vezes a remuneração) e PROIBIÇÃO DE CONTRATAR por até 4 anos; não há perda da função nem suspensão dos direitos políticos.",
"Art. 12. (...) I - na hipótese do art. 9º desta Lei, (...) suspensão dos direitos políticos até 14 (catorze) anos (...); II - na hipótese do art. 10 desta Lei, (...) suspensão dos direitos políticos até 12 (doze) anos (...); III - na hipótese do art. 11 desta Lei, pagamento de multa civil de até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público (...), pelo prazo não superior a 4 (quatro) anos;");

S(L, I("art. 13"),
"Ao tomar posse, Plínio recusou-se a entregar a declaração de imposto de renda e bens, por considerá-la invasão de privacidade. Colega seu, já em exercício, entregou declaração falsa. De acordo com a Lei nº 8.429/1992, a entrega da declaração",
["condiciona a posse e o exercício, e quem a recusa ou a presta falsamente é apenado com demissão.",
 "condiciona a posse e o exercício, e quem a recusa ou a presta falsamente é apenado com suspensão.",
 "não condiciona a posse, mas deve ser feita em até 30 dias, sob pena de demissão do agente público.",
 "condiciona apenas o exercício, e quem a presta falsamente é apenado com multa civil e repreensão.",
 "é facultativa na posse e obrigatória somente na data em que o agente deixar o cargo ou a função."],
"A declaração condiciona POSSE e EXERCÍCIO, é atualizada ANUALMENTE e na saída. Recusa ou falsidade: DEMISSÃO, sem prejuízo de outras sanções.",
"Art. 13. A posse e o exercício de agente público ficam condicionados à apresentação de declaração de imposto de renda e proventos de qualquer natureza (...). § 3º Será apenado com a pena de demissão, sem prejuízo de outras sanções cabíveis, o agente público que se recusar a prestar a declaração dos bens (...) ou que prestar declaração falsa.");

S(L, I("arts. 14 e 19"),
"Vizinho de uma servidora, Rômulo, que não é servidor, representou à autoridade administrativa para que fosse apurado ato de improbidade. Ele sabia que ela era inocente. Segundo a Lei nº 8.429/1992, é correto afirmar que",
["qualquer pessoa pode representar, mas a representação contra quem o autor sabe inocente constitui crime.",
 "somente servidor pode representar, e a representação contra quem o autor sabe inocente constitui crime.",
 "qualquer pessoa pode representar, e a falsidade da imputação gera apenas o dever de indenizar.",
 "somente o Ministério Público pode representar, por ser o titular exclusivo da ação de improbidade.",
 "qualquer pessoa pode representar, ainda que sem se identificar e sem indicar as provas que conhece."],
"QUALQUER PESSOA pode representar, por escrito ou reduzida a termo, com qualificação, informações sobre o fato e a autoria e indicação das provas. Representar contra quem SABE INOCENTE é crime (art. 19), além de gerar indenização.",
"Art. 14. Qualquer pessoa poderá representar à autoridade administrativa competente para que seja instaurada investigação destinada a apurar a prática de ato de improbidade. Art. 19. Constitui crime a representação por ato de improbidade contra agente público ou terceiro beneficiário, quando o autor da denúncia o sabe inocente. Pena: detenção de seis a dez meses e multa.");

S(L, I("art. 20"),
"Condenado em primeira instância por enriquecimento ilícito, Saulo recorreu. A prefeitura quis afastá-lo definitivamente do cargo e considerar suspensos os seus direitos políticos desde logo. A medida pretendida pela prefeitura é",
["incabível, pois a perda da função e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado.",
 "cabível, pois as sanções da Lei de Improbidade produzem efeitos desde a publicação da sentença condenatória de 1º grau.",
 "incabível quanto à perda da função, mas cabível quanto à suspensão dos direitos políticos do condenado.",
 "cabível quanto à perda da função, mas incabível quanto à suspensão dos direitos políticos do condenado.",
 "incabível, pois as sanções só se efetivam depois de confirmada a condenação por órgão judicial colegiado."],
"Trânsito em julgado para as duas. O que pode ocorrer antes é o afastamento CAUTELAR, sem prejuízo da remuneração, por até 90 dias, prorrogável uma vez.",
"Art. 20. A perda da função pública e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado da sentença condenatória.");

S(L, I("art. 23"),
"Um ato de improbidade de natureza PERMANENTE começou em março de 2018 e só cessou em março de 2021. O Ministério Público discute até quando pode propor a ação para a aplicação das sanções. De acordo com a Lei nº 8.429/1992, a ação prescreve em",
["8 anos, contados do dia em que cessou a permanência.",
 "8 anos, contados do dia em que começou o ato.",
 "5 anos, contados do dia em que cessou a permanência.",
 "5 anos, contados do término do exercício do mandato.",
 "10 anos, contados da ocorrência do fato."],
"ATUALIZAÇÃO (Lei 14.230/2021): era 5 anos; hoje são 8 ANOS da ocorrência do fato ou, nas infrações permanentes, do dia em que CESSOU a permanência.",
"Art. 23. A ação para a aplicação das sanções previstas nesta Lei prescreve em 8 (oito) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.");

// ===================== ESTATUTO DOS SERVIDORES SP =====================
S = window.S_CASO("q25-est-");

S(E, A("arts. 52 e 60"),
"Nomeados na mesma data para cargos estaduais, Aldo não tomou posse no prazo legal, e Bia tomou posse, mas não entrou em exercício no prazo legal. Nenhum deles pediu prorrogação. De acordo com a Lei nº 10.261/1968,",
["o ato de provimento de Aldo será tornado sem efeito, e Bia será exonerada.",
 "Aldo será exonerado, e o ato de provimento de Bia será tornado sem efeito.",
 "os atos de provimento de Aldo e de Bia serão tornados sem efeito.",
 "Aldo e Bia serão exonerados, após processo administrativo com ampla defesa.",
 "o ato de provimento de Aldo será tornado sem efeito, e Bia será demitida."],
"Não tomou POSSE (30 + 30 dias) = ato SEM EFEITO. Não entrou em EXERCÍCIO (30 + 30 dias) = EXONERAÇÃO (não é demissão, porque não é pena). A prova de 2025 cobrou esse ponto.",
"Artigo 52, § 3º - Se a posse não se der dentro do prazo, será tornado sem efeito o ato de provimento. Artigo 60, § 4º - O funcionário que não entrar em exercício dentro do prazo será exonerado.");

S(E, A("arts. 30 e 31"),
"Dorival foi reintegrado por decisão judicial passada em julgado, mas o seu cargo estava preenchido por Elza, que antes ocupava outro cargo no Estado. De acordo com a Lei nº 10.261/1968, Dorival terá direito",
["ao ressarcimento dos prejuízos do afastamento, e Elza será reconduzida ao cargo anterior, sem indenização.",
 "ao ressarcimento dos prejuízos do afastamento, e Elza será reconduzida ao cargo anterior, com indenização.",
 "ao reingresso sem ressarcimento, e Elza será reconduzida ao cargo anterior, sem direito a indenização.",
 "ao ressarcimento dos prejuízos do afastamento, e Elza será posta em disponibilidade remunerada.",
 "a cargo equivalente, sem ressarcimento, permanecendo Elza no cargo em que foi regularmente provida."],
"REINTEGRAÇÃO = decisão JUDICIAL transitada + RESSARCIMENTO. Ocupante: se só tinha aquele cargo, é exonerado; se vinha de outro, é RECONDUZIDO, sem indenização.",
"Artigo 30 - A reintegração é o reingresso no serviço público, decorrente da decisão judicial passada em julgado, com ressarcimento de prejuízos resultantes do afastamento. Artigo 31, § 1º - Se o cargo estiver preenchido, o seu ocupante será exonerado, ou, se ocupava outro cargo, a este será reconduzido, sem direito a indenização.");

S(E, A("art. 70"),
"Em licença remunerada, o servidor Fabrício foi preso preventivamente. O setor de pessoal ficou em dúvida sobre a licença e sobre o pagamento. Segundo a Lei nº 10.261/1968, a licença",
["será considerada cessada na data do recolhimento à prisão, com afastamento do cargo com prejuízo da remuneração.",
 "será mantida até o seu término, com afastamento do cargo com prejuízo da remuneração somente a partir daí.",
 "será considerada cessada na data do recolhimento à prisão, com afastamento do cargo sem prejuízo da remuneração.",
 "será considerada cessada na data da condenação, com afastamento do cargo com prejuízo da remuneração.",
 "será suspensa enquanto durar a prisão, com pagamento de dois terços da remuneração ao servidor afastado."],
"Preso ou pronunciado: afastado COM PREJUÍZO da remuneração até a decisão transitada em julgado. Estava licenciado com remuneração: a licença CESSA na data do recolhimento.",
"Artigo 70 - O servidor preso em flagrante, preventiva ou temporariamente ou pronunciado será considerado afastado do exercício do cargo, com prejuízo da remuneração, até a condenação ou absolvição transitada em julgado. § 1º - Estando o servidor licenciado, sem prejuízo de sua remuneração, será considerada cessada a licença na data em que o servidor for recolhido à prisão.");

S(E, A("arts. 198-A e 78"),
"Em agosto de 2026 nasceu o filho de Gustavo, escrevente. O bebê ficou internado por várias semanas. Gustavo perguntou ao setor de pessoal quantos dias de licença-paternidade teria e se o tempo de internação poderia ser considerado. Conforme a redação ATUAL da Lei nº 10.261/1968, a licença será de",
["20 dias, podendo a data da alta hospitalar ser considerada como termo inicial.",
 "5 dias, podendo a data da alta hospitalar ser considerada como termo inicial.",
 "20 dias, contados obrigatoriamente da data do nascimento da criança.",
 "15 dias, podendo ser prorrogados pelo tempo que durar a internação.",
 "8 dias, contados obrigatoriamente da data do nascimento da criança."],
"NOVIDADE: a Lei estadual 18.473, de 3/6/2026, criou o art. 198-A: licença-paternidade de 20 DIAS (antes eram 5). Em internação prolongada do neonato, a alta pode ser o termo inicial. Material antigo ainda traz 5 dias.",
"Artigo 198-A - A licença-paternidade a que se refere o artigo 78 desta lei será de 20 (vinte) dias. (Incluído pela Lei nº 18.473, de 3/6/2026; o parágrafo único, em resumo, permite considerar a data da alta hospitalar como termo inicial na internação prolongada do neonato.)");

S(E, A("arts. 176 a 179"),
"Escrevente desde 2019, Heloísa quer dividir as férias de 2026 em três períodos, com a concordância da chefia, e saber quando receberá o adicional de um terço. Conforme a redação ATUAL da Lei nº 10.261/1968, o fracionamento é",
["possível, em até três períodos, sendo o terço pago por ocasião da utilização do primeiro período.",
 "possível, em até dois períodos, sendo o terço pago por ocasião da utilização do primeiro período.",
 "possível, em até três períodos, sendo o terço pago proporcionalmente em cada período utilizado.",
 "impossível, pois as férias do funcionário devem ser gozadas de uma só vez, no exercício corrente.",
 "possível, em até três períodos, sendo o terço pago por ocasião da utilização do último período."],
"NOVIDADE: a LC estadual 1.437/2025 (com efeitos sobre o fracionamento desde 1º/1/2026) permite férias de uma só vez ou em até TRÊS períodos, atendido o interesse do serviço. O terço vem no PRIMEIRO. A acumulação continua proibida, salvo absoluta necessidade do serviço, por no máximo 2 anos.",
"Em resumo: o art. 177 permite gozar as férias de uma só vez ou fracioná-las em até 3 (três) períodos, atendido o interesse do serviço; o art. 177-A determina o pagamento do acréscimo de 1/3 por ocasião da utilização do primeiro período. (LC nº 1.437, de 23/12/2025)");

S(E, A("art. 239"),
"Um cidadão estrangeiro entregou no protocolo de uma repartição estadual petição contra abuso de poder. O servidor recusou-se a recebê-la, alegando que faltavam o pagamento da taxa e a prova de que o requerente fosse contribuinte. A recusa foi",
["indevida, pois o direito de petição é assegurado a qualquer pessoa, independentemente de pagamento, e a recusa gera responsabilidade do agente.",
 "devida quanto à taxa, pois o direito de petição é assegurado a qualquer pessoa, mas depende do prévio recolhimento do valor fixado em regulamento.",
 "devida quanto à prova, pois o direito de petição é assegurado somente a quem demonstrar interesse direto no serviço público prestado.",
 "indevida, pois o direito de petição é assegurado a qualquer pessoa física, mas não às pessoas jurídicas, independentemente de pagamento.",
 "devida, pois a Administração pode recusar petição manifestamente infundada, desde que a decisão seja motivada pela autoridade."],
"QUALQUER pessoa, física ou jurídica, SEM pagamento. E \"em NENHUMA hipótese\" a Administração pode recusar-se a protocolar, encaminhar ou apreciar.",
"Artigo 239 - É assegurado a qualquer pessoa, física ou jurídica, independentemente de pagamento, o direito de petição contra ilegalidade ou abuso de poder e para defesa de direitos. (...) § 2º - Em nenhuma hipótese, a Administração poderá recusar-se a protocolar, encaminhar ou apreciar a petição, sob pena de responsabilidade do agente.");

S(E, A("arts. 241 a 243"),
"Durante o expediente, a escrevente Ieda descobriu irregularidade praticada por colega e, em vez de levá-la aos superiores, comentou o caso em rede social. Dias depois, levou para casa, sem autorização, um processo físico. Nos termos da Lei nº 10.261/1968, Ieda",
["violou os deveres de representar aos superiores e de guardar sigilo e a proibição de retirar documento sem prévia permissão.",
 "violou somente a proibição de retirar documento, pois a comunicação de irregularidade aos superiores é mera faculdade do funcionário.",
 "violou somente o dever de sigilo, pois a retirada de processo para trabalho em casa não depende de permissão.",
 "não violou dever algum, pois a divulgação de irregularidade atende ao princípio constitucional da publicidade.",
 "violou apenas o dever de representar aos superiores, pois o sigilo se limita aos processos em segredo de justiça."],
"Três pontos: representar aos superiores (241, V), guardar sigilo sobre os assuntos da repartição (241, IV) e não retirar documento sem PRÉVIA permissão (242, II).",
"Artigo 241 - São deveres do funcionário: (...) IV - guardar sigilo sobre os assuntos da repartição e, especialmente, sobre despachos, decisões ou providências; V - representar aos superiores sobre todas as irregularidades de que tiver conhecimento no exercício de suas funções. Artigo 242 - Ao funcionário é proibido: (...) II - retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição;");

S(E, A("art. 254"),
"Reincidente, o servidor Jairo foi punido com suspensão de 60 dias. Por conveniência do serviço, a autoridade quer mantê-lo trabalhando. De acordo com a Lei nº 10.261/1968, a autoridade que aplicou a pena poderá convertê-la em multa, na base de",
["50% por dia de vencimento ou remuneração, sendo Jairo obrigado a permanecer em serviço.",
 "50% por dia de vencimento ou remuneração, sendo Jairo dispensado de comparecer ao serviço.",
 "um terço por dia de vencimento ou remuneração, sendo Jairo obrigado a permanecer em serviço.",
 "25% por dia de vencimento ou remuneração, sendo Jairo obrigado a permanecer em serviço.",
 "50% por dia de vencimento ou remuneração, desde que Jairo concorde com a conversão da pena."],
"Suspensão: máximo de 90 dias, falta GRAVE ou REINCIDÊNCIA. Multa de 50% por dia, e o servidor é OBRIGADO a trabalhar.",
"Artigo 254, § 2º - A autoridade que aplicar a pena de suspensão poderá converter essa penalidade em multa, na base de 50% (cinquenta por cento) por dia de vencimento ou remuneração, sendo o funcionário, nesse caso, obrigado a permanecer em serviço.");

S(E, A("art. 256"),
"Sem causa justificável, Karen faltou da quinta-feira, dia 1º, até a sexta-feira, dia 16, ininterruptamente. Alegou que não houve inassiduidade, porque faltou a apenas 12 dias úteis. De acordo com a Lei nº 10.261/1968, a alegação está",
["errada, pois são computados os sábados, domingos, feriados e pontos facultativos subsequentes à primeira falta, somando mais de 15 dias.",
 "certa, pois a inassiduidade por faltas consecutivas exige mais de 15 dias úteis, excluídos os sábados, os domingos e os feriados do período.",
 "errada, pois a inassiduidade por faltas consecutivas exige mais de 10 dias, computados os sábados, domingos e feriados do período.",
 "certa, pois a inassiduidade por faltas consecutivas exige mais de 30 dias, computados os sábados, domingos e feriados do período.",
 "errada, pois qualquer falta sem justificativa por período superior a uma semana caracteriza inassiduidade punível com suspensão."],
"Mais de 15 dias CONSECUTIVOS (contando fins de semana e feriados): de 1º a 16 são 16 dias. Ou mais de 20 dias ÚTEIS intercalados em 1 ano. Pena: DEMISSÃO.",
"Artigo 256, § 1º - Considerar-se-á inassiduidade a ausência ao serviço, sem causa justificável, por mais de 15 (quinze) dias consecutivos, ou por mais de 20 (vinte) dias úteis intercalados, durante 1 (um) ano. § 3º (...) 1 - serão computados os sábados, os domingos, os feriados e os pontos facultativos subsequentes à primeira falta;");

S(E, A("arts. 256 e 257"),
"Considere os casos: (1) Lauro aplicou indevidamente dinheiros públicos; (2) Mônica, em serviço, agrediu fisicamente um colega, sem estar em legítima defesa; (3) Nilton recebeu presente de pessoa que tratava de interesse na repartição. As penas são, correta e respectivamente,",
["demissão, demissão a bem do serviço público e demissão a bem do serviço público.",
 "demissão a bem do serviço público, demissão e demissão a bem do serviço público.",
 "demissão, suspensão e demissão a bem do serviço público.",
 "demissão, demissão a bem do serviço público e suspensão.",
 "demissão a bem do serviço público, suspensão e demissão."],
"\"Aplicação indevida de dinheiros públicos\" está na demissão SIMPLES (256, IV): é a pegadinha clássica. Ofensa física em serviço e propina ou presente: A BEM do serviço público (257, V e VII).",
"Artigo 256 - Será aplicada a pena de demissão nos casos de: (...) II - procedimento irregular, de natureza grave; III - ineficiência no serviço; IV - aplicação indevida de dinheiros públicos, e V - inassiduidade. Artigo 257 - Será aplicada a pena de demissão a bem do serviço público ao funcionário que: (...) V - praticar, em serviço, ofensas físicas contra funcionários ou particulares, salvo se em legítima defesa; (...) VII - receber ou solicitar propinas, comissões, presentes ou vantagens de qualquer espécie (...).");

S(E, A("art. 261"),
"Três anos depois de cometidas, foram descobertas duas faltas: a de Oscar, sujeita à pena de suspensão; e a de Paula, sujeita à pena de demissão, que não é prevista em lei como infração penal. Nenhuma portaria havia sido editada. Nos termos da Lei nº 10.261/1968, a punibilidade",
["está extinta quanto a Oscar, mas não quanto a Paula.",
 "está extinta quanto a Paula, mas não quanto a Oscar.",
 "está extinta quanto a ambos.",
 "não está extinta quanto a nenhum dos dois.",
 "está extinta quanto a Oscar e ficará extinta quanto a Paula ao fim de 8 anos."],
"Repreensão, suspensão e multa: 2 ANOS. Demissão, demissão a bem e cassação: 5 ANOS. A portaria de sindicância ou de processo INTERROMPE a prescrição.",
"Artigo 261 - Extingue-se a punibilidade pela prescrição: I - da falta sujeita à pena de repreensão, suspensão ou multa, em 2 (dois) anos; II - da falta sujeita à pena de demissão, de demissão a bem do serviço público e de cassação da aposentadoria ou disponibilidade, em 5 (cinco) anos;");

S(E, A("arts. 269 e 270"),
"A autoridade competente recebeu dois relatos: um descreve falta que, por sua natureza, pode determinar pena de MULTA; o outro, falta que pode determinar CASSAÇÃO de aposentadoria. De acordo com a Lei nº 10.261/1968, deverão ser instaurados, correta e respectivamente,",
["sindicância e processo administrativo.",
 "processo administrativo e sindicância.",
 "sindicância e sindicância.",
 "processo administrativo e processo administrativo.",
 "apuração preliminar e sindicância."],
"Repreensão, suspensão ou MULTA = SINDICÂNCIA. Demissão, demissão a bem e CASSAÇÃO = PROCESSO ADMINISTRATIVO, obrigatório.",
"Artigo 269 - Será instaurada sindicância quando a falta disciplinar, por sua natureza, possa determinar as penas de repreensão, suspensão ou multa. Artigo 270 - Será obrigatório o processo administrativo quando a falta disciplinar, por sua natureza, possa determinar as penas de demissão, de demissão a bem do serviço público e de cassação de aposentadoria ou disponibilidade.");

S(E, A("arts. 277 e 278"),
"Recebida a determinação para instaurar processo administrativo contra Quésia, o responsável editou a portaria 6 dias depois. Ela foi citada pessoalmente na véspera do interrogatório. Segundo a Lei nº 10.261/1968, é correto afirmar que",
["a portaria foi tempestiva, mas a citação foi irregular, por não respeitar a antecedência mínima de 2 dias.",
 "a portaria foi intempestiva, mas a citação foi regular, por ter ocorrido antes do interrogatório da acusada.",
 "a portaria foi tempestiva, mas a citação foi irregular, por não respeitar a antecedência mínima de 10 dias.",
 "a portaria foi intempestiva, por ter excedido 5 dias, e a citação foi irregular, pela falta de antecedência.",
 "a portaria foi tempestiva e a citação foi regular, pois a lei exige apenas que seja pessoal, sem prazo mínimo."],
"Portaria: 8 dias IMPRORROGÁVEIS. Conclusão: 90 dias da CITAÇÃO. Citação pessoal: no mínimo 2 dias antes do interrogatório. Por EDITAL: no mínimo 10 dias antes.",
"Artigo 277 - O processo administrativo deverá ser instaurado por portaria, no prazo improrrogável de 8 (oito) dias do recebimento da determinação, e concluído no de 90 (noventa) dias da citação do acusado. Artigo 278, § 2º - A citação do acusado será feita pessoalmente, no mínimo 2 (dois) dias antes do interrogatório (...).");

S(E, A("art. 267-F"),
"Ricardo tem 6 anos de efetivo exercício, nunca foi punido, não agiu com dolo e não responde a sindicância ou processo. Celebrou, porém, um Termo de Ajustamento de Conduta há 4 anos. A chefia quer propor-lhe novo TAC. De acordo com a Lei nº 10.261/1968, a proposta é",
["cabível, pois a lei impede novo TAC apenas quando houver outro celebrado nos últimos 3 anos.",
 "incabível, pois a lei impede novo TAC quando houver outro celebrado nos últimos 5 anos.",
 "incabível, pois a lei permite a celebração de um único TAC durante toda a vida funcional.",
 "incabível, pois a lei exige mais de 10 anos de efetivo exercício no cargo ou na função.",
 "cabível, pois o TAC independe do tempo de exercício e da existência de ajustes ou punições anteriores."],
"Requisitos: sem dolo ou má-fé; MAIS DE 5 anos de exercício; sem punição nos últimos 5; nada em curso; sem TAC nos últimos 3.",
"Artigo 267-F - (...) I - não ter agido com dolo ou má-fé; II - ter mais de 5 (cinco) anos de efetivo exercício no cargo ou função; III - não ter sofrido punição de natureza disciplinar nos últimos 5 (cinco) anos; IV - não ter sindicância ou processo disciplinar em curso; V - não ter celebrado Termo de Ajustamento de Conduta nos últimos 3 (três) anos.");

// ===================== LEGISLAÇÃO INTERNA =====================
S = window.S_CASO("q25-int-");

S(EP, "Res. TJSP 963/2025, art. 21",
"No último dia do prazo, dia útil, o eproc ficou fora do ar por falha certificada do Tribunal: das 9h às 11h30 e, depois, das 23h30 às 23h40. O advogado Sandro não conseguiu peticionar. De acordo com a Resolução nº 963/2025, o prazo",
["será prorrogado, em razão da indisponibilidade ocorrida depois das 23h.",
 "será prorrogado, em razão da indisponibilidade ocorrida na parte da manhã.",
 "não será prorrogado, pois a soma da noite foi inferior a 60 minutos.",
 "não será prorrogado, pois a falha da manhã não alcançou o horário de expediente.",
 "será prorrogado, desde que a parte requeira ao juiz a devolução do prazo."],
"Manhã (0h01 às 11h59): NÃO prorroga. Das 12h às 23h: só se passar de 60 minutos, somados. Das 23h01 à 0h: QUALQUER período prorroga para o dia útil seguinte à retomada.",
"Art. 21. Os prazos que se vencerem no dia de indisponibilidade do sistema serão prorrogados para o dia útil seguinte à retomada do funcionamento, quando: I - a indisponibilidade for superior a 60 (sessenta) minutos, ininterruptos ou não, e ocorrer entre 12h00min e 23h00min; II - a indisponibilidade ocorrer por qualquer período entre 23h01min e 00h00min.");

S(EP, "Res. TJSP 963/2025, arts. 11 e 14",
"Uma ação ajuizada antes da implantação do eproc tramita no sistema legado. O advogado Tadeu protocolou, por engano, uma petição intermediária dessa ação no eproc e pediu ao escrevente que a transferisse para o sistema certo. Conforme a Resolução nº 963/2025, a petição",
["não produz os efeitos jurídicos, pois a identificação do sistema correto cabe exclusivamente ao peticionante.",
 "produz os efeitos jurídicos desde o protocolo, cabendo ao cartório remetê-la ao sistema legado no prazo de 24 horas.",
 "produz os efeitos jurídicos, desde que o peticionante regularize o ato no prazo de 5 dias da intimação.",
 "não produz os efeitos jurídicos, salvo se o juiz ratificar o protocolo no prazo de 5 dias da conclusão.",
 "produz os efeitos jurídicos, pois o eproc e o sistema legado integram o mesmo Poder Judiciário estadual."],
"Processo antigo continua no LEGADO até o encerramento, salvo migração. Errou o sistema: responsabilidade EXCLUSIVA do peticionante, sem efeitos jurídicos.",
"Art. 14. A identificação do sistema processual correto e a prática do respectivo ato processual competem exclusivamente ao peticionante, sob pena de não produção dos respectivos efeitos jurídicos.");

S(EP, "Res. TJSP 963/2025, art. 26",
"No último dia do prazo, a advogada Úrsula entrou no eproc às 23h50, começou a enviar a petição às 23h58 e a transmissão integral só terminou à 0h03 do dia seguinte. O relógio do computador dela marcava 23h57 no fim do envio. O ato é",
["intempestivo, pois a petição deve ser transmitida integralmente até as 24 horas do último dia, pelo horário de Brasília.",
 "tempestivo, pois se considera o horário de início do acesso da usuária ao sistema, ocorrido ainda no último dia do prazo.",
 "tempestivo, pois se considera o horário registrado pelo equipamento do remetente no momento do término do envio.",
 "intempestivo, pois a petição eletrônica deve ser transmitida integralmente até as 23 horas do último dia do prazo.",
 "tempestivo, pois a lei concede tolerância de dez minutos para a conclusão da transmissão iniciada dentro do prazo."],
"Vale a transmissão INTEGRAL até as 24 h, horário de Brasília. Não valem: a hora da conexão, a hora do login nem o relógio do computador do usuário.",
"Art. 26, § 1º Quando o ato for praticado para atender prazo processual, será considerado tempestivo aquele transmitido integralmente até as 24 (vinte e quatro) horas do seu último dia. § 2º O eproc considerará o horário oficial de Brasília - DF. § 3º Não serão considerados para efeito de tempestividade o horário inicial da conexão do usuário à rede mundial de computadores, o horário inicial do acesso do usuário ao eproc ou os horários registrados pelos equipamentos do remetente.");

S(EP, "Res. TJSP 963/2025, art. 28",
"A escrevente Vilma recebeu pedido para certificar, manualmente, o trânsito em julgado já lançado de forma automática no eproc. O sistema funcionava normalmente. De acordo com a Resolução nº 963/2025, Vilma",
["não deve certificar, pois o evento registrado no sistema equivale à certificação da prática do ato.",
 "deve certificar, pois o trânsito em julgado depende sempre de certidão assinada por servidor.",
 "não deve certificar, salvo se houver requerimento da parte acompanhado do recolhimento da taxa devida.",
 "deve certificar no prazo de 24 horas, pois o evento automático tem valor apenas informativo.",
 "não deve certificar, pois a certidão manual foi extinta, até mesmo em caso de falha do sistema."],
"O EVENTO já é a certidão. Certidão manual só se a geração automática parar, e apenas durante a interrupção (por isso a última alternativa está errada).",
"Art. 28. Os eventos registrados na movimentação ou registros do processo no sistema eproc equivalem à certificação da prática do ato processual para todos os fins de direito. § 1º Os eventos de abertura de conclusão, (...) publicação de pauta e de trânsito em julgado, dentre outros realizados pelo sistema, não serão objeto de certificação manual pelas unidades judiciais, salvo eventual interrupção na funcionalidade de geração automática (...).");

S(EP, "Res. TJSP 963/2025, art. 34",
"Em processo que tramita no eproc, o advogado de Zélia, autora da ação, vai agravar de instrumento. O escrevente foi consultado sobre onde protocolar e quais peças juntar. Conforme a Resolução nº 963/2025, o agravo será interposto",
["no sistema de primeiro grau, por link apropriado, dispensada a juntada das peças existentes no processo.",
 "diretamente no sistema do tribunal, com a juntada das peças obrigatórias extraídas do processo.",
 "no sistema de primeiro grau, por link apropriado, com a juntada das peças obrigatórias e facultativas do processo.",
 "diretamente no sistema do tribunal, dispensada a juntada das peças existentes no processo.",
 "no sistema de primeiro grau e processado nos próprios autos da ação, com a mesma numeração."],
"PARTE agrava pelo 1º GRAU (link), e o recurso vira autos APARTADOS com número novo no 2º grau. Só quem NÃO é parte interpõe direto no tribunal.",
"Art. 34. Os agravos de instrumento tirados de processos que tramitam pelo sistema eproc serão interpostos no sistema de primeiro grau, por intermédio do link apropriado (...). § 1º A parte agravante juntará apenas a petição inicial do agravo de instrumento com as suas razões, (...) dispensada a juntada de quaisquer peças existentes no processo de primeiro grau.");

S(T, "Res. TJSP 850/2021, art. 11",
"Quatro escreventes pediram teletrabalho: Ari, com 14 meses de estágio probatório; Bela, punida com repreensão há 18 meses; Ciro, removido para a unidade há 4 meses; e Dalila, com conceito positivo na última avaliação. Ari e Dalila não têm outra restrição. De acordo com a Resolução nº 850/2021, NÃO estão impedidos",
["Ari e Dalila, apenas.",
 "Bela e Dalila, apenas.",
 "Dalila, apenas.",
 "Ari, Ciro e Dalila, apenas.",
 "Ari e Ciro, apenas."],
"Vedações: PRIMEIRO ANO do probatório (Ari já passou); penalidade nos 2 anos anteriores (Bela); remoção nos últimos 6 meses (Ciro). A prova de 2025 usou justamente um servidor em estágio probatório com dois anos.",
"Art. 11. É vedada a participação em teletrabalho aos(às) servidores(as) que: (...) II - tenham sofrido penalidade disciplinar nos 2 (dois) anos anteriores à solicitação; (...) IV - tenham sido relotados(as) pelo processo de remoção, nos últimos 6 (seis) meses; V - não tenham alcançado conceito positivo na avaliação de desempenho mais recente; VI - estejam no primeiro ano do estágio probatório.");

S(T, "Res. TJSP 850/2021, art. 9º",
"Um ofício judicial de PRIMEIRO GRAU, que não é gabinete, tem 13 servidores. O gestor precisa calcular quantos, no máximo, podem estar em teletrabalho. Segundo a Resolução nº 850/2021, o número é",
["7.", "6.", "10.", "9.", "13."],
"Primeiro grau (exceto gabinetes): até 50%, arredondando a fração para o inteiro imediatamente SUPERIOR: 13 × 50% = 6,5 = 7. O limite de 70% (que daria 10) é das unidades ligadas à Presidência, Vice, Corregedoria e Presidências de Seção.",
"Art. 9º, III - nas unidades de primeiro grau, com exceção dos gabinetes, a quantidade de servidores(as) em teletrabalho, por unidade, será de até 50% (cinquenta por cento) do quadro, arredondadas as frações para o primeiro número inteiro imediatamente superior;");

S(T, "Res. TJSP 850/2021, arts. 13 e 19",
"Denúncia identificada e motivada relatou que Everton descumpria deveres do teletrabalho. Ouvido, ele foi desligado do regime por não atingir as metas. De acordo com a Resolução nº 850/2021, os prazos para prestar esclarecimentos ao gestor e para retornar ao trabalho presencial são, correta e respectivamente, de",
["2 dias úteis e até 5 dias úteis.",
 "5 dias úteis e até 2 dias úteis.",
 "2 dias corridos e até 10 dias corridos.",
 "5 dias corridos e até 30 dias corridos.",
 "24 horas e até 5 dias úteis."],
"Esclarecimentos: 2 dias ÚTEIS. Retorno: até 5 dias ÚTEIS, mantido o plano de trabalho no período. E quem sai por metas ou regras fica 6 meses sem poder voltar (art. 11, III).",
"Art. 13. (...) o(a) servidor(a) deverá prestar, em 2 (dois) dias úteis, esclarecimentos ao(à) gestor(a) da unidade (...). Art. 19, § 1º Em caso de cessação do teletrabalho, o(a) servidor(a) terá o prazo de até 5 (cinco) dias úteis para retorno ao trabalho presencial (...).");

S(LC, "LC SP 1.111/2010, arts. 13, 21 e 22",
"O escrevente Fausto está no grau intermediário do seu nível há um ano. A colega Graça está há um ano no ÚLTIMO grau do nível dela. Ambos tiveram avaliação positiva. De acordo com a Lei Complementar nº 1.111/2010, em tese, poderão participar, correta e respectivamente, dos processos de",
["progressão e promoção.",
 "promoção e progressão.",
 "progressão e acesso.",
 "acesso e promoção.",
 "promoção e acesso."],
"PROGRESSÃO: grau para o imediatamente superior, mesma referência e MESMO NÍVEL. PROMOÇÃO: muda de NÍVEL, a partir do ÚLTIMO grau. As duas: interstício de 1 ano. ACESSO: cargo em comissão de chefia.",
"Art. 13. A Progressão é a passagem do servidor de cargo de provimento efetivo de um grau para o imediatamente superior, dentro da mesma referência e nível. Art. 21. A Promoção é a passagem do servidor de cargo de provimento efetivo para o de nível e grau imediatamente superior, dentro da mesma referência. Art. 22. Poderá participar da Promoção o servidor que tenha cumprido, no último grau do nível em que se encontrar, o interstício mínimo de 1 (um) ano de efetivo exercício.");

S(LC, "LC SP 1.111/2010, art. 30",
"Hermes, escrevente, pretende ser Chefe de Seção Judiciário; sua irmã Inês, também servidora efetiva, quer ser Diretora. Os dois perguntam qual a parcela desses cargos reservada a servidores efetivos do Tribunal. Segundo a Lei Complementar nº 1.111/2010, as parcelas são, correta e respectivamente,",
["a totalidade e 70%.",
 "90% e 70%.",
 "a totalidade e 90%.",
 "70% e a totalidade.",
 "90% e 50%."],
"Chefe de Seção: 100%. Supervisor: no MÍNIMO 90%. Coordenador: 90%. Diretor: 70%.",
"Art. 30. (...) I - em sua totalidade, os de Chefe de Seção Judiciário e Chefe de Seção Técnica Judiciário; II - no mínimo 90% (noventa por cento), para os de Supervisor de Serviço; III - 90% (noventa por cento), para os de Coordenador; IV - 70% (setenta por cento), para os de Diretor.");

S(N, "NSCGJ, art. 85",
"O escrivão recebeu três documentos para assinatura: (1) ofício geral de comunicação dirigido a um banco; (2) ofício dirigido ao delegado de polícia; (3) alvará de soltura. Não há determinação do juiz em sentido contrário. Conforme as Normas de Serviço da Corregedoria, o escrivão pode assinar, declarando que o faz por ordem do juiz,",
["apenas o documento 1.",
 "apenas os documentos 1 e 2.",
 "apenas o documento 2.",
 "apenas os documentos 1 e 3.",
 "os documentos 1, 2 e 3."],
"Regra: escrivão assina. Subscrição do JUIZ é obrigatória em prisão e soltura, alvarás, busca e apreensão, arrombamento, desconto de pensão e documentos dirigidos a AUTORIDADES (delegado, prefeito, MP...). Cobrado em 2025.",
"Art. 85, § 1º A subscrição do juiz é obrigatória quando: I - a lei ou estas Normas de Serviço expressamente o exigirem (por exemplo, (...) alvará de soltura, alvarás em geral (...)); II - houver determinação de desconto de pensão alimentícia; III - os documentos ou papéis forem dirigidos a autoridades (por exemplo, (...) chefe do Poder Executivo; Delegados de Polícia (...)).");

S(N, "NSCGJ, arts. 158 a 161",
"Dois advogados inscritos na OAB, sem procuração, foram ao balcão: Jonas quer os autos de um processo físico EM ANDAMENTO; Karina, os de um processo físico FINDO. Nenhum corre em segredo de justiça. Conforme as Normas de Serviço da Corregedoria, é correto afirmar que",
["Jonas pode retirar os autos para cópia por 1 hora, e Karina pode fazer carga pelo prazo de 10 dias.",
 "Jonas pode fazer carga pelo prazo de 10 dias, e Karina pode retirar os autos para cópia por 1 hora.",
 "Jonas e Karina podem apenas examinar os autos no balcão, pois a retirada exige procuração em qualquer caso.",
 "Jonas pode retirar os autos para cópia por 2 horas, e Karina pode fazer carga pelo prazo de 5 dias.",
 "Jonas não pode retirar os autos nem para cópia, e Karina pode fazer carga pelo prazo de 10 dias."],
"Sem procuração: EM ANDAMENTO = 1 HORA para cópia. FINDO e público = carga de 10 DIAS.",
"Art. 158. (...) poderão os advogados ou estagiários de Direito, regularmente inscritos na OAB, que não tenham sido constituídos procuradores de quaisquer das partes, retirar os autos para cópia, pelo período de 1 (uma) hora (...). Art. 161. (...) ressalvado, nos processos findos e que não estejam sujeitos a segredo de justiça, a carga por advogado mesmo sem procuração, pelo prazo de 10 (dez) dias.");

S(N, "NSCGJ, art. 99",
"O ofício enviado a uma empresa para prestar informações completou 30 dias sem resposta, e o processo ficou parado no cartório. Segundo as Normas de Serviço da Corregedoria, o ofício de justiça deverá",
["reiterar a diligência uma única vez e, se não atendido, abrir conclusão ao juiz.",
 "reiterar a diligência até três vezes e, se não atendido, abrir conclusão ao juiz.",
 "abrir imediatamente conclusão ao juiz, vedada a reiteração sem ordem expressa.",
 "aguardar mais 30 dias e, se não atendido, reiterar a diligência uma única vez.",
 "arquivar provisoriamente os autos, intimando as partes para dar andamento ao feito."],
"30 dias sem andamento = REITERA UMA única vez = não atendido = CONCLUSÃO.",
"Art. 99, parágrafo único. Decorrido o prazo de 30 (trinta) dias, o ofício de justiça reiterará a diligência uma única vez e, em caso de não atendimento, será aberta conclusão ao juiz, para as providências cabíveis.");

S(N, "NSCGJ, arts. 89 e 91",
"Ao formar um processo físico, o escrevente Lázaro percebeu que o primeiro volume chegaria a 206 folhas se a petição fosse mantida junto de seus documentos anexos. Notou também que duas folhas haviam recebido o número 188. Segundo as Normas de Serviço da Corregedoria, Lázaro deverá",
["manter a peça com os anexos, ainda que ultrapasse 200 folhas, e acrescentar letra à folha repetida, certificando.",
 "encerrar o volume exatamente na folha 200 e acrescentar letra à folha repetida, certificando a ocorrência.",
 "manter a peça com os anexos, ainda que ultrapasse 200 folhas, e renumerar todas as folhas seguintes à repetida.",
 "encerrar o volume exatamente na folha 200 e renumerar todas as folhas seguintes à repetida, certificando.",
 "manter a peça com os anexos somente com autorização do Corregedor Geral e deixar a folha repetida sem anotação."],
"Limite de 200 folhas, salvo ordem judicial ou para NÃO SEPARAR a peça dos anexos. RENUMERAR é vedado; número repetido recebe letra (188-a, 188-b) e certidão.",
"Art. 89. Os autos de processos não excederão de 200 (duzentas) folhas em cada volume, salvo determinação judicial expressa em contrário ou para manter peça processual com seus documentos anexos (...). Art. 91, § 1º Em caso de erro na numeração, certificar-se-á a ocorrência, sendo vedada a renumeração. § 2º Na hipótese de numeração repetida, acrescentar-se-á apenas uma letra do alfabeto, em sequência (188-a, 188-b, 188-c etc.), certificando-se.");

S(N, "NSCGJ, art. 132",
"Por telefone, um advogado pediu à escrevente Mafalda informações sobre os atos e termos de um processo que não corre em segredo de justiça. Identificou-se e informou o número da OAB. De acordo com as Normas de Serviço da Corregedoria, Mafalda",
["não poderá prestar as informações por telefone, vedação que alcança advogados, Ministério Público, partes e público em geral.",
 "poderá prestar as informações por telefone, pois a vedação se restringe às partes e aos processos que correm em segredo de justiça.",
 "poderá prestar as informações por telefone, pois a vedação alcança as partes e o público, mas não os advogados.",
 "não poderá prestar as informações por telefone, salvo se o advogado tiver procuração juntada aos autos do processo.",
 "poderá prestar as informações por telefone, desde que registre o atendimento no sistema informatizado oficial."],
"A vedação é ampla: advogados, MP, partes e público em geral, sem exceção para quem tem procuração.",
"Art. 132, parágrafo único. É vedado ao servidor dos ofícios de justiça prestar informações por telefone aos advogados, aos membros do Ministério Público, às partes e ao público em geral acerca dos atos e termos do processo.");

S(R, "RITJSP, arts. 123 e 124",
"A data de uma sessão de julgamento recaiu em feriado, e não houve deliberação em contrário. Entre os casos previstos para o dia, havia apelações incluídas em pauta e um habeas corpus que não foi incluído. Conforme o Regimento Interno do TJSP,",
["as apelações serão julgadas na sessão ordinária seguinte, sem nova publicação, e o habeas corpus independe de pauta.",
 "as apelações serão julgadas na sessão ordinária seguinte, mediante nova publicação, e o habeas corpus independe de pauta.",
 "as apelações serão julgadas na sessão ordinária seguinte, sem nova publicação, e o habeas corpus depende de inclusão em pauta.",
 "as apelações voltarão ao relator para novo pedido de dia, e o habeas corpus será julgado de forma monocrática pelo relator.",
 "as apelações serão julgadas no primeiro dia útil seguinte ao feriado, e o habeas corpus depende de inclusão em pauta."],
"Feriado: sessão ordinária SEGUINTE, INDEPENDENTEMENTE de nova publicação (em 2025 a banca trocou por \"mediante nova publicação\"). Sem pauta: HC, desaforamento, conflitos e embargos de declaração em matéria CRIMINAL.",
"Art. 124. Salvo deliberação em contrário, recaindo a data da sessão em feriado ou dia em que não haja expediente forense, os feitos incluídos em pauta serão julgados na sessão ordinária seguinte, independentemente de nova publicação.");

S(R, "RITJSP, arts. 118 a 122",
"Marcada para as 14 h, uma audiência no Tribunal não havia começado às 14h35, porque o magistrado responsável não comparecera. Os presentes se retiraram. Em outro caso, a parte Noêmia encontrou erro em uma ata já publicada. Conforme o Regimento Interno do TJSP,",
["os presentes podiam retirar-se, registrado o fato em livro próprio, e Noêmia poderá reclamar do erro em 48 horas.",
 "os presentes deviam aguardar por 1 hora, e Noêmia poderá reclamar do erro no prazo de 48 horas da publicação.",
 "os presentes podiam retirar-se, registrado o fato em livro próprio, e Noêmia poderá reclamar do erro em 5 dias.",
 "os presentes podiam retirar-se, e a reclamação de Noêmia contra a ata suspenderá o prazo para o recurso.",
 "os presentes deviam aguardar por 1 hora, e a reclamação de Noêmia contra a ata interromperá o prazo recursal."],
"30 MINUTOS de tolerância. Erro na ata: 48 HORAS, e a reclamação NÃO suspende o prazo para recurso.",
"Art. 118. Se, até trinta minutos após a hora marcada, o magistrado responsável pela audiência não houver comparecido, poderão os presentes retirar-se, registrado o fato em livro próprio. Art. 122. O interessado, mediante petição dirigida ao presidente da sessão, poderá reclamar contra erro contido em ata, dentro de quarenta e oito horas (...). Parágrafo único. A reclamação não suspenderá o prazo para recurso (...).");

// ===================== PESSOA COM DEFICIÊNCIA =====================
S = window.S_CASO("q25-pcd-");

S(PD, "Lei 13.146/2015, art. 4º",
"Oferecida vaga reservada a pessoa com deficiência em um curso, Otto, cadeirante, preferiu concorrer às vagas gerais. A escola respondeu que ele era obrigado a usar a reserva e, ao saber que ele precisaria de uma mesa adaptada, recusou-se a providenciá-la. À luz da Lei nº 13.146/2015, a escola",
["errou nos dois pontos, pois ele não é obrigado a usar ação afirmativa e a recusa de adaptação razoável é discriminação.",
 "errou somente quanto à mesa, pois a pessoa com deficiência deve concorrer sempre às vagas que lhe são reservadas por lei.",
 "errou somente quanto à vaga, pois a recusa de adaptação só é discriminação quando há intenção de prejudicar.",
 "acertou nos dois pontos, pois a reserva é obrigatória e a adaptação depende da disponibilidade de recursos.",
 "errou nos dois pontos, mas a recusa da mesa configura apenas barreira arquitetônica, e não ato discriminatório."],
"Benefício de ação afirmativa é OPÇÃO da pessoa. Discriminação inclui ação ou OMISSÃO, com propósito OU EFEITO, e a RECUSA de adaptação razoável e de tecnologia assistiva.",
"Art. 4º, § 1º Considera-se discriminação em razão da deficiência toda forma de distinção, restrição ou exclusão, por ação ou omissão, que tenha o propósito ou o efeito de prejudicar, impedir ou anular o reconhecimento ou o exercício dos direitos (...), incluindo a recusa de adaptações razoáveis e de fornecimento de tecnologias assistivas. § 2º A pessoa com deficiência não está obrigada à fruição de benefícios decorrentes de ação afirmativa.");

S(PD, "Lei 13.146/2015, art. 9º",
"Pascoal, pessoa com deficiência, foi ao fórum com seu atendente pessoal. Pediu atendimento prioritário no balcão, para os dois, e prioridade na tramitação de dois processos: o dele e o do atendente, em que Pascoal não é parte nem interessado. De acordo com a Lei nº 13.146/2015, a prioridade",
["de atendimento estende-se ao atendente, mas a de tramitação processual alcança somente o processo de Pascoal.",
 "de atendimento e a de tramitação processual estendem-se ao atendente, que tem os mesmos direitos de Pascoal.",
 "de atendimento não se estende ao atendente, mas a de tramitação processual alcança o processo de ambos.",
 "de atendimento e a de tramitação processual são exclusivas da pessoa com deficiência, sem nenhuma extensão.",
 "de atendimento estende-se ao atendente somente nos serviços de emergência, observados os protocolos médicos."],
"Extensivo ao acompanhante ou atendente pessoal, EXCETO os incisos VI (restituição de imposto de renda) e VII (tramitação processual em que a pessoa for parte ou interessada).",
"Art. 9º, § 1º Os direitos previstos neste artigo são extensivos ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal, exceto quanto ao disposto nos incisos VI e VII deste artigo.");

S(PD, "Lei 13.146/2015, arts. 11 a 13",
"Rosana, pessoa com deficiência em situação de curatela, foi levada ao hospital. Primeiro, propuseram uma cirurgia eletiva; horas depois, ela sofreu uma parada cardíaca, com risco de morte. À luz da Lei nº 13.146/2015, é correto afirmar que",
["na cirurgia eletiva deve ser assegurada a participação de Rosana, no maior grau possível, e na emergência com risco de morte ela pode ser atendida sem consentimento.",
 "na cirurgia eletiva basta o consentimento do curador, dispensada a participação de Rosana, e na emergência com risco de morte ela pode ser atendida sem consentimento.",
 "na cirurgia eletiva deve ser assegurada a participação de Rosana, no maior grau possível, e na emergência com risco de morte o consentimento continua indispensável.",
 "na cirurgia eletiva e na emergência com risco de morte, basta a decisão do médico responsável, resguardado o superior interesse de Rosana.",
 "na cirurgia eletiva e na emergência com risco de morte, é indispensável autorização judicial, por se tratar de pessoa em situação de curatela."],
"Curatela não elimina a PARTICIPAÇÃO da pessoa. Sem consentimento, só em RISCO DE MORTE e EMERGÊNCIA em saúde.",
"Art. 12, § 1º Em caso de pessoa com deficiência em situação de curatela, deve ser assegurada sua participação, no maior grau possível, para a obtenção de consentimento. Art. 13. A pessoa com deficiência somente será atendida sem seu consentimento prévio, livre e esclarecido em casos de risco de morte e de emergência em saúde, resguardado seu superior interesse e adotadas as salvaguardas legais cabíveis.");

S(PD, "Lei 13.146/2015, art. 34",
"Aprovada em entrevista de emprego, Samira, que tem baixa visão, foi recusada no exame admissional porque a empresa exigia \"aptidão plena\". O colega Tércio, com deficiência, foi admitido com salário menor que o dos demais, embora fizesse trabalho de igual valor. À luz da Lei nº 13.146/2015, a empresa agiu de forma",
["ilegal nos dois casos, pois são vedadas a exigência de aptidão plena e a remuneração inferior por trabalho de igual valor.",
 "ilegal somente no caso de Samira, pois a remuneração pode variar livremente conforme a produtividade esperada do trabalhador.",
 "ilegal somente no caso de Tércio, pois o exame admissional pode exigir aptidão plena para o exercício do cargo.",
 "legal nos dois casos, pois a empresa privada tem liberdade para definir critérios de admissão e de remuneração.",
 "ilegal nos dois casos, desde que a empresa tenha cem ou mais empregados e esteja sujeita à reserva legal de vagas."],
"A vedação abrange recrutamento, seleção, contratação, EXAMES ADMISSIONAL e periódico, ascensão e a exigência de APTIDÃO PLENA. E vale para pessoas jurídicas de qualquer natureza e porte.",
"Art. 34, § 2º A pessoa com deficiência tem direito (...) a condições justas e favoráveis de trabalho, incluindo igual remuneração por trabalho de igual valor. § 3º É vedada restrição ao trabalho da pessoa com deficiência e qualquer discriminação em razão de sua condição, inclusive nas etapas de recrutamento, seleção, contratação, admissão, exames admissional e periódico (...), bem como exigência de aptidão plena.");
})();
