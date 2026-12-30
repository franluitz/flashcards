// =============================================================
// LEITURA DA LEI SECA – ESTATUTO DOS SERVIDORES DE SP (Lei nº 10.261/1968)
// Texto legal: domínio público. Anos = provas do TJ-SP já cobradas
// (algumas de 2023/24 são da prova de Oficial de Justiça do TJ-SP).
// "Vunesp" = caiu em prova da VUNESP sem ano informado.
// ==trecho== = grifo do app. Dicas 💡 = comentários próprios do app.
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];
const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "estatuto",
  titulo: "Estatuto (Lei 10.261)",
  sub: "Estatuto dos Funcionários Públicos Civis de SP – provimento, posse, exercício, deveres, proibições, penalidades, prescrição, sindicância, processo administrativo, recursos e revisão",
  secoes: [

  { titulo: "Disposições preliminares",
    sub: "Título I – arts. 1º a 10",
    arts: [
    A("1º", "Abrangência", [
      ["caput", "Esta lei institui o regime jurídico dos funcionários públicos civis do Estado."],
      ["Parágrafo único", "As suas disposições, ==exceto no que colidirem com a legislação especial==, aplicam-se aos funcionários ==dos 3 Poderes do Estado e aos do Tribunal de Contas do Estado==.", "2023"]
    ]),
    A("2º", "A quem NÃO se aplica", [
      ["caput", "As disposições desta lei ==não se aplicam aos empregados das autarquias, entidades paraestatais e serviços públicos de natureza industrial==, ressalvada a situação daqueles que, por lei anterior, já tenham a qualidade de funcionário público.", "2023"],
      ["Parágrafo único", "Os direitos, vantagens e regalias dos funcionários públicos só poderão ser estendidos aos empregados das entidades a que se refere este artigo ==na forma e condições que a lei estabelecer==.", "2023"]
    ]),
    A("3º", "Funcionário público", [
      ["caput", "Funcionário público, para os fins deste Estatuto, é a ==pessoa legalmente investida em cargo público==.", "2024"]
    ]),
    A("4º a 9º", "Conceitos: cargo, classe, carreira, quadro", [
      ["caput", "Art. 4º Cargo público é o ==conjunto de atribuições e responsabilidades== cometidas a um funcionário.\nArt. 5º Os cargos públicos são ==isolados ou de carreira==.\nArt. 6º Aos cargos públicos serão atribuídos valores determinados por referências numéricas, seguidas de letras em ordem alfabética, indicadoras de graus. Parágrafo único – O conjunto de referência e grau constitui o ==padrão== do cargo.\nArt. 7º ==Classe== é o conjunto de ==cargos da mesma denominação==.\nArt. 9º ==Quadro== é o conjunto de ==carreiras e de cargos isolados==."],
      ["Art. 8º", "==Carreira== é o conjunto de ==classes da mesma natureza de trabalho==, escalonadas segundo o nível de complexidade e o grau de responsabilidade.", "Vunesp"]
    ], "Escadinha: CARGO (atribuições) → CLASSE (cargos de mesmo nome) → CARREIRA (classes da mesma natureza) → QUADRO (carreiras + cargos isolados)."),
    A("10", "Desvio de função", [
      ["caput", "É vedado atribuir ao funcionário serviços diversos dos inerentes ao seu cargo, ==exceto as funções de chefia e direção e as comissões legais==."]
    ])
    ]
  },

  { titulo: "Provimento e formas de nomeação",
    sub: "Título II, Capítulos I e II",
    arts: [
    A("11", "Formas de provimento", [
      ["caput", "Os cargos públicos serão providos por:\nI – ==nomeação==;\nII – ==transferência==;\nIII – ==reintegração==;\nIV – ==acesso==;\nV – ==reversão==;\nVI – ==aproveitamento==; e\nVII – ==readmissão==.", "Vunesp"]
    ], "7 formas: NoTRe A ReAR → Nomeação, Transferência, Reintegração, Acesso, Reversão, Aproveitamento, Readmissão. Readaptação e remoção NÃO estão nessa lista."),
    A("12", "Sem candidato habilitado", [
      ["caput", "Não havendo candidato habilitado em concurso, os cargos vagos, isolados ou de carreira, só poderão ser ocupados ==no regime da legislação trabalhista, até o prazo máximo de 2 (dois) anos==, considerando-se findo o contrato após esse período, ==vedada a recondução=="]
    ]),
    A("13", "Formas de nomeação", [
      ["caput", "As nomeações serão feitas:\nI – em ==caráter vitalício==, nos casos expressamente previstos na Constituição do Brasil;\nII – ==em comissão==, quando se tratar de cargo que em virtude de lei assim deva ser provido; e\nIII – em ==caráter efetivo==, quando se tratar de cargo de provimento dessa natureza.", "2023/24"]
    ]),
    A("14", "Concurso público", [
      ["caput", "A nomeação para cargo público de provimento efetivo será precedida de concurso público de provas ou de provas e títulos."],
      ["Parágrafo único", "As provas serão avaliadas na escala de ==0 (zero) a 100 (cem) pontos== e aos títulos serão atribuídos, ==no máximo, 50 (cinquenta) pontos==.", "2024"]
    ]),
    A("20", "Ordem de nomeação", [
      ["caput", "A nomeação obedecerá à ==ordem de classificação== no concurso."]
    ])
    ]
  },

  { titulo: "Substituição, transferência, reintegração, acesso, reversão, aproveitamento, readmissão, readaptação e remoção",
    sub: "Título II, Capítulos III a XI",
    arts: [
    A("23 e 24", "Substituição", [
      ["caput", "Art. 23. Haverá substituição no ==impedimento legal e temporário do ocupante de cargo de chefia ou de direção==.\nParágrafo único – Ocorrendo a vacância, o substituto passará a responder pelo expediente da unidade ou órgão correspondente até o provimento do cargo.\nArt. 24. A substituição, que ==recairá sempre em funcionário público==, quando não for automática, dependerá da expedição de ato de autoridade competente.\n§ 1º O substituto exercerá o cargo enquanto durar o impedimento do respectivo ocupante.\n§ 2º O substituto, durante todo o tempo em que exercer a substituição terá direito a perceber o ==valor do padrão e as vantagens pecuniárias inerentes ao cargo do substituído e mais as vantagens pessoais== a que fizer jus.\n§ 3º O substituto perderá, durante o tempo da substituição, o vencimento ou a remuneração e demais vantagens pecuniárias inerentes ao seu cargo, ==se pelo mesmo não optar==."]
    ]),
    A("26 a 29", "Transferência", [
      ["caput", "Art. 26. O funcionário poderá ser transferido de um para outro ==cargo de provimento efetivo==.\nArt. 27. As transferências serão feitas ==a pedido do funcionário ou \"ex-officio\"==, atendidos sempre a conveniência do serviço e os requisitos necessários ao provimento do cargo.\nArt. 28. A transferência será feita para cargo do mesmo padrão de vencimento ou de igual remuneração, ==ressalvados os casos de transferência a pedido, em que o vencimento ou a remuneração poderá ser inferior==.\nArt. 29. A transferência por permuta se processará a requerimento de ambos os interessados e de acordo com o prescrito neste capítulo."]
    ]),
    A("30", "Reintegração", [
      ["caput", "A reintegração é o reingresso no serviço público, decorrente da ==decisão judicial passada em julgado==, ==com ressarcimento de prejuízos== resultantes do afastamento.", "Vunesp"]
    ], "Reintegração = volta por decisão JUDICIAL transitada, COM ressarcimento. Readmissão (art. 39) = volta SEM ressarcimento."),
    A("31 e 32", "Como se faz a reintegração", [
      ["caput", "Art. 31. A reintegração será feita no cargo anteriormente ocupado e, se este houver sido transformado, no cargo resultante.\n§ 1º Se o cargo estiver preenchido, o seu ocupante será exonerado, ou, se ocupava outro cargo, a este será ==reconduzido, sem direito a indenização==.\n§ 2º Se o cargo houver sido extinto, a reintegração se fará em cargo equivalente, respeitada a habilitação profissional, ou, não sendo possível, ficará o reintegrado em ==disponibilidade== no cargo que exercia.\nArt. 32. Transitada em julgado a sentença, será expedido o decreto de reintegração no prazo máximo de ==30 (trinta) dias==."]
    ]),
    A("33 e 34", "Acesso", [
      ["caput", "Art. 33. Acesso é a ==elevação do funcionário, dentro do respectivo quadro== a cargo da mesma natureza de trabalho, de ==maior grau de responsabilidade e maior complexidade== de atribuições, obedecido o interstício na classe e as exigências a serem instituídas em regulamento.\n§ 1º Serão reservados para acesso os cargos cujas atribuições exijam experiência prévia do exercício de outro cargo.\n§ 2º O acesso será feito mediante ==aferição do mérito== dentre titulares de cargos cujo exercício proporcione a experiência necessária ao desempenho das atribuições dos cargos referidos no parágrafo anterior.", "Vunesp"],
      ["Art. 34", "Será de ==3 (três) anos de efetivo exercício== o interstício para concorrer ao acesso."]
    ]),
    A("35 e 36", "Reversão", [
      ["caput", "Art. 35. Reversão é o ato pelo qual o ==aposentado reingressa== no serviço público ==a pedido ou ex-officio==.\n§ 1º A reversão ex-officio será feita quando ==insubsistentes as razões que determinaram a aposentadoria por invalidez==.\n§ 2º ==Não poderá reverter à atividade o aposentado que contar mais de 58 (cinquenta e oito) anos de idade==.\n§ 3º No caso de reversão ex-officio, ==será permitido o reingresso além do limite== previsto no parágrafo anterior.\n§ 4º A reversão só poderá efetivar-se quando, em inspeção médica, ficar comprovada a capacidade para o exercício do cargo.\n§ 5º Se o laudo médico não for favorável, poderá ser procedida nova inspeção de saúde, para o mesmo fim, decorridos pelo menos ==90 (noventa) dias==.\n§ 6º Será tornada sem efeito a reversão ex-officio e ==cassada a aposentadoria== do funcionário que reverter e não tomar posse ou não entrar em exercício dentro do prazo legal.", "Vunesp"],
      ["Art. 36", "A reversão far-se-á no mesmo cargo.\n§ 1º Em casos especiais, a juízo do Governo, poderá o aposentado reverter em outro cargo, de igual padrão de vencimentos, respeitada a habilitação profissional.\n§ 2º A reversão a pedido, que será feita ==a critério da Administração==, dependerá também da existência de cargo vago, que deva ser provido mediante promoção por merecimento."]
    ], "Reversão = APOSENTADO volta. Limite de 58 anos vale só para a reversão A PEDIDO (a de ofício, por fim da invalidez, pode passar disso)."),
    A("37 e 38", "Aproveitamento", [
      ["caput", "Art. 37. Aproveitamento é o reingresso no serviço público do ==funcionário em disponibilidade==.", "Vunesp"],
      ["Art. 38", "O ==obrigatório== aproveitamento do funcionário em disponibilidade ocorrerá em vagas existentes ou que se verificarem nos quadros do funcionalismo.\n§ 1º O aproveitamento dar-se-á, tanto quanto possível, em cargo de natureza e padrão de vencimentos correspondentes ao que ocupava, ==não podendo ser feito em cargo de padrão superior==.\n§ 2º Se o aproveitamento se der em cargo de padrão inferior ao provento da disponibilidade, terá o funcionário ==direito à diferença==.\n§ 3º Em nenhum caso poderá efetuar-se o aproveitamento sem que, mediante inspeção médica, fique provada a capacidade para o exercício do cargo.\n§ 4º Se o laudo médico não for favorável, poderá ser procedida nova inspeção de saúde, para o mesmo fim, decorridos no mínimo 90 (noventa) dias.\n§ 5º Será tornado sem efeito o aproveitamento e ==cassada a disponibilidade== do funcionário que, aproveitado, não tomar posse e não entrar em exercício dentro do prazo legal.\n§ 6º Será aposentado no cargo anteriormente ocupado, o funcionário em disponibilidade que for julgado incapaz para o serviço público, em inspeção médica.\n§ 7º Se o aproveitamento se der em cargo de provimento em comissão, terá o aproveitado assegurado, no novo cargo, a condição de efetividade que tinha no cargo anteriormente ocupado."]
    ]),
    A("39 e 40", "Readmissão", [
      ["caput", "Art. 39. Readmissão é o ato pelo qual o ==ex-funcionário, demitido ou exonerado==, reingressa no serviço público, ==sem direito a ressarcimento de prejuízos==, assegurada, apenas, a contagem de tempo de serviço em cargos anteriores, para efeito de aposentadoria e disponibilidade.\n§ 1º A readmissão do ex-funcionário demitido será obrigatoriamente precedida de ==reexame do respectivo processo administrativo==, em que fique demonstrado não haver inconveniente, para o serviço público, na decretação da medida.\n§ 2º Observado o disposto no parágrafo anterior, se a demissão tiver sido ==a bem do serviço público, a readmissão não poderá ser decretada antes de decorridos 5 (cinco) anos== do ato demissório.\nArt. 40. A readmissão será feita no cargo anteriormente exercido pelo ex-funcionário ou, se transformado, no cargo resultante da transformação."]
    ]),
    A("41 e 42", "Readaptação", [
      ["caput", "Art. 41. Readaptação é a investidura em ==cargo mais compatível com a capacidade do funcionário== e dependerá ==sempre de inspeção médica==.\nArt. 42. A readaptação ==não acarretará diminuição, nem aumento== de vencimento ou remuneração e será feita ==mediante transferência==."]
    ]),
    A("43 a 45", "Remoção", [
      ["caput", "Art. 43. A remoção, que se processará a pedido do funcionário ou ex-officio, só poderá ser feita:\nI – de uma para outra repartição, da mesma Secretaria; e\nII – de um para outro órgão da mesma repartição.\nParágrafo único – A remoção só poderá ser feita respeitada a lotação de cada repartição.\nArt. 44. A remoção por permuta será processada a requerimento de ambos os interessados, com anuência dos respectivos chefes.\nArt. 45. O funcionário ==não poderá ser removido ou transferido ex-officio== para cargo que deva exercer fora da localidade de sua residência, no período de ==6 (seis) meses antes e até 3 (três) meses após a data das eleições==.\nParágrafo único – Essa proibição vigorará no caso de eleições federais, estaduais ou municipais, isolada ou simultaneamente realizadas."]
    ])
    ]
  },

  { titulo: "Posse e exercício",
    sub: "Título II, Capítulos XII e XIV",
    arts: [
    A("46", "Posse", [
      ["caput", "Posse é o ato que ==investe o cidadão em cargo público==.", "Vunesp"]
    ]),
    A("47", "Requisitos para a posse", [
      ["caput", "São requisitos para a posse em cargo público:\nI – ser ==brasileiro==;\nII – ter completado ==18 (dezoito) anos== de idade;\nIII – estar em dia com as ==obrigações militares==;\nIV – estar no gozo dos ==direitos políticos==;\nV – ter ==boa conduta==;\nVI – gozar de ==boa saúde==, comprovada em inspeção realizada por órgão médico oficial do Estado, para provimento de cargo efetivo, ou mediante apresentação de Atestado de Saúde Ocupacional, expedido por médico registrado no Conselho Regional correspondente, para provimento de cargo em comissão;\nVII – possuir ==aptidão== para o exercício do cargo; e\nVIII – ter atendido às ==condições especiais== prescritas para o cargo.", "2023/24"],
      ["Parágrafo único", "A ==deficiência da capacidade física, comprovadamente estacionária, não será considerada impedimento== para a caracterização da capacidade psíquica e somática a que se refere o item VI deste artigo, desde que tal deficiência não impeça o desempenho normal das funções inerentes ao cargo de cujo provimento se trata.", "2023"]
    ], "Efetivo → inspeção do órgão médico oficial; comissão → Atestado de Saúde Ocupacional de médico com CRM. Efetivo nomeado para comissão fica dispensado do atestado (art. 55)."),
    A("49 a 51", "Termo de posse e procuração", [
      ["caput", "Art. 49. A posse verificar-se-á mediante a ==assinatura de termo== em que o funcionário prometa cumprir fielmente os deveres do cargo. Parágrafo único – O termo será lavrado em livro próprio e assinado pela autoridade que der posse.\nArt. 50. A posse poderá ser tomada ==por procuração== quando se tratar de funcionário ausente do Estado, em comissão do Governo ou, em casos especiais, a critério da autoridade competente.\nArt. 51. A autoridade que der posse deverá verificar, ==sob pena de responsabilidade==, se foram satisfeitas as condições estabelecidas, em lei ou regulamento, para a investidura no cargo."]
    ]),
    A("52", "Prazo para a posse", [
      ["caput", "A posse deverá verificar-se no prazo de ==30 (trinta) dias, contados da data da publicação do ato de provimento== do cargo, no órgão oficial.", "Vunesp"],
      ["§ 1º", "O prazo fixado neste artigo poderá ser ==prorrogado por mais 30 (trinta) dias, a requerimento do interessado==.", "Vunesp"],
      ["§ 2º", "O prazo inicial para a posse do funcionário em férias ou licença, será contado da data em que voltar ao serviço."],
      ["§ 3º", "Se a posse não se der dentro do prazo, será ==tornado sem efeito o ato de provimento==."]
    ], "Não tomou POSSE no prazo → ato de provimento fica SEM EFEITO. Não entrou em EXERCÍCIO no prazo → EXONERAÇÃO (art. 60, § 4º)."),
    A("53", "Suspensão do prazo de posse", [
      ["caput", "A contagem do prazo a que se refere o artigo anterior poderá ser suspensa nas seguintes hipóteses:\nI – por ==até 120 (cento e vinte) dias==, a critério do órgão médico oficial, a partir da data de apresentação do candidato junto ao referido órgão para perícia de sanidade e capacidade física, para fins de ingresso, sempre que a inspeção médica exigir essa providência;\nII – por ==30 (trinta) dias==, mediante a interposição de recurso pelo candidato contra a decisão do órgão médico oficial."],
      ["§ 1º", "O prazo a que se refere o inciso I deste artigo recomeçará a correr sempre que o candidato, sem motivo justificado, deixe de submeter-se aos exames médicos julgados necessários."],
      ["§ 2º", "A interposição de recurso a que se refere o inciso II deste artigo dar-se-á no prazo máximo de ==5 (cinco) dias==, a contar da data de decisão do órgão médico oficial."]
    ]),
    A("57", "Exercício", [
      ["caput", "O exercício é o ato pelo qual o funcionário ==assume as atribuições e responsabilidades do cargo==.", "2023"],
      ["§ 1º", "O início, a interrupção e o reinício do exercício serão registrados no assentamento individual do funcionário."],
      ["§ 2º", "O início do exercício e as alterações que ocorrerem serão comunicados ao órgão competente, pelo chefe da repartição ou serviço em que estiver lotado o funcionário."]
    ]),
    A("60", "Prazo para entrar em exercício", [
      ["caput", "O exercício do cargo terá início dentro do prazo de ==30 (trinta) dias==, contados:\nI – da data da posse; e\nII – da data da publicação oficial do ato, no caso de remoção."],
      ["§ 1º", "Os prazos previstos neste artigo poderão ser ==prorrogados por 30 (trinta) dias==, a requerimento do interessado e a juízo da autoridade competente."],
      ["§ 2º", "No caso de remoção, o prazo para exercício de funcionário em férias ou em licença, será contado da data em que voltar ao serviço."],
      ["§ 3º", "No interesse do serviço público, os prazos previstos neste artigo poderão ser reduzidos para determinados cargos."],
      ["§ 4º", "O funcionário que não entrar em exercício dentro do prazo será ==exonerado=="]
    ]),
    A("61", "Período de trânsito", [
      ["caput", "Em caso de mudança de sede, será concedido um período de trânsito, ==até 8 (oito) dias==, a contar do desligamento do funcionário."]
    ]),
    A("70", "Servidor preso ou pronunciado", [
      ["caput", "O servidor ==preso em flagrante, preventiva ou temporariamente ou pronunciado== será considerado afastado do exercício do cargo, ==com prejuízo da remuneração==, até a condenação ou absolvição transitada em julgado.", "Vunesp"],
      ["§ 1º", "Estando o servidor licenciado, sem prejuízo de sua remuneração, será considerada cessada a licença na data em que o servidor for recolhido à prisão."],
      ["§ 2º", "Se o servidor for, ao final do processo judicial, condenado, o afastamento sem remuneração perdurará até o cumprimento total da pena, em ==regime fechado ou semi-aberto==, salvo na hipótese em que a decisão condenatória determinar a perda do cargo público."]
    ]),
    A("72 a 74", "Mandato eletivo (Estatuto)", [
      ["caput", "Art. 72. O funcionário, quando no desempenho do mandato eletivo ==federal ou estadual, ficará afastado== de seu cargo, com prejuízo do vencimento ou remuneração.\nArt. 73. O exercício do mandato de ==Prefeito, ou o de Vereador, quando remunerado==, determinará o afastamento do funcionário, ==com a faculdade de opção== entre os subsídios do mandato e os vencimentos ou a remuneração do cargo, inclusive vantagens pecuniárias, ainda que não incorporadas. Parágrafo único – O disposto neste artigo aplica-se igualmente à hipótese de nomeação de Prefeito.\nArt. 74. Quando ==não remunerada a vereança==, o afastamento somente ocorrerá ==nos dias de sessão== e desde que o horário das sessões da Câmara coincida com o horário normal de trabalho a que estiver sujeito o funcionário. § 1º Na hipótese prevista neste artigo, o afastamento se dará sem prejuízo de vencimentos e vantagens, ainda que não incorporadas, do respectivo cargo. § 2º É vedada a remoção ou transferência do funcionário durante o exercício do mandato."]
    ], "Atenção: o Estatuto (1968) fala em vereança remunerada/não remunerada; a CF (art. 38) fala em compatibilidade de horários. Leia a pergunta: 'segundo a Lei 10.261' ou 'segundo a Constituição'.")
    ]
  },

  { titulo: "Tempo de serviço e vacância",
    sub: "Título II, Capítulos XV e XVI",
    arts: [
    A("76 e 77", "Contagem do tempo de serviço", [
      ["caput", "Art. 76. O tempo de serviço público, assim considerado o exclusivamente prestado ao Estado e suas Autarquias, será contado ==singelamente para todos os fins==.\nParágrafo único – O tempo de serviço público prestado à União, outros Estados e Municípios, e suas autarquias, anteriormente ao ingresso do funcionário no serviço público estadual, será contado integralmente ==para os efeitos de aposentadoria e disponibilidade==.\nArt. 77. A apuração do tempo de serviço será feita ==em dias==.\n§ 1º Serão computados os dias de efetivo exercício, do registro de frequência ou da folha de pagamento.\n§ 2º O número de dias será convertido em anos, considerados sempre estes como de ==365 (trezentos e sessenta e cinco) dias==.\n§ 3º Feita a conversão de que trata o parágrafo anterior, os dias restantes, ==até 182 (cento e oitenta e dois), não serão computados==, arredondando-se para 1 (um) ano, na aposentadoria compulsória ou por invalidez, quando excederem esse número."]
    ]),
    A("78", "Considerados de efetivo exercício", [
      ["caput", "Serão considerados de efetivo exercício, para todos os efeitos legais, os dias em que o funcionário estiver afastado do serviço em virtude de:\nI – férias;\nII – ==casamento, até 8 (oito) dias==;\nIII – ==falecimento do cônjuge, filhos, pais e irmãos, até 8 (oito) dias==;\nIV – ==falecimento dos avós, netos, sogros, do padrasto ou madrasta, até 2 (dois) dias==;\nV – serviços obrigatórios por lei;\nVI – licença quando acidentado no exercício de suas atribuições ou atacado de doença profissional;\nVII – licença à funcionária gestante;\nVIII – licenciamento compulsório, nos termos do art. 206;\nIX – licença-prêmio;\nX – (revogado);\nXI – missão ou estudo dentro do Estado, em outros pontos do território nacional ou no estrangeiro, nos termos do art. 68;\nXII – nos casos previstos no art. 122;\nXIII – afastamento por processo administrativo, se o funcionário for declarado inocente ou se a pena imposta for de repreensão ou multa; e, ainda, os dias que excederem o total da pena de suspensão efetivamente aplicada;\nXIV – trânsito, em decorrência de mudança de sede de exercício, desde que não exceda o prazo de 8 (oito) dias; e\nXV – provas de competições desportivas, nos termos do item I, do § 2º, do art. 75;\nXVI – ==licença-paternidade, por 5 (cinco) dias==;\nXVII – licença para doação de tecidos, de órgãos, de parte de órgãos e de partes do corpo vivo para fins terapêuticos ou de transplantes intervivos, nos termos do inciso X do artigo 181.", "2023"]
    ], "Nojo/gala: casamento 8 · morte de cônjuge, filhos, pais, irmãos 8 · morte de avós, netos, sogros, padrasto/madrasta 2 · paternidade 20 (🆕 art. 198-A, Lei 18.473/2026; antes eram 5) · trânsito até 8."),
    A("80 a 85", "Outras regras de contagem", [
      ["caput", "Art. 80. Será contado para todos os efeitos, ==salvo para a percepção de vencimento ou remuneração==: I – o afastamento para competições desportivas não oficiais (art. 75, § 2º, II); II – as licenças previstas nos arts. 200 e 201.\nArt. 82. O tempo de mandato federal e estadual, bem como o municipal, quando remunerado, será contado para fins de ==aposentadoria e de promoção por antiguidade==.\nArt. 83. Para efeito de aposentadoria será contado o tempo em que o funcionário esteve em disponibilidade.\nArt. 84. É ==vedada a acumulação de tempo de serviço concorrente ou simultaneamente prestado==, em dois ou mais cargos ou funções, à União, Estados, Municípios ou Autarquias em geral. Parágrafo único – Em regime de acumulação é vedado contar tempo de um dos cargos para reconhecimento de direito ou vantagens no outro.\nArt. 85. ==Não será computado, para nenhum efeito, o tempo de serviço gratuito==."]
    ]),
    A("86", "Vacância", [
      ["caput", "A vacância do cargo decorrerá de:\nI – exoneração;\nII – demissão;\nIII – transferência;\nIV – acesso;\nV – aposentadoria; e\nVI – falecimento."],
      ["§ 1º", "Dar-se-á a exoneração:\n1 – ==a pedido== do funcionário;\n2 – ==a critério do Governo==, quando se tratar de ocupante de cargo em comissão; e\n3 – quando o funcionário ==não entrar em exercício dentro do prazo legal==."],
      ["§ 2º", "A demissão será aplicada ==como penalidade== nos casos previstos nesta lei."]
    ], "Transferência e acesso aparecem nas DUAS listas: provimento (art. 11) e vacância (art. 86).")
    ]
  },

  { titulo: "Acumulações e direito de petição",
    sub: "Título IV, Cap. III e Título V, Cap. VII",
    arts: [
    A("171", "Acumulação remunerada", [
      ["caput", "É vedada a acumulação remunerada, exceto:\nI – a de um juiz e um cargo de professor;\nII – a de dois cargos de professor;\nIII – a de um cargo de professor e outro técnico ou científico; e\nIV – a de dois cargos privativos de médico."],
      ["§ 1º", "Em qualquer dos casos, a acumulação somente é permitida quando haja ==correlação de matérias e compatibilidade de horários==."],
      ["§ 2º", "A proibição de acumular se estende a cargos, funções ou empregos em autarquias, empresas públicas e sociedades de economia mista."],
      ["§ 3º", "A proibição de acumular proventos ==não se aplica aos aposentados, quanto ao exercício de mandato eletivo, cargo em comissão== ou ao contrato para prestação de serviços técnicos ou especializados."]
    ], "🆕 A CF (EC 138/2025) já permite professor + cargo de qualquer natureza. Texto antigo do Estatuto: fala em 'dois cargos de médico'; a CF hoje permite 2 cargos de profissionais de SAÚDE. Em prova sobre o Estatuto, siga o texto do Estatuto."),
    A("172 a 175", "Cargo em comissão e acumulação ilegal", [
      ["caput", "Art. 172. O funcionário ocupante de cargo efetivo, ou em disponibilidade, poderá ser nomeado para cargo em comissão, perdendo, durante o exercício desse cargo, o vencimento ou remuneração do cargo efetivo ou o provento, ==salvo se optar pelo mesmo==.\nArt. 174. Verificado, mediante processo administrativo, que o funcionário está acumulando, fora das condições previstas neste Capítulo, ==será ele demitido de todos os cargos e funções e obrigado a restituir== o que indevidamente houver recebido.\n§ 1º ==Provada a boa-fé, o funcionário será mantido no cargo ou função que exercer há mais tempo==.\n§ 2º Em caso contrário, o funcionário demitido ficará ainda ==inabilitado pelo prazo de 5 (cinco) anos== para o exercício de função ou cargo público, inclusive em entidades que exerçam função delegada do poder público ou são por este mantidas ou administradas.\nArt. 175. As autoridades e chefes que tiverem conhecimento de acumulação proibida farão a devida comunicação ao órgão competente. Parágrafo único – ==Qualquer cidadão poderá denunciar== a existência de acumulação ilegal."]
    ]),
    A("239", "Direito de petição", [
      ["caput", "É assegurado a ==qualquer pessoa, física ou jurídica, independentemente de pagamento==, o direito de petição contra ilegalidade ou abuso de poder e para defesa de direitos.", "2010/11/12/14/23"],
      ["§ 1º", "Qualquer pessoa poderá reclamar sobre ==abuso, erro, omissão ou conduta incompatível== no serviço público.", "12/14"],
      ["§ 2º", "==Em nenhuma hipótese==, a Administração poderá recusar-se a ==protocolar, encaminhar ou apreciar== a petição, sob pena de responsabilidade do agente.", "2010/11/12/14"]
    ], "'Em nenhuma hipótese' é a palavra-chave: alternativa que diga 'salvo se…' está errada."),
    A("240", "Requerer, representar, reconsiderar e recorrer", [
      ["caput", "Ao servidor é assegurado o direito de ==requerer ou representar==, bem como, nos termos desta lei complementar, ==pedir reconsideração e recorrer== de decisões, no prazo de ==30 (trinta) dias==, salvo previsão legal específica.", "12/14"]
    ])
    ]
  },

  { titulo: "Deveres e proibições",
    sub: "Título VI, Capítulo I",
    arts: [
    A("241", "Deveres do funcionário", [
      ["caput", "São deveres do funcionário:\nI – ser assíduo e pontual;"],
      ["II", "cumprir as ordens superiores, ==representando quando forem manifestamente ilegais==;", "2011/15/17"],
      ["III", "desempenhar com zelo e presteza os trabalhos de que for incumbido;"],
      ["IV", "guardar ==sigilo sobre os assuntos da repartição== e, especialmente, sobre despachos, decisões ou providências;", "2015"],
      ["V", "==representar aos superiores sobre todas as irregularidades== de que tiver conhecimento no exercício de suas funções;", "15/17/23"],
      ["VI", "tratar com ==urbanidade== as pessoas;", "2010/11"],
      ["VII", "residir no local onde exerce o cargo ou, onde autorizado;"],
      ["VIII", "providenciar para que esteja sempre em ordem, no assentamento individual, a sua ==declaração de família==;", "2015"],
      ["IX", "zelar pela economia do material do Estado e pela conservação do que for confiado à sua guarda ou utilização;"],
      ["X", "apresentar-se convenientemente trajado em serviço ou com uniforme determinado, quando for o caso;"],
      ["XI", "atender prontamente, ==com preferência sobre qualquer outro serviço==, às requisições de papéis, documentos, informações ou providências que lhe forem feitas pelas ==autoridades judiciárias ou administrativas, para defesa do Estado, em Juízo==;", "2017"],
      ["XII", "cooperar e manter espírito de solidariedade com os companheiros de trabalho;"],
      ["XIII", "estar em dia com as leis, regulamentos, regimentos, instruções e ordens de serviço que digam respeito às suas funções; e", "2017"],
      ["XIV", "proceder ==na vida pública e privada== na forma que dignifique a função pública.", "2010"],
      ["Parágrafo único", "Será considerado cumprido o dever a que se refere o inciso V deste artigo quando o funcionário apresentar denúncia sobre referida irregularidade ==diretamente à unidade de ouvidoria== do órgão ou entidade a que esteja vinculado, ou a outro órgão da Administração com competência para apuração da irregularidade."]
    ]),
    A("242", "Proibições (I)", [
      ["caput", "Ao funcionário é proibido:"],
      ["II", "retirar, ==sem prévia permissão da autoridade competente==, qualquer documento ou objeto existente na repartição;", "12/24"],
      ["III", "entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço;"],
      ["IV", "deixar de comparecer ao serviço sem causa justificada;"],
      ["V", "tratar de interesses particulares na repartição;"],
      ["VI", "promover manifestações de apreço ou desapreço dentro da repartição, ou tornar-se solidário com elas;"],
      ["VII", "exercer ==comércio entre os companheiros de serviço==, promover ou subscrever ==listas de donativos== dentro da repartição;", "2024"],
      ["VIII", "empregar material do serviço público em serviço particular.", "2010/11"]
    ]),
    A("243", "Proibições (II)", [
      ["caput", "É proibido ainda, ao funcionário:"],
      ["I", "fazer ==contratos de natureza comercial e industrial com o Governo==, por si, ou como representante de outrem;", "2011"],
      ["II", "participar da ==gerência ou administração== de empresas bancárias ou industriais, ou de sociedades comerciais, que mantenham relações comerciais ou administrativas com o Governo do Estado, sejam por este subvencionadas ou estejam diretamente relacionadas com a finalidade da repartição ou serviço em que esteja lotado;", "12/14"],
      ["III", "requerer ou promover a concessão de privilégios, garantias de juros ou outros favores semelhantes, federais, estaduais ou municipais, ==exceto privilégio de invenção própria==;", "2011"],
      ["IV", "exercer, mesmo fora das horas de trabalho, emprego ou função em empresas, estabelecimentos ou instituições que tenham relações com o Governo, em matéria que se relacione com a finalidade da repartição ou serviço em que esteja lotado;"],
      ["V", "aceitar representação de Estado estrangeiro, ==sem autorização do Presidente da República==;"],
      ["VI", "comerciar ou ter parte em sociedades comerciais nas condições mencionadas no item II deste artigo, ==podendo, em qualquer caso, ser acionista, quotista ou comanditário==;"],
      ["VII", "incitar greves ou a elas aderir, ou praticar atos de sabotagem contra o serviço público;"],
      ["VIII", "praticar a usura;"],
      ["IX", "constituir-se ==procurador de partes ou servir de intermediário== perante qualquer repartição pública, ==exceto quando se tratar de interesse de cônjuge ou parente até 2º grau==;", "2011/12/17"],
      ["X", "receber estipêndios de firmas fornecedoras ou de entidades fiscalizadas, no País, ou no estrangeiro, mesmo quando estiver em missão referente à compra de material ou fiscalização de qualquer natureza;"],
      ["XI", "valer-se de sua qualidade de funcionário para desempenhar atividade estranha às funções ou para lograr, direta ou indiretamente, qualquer proveito;"],
      ["XII", "fundar sindicato de funcionários ou deles fazer parte."],
      ["Parágrafo único", "Não está compreendida na proibição dos itens II e VI deste artigo, a participação do funcionário em ==sociedades em que o Estado seja acionista==, bem assim na direção ou gerência de ==cooperativas e associações de classe==, ou como seu sócio."]
    ], "Pode ser ACIONISTA, QUOTISTA ou COMANDITÁRIO; não pode GERENCIAR/ADMINISTRAR empresa que contrate com o Governo. Procurador de partes: só para cônjuge ou parente até 2º grau."),
    A("244", "Trabalhar sob ordens de parentes", [
      ["caput", "É vedado ao funcionário trabalhar ==sob as ordens imediatas de parentes, até segundo grau==, salvo quando se tratar de ==função de confiança e livre escolha==, não podendo exceder a ==02 (dois)== o número de auxiliares nessas condições.", "2011"]
    ])
    ]
  },

  { titulo: "Responsabilidades",
    sub: "Título VI, Capítulo II",
    arts: [
    A("245", "Responsabilidade por prejuízos", [
      ["caput", "O funcionário é responsável por todos os prejuízos que, nessa qualidade, causar à Fazenda Estadual, ==por dolo ou culpa==, devidamente apurados.", "2007"],
      ["Parágrafo único", "Caracteriza-se especialmente a responsabilidade:\nI – pela sonegação de valores e objetos confiados à sua guarda ou responsabilidade, ou por não prestar contas, ou por não as tomar, na forma e no prazo estabelecidos nas leis, regulamentos, regimentos, instruções e ordens de serviço;\nII – pelas faltas, danos, avarias e quaisquer outros prejuízos que sofrerem os bens e os materiais sob sua guarda, ou sujeitos a seu exame ou fiscalização;\nIII – pela falta ou inexatidão das necessárias averbações nas notas de despacho, guias e outros documentos da receita, ou que tenham com eles relação;"],
      ["IV", "por qualquer ==erro de cálculo ou redução contra a Fazenda Estadual==.", "2007/17"]
    ]),
    A("247", "Reposição de uma só vez", [
      ["caput", "Nos casos de indenização à Fazenda Estadual, o funcionário será obrigado a ==repor, de uma só vez==, a importância do prejuízo causado em virtude de ==alcance, desfalque, remissão ou omissão em efetuar recolhimento== ou entrada nos prazos legais.", "2010/17"]
    ]),
    A("248", "Desconto em folha", [
      ["caput", "Fora dos casos incluídos no artigo anterior, a importância da indenização poderá ser descontada do vencimento ou remuneração ==não excedendo o desconto à 10ª (décima) parte== do valor destes.", "2007/10/17"],
      ["Parágrafo único", "No caso do item IV do parágrafo único do art. 245, erro de cálculo contra a Fazenda Estadual, ==não tendo havido má-fé, será aplicada a pena de repreensão e, na reincidência, a de suspensão==.", "2007/17"]
    ], "Alcance/desfalque/remissão/omissão de recolhimento → repõe TUDO DE UMA VEZ. Demais casos → desconto de no máximo 1/10 do vencimento."),
    A("250", "Independência das esferas", [
      ["caput", "A responsabilidade administrativa ==não exime o funcionário da responsabilidade civil ou criminal== que no caso couber, nem o pagamento da indenização a que ficar obrigado, na forma dos arts. 247 e 248, o exime da pena disciplinar em que incorrer.", "2010"],
      ["§ 1º", "A responsabilidade administrativa é ==independente da civil e da criminal==.", "2010/18/24"],
      ["§ 2º", "Será ==reintegrado== ao serviço público, no cargo que ocupava e com todos os direitos e vantagens devidas, o servidor ==absolvido pela Justiça==, mediante simples comprovação do trânsito em julgado de decisão que ==negue a existência de sua autoria ou do fato== que deu origem à sua demissão.", "2015/18/21"],
      ["§ 3º", "O processo administrativo só poderá ser ==sobrestado para aguardar decisão judicial por despacho motivado da autoridade competente para aplicar a pena==.", "2024"]
    ], "Só a absolvição penal por NEGATIVA DE AUTORIA ou INEXISTÊNCIA DO FATO reintegra. Absolvição por falta de provas não reintegra.")
    ]
  },

  { titulo: "Penalidades e prescrição",
    sub: "Título VII, Capítulo I",
    arts: [
    A("251", "Penas disciplinares", [
      ["caput", "São penas disciplinares:\nI – ==repreensão==;\nII – ==suspensão==;\nIII – ==multa==;\nIV – ==demissão==;\nV – ==demissão a bem do serviço público==; e\nVI – ==cassação de aposentadoria ou disponibilidade==.", "2012"]
    ]),
    A("252", "Critérios de aplicação", [
      ["caput", "Na aplicação das penas disciplinares serão consideradas a ==natureza e a gravidade da infração e os danos== que dela provierem para o serviço público.", "2024"]
    ]),
    A("253", "Repreensão", [
      ["caput", "A pena de repreensão será aplicada ==por escrito==, nos casos de ==indisciplina ou falta de cumprimento dos deveres==.", "2006/07/13/14/15/23"]
    ]),
    A("254", "Suspensão", [
      ["caput", "A pena de suspensão, que ==não excederá de 90 (noventa) dias==, será aplicada em caso de ==falta grave ou de reincidência==.", "2006/10/12/14/15/23/24"],
      ["§ 1º", "O funcionário suspenso ==perderá todas as vantagens e direitos== decorrentes do exercício do cargo.", "2007/10/12/13/23/24"],
      ["§ 2º", "A autoridade que aplicar a pena de suspensão ==poderá converter essa penalidade em multa, na base de 50% por dia== de vencimento ou remuneração, sendo o funcionário, nesse caso, ==obrigado a permanecer em serviço==.", "2007/10/12/14/15/24"]
    ], "Suspensão: máx. 90 dias · falta grave ou reincidência · pode virar multa de 50%/dia, mas o servidor continua trabalhando."),
    A("255", "Multa", [
      ["caput", "A pena de multa será aplicada na forma e nos casos ==expressamente previstos em lei ou regulamento==.", "2006/23"]
    ]),
    A("256", "Demissão", [
      ["caput", "Será aplicada a pena de demissão nos casos de:\nI – (revogado);\nII – procedimento irregular, de natureza grave;\nIII – ineficiência no serviço;\nIV – aplicação indevida de dinheiros públicos, e\nV – inassiduidade.", "2006/07/12/13/15/18"],
      ["§ 1º", "Considerar-se-á inassiduidade a ausência ao serviço, sem causa justificável, por ==mais de 15 (quinze) dias consecutivos, ou por mais de 20 (vinte) dias úteis intercalados, durante 1 (um) ano==.", "2006/07/12/13/15/18"],
      ["§ 2º", "A pena de demissão por ==ineficiência no serviço, só será aplicada quando verificada a impossibilidade de readaptação==.", "13/14/15"],
      ["§ 3º", "Para configuração do ilícito administrativo de inassiduidade em razão da ausência ao serviço por mais de 15 (quinze) dias consecutivos, observar-se-á o seguinte:\n1 – serão computados os ==sábados, os domingos, os feriados e os pontos facultativos subsequentes à primeira falta==;\n2 – se o funcionário cumprir a jornada de trabalho sob regime de plantão, além dos sábados, dos domingos, dos feriados e dos pontos facultativos, serão computados os dias de folga subsequentes aos plantões a que tenha faltado."]
    ], "Inassiduidade: +15 dias SEGUIDOS (contando fins de semana e feriados) ou +20 dias ÚTEIS intercalados em 1 ano."),
    A("257", "Demissão a bem do serviço público", [
      ["caput", "Será aplicada a pena de demissão a bem do serviço público ao funcionário que:\nI – for convencido de ==incontinência pública e escandalosa e de vício de jogos proibidos==;\nII – praticar ato definido como ==crime contra a administração pública, a fé pública e a Fazenda Estadual==, ou previsto nas leis relativas à segurança e à defesa nacional;\nIII – ==revelar segredos== de que tenha conhecimento em razão do cargo, desde que o faça ==dolosamente e com prejuízo== para o Estado ou particulares;\nIV – praticar ==insubordinação grave==;\nV – praticar, em serviço, ==ofensas físicas== contra funcionários ou particulares, ==salvo se em legítima defesa==;\nVI – ==lesar o patrimônio ou os cofres públicos==;\nVII – receber ou solicitar ==propinas, comissões, presentes ou vantagens== de qualquer espécie, diretamente ou por intermédio de outrem, ainda que fora de suas funções, mas em razão delas;\nVIII – ==pedir, por empréstimo, dinheiro== ou quaisquer valores a pessoas que tratem de interesses ou o tenham na repartição, ou estejam sujeitos à sua fiscalização;\nIX – exercer ==advocacia administrativa==;\nX – apresentar com dolo ==declaração falsa em matéria de salário-família==, sem prejuízo da responsabilidade civil e de procedimento criminal, que no caso couber;\nXI – praticar ato definido como ==crime hediondo, tortura, tráfico== ilícito de entorpecentes e drogas afins e ==terrorismo==;\nXII – praticar ato definido como crime contra o ==Sistema Financeiro==, ou de ==lavagem ou ocultação== de bens, direitos ou valores;\nXIII – praticar ato definido em lei como de ==improbidade==.", "2006/07/14/15/18/23/24"]
    ], "Demissão simples = falha funcional (procedimento irregular grave, ineficiência, dinheiro mal aplicado, inassiduidade). A BEM do serviço público = conduta desonrosa/criminosa (crimes, propina, empréstimo de quem tem interesse, advocacia administrativa, ofensa física, improbidade)."),
    A("258", "Fundamentação do ato de demissão", [
      ["caput", "O ato que demitir o funcionário mencionará sempre a disposição legal em que se fundamenta."]
    ]),
    A("259", "Cassação de aposentadoria ou disponibilidade", [
      ["caput", "Será aplicada a pena de cassação de aposentadoria ou disponibilidade, se ficar provado que o inativo:\nI – praticou, ==quando em atividade==, falta grave para a qual é cominada nesta lei a pena de demissão ou de demissão a bem do serviço público;\nII – ==aceitou ilegalmente cargo ou função pública==;\nIII – aceitou ==representação de Estado estrangeiro== sem prévia autorização do Presidente da República;\nIV – praticou a ==usura== em qualquer de suas formas.", "2007/13/21/23"]
    ]),
    A("260", "Competência para aplicar penas", [
      ["caput", "Para aplicação das penalidades previstas no artigo 251, são competentes:\nI – o ==Governador==;\nII – os ==Secretários de Estado, o Procurador Geral do Estado, o Controlador Geral do Estado e os Superintendentes de Autarquia==;\nIII – os ==Chefes de Gabinete, até a de suspensão==;\nIV – os ==Coordenadores, até a de suspensão limitada a 60 (sessenta) dias==; e\nV – os ==Diretores de Departamento e Divisão, até a de suspensão limitada a 30 (trinta) dias==.", "2011/12/23"],
      ["Parágrafo único", "Havendo mais de um infrator e diversidade de sanções, a competência será da ==autoridade responsável pela imposição da penalidade mais grave==.", "2011/12/23"]
    ], "Escada de suspensão: Diretor 30 dias → Coordenador 60 dias → Chefe de Gabinete até a suspensão (90). Demissão: só Governador e Secretários/PGE/CGE/Superintendentes."),
    A("261", "Prescrição", [
      ["caput", "Extingue-se a punibilidade pela prescrição:\nI – da falta sujeita à pena de ==repreensão, suspensão ou multa, em 02 (dois) anos==;\nII – da falta sujeita à pena de ==demissão, de demissão a bem do serviço público e de cassação== da aposentadoria ou disponibilidade, ==em 05 (cinco) anos==;\nIII – da falta prevista em lei como ==infração penal==, no prazo de prescrição em abstrato da pena criminal, ==se for superior a 05 (cinco) anos==.", "2007/12/21/23/24"],
      ["§ 1º", "A prescrição começa a correr:\n1 – do ==dia em que a falta for cometida==;\n2 – do dia em que tenha cessado a continuação ou a permanência, nas faltas continuadas ou permanentes.", "2011/23"],
      ["§ 2º", "==Interrompem== a prescrição a ==portaria que instaura sindicância e a que instaura processo administrativo==.", "2007/11/23"],
      ["§ 3º", "O lapso prescricional corresponde:\n1 – na hipótese de ==desclassificação== da infração, ao da ==pena efetivamente aplicada==;\n2 – na hipótese de ==mitigação ou atenuação==, ao da ==pena em tese cabível==.", "2011/23"],
      ["§ 4º", "A prescrição ==não corre==:\n1 – enquanto ==sobrestado o processo administrativo para aguardar decisão judicial==, na forma do § 3º do artigo 250;\n2 – enquanto insubsistente o vínculo funcional que venha a ser restabelecido;\n3 – durante a suspensão da sindicância, nos termos do artigo 267-N desta lei;\n4 – no curso das práticas autocompositivas;\n5 – durante o prazo estabelecido para o cumprimento do Termo de Ajustamento de Conduta.", "2007/11/23"],
      ["§ 5º", "Extinta a punibilidade pela prescrição, a autoridade julgadora ==determinará o registro do fato nos assentamentos individuais== do servidor.", "2007/11/23"],
      ["§ 6º", "A decisão que reconhecer a existência de prescrição deverá desde logo determinar, quando for o caso, as providências necessárias à apuração da responsabilidade pela sua ocorrência."]
    ], "Prescrição: penas leves (repreensão/suspensão/multa) 2 anos · penas expulsivas 5 anos · se também for crime com prescrição maior que 5, vale a penal. Conta do dia da falta; INTERROMPE com a portaria de sindicância ou de processo."),
    A("262", "Suspensão do pagamento por descumprir exigência", [
      ["caput", "O funcionário que, ==sem justa causa, deixar de atender a qualquer exigência para cujo cumprimento seja marcado prazo certo==, terá suspenso o pagamento de seu vencimento ou remuneração até que satisfaça essa exigência.", "12/24"],
      ["Parágrafo único", "Aplica-se aos ==aposentados ou em disponibilidade== o disposto neste artigo.", "2024"]
    ]),
    A("263", "Registro das penas", [
      ["caput", "Deverão constar do assentamento individual do funcionário todas as penas que lhe forem impostas."]
    ])
    ]
  },

  { titulo: "Providências preliminares, autocomposição, TAC e suspensão da sindicância",
    sub: "Título VII, Capítulos II e III",
    arts: [
    A("265", "Apuração preliminar", [
      ["caput", "A autoridade realizará apuração preliminar, de natureza ==simplesmente investigativa==, quando a infração ==não estiver suficientemente caracterizada ou definida autoria==.", "2006/10"],
      ["§ 1º", "A apuração preliminar deverá ser concluída no prazo de ==30 (trinta) dias==.", "2010"],
      ["§ 2º", "Não concluída no prazo a apuração, a autoridade deverá imediatamente encaminhar ao Chefe de Gabinete relatório das diligências realizadas e definir o tempo necessário para o término dos trabalhos."],
      ["§ 3º", "Ao concluir a apuração preliminar, a autoridade deverá opinar fundamentadamente pelo arquivamento ou pela instauração de sindicância ou de processo administrativo."]
    ]),
    A("266", "Medidas cautelares", [
      ["caput", "Determinada a instauração de sindicância ou processo administrativo, ou no seu curso, havendo conveniência para a instrução ou para o serviço, poderá o ==Chefe de Gabinete, por despacho fundamentado==, ordenar as seguintes providências:\nI – ==afastamento preventivo== do servidor, quando o recomendar a moralidade administrativa ou a apuração do fato, ==sem prejuízo de vencimentos ou vantagens, até 180 (cento e oitenta) dias, prorrogáveis uma única vez por igual período==;\nII – designação do servidor acusado para o exercício de ==atividades exclusivamente burocráticas== até decisão final do procedimento;\nIII – recolhimento de carteira funcional, distintivo, armas e algemas;\nIV – proibição do porte de armas;\nV – comparecimento obrigatório, em periodicidade a ser estabelecida, para tomar ciência dos atos do procedimento.", "2017/24"],
      ["§ 1º", "A autoridade que determinar a instauração ou presidir sindicância ou processo administrativo poderá representar ao Chefe de Gabinete para propor a aplicação das medidas previstas neste artigo, bem como sua cessação ou alteração."],
      ["§ 2º", "O Chefe de Gabinete poderá, a qualquer momento, por despacho fundamentado, fazer cessar ou alterar as medidas previstas neste artigo."]
    ], "Afastamento preventivo: até 180 dias + 180 (uma vez), SEM perder salário. Conta como efetivo exercício e NÃO é descontado da suspensão (art. 267)."),
    A("267", "Afastamento preventivo conta como exercício", [
      ["caput", "O período de afastamento preventivo ==computa-se como de efetivo exercício, não sendo descontado da pena de suspensão== eventualmente aplicada."]
    ]),
    A("267-A", "Quem pode propor", [
      ["caput", "A autoridade competente para determinar a apuração de irregularidade e a instauração de sindicância ou processo administrativo e a responsável por sua condução ficam autorizados, ==mediante despacho fundamentado==, a propor as ==práticas autocompositivas, a celebração de Termo de Ajustamento de Conduta, bem como a suspensão condicional da sindicância==, nos termos desta lei.", "2023"]
    ]),
    A("267-B", "Práticas autocompositivas", [
      ["caput", "As práticas autocompositivas, a serem regulamentadas por decreto, serão orientadas pelos princípios da ==voluntariedade, corresponsabilidade, reparação do dano, confidencialidade, informalidade, consensualidade e celeridade==, observado o seguinte:\nI – as sessões serão conduzidas por ==facilitador de justiça restaurativa ou mediador== devidamente capacitado e realizadas em ambiente adequado que resguarde a privacidade dos participantes e a confidencialidade de suas manifestações;\nII – a participação do funcionário será ==voluntária e a eventual recusa não poderá ser considerada em seu desfavor==.", "2023/24"],
      ["§ 1º", "São práticas autocompositivas a ==mediação, a conciliação, os processos circulares== e outras técnicas de justiça restaurativa."],
      ["§ 2º", "Para aplicação das práticas autocompositivas, é necessário que as partes ==reconheçam os fatos essenciais, sem que isso implique admissão de culpa== em eventual sindicância ou processo administrativo.", "2023"],
      ["§ 3º", "O conteúdo das sessões restaurativas é ==sigiloso, não podendo ser utilizado como prova== em processo administrativo ou judicial.", "2023"]
    ]),
    A("267-C", "Encaminhamento às práticas autocompositivas", [
      ["caput", "A autoridade competente para determinar a apuração de irregularidade e a instauração de sindicância ou processo administrativo e a responsável por sua condução poderão, ==em qualquer fase==, encaminhar o caso para as práticas autocompositivas, mediante despacho fundamentado."],
      ["§ 1º", "O encaminhamento às práticas autocompositivas poderá ocorrer de forma ==alternativa ou concorrente== à sindicância ou ao processo administrativo.", "2023"],
      ["§ 2º", "Se o encaminhamento às práticas autocompositivas se der de forma ==alternativa== ao procedimento disciplinar, o despacho fundamentado a que se refere este artigo ==suspenderá o prazo prescricional==, enquanto realizadas.", "2023"]
    ]),
    A("267-D", "Acordo autocompositivo", [
      ["caput", "O acordo celebrado na sessão autocompositiva será ==homologado pela autoridade administrativa competente para determinar a instauração da sindicância ou pela responsável por sua condução==.", "2023"],
      ["§ 1º", "O cumprimento do acordo celebrado na sessão autocompositiva ==extingue a punibilidade== nos casos em que, ==cumulativamente==:\n1. a conduta do funcionário não gerou prejuízo ao Erário ou este foi integralmente reparado;\n2. forem cabíveis, em tese, as penas de ==repreensão, suspensão e multa==."],
      ["§ 2º", "Nos casos em que o cumprimento do acordo restaurativo não ensejar a extinção da punibilidade, tal acordo deverá ser considerado pela autoridade competente para ==mitigação da sanção==, objetivando sempre a melhor solução para o serviço público."],
      ["§ 3º", "A extinção da punibilidade, nos termos do § 1º deste artigo, será declarada pelo ==Chefe de Gabinete, que poderá delegar== esta atribuição."]
    ]),
    A("267-E", "Termo de Ajustamento de Conduta (TAC)", [
      ["caput", "O Termo de Ajustamento de Conduta é o instrumento mediante o qual o funcionário ==assume a responsabilidade pela irregularidade== a que deu causa e compromete-se a ajustar sua conduta, bem como a observar os deveres e proibições previstos nas leis e regulamentos que regem suas atividades e reparar o dano, se houver."],
      ["Parágrafo único", "O Termo de Ajustamento de Conduta poderá ser adotado nos casos de ==extravio ou dano a bem público que não tenham decorrido de conduta dolosa== praticada pelo funcionário, e terá como ==requisito obrigatório o integral ressarcimento do prejuízo==.", "2023/24"]
    ]),
    A("267-F", "Requisitos do TAC", [
      ["caput", "A celebração do Termo de Ajustamento de Conduta poderá ser proposta pela autoridade competente para a instauração da apuração preliminar quando atendidos os seguintes requisitos relativos ao funcionário interessado:\nI – não ter agido com ==dolo ou má-fé==;\nII – ter ==mais de 5 (cinco) anos de efetivo exercício== no cargo ou função;\nIII – não ter sofrido ==punição de natureza disciplinar nos últimos 5 (cinco) anos==;\nIV – não ter sindicância ou processo disciplinar em curso;\nV – não ter celebrado Termo de Ajustamento de Conduta ==nos últimos 3 (três) anos==."],
      ["Parágrafo único", "Exclusivamente para os fins do disposto no 'caput' deste artigo, o Termo de Ajustamento de Conduta será registrado nos assentos funcionais do funcionário."]
    ], "TAC: sem dolo · +5 anos de exercício · sem punição em 5 anos · nada em curso · sem TAC em 3 anos. Prazo do TAC: de 1 a 2 anos (art. 267-I)."),
    A("267-G e 267-H", "Homologação e iniciativa do TAC", [
      ["caput", "Art. 267-G. O Termo de Ajustamento de Conduta será homologado pela ==autoridade administrativa competente para determinar a instauração da sindicância ou do processo administrativo==.", "2024"],
      ["Art. 267-H", "A proposta de celebração do termo de ajustamento de conduta poderá ser feita ==de ofício ou a pedido do funcionário== interessado.\nParágrafo único – O pedido de celebração de termo de ajustamento de conduta feito pelo funcionário interessado poderá ser indeferido com base em juízo de admissibilidade que conclua pelo não cabimento da medida em relação à irregularidade a ser apurada.", "2024"]
    ]),
    A("267-I a 267-M", "Conteúdo, cumprimento e prescrição no TAC", [
      ["caput", "Art. 267-I. O Termo de Ajustamento de Conduta deverá conter: I – a qualificação do funcionário envolvido; II – a descrição precisa do fato a que se refere; III – as obrigações assumidas; IV – o prazo e a forma de cumprimento das obrigações; V – a forma de fiscalização das obrigações assumidas.\nParágrafo único – O prazo de cumprimento do Termo de Ajustamento de Conduta ==não poderá ser inferior a 1 (um), nem superior a 2 (dois) anos==.\nArt. 267-J. O cumprimento das condições do Termo de Ajustamento de Conduta implicará a ==extinção da punibilidade==, que será declarada pela autoridade competente para instaurar sindicância ou processo administrativo.\nArt. 267-L. No caso de descumprimento do termo de ajustamento de conduta, ou cometimento de nova falta funcional durante o prazo de cumprimento do ajuste, a autoridade encarregada da fiscalização providenciará, se necessário, a conclusão da apuração preliminar e a submeterá à autoridade competente para deliberação.\nArt. 267-M. ==Não corre a prescrição== durante o prazo fixado para o cumprimento do Termo de Ajustamento de Conduta."]
    ]),
    A("267-N", "Suspensão condicional da sindicância", [
      ["caput", "Após a edição da portaria de instauração da sindicância, o responsável que a presidir poderá propor sua suspensão pelo prazo de ==1 (um) a 2 (dois) anos==, desde que o servidor tenha ==mais de 5 (cinco) anos de exercício== no cargo ou função e ==não registre punição de natureza disciplinar nos últimos 5 (cinco) anos==."],
      ["§ 1º", "O responsável pela condução da sindicância especificará as condições da suspensão, em especial, a apresentação de ==relatórios trimestrais de atividades== e a ==frequência regular sem faltas injustificadas=="],
      ["§ 2º", "A suspensão será revogada se o beneficiário vier a ser processado por outra falta disciplinar ou se descumprir as condições estabelecidas no § 1º deste artigo, prosseguindo, nestes casos, o procedimento disciplinar cabível."],
      ["§ 3º", "Expirado o prazo da suspensão e tendo sido cumpridas suas condições, o responsável pela condução da sindicância encaminhará os autos à autoridade competente para aplicar a pena em tese cabível, para a declaração da extinção da punibilidade."],
      ["§ 4º", "Não será concedido novo benefício durante o ==dobro do prazo da anterior suspensão==, contado da declaração de extinção da punibilidade."],
      ["§ 5º", "Durante o período da suspensão ==não correrá prazo prescricional==, ficando ==vedado ao beneficiário ocupar cargo em comissão ou exercer função de confiança==."]
    ]),
    A("267-O", "Suspensão da sindicância pela autocomposição", [
      ["caput", "Alternativamente à suspensão condicional da sindicância prevista no artigo 267-N desta lei, a sindicância também poderá ser suspensa caso os envolvidos, voluntariamente, concordem com o encaminhamento para as práticas autocompositivas."],
      ["Parágrafo único", "A sindicância ficará suspensa até o cumprimento do acordo restaurativo, decorrente das práticas autocompositivas, respeitado o ==prazo máximo de 2 (dois) anos=="]
    ])
    ]
  },

  { titulo: "Procedimento disciplinar – sindicância",
    sub: "Título VIII, Capítulos I e II",
    arts: [
    A("268", "Meios de apuração", [
      ["caput", "A apuração das infrações será feita mediante ==sindicância ou processo administrativo==, assegurados o ==contraditório e a ampla defesa==.", "2006"]
    ]),
    A("269", "Quando cabe sindicância", [
      ["caput", "Será instaurada sindicância quando a falta disciplinar, por sua natureza, possa determinar as penas de ==repreensão, suspensão ou multa==.", "2011/18"],
      ["Parágrafo único", "Não será instaurada sindicância em face de funcionário ==já exonerado, aposentado, anteriormente demitido== ou que, por qualquer razão, tenha deixado de manter vínculo com a Administração Pública."]
    ]),
    A("270", "Quando o processo administrativo é obrigatório", [
      ["caput", "Será ==obrigatório o processo administrativo== quando a falta disciplinar, por sua natureza, possa determinar as penas de ==demissão, de demissão a bem do serviço público e de cassação== de aposentadoria ou disponibilidade.", "2006/11"]
    ], "Pena leve (repreensão, suspensão, multa) → SINDICÂNCIA. Pena expulsiva (demissão, demissão a bem, cassação) → PROCESSO ADMINISTRATIVO."),
    A("271", "Quem preside", [
      ["caput", "Os procedimentos disciplinares punitivos serão presididos por servidores ==ocupantes de cargos efetivos e confirmados na respectiva carreira==.", "2010/11"]
    ]),
    A("272 e 273", "Instauração e regras da sindicância", [
      ["caput", "Art. 272. São competentes para determinar a instauração de sindicância as autoridades enumeradas no artigo 260 desta lei e, concorrentemente, o Controlador Geral do Estado.\nArt. 273. Aplicam-se à sindicância as regras previstas nesta lei complementar para o processo administrativo, com as seguintes modificações:\nI – a autoridade sindicante e cada acusado poderão arrolar ==até 03 (três) testemunhas==;\nIII – com o relatório, a sindicância será enviada à autoridade competente para a decisão."],
      ["Art. 273, II", "a sindicância deverá estar concluída no prazo de ==60 (sessenta) dias==;", "2006/10"]
    ], "Sindicância: 3 testemunhas · 60 dias. Processo administrativo: 5 testemunhas · 90 dias da citação.")
    ]
  },

  { titulo: "Processo administrativo",
    sub: "Título VIII, Capítulo III",
    arts: [
    A("274", "Quem instaura", [
      ["caput", "São competentes para determinar a instauração de processo administrativo as autoridades enumeradas no artigo 260 desta lei, ==até o inciso IV, inclusive==, e, concorrentemente, o Controlador Geral do Estado.", "2011"]
    ], "Diretores de Departamento e Divisão (inciso V) podem instaurar sindicância, mas NÃO processo administrativo."),
    A("275", "Impedimentos", [
      ["caput", "Não poderá ser encarregado da apuração, nem atuar como secretário, ==amigo íntimo ou inimigo, parente consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau inclusive, cônjuge, companheiro== ou qualquer integrante do núcleo familiar do denunciante ou do acusado, ==bem assim o subordinado deste==.", "2021"]
    ]),
    A("277", "Instauração e prazo", [
      ["caput", "O processo administrativo deverá ser ==instaurado por portaria, no prazo improrrogável de 08 (oito) dias== do recebimento da determinação, e ==concluído no de 90 (noventa) dias da citação== do acusado.", "2010/11/12/23"],
      ["§ 1º", "Da portaria deverão constar o ==nome e a identificação do acusado, a infração== que lhe é atribuída, com descrição sucinta dos fatos, a ==indicação das normas infringidas e a penalidade mais elevada em tese cabível==.", "2011"],
      ["§ 2º", "Vencido o prazo, caso não concluído o processo, o responsável por sua condução deverá imediatamente encaminhar ao seu superior hierárquico relatório indicando as providências faltantes e o tempo necessário para término dos trabalhos."],
      ["§ 3º", "O superior hierárquico dará ciência dos fatos a que se refere o parágrafo anterior e das providências que houver adotado à autoridade que determinou a instauração do processo."]
    ]),
    A("278", "Citação", [
      ["caput", "Autuada a portaria e demais peças preexistentes, designará o presidente dia e hora para audiência de interrogatório, determinando a citação do acusado e a notificação do denunciante, se houver."],
      ["§ 1º", "O mandado de citação deverá conter:\n1 – cópia da portaria;\n2 – data, hora e local do interrogatório, que ==poderá== ser acompanhado pelo advogado do acusado;\n3 – data, hora e local da oitiva do denunciante, se houver, que ==deverá== ser acompanhada pelo advogado do acusado;\n4 – esclarecimento de que o acusado será defendido por ==advogado dativo==, caso não constitua advogado próprio;\n5 – informação de que o acusado poderá arrolar testemunhas e requerer provas, no prazo de ==3 (três) dias após a data designada para seu interrogatório==;\n6 – advertência de que o processo será extinto se o acusado pedir exoneração até o interrogatório, quando se tratar exclusivamente de inassiduidade.", "2006/21"],
      ["§ 2º", "A citação do acusado será feita ==pessoalmente, no mínimo 02 (dois) dias antes do interrogatório==, por intermédio do respectivo superior hierárquico, ou diretamente, onde possa ser encontrado.", "2006/12/13"],
      ["§ 3º", "Não sendo encontrado em seu local de trabalho ou no endereço constante de seu assentamento individual, furtando-se o acusado à citação ou ignorando-se seu paradeiro, a citação far-se-á ==por edital, publicado uma vez no Diário Oficial do Estado, no mínimo 10 (dez) dias antes do interrogatório==.", "2006/07"]
    ], "Citação pessoal: mín. 2 dias antes do interrogatório. Por edital: 1 publicação no DOE, mín. 10 dias antes. Interrogatório: advogado PODE acompanhar; oitiva do denunciante: advogado DEVE acompanhar."),
    A("279", "Oitiva do denunciante", [
      ["caput", "Havendo denunciante, este deverá prestar declarações, ==no interregno entre a data da citação e a fixada para o interrogatório== do acusado, sendo notificado para tal fim.", "2013/18/24"],
      ["§ 1º", "A oitiva do denunciante ==deverá ser acompanhada pelo advogado do acusado==, próprio ou dativo.", "2024"],
      ["§ 2º", "O ==acusado não assistirá à inquirição do denunciante==; antes porém de ser interrogado, ==poderá ter ciência das declarações== que aquele houver prestado.", "2013/21/24"]
    ]),
    A("280 e 281", "Revelia", [
      ["caput", "Art. 280. Não comparecendo o acusado, será, ==por despacho, decretada sua revelia==, prosseguindo-se nos demais atos e termos do processo.", "2006/13/21"],
      ["Art. 281", "Ao acusado revel será nomeado ==advogado dativo==.", "2006"]
    ]),
    A("282", "Advogado do acusado", [
      ["caput", "O acusado poderá constituir advogado que o representará em todos os atos e termos do processo."],
      ["§ 1º", "É ==faculdade do acusado tomar ciência ou assistir aos atos== e termos do processo, ==não sendo obrigatória qualquer notificação==.", "2007"],
      ["§ 2º", "O advogado será intimado por publicação no Diário Oficial do Estado, de que conste seu nome e número de inscrição na Ordem dos Advogados do Brasil, bem como os dados necessários à identificação do procedimento."],
      ["§ 3º", "Não tendo o acusado recursos financeiros ou ==negando-se a constituir advogado, o presidente nomeará advogado dativo==.", "2021"],
      ["§ 4º", "O acusado poderá, ==a qualquer tempo==, constituir advogado para prosseguir na sua defesa.", "2021"]
    ]),
    A("283", "Provas e testemunhas", [
      ["caput", "Comparecendo ou não o acusado ao interrogatório, inicia-se o prazo de ==3 (três) dias para requerer a produção de provas==, ou apresentá-las.", "2007/11/13/21"],
      ["§ 1º", "O presidente e cada acusado poderão arrolar ==até 05 (cinco) testemunhas==.", "2011/21/23"],
      ["§ 2º", "A prova de antecedentes do acusado será feita ==exclusivamente por documentos, até as alegações finais==.", "2018/21"],
      ["§ 3º", "Até a data do interrogatório, será designada a audiência de instrução."]
    ]),
    A("285", "Quem pode se recusar a depor", [
      ["caput", "A testemunha não poderá eximir-se de depor, salvo se for ascendente, descendente, cônjuge, ainda que legalmente separado, companheiro, irmão, sogro e cunhado, pai, mãe ou filho adotivo do acusado, exceto quando não for possível, por outro modo, obter-se ou integrar-se a prova do fato e de suas circunstâncias."],
      ["§ 1º", "Se o parentesco das pessoas referidas for ==com o denunciante, ficam elas proibidas de depor==, observada a exceção deste artigo."],
      ["§ 2º", "Ao servidor que se ==recusar a depor, sem justa causa==, será pela autoridade competente adotada a providência a que se refere o ==artigo 262== (suspensão do pagamento), mediante comunicação do presidente.", "2012"],
      ["§ 3º", "O servidor que tiver de depor como testemunha fora da sede de seu exercício, terá direito a transporte e diárias na forma da legislação em vigor, podendo ainda expedir-se precatória para esse efeito à autoridade do domicílio do depoente."],
      ["§ 4º", "São ==proibidas de depor as pessoas que, em razão de função, ministério, ofício ou profissão, devam guardar segredo==, salvo se, desobrigadas pela parte interessada, quiserem dar o seu testemunho.", "2021"]
    ]),
    A("287", "Testemunhas da defesa", [
      ["caput", "As testemunhas arroladas pelo acusado ==comparecerão à audiência designada independente de notificação==.", "2007"],
      ["§ 1º", "Deverá ser notificada a testemunha cujo depoimento for relevante e que não comparecer espontaneamente."],
      ["§ 2º", "Se a testemunha não for localizada, a defesa poderá ==substituí-la==, se quiser, levando na mesma data designada para a audiência outra testemunha, independente de notificação.", "2012/18"]
    ]),
    A("292 e 293", "Alegações finais e relatório", [
      ["caput", "Art. 292. Encerrada a fase probatória, dar-se-á vista dos autos à defesa, que poderá apresentar ==alegações finais, no prazo de 7 (sete) dias==.", "2024"],
      ["Parágrafo único", "Não apresentadas no prazo as alegações finais, o presidente ==designará advogado dativo, assinando-lhe novo prazo==.", "2024"],
      ["Art. 293", "O relatório deverá ser apresentado no prazo de ==10 (dez) dias==, contados da apresentação das alegações finais.\n§ 1º O relatório deverá descrever, em relação a cada acusado, separadamente, as irregularidades imputadas, as provas colhidas e as razões de defesa, propondo a absolvição ou punição e indicando, nesse caso, a pena que entender cabível.\n§ 2º O relatório deverá conter, também, a sugestão de quaisquer outras providências de interesse do serviço público."]
    ]),
    A("295 a 299", "Julgamento e publicação", [
      ["caput", "Art. 295. Recebendo o processo relatado, a autoridade que houver determinado sua instauração deverá, no prazo de ==20 (vinte) dias==, proferir o julgamento ou determinar a realização de diligência, sempre que necessária ao esclarecimento de fatos.\nArt. 296. Determinada a diligência, a autoridade encarregada do processo administrativo terá prazo de ==15 (quinze) dias== para seu cumprimento, abrindo vista à defesa para manifestar-se em ==5 (cinco) dias==.\nArt. 297. Quando escaparem à sua alçada as penalidades e providências que lhe parecerem cabíveis, a autoridade que determinou a instauração do processo administrativo deverá propô-las, justificadamente, dentro do prazo para julgamento, à autoridade competente.\nArt. 299. As decisões serão sempre publicadas no Diário Oficial do Estado, dentro do prazo de ==8 (oito) dias==, bem como averbadas no registro funcional do servidor."]
    ], "Linha do tempo de prazos do PAD: portaria 8 · provas 3 · alegações finais 7 · relatório 10 · julgamento 20 · diligência 15 (+5 defesa) · publicação 8 · conclusão total 90 da citação."),
    A("302", "Crime na esfera administrativa", [
      ["caput", "Quando ao funcionário se imputar crime, praticado na esfera administrativa, a autoridade que determinou a instauração do processo administrativo providenciará para que se instaure, ==simultaneamente, o inquérito policial==.", "2012"],
      ["Parágrafo único", "Quando se tratar de crime praticado fora da esfera administrativa, a autoridade policial dará ciência dele à autoridade administrativa."]
    ]),
    A("305", "Nulidade", [
      ["caput", "Não será declarada a nulidade de nenhum ato processual que ==não houver influído na apuração da verdade substancial ou diretamente na decisão== do processo ou sindicância."]
    ]),
    A("306", "Divulgação à imprensa", [
      ["caput", "É ==defeso fornecer à imprensa== ou a outros meios de divulgação notas sobre os atos processuais, ==salvo no interesse da Administração Pública, a juízo do Secretário de Estado, do Controlador Geral do Estado ou do Procurador Geral do Estado==.", "2013"]
    ]),
    A("307", "Reabilitação e incompatibilidade", [
      ["caput", "Decorridos ==5 (cinco) anos de efetivo exercício==, contados do cumprimento da sanção disciplinar, sem cometimento de nova infração, não mais poderá aquela ser considerada em prejuízo do infrator, inclusive para efeito de reincidência."],
      ["Parágrafo único", "A ==demissão e a demissão a bem do serviço público== acarretam a incompatibilidade para nova investidura em cargo, função ou emprego público, pelo prazo de ==5 (cinco) e 10 (dez) anos, respectivamente==.", "2007/18"]
    ], "Demissão → 5 anos fora. Demissão a bem do serviço público → 10 anos fora. (Readmissão de quem foi demitido a bem: só depois de 5 anos – art. 39, § 2º.)")
    ]
  },

  { titulo: "Inassiduidade, recursos e revisão",
    sub: "Título VIII, Capítulos IV a VI e Disposições finais",
    arts: [
    A("308", "Comunicação da inassiduidade", [
      ["caput", "Verificada a ocorrência de faltas ao serviço que caracterizem inassiduidade, o ==superior imediato comunicará== o fato à autoridade competente para determinar a instauração de processo disciplinar, instruindo a representação com cópia da ficha funcional do funcionário e atestados de frequência.", "2006/24"]
    ]),
    A("309 e 310", "Exoneração e inassiduidade", [
      ["caput", "Art. 309. ==Não será instaurado== processo para apurar inassiduidade do funcionário que ==tiver pedido exoneração==.", "2006/13/24"],
      ["Art. 310", "==Extingue-se== o processo instaurado ==exclusivamente para apurar inassiduidade== se o indiciado ==pedir exoneração até a data designada para o interrogatório, ou por ocasião deste==.", "2006/13/24"]
    ]),
    A("311", "Defesa na inassiduidade", [
      ["caput", "A defesa ==somente== poderá versar sobre ==força maior, coação ilegal ou motivo legalmente justificável== que impeça o comparecimento ao trabalho.", "2006/24"]
    ]),
    A("312", "Recurso", [
      ["caput", "Caberá recurso, ==por uma única vez==, da decisão que aplicar penalidade.", "13/14"],
      ["§ 1º", "O prazo para recorrer é de ==30 (trinta) dias==, contados da publicação da decisão impugnada no Diário Oficial do Estado ou da intimação pessoal do servidor, quando for o caso.", "2013/14/15/18/23"],
      ["§ 2º", "Do recurso deverá constar, além do nome e qualificação do recorrente, a exposição das razões de inconformismo.", "13/21"],
      ["§ 3º", "O recurso será apresentado ==à autoridade que aplicou a pena==, que terá o prazo de ==10 (dez) dias== para, motivadamente, manter sua decisão ou reformá-la.", "2013/18/23"],
      ["§ 4º", "Mantida a decisão, ou reformada parcialmente, será imediatamente encaminhada a reexame pelo superior hierárquico."],
      ["§ 5º", "O recurso será apreciado pela autoridade competente ==ainda que incorretamente denominado ou endereçado==.", "2013/18/21/23"]
    ]),
    A("313", "Pedido de reconsideração", [
      ["caput", "Caberá ==pedido de reconsideração, que não poderá ser renovado==, de decisão tomada pelo ==Governador do Estado em única instância==, no prazo de ==30 (trinta) dias==.", "2015/18/21"]
    ]),
    A("314", "Efeito dos recursos", [
      ["caput", "Os recursos de que trata esta lei complementar ==não têm efeito suspensivo==; os que forem providos darão lugar às retificações necessárias, ==retroagindo seus efeitos à data do ato punitivo==.", "2013/14/18/23"]
    ], "Recurso: 1 vez só · 30 dias · entregue a quem puniu (10 dias para reconsiderar) · SEM efeito suspensivo · nome errado não impede. Decisão do Governador → pedido de reconsideração (não renovável), 30 dias."),
    A("315", "Revisão", [
      ["caput", "Admitir-se-á, ==a qualquer tempo==, a revisão de punição disciplinar ==de que não caiba mais recurso==, se surgirem ==fatos ou circunstâncias ainda não apreciados, ou vícios insanáveis de procedimento==, que possam justificar redução ou anulação da pena aplicada.", "2011/12/17/23/24"],
      ["§ 1º", "A ==simples alegação da injustiça da decisão não constitui fundamento== do pedido.", "2011/12/24"],
      ["§ 2º", "==Não será admitida reiteração de pedido pelo mesmo fundamento==.", "2011"],
      ["§ 3º", "Os pedidos formulados em desacordo com este artigo serão indeferidos.", "2012"],
      ["§ 4º", "O ==ônus da prova cabe ao requerente==.", "2011/24"]
    ]),
    A("316", "Proibição de agravar", [
      ["caput", "A pena imposta ==não poderá ser agravada pela revisão==.", "2011/12/23/24"]
    ]),
    A("317", "Quem pede a revisão", [
      ["caput", "A instauração de processo revisional poderá ser requerida fundamentadamente ==pelo interessado ou, se falecido ou incapaz, por seu curador, cônjuge, companheiro, ascendente, descendente ou irmão==, sempre ==por intermédio de advogado==.", "2023/24"],
      ["Parágrafo único", "O pedido será instruído com as provas que o requerente possuir ou com indicação daquelas que pretenda produzir.", "2011/23"]
    ]),
    A("318", "Competência na revisão", [
      ["caput", "A ==autoridade que aplicou a penalidade, ou que a tiver confirmado em grau de recurso==, será competente para o exame da admissibilidade do pedido de revisão, bem como, caso deferido o processamento, para a sua decisão final.", "2012/21/24"]
    ]),
    A("319 e 320", "Processamento da revisão", [
      ["caput", "Art. 319. Deferido o processamento da revisão, será este realizado por servidor ==ocupante de cargo efetivo e confirmado na respectiva carreira, e que não tenha funcionado no procedimento disciplinar== de que resultou a punição do requerente.", "2011/12/24"],
      ["Art. 320", "Recebido o pedido, o presidente providenciará o apensamento dos autos originais e notificará o requerente para, no prazo de ==8 (oito) dias==, oferecer rol de testemunhas, ou requerer outras provas que pretenda produzir.\nParágrafo único – No processamento da revisão serão observadas as normas previstas nesta lei complementar para o processo administrativo."]
    ]),
    A("321", "Efeitos da revisão procedente", [
      ["caput", "A decisão que julgar procedente a revisão poderá ==alterar a classificação da infração, absolver o punido, modificar a pena ou anular o processo==, restabelecendo os direitos atingidos pela decisão reformada.", "2012/21"]
    ], "Revisão: a qualquer tempo · só com fato novo ou vício insanável · 'injustiça' não basta · ônus do requerente · nunca piora a pena · sempre com advogado."),
    A("322 e 323", "Disposições finais – prazos", [
      ["caput", "Art. 322. O dia 28 de outubro será consagrado ao \"Funcionário Público Estadual\"."],
      ["Art. 323", "Os prazos previstos neste Estatuto serão todos contados por ==dias corridos==.", "2015"],
      ["Parágrafo único", "==Não se computará no prazo o dia inicial==, prorrogando-se o vencimento, que incidir em sábado, domingo, feriado ou facultativo, para o primeiro dia útil seguinte.", "2015"]
    ], "Estatuto = dias CORRIDOS (diferente do CPC, que conta dias úteis).")
    ]
  }

  ]
});
})();
