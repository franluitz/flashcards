// =============================================================
// LEITURA DA LEI SECA – PROCESSO CIVIL (CPC + Lei 9.099/95 cível + Lei 12.153/09)
// Texto legal: domínio público. Anos = provas do TJ-SP já cobradas.
// Foco nos dispositivos já cobrados; os demais aparecem quando ajudam a entender.
// ==trecho== = grifo do app. Dicas 💡 = comentários próprios do app.
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];
const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "processo-civil",
  titulo: "Processo Civil",
  sub: "CPC (impedimento, auxiliares, atos, prazos, citação, tutelas, procedimento, provas, sentença, recursos), Juizado Cível e Juizado da Fazenda Pública",
  secoes: [

  { titulo: "CPC – Impedimento e suspeição",
    arts: [
    A("144", "Impedimento do juiz", [
      ["caput", "Há ==impedimento== do juiz, sendo-lhe vedado exercer suas funções no processo:\nI – em que interveio como mandatário da parte, oficiou como perito, funcionou como membro do Ministério Público ou ==prestou depoimento como testemunha==;\nII – de que ==conheceu em outro grau de jurisdição, tendo proferido decisão==;\nIII – quando nele estiver postulando, como defensor público, advogado ou membro do Ministério Público, seu ==cônjuge ou companheiro, ou qualquer parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau==, inclusive;\nIV – quando ==for parte no processo ele próprio==, seu cônjuge ou companheiro, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive;\nV – quando for ==sócio ou membro de direção ou de administração de pessoa jurídica parte== no processo;\nVI – quando for ==herdeiro presuntivo, donatário ou empregador== de qualquer das partes;\nVII – em que figure como parte ==instituição de ensino== com a qual tenha relação de emprego ou decorrente de contrato de prestação de serviços;\nVIII – em que figure como parte ==cliente do escritório de advocacia de seu cônjuge==, companheiro ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, mesmo que patrocinado por advogado de outro escritório;\nIX – quando ==promover ação contra a parte ou seu advogado==.", "14/17/23"],
      ["§ 1º", "Na hipótese do inciso III, o impedimento só se verifica quando o defensor público, o advogado ou o membro do Ministério Público ==já integrava o processo antes do início da atividade judicante do juiz=="],
      ["§ 2º", "É ==vedada a criação de fato superveniente== a fim de caracterizar impedimento do juiz."]
    ], "No CPC, sócio de PJ parte, herdeiro presuntivo, donatário, empregador e instituição de ensino = IMPEDIMENTO. Compare com o CPP, onde ser sócio/acionista é SUSPEIÇÃO."),
    A("145", "Suspeição do juiz", [
      ["caput", "Há ==suspeição== do juiz:\nI – ==amigo íntimo ou inimigo== de qualquer das partes ==ou de seus advogados==;\nII – que ==receber presentes== de pessoas que tiverem interesse na causa antes ou depois de iniciado o processo, que ==aconselhar alguma das partes== acerca do objeto da causa ou que ==subministrar meios para atender às despesas do litígio==;\nIII – quando qualquer das partes for sua ==credora ou devedora==, de seu cônjuge ou companheiro ou de parentes destes, em linha reta até o terceiro grau, inclusive;\nIV – ==interessado no julgamento== do processo em favor de qualquer das partes.", "14/17/21"],
      ["§ 1º", "Poderá o juiz declarar-se suspeito ==por motivo de foro íntimo, sem necessidade de declarar suas razões=="],
      ["§ 2º", "Será ilegítima a alegação de suspeição quando:\nI – houver sido ==provocada por quem a alega==;\nII – a parte que a alega houver praticado ato que signifique ==manifesta aceitação do arguido=="]
    ], "Suspeição (CPC): amizade/inimizade (inclusive com o ADVOGADO), presentes, aconselhar, custear o litígio, credor/devedor, interesse no julgamento. Foro íntimo: não precisa dizer o motivo."),
    A("146", "Arguição de impedimento ou suspeição", [
      ["caput", "No prazo de ==15 (quinze) dias, a contar do conhecimento do fato==, a parte alegará o impedimento ou a suspeição, em ==petição específica dirigida ao juiz do processo==, na qual indicará o fundamento da recusa, podendo instruí-la com documentos em que se fundar a alegação e com rol de testemunhas.", "2023"],
      ["§ 1º", "Se reconhecer o impedimento ou a suspeição ao receber a petição, o juiz ordenará imediatamente a remessa dos autos a seu ==substituto legal==, caso contrário, determinará a autuação em apartado da petição e, no prazo de 15 (quinze) dias, apresentará suas razões, acompanhadas de documentos e de rol de testemunhas, se houver, ordenando a ==remessa do incidente ao tribunal=="],
      ["§ 3º", "Enquanto não for declarado o efeito em que é recebido o incidente ou quando este for recebido com efeito suspensivo, a ==tutela de urgência será requerida ao substituto legal==.", "2023"],
      ["§ 5º", "Acolhida a alegação, tratando-se de impedimento ou de manifesta suspeição, o tribunal ==condenará o juiz nas custas== e remeterá os autos ao seu substituto legal, podendo o juiz recorrer da decisão.", "2023"],
      ["§ 6º", "Reconhecido o impedimento ou a suspeição, o tribunal ==fixará o momento a partir do qual o juiz não poderia ter atuado==.", "2017"],
      ["§ 7º", "O tribunal ==decretará a nulidade dos atos do juiz==, se praticados quando já presente o motivo de impedimento ou de suspeição.", "2023"]
    ], "Prazo: 15 dias do conhecimento do fato."),
    A("147", "Juízes parentes", [
      ["caput", "Quando 2 (dois) ou mais juízes forem parentes, consanguíneos ou afins, em linha reta ou colateral, até o terceiro grau, inclusive, ==o primeiro que conhecer do processo impede que o outro nele atue==, caso em que o segundo se escusará, remetendo os autos ao seu substituto legal."]
    ], ""),
    A("148", "Impedimento e suspeição de outros sujeitos", [
      ["caput", "Aplicam-se os motivos de impedimento e de suspeição:\nI – ao ==membro do Ministério Público==;\nII – aos ==auxiliares da justiça==;\nIII – aos demais sujeitos imparciais do processo.", "21/23"],
      ["§ 1º", "A parte interessada deverá arguir o impedimento ou a suspeição, em petição fundamentada e devidamente instruída, ==na primeira oportunidade em que lhe couber falar nos autos==.", "2023"],
      ["§ 2º", "O juiz mandará processar o incidente ==em separado e sem suspensão do processo==, ouvindo o arguido no prazo de 15 (quinze) dias e facultando a produção de prova, quando necessária."]
    ], "Escrevente é auxiliar da justiça: os motivos de impedimento/suspeição valem para você também.")
  ]},

  { titulo: "CPC – Auxiliares da justiça (escrivão e oficial de justiça)",
    arts: [
    A("149", "Quem são os auxiliares da Justiça", [
      ["caput", "São auxiliares da Justiça, além de outros cujas atribuições sejam determinadas pelas normas de organização judiciária, o ==escrivão, o chefe de secretaria, o oficial de justiça, o perito, o depositário, o administrador, o intérprete, o tradutor, o mediador, o conciliador judicial, o partidor, o distribuidor, o contabilista e o regulador de avarias=="]
    ], ""),
    A("152", "Incumbências do escrivão", [
      ["caput", "Incumbe ao escrivão ou ao chefe de secretaria:\nI – ==redigir==, na forma legal, os ofícios, os mandados, as cartas precatórias e os demais atos que pertençam ao seu ofício;\nII – ==efetivar as ordens judiciais, realizar citações e intimações==, bem como praticar todos os demais atos que lhe forem atribuídos pelas normas de organização judiciária;\nIII – ==comparecer às audiências== ou, não podendo fazê-lo, designar servidor para substituí-lo;\nIV – manter sob sua guarda e responsabilidade os autos, ==não permitindo que saiam do cartório==, exceto:\na) quando tenham de seguir à conclusão do juiz;\nb) com vista a procurador, à Defensoria Pública, ao Ministério Público ou à Fazenda Pública;\nc) quando devam ser remetidos ao contabilista ou ao partidor;\nd) quando forem remetidos a outro juízo em razão da modificação da competência;\nV – fornecer ==certidão== de qualquer ato ou termo do processo, ==independentemente de despacho==, observadas as disposições referentes ao segredo de justiça;\nVI – praticar, ==de ofício, os atos meramente ordinatórios==.", "13/15/18"],
      ["§ 1º", "O juiz titular editará ato a fim de regulamentar a atribuição prevista no inciso VI."],
      ["§ 2º", "No impedimento do escrivão ou chefe de secretaria, o juiz ==convocará substituto== e, não o havendo, ==nomeará pessoa idônea para o ato=="]
    ], "Artigo do seu futuro dia a dia. Certidão: independe de despacho (salvo segredo de justiça)."),
    A("153", "Ordem cronológica no cartório", [
      ["caput", "O escrivão ou o chefe de secretaria atenderá, ==preferencialmente==, à ==ordem cronológica de recebimento== para publicação e efetivação dos pronunciamentos judiciais.", "2024"],
      ["§ 1º", "A lista de processos recebidos deverá ser disponibilizada, de forma permanente, para ==consulta pública=="],
      ["§ 2º", "Estão ==excluídos== da regra do caput:\nI – os ==atos urgentes==, assim reconhecidos pelo juiz no pronunciamento judicial a ser efetivado;\nII – as ==preferências legais==.", "2024"],
      ["§ 3º", "Após elaboração de lista própria, respeitar-se-ão a ordem cronológica de recebimento entre os atos urgentes e as preferências legais.", "2024"],
      ["§ 4º", "A parte que se considerar preterida na ordem cronológica poderá ==reclamar, nos próprios autos, ao juiz do processo==, que requisitará informações ao servidor, a serem prestadas no prazo de ==2 (dois) dias==.", "2024"],
      ["§ 5º", "Constatada a preterição, o juiz determinará o ==imediato cumprimento do ato e a instauração de processo administrativo disciplinar contra o servidor==.", "2024"]
    ], "Caiu inteiro em 2024. Servidor que fura a fila → PAD."),
    A("154", "Incumbências do oficial de justiça", [
      ["caput", "Incumbe ao oficial de justiça:\nI – fazer ==pessoalmente== citações, prisões, penhoras, arrestos e demais diligências próprias do seu ofício, sempre que possível na ==presença de 2 (duas) testemunhas==, certificando no mandado o ocorrido, com menção ao lugar, ao dia e à hora;\nII – executar as ordens do juiz a que estiver subordinado;\nIII – entregar o mandado em cartório após seu cumprimento;\nIV – auxiliar o juiz na manutenção da ordem;\nV – efetuar ==avaliações==, quando for o caso;\nVI – certificar, em mandado, ==proposta de autocomposição== apresentada por qualquer das partes, na ocasião de realização de ato de comunicação que lhe couber.", "13/18"],
      ["Parágrafo único", "Certificada a proposta de autocomposição prevista no inciso VI, o juiz ordenará a intimação da parte contrária para manifestar-se, no prazo de ==5 (cinco) dias==, sem prejuízo do andamento regular do processo, entendendo-se ==o silêncio como recusa=="]
    ], ""),
    A("155", "Responsabilidade civil dos auxiliares", [
      ["caput", "O escrivão, o chefe de secretaria e o oficial de justiça são responsáveis, ==civil e regressivamente==, quando:\nI – sem justo motivo, se ==recusarem a cumprir no prazo== os atos impostos pela lei ou pelo juiz a que estão subordinados;\nII – praticarem ==ato nulo com dolo ou culpa==.", "2024"]
    ], "")
  ]},

  { titulo: "CPC – Forma, tempo e lugar dos atos processuais",
    arts: [
    A("188", "Instrumentalidade das formas", [
      ["caput", "Os atos e os termos processuais ==independem de forma determinada==, salvo quando a lei expressamente a exigir, considerando-se ==válidos os que, realizados de outro modo, lhe preencham a finalidade essencial==.", "06/07"]
    ], ""),
    A("189", "Publicidade e segredo de justiça", [
      ["caput", "Os atos processuais são ==públicos==, todavia tramitam em ==segredo de justiça== os processos:\nI – em que o exija o ==interesse público ou social==;\nII – que versem sobre ==casamento, separação de corpos, divórcio, separação, união estável, filiação, alimentos e guarda de crianças e adolescentes==;\nIII – em que constem dados protegidos pelo direito constitucional à ==intimidade==;\nIV – que versem sobre ==arbitragem==, inclusive sobre cumprimento de carta arbitral, desde que a confidencialidade estipulada na arbitragem seja comprovada perante o juízo.", "06/07/17/18/23"],
      ["§ 1º", "O direito de consultar os autos de processo que tramite em segredo de justiça e de pedir certidões de seus atos é ==restrito às partes e aos seus procuradores==.", "2007"],
      ["§ 2º", "O ==terceiro que demonstrar interesse jurídico== pode requerer ao juiz ==certidão do dispositivo da sentença==, bem como de inventário e de partilha resultantes de divórcio ou separação.", "2006"]
    ], "Terceiro com interesse jurídico: só certidão do DISPOSITIVO (não do processo todo) e de inventário/partilha de divórcio."),
    A("191", "Calendário processual", [
      ["caput", "De comum acordo, ==o juiz e as partes podem fixar calendário== para a prática dos atos processuais, quando for o caso.", "10/14/17"],
      ["§ 1º", "O calendário ==vincula as partes e o juiz==, e os prazos nele previstos somente serão modificados em casos excepcionais, devidamente justificados."],
      ["§ 2º", "==Dispensa-se a intimação== das partes para a prática de ato processual ou a realização de audiência cujas datas tiverem sido designadas no calendário."]
    ], ""),
    A("192", "Língua portuguesa", [
      ["caput", "Em todos os atos e termos do processo é ==obrigatório o uso da língua portuguesa==.", "06/17"],
      ["Parágrafo único", "O documento redigido em língua estrangeira somente poderá ser juntado aos autos quando acompanhado de versão para a língua portuguesa tramitada por ==via diplomática ou pela autoridade central, ou firmada por tradutor juramentado==.", "2006"]
    ], ""),
    A("193", "Atos digitais", [
      ["caput", "Os atos processuais podem ser ==total ou parcialmente digitais==, de forma a permitir que sejam produzidos, comunicados, armazenados e validados por meio eletrônico, na forma da lei.", "2007"]
    ], ""),
    A("195", "Registro do ato eletrônico", [
      ["caput", "O registro de ato processual eletrônico deverá ser feito em ==padrões abertos==, que atenderão aos requisitos de ==autenticidade, integridade, temporalidade, não repúdio, conservação== e, nos casos que tramitem em segredo de justiça, ==confidencialidade==, observada a infraestrutura de chaves públicas unificada nacionalmente, nos termos da lei.", "2010"]
    ], ""),
    A("200", "Atos das partes / desistência", [
      ["caput", "Os atos das partes consistentes em declarações unilaterais ou bilaterais de vontade produzem ==imediatamente== a constituição, modificação ou extinção de direitos processuais."],
      ["Parágrafo único", "A ==desistência da ação só produzirá efeitos após homologação judicial==.", "2010"]
    ], ""),
    A("202", "Cotas marginais", [
      ["caput", "É vedado lançar nos autos ==cotas marginais ou interlineares==, as quais o juiz mandará riscar, impondo a quem as escrever multa correspondente à ==metade do salário-mínimo==.", "2017"]
    ], ""),
    A("203", "Pronunciamentos do juiz", [
      ["caput", "Os pronunciamentos do juiz consistirão em ==sentenças, decisões interlocutórias e despachos=="],
      ["§ 1º", "Ressalvadas as disposições expressas dos procedimentos especiais, ==sentença== é o pronunciamento por meio do qual o juiz, com fundamento nos arts. 485 e 487, ==põe fim à fase cognitiva== do procedimento comum, bem como ==extingue a execução=="],
      ["§ 2º", "==Decisão interlocutória== é todo pronunciamento judicial de natureza decisória que não se enquadre no § 1º."],
      ["§ 3º", "São ==despachos== todos os demais pronunciamentos do juiz praticados no processo, de ofício ou a requerimento da parte.", "2010"],
      ["§ 4º", "Os ==atos meramente ordinatórios, como a juntada e a vista obrigatória, independem de despacho==, devendo ser praticados ==de ofício pelo servidor== e revistos pelo juiz quando necessário.", "15/17"]
    ], "Juntada e vista obrigatória = ato ordinatório do servidor, sem despacho."),
    A("205", "Assinatura dos pronunciamentos", [
      ["caput", "Os despachos, as decisões, as sentenças e os acórdãos serão redigidos, datados e assinados pelos juízes."],
      ["§ 2º", "A assinatura dos juízes, em todos os graus de jurisdição, ==pode ser feita eletronicamente==, na forma da lei.", "2010"],
      ["§ 3º", "Os despachos, as decisões interlocutórias, o dispositivo das sentenças e a ementa dos acórdãos serão publicados no ==Diário de Justiça Eletrônico=="]
    ], ""),
    A("206", "Autuação", [
      ["caput", "Ao receber a petição inicial de processo, o escrivão ou o chefe de secretaria a ==autuará==, mencionando o juízo, a natureza do processo, o número de seu registro, os nomes das partes e a data de seu início, e procederá do mesmo modo em relação aos volumes em formação.", "2006"]
    ], ""),
    A("207", "Numeração e rubrica das folhas", [
      ["caput", "O escrivão ou o chefe de secretaria ==numerará e rubricará todas as folhas dos autos==.", "2006"],
      ["Parágrafo único", "À parte, ao procurador, ao membro do Ministério Público, ao defensor público e aos auxiliares da justiça ==é facultado rubricar== as folhas correspondentes aos atos em que intervierem.", "2006"]
    ], ""),
    A("208", "Termos de juntada, vista e conclusão", [
      ["caput", "Os termos de ==juntada, vista, conclusão== e outros semelhantes constarão de ==notas datadas e rubricadas pelo escrivão== ou pelo chefe de secretaria.", "2006"]
    ], ""),
    A("212", "Horário dos atos", [
      ["caput", "Os atos processuais serão realizados em ==dias úteis, das 6 (seis) às 20 (vinte) horas==.", "2006"],
      ["§ 1º", "Serão concluídos após as 20 (vinte) horas os atos iniciados antes, quando o adiamento prejudicar a diligência ou causar grave dano."],
      ["§ 2º", "==Independentemente de autorização judicial==, as ==citações, intimações e penhoras== poderão realizar-se no período de férias forenses, onde as houver, e nos feriados ou dias úteis fora do horário estabelecido neste artigo, observado o disposto no art. 5º, inciso XI, da Constituição Federal.", "06/12"]
    ], ""),
    A("213", "Ato eletrônico", [
      ["caput", "A prática eletrônica de ato processual pode ocorrer em qualquer horário ==até as 24 (vinte e quatro) horas do último dia do prazo==."]
    ], ""),
    A("214", "Férias e feriados", [
      ["caput", "Durante as férias forenses e nos feriados, não se praticarão atos processuais, excetuando-se:\nI – os atos previstos no art. 212, § 2º;\nII – a ==tutela de urgência==.", "2012"]
    ], ""),
    A("215", "Processos que correm nas férias", [
      ["caput", "Processam-se durante as férias forenses, onde as houver, e não se suspendem pela superveniência delas:\nI – os procedimentos de ==jurisdição voluntária== e os necessários à ==conservação de direitos==, quando puderem ser prejudicados pelo adiamento;\nII – a ==ação de alimentos== e os processos de ==nomeação ou remoção de tutor e curador==;\nIII – os processos que a lei determinar.", "06/18"]
    ], ""),
    A("216", "Feriados forenses", [
      ["caput", "Além dos declarados em lei, são feriados, para efeito forense, ==os sábados, os domingos e os dias em que não haja expediente forense==.", "2006"]
    ], "")
  ]},

  { titulo: "CPC – Prazos",
    arts: [
    A("218", "Regras gerais de prazo", [
      ["caput", "Os atos processuais serão realizados nos prazos prescritos em lei."],
      ["§ 1º", "Quando a lei for omissa, ==o juiz determinará os prazos== em consideração à complexidade do ato.", "2015"],
      ["§ 2º", "Quando a lei ou o juiz não determinar prazo, as intimações somente obrigarão a comparecimento após decorridas ==48 (quarenta e oito) horas==.", "2007"],
      ["§ 3º", "Inexistindo preceito legal ou prazo determinado pelo juiz, será de ==5 (cinco) dias== o prazo para a prática de ato processual a cargo da parte.", "07/14/15"],
      ["§ 4º", "Será considerado ==tempestivo o ato praticado antes do termo inicial== do prazo."]
    ], "Sem prazo na lei nem do juiz: 5 dias para a parte; comparecimento só após 48 h."),
    A("219", "Contagem em dias úteis", [
      ["caput", "Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão ==somente os dias úteis==.", "10/13/14"],
      ["Parágrafo único", "O disposto neste artigo aplica-se ==somente aos prazos processuais=="]
    ], ""),
    A("220", "Suspensão de fim de ano", [
      ["caput", "Suspende-se o curso do prazo processual nos dias compreendidos ==entre 20 de dezembro e 20 de janeiro, inclusive==.", "2010"],
      ["§ 1º", "Ressalvadas as férias individuais e os feriados instituídos por lei, os juízes, os membros do Ministério Público, da Defensoria Pública e da Advocacia Pública e os auxiliares da Justiça ==exercerão suas atribuições== durante o período previsto no caput.", "2010"],
      ["§ 2º", "Durante a suspensão do prazo, ==não se realizarão audiências nem sessões de julgamento=="]
    ], "Prazo suspenso, mas o fórum trabalha normalmente (não são férias!)."),
    A("222", "Prorrogação por difícil transporte", [
      ["caput", "Na comarca, seção ou subseção judiciária onde for ==difícil o transporte==, o juiz poderá prorrogar os prazos por ==até 2 (dois) meses==.", "2013"],
      ["§ 1º", "Ao juiz é ==vedado reduzir prazos peremptórios sem anuência das partes==.", "2013"],
      ["§ 2º", "Havendo ==calamidade pública==, o limite previsto no caput para prorrogação de prazos ==poderá ser excedido=="]
    ], ""),
    A("223", "Preclusão temporal e justa causa", [
      ["caput", "Decorrido o prazo, ==extingue-se o direito de praticar ou de emendar o ato processual, independentemente de declaração judicial==, ficando assegurado, porém, à parte provar que não o realizou por ==justa causa==.", "10/15"],
      ["§ 1º", "Considera-se justa causa o ==evento alheio à vontade da parte== e que a impediu de praticar o ato por si ou por mandatário."]
    ], ""),
    A("224", "Forma de contagem", [
      ["caput", "Salvo disposição em contrário, os prazos serão contados ==excluindo o dia do começo e incluindo o dia do vencimento==.", "10/14/15"],
      ["§ 2º", "Considera-se como data de publicação o ==primeiro dia útil seguinte ao da disponibilização== da informação no Diário da Justiça eletrônico."],
      ["§ 3º", "A contagem do prazo terá início no ==primeiro dia útil que seguir ao da publicação==.", "2014"]
    ], "Disponibilizou na segunda → publicação na terça → prazo começa na quarta."),
    A("225", "Renúncia ao prazo", [
      ["caput", "A parte poderá ==renunciar ao prazo estabelecido exclusivamente em seu favor==, desde que o faça de ==maneira expressa==.", "2015"]
    ], ""),
    A("226", "Prazos do juiz", [
      ["caput", "O juiz proferirá:\nI – os ==despachos no prazo de 5 (cinco) dias==;\nII – as ==decisões interlocutórias no prazo de 10 (dez) dias==;\nIII – as ==sentenças no prazo de 30 (trinta) dias==.", "2007"]
    ], "Juiz: 5 / 10 / 30. Servidor (art. 228): 1 dia para concluir, 5 dias para executar."),
    A("228", "Prazos do serventuário", [
      ["caput", "Incumbirá ao serventuário remeter os ==autos conclusos no prazo de 1 (um) dia== e ==executar os atos processuais no prazo de 5 (cinco) dias==, contado da data em que:\nI – houver concluído o ato processual anterior, se lhe foi imposto pela lei;\nII – tiver ciência da ordem, quando determinada pelo juiz.", "2013"],
      ["§ 2º", "Nos processos em autos eletrônicos, a ==juntada de petições ou de manifestações em geral ocorrerá de forma automática==, independentemente de ato de serventuário da justiça."]
    ], "Prazo do seu futuro cargo!"),
    A("229", "Prazo em dobro para litisconsortes", [
      ["caput", "Os litisconsortes que tiverem diferentes procuradores, ==de escritórios de advocacia distintos==, terão ==prazos contados em dobro== para todas as suas manifestações, em qualquer juízo ou tribunal, independentemente de requerimento."],
      ["§ 2º", "==Não se aplica== o disposto no caput aos processos em ==autos eletrônicos=="]
    ], ""),
    A("231", "Dia do começo do prazo", [
      ["caput", "Salvo disposição em sentido diverso, considera-se dia do começo do prazo:\nI – a data de ==juntada aos autos do aviso de recebimento==, quando a citação ou a intimação for pelo correio;\nII – a data de ==juntada aos autos do mandado cumprido==, quando a citação ou a intimação for por oficial de justiça;\nIII – a data de ocorrência da citação ou da intimação, quando ela se der por ato do escrivão ou do chefe de secretaria;\nIV – o ==dia útil seguinte ao fim da dilação assinada pelo juiz==, quando a citação ou a intimação for por edital;\nV – o dia útil seguinte à consulta ao teor da citação ou da intimação ou ao término do prazo para que a consulta se dê, quando a citação ou a intimação for eletrônica;\nVI – a data de juntada do comunicado de que trata o art. 232 ou, não havendo esse, a data de juntada da carta aos autos de origem devidamente cumprida, quando a citação ou a intimação se realizar em cumprimento de carta;\nVII – a data de publicação, quando a intimação se der pelo Diário da Justiça impresso ou eletrônico;\nVIII – o dia da carga, quando a intimação se der por meio da retirada dos autos, em carga, do cartório ou da secretaria;\nIX – o ==quinto dia útil seguinte à confirmação==, na forma prevista na mensagem de citação, do recebimento da citação realizada por meio eletrônico.", "2023"],
      ["§ 1º", "Quando houver ==mais de um réu==, o dia do começo do prazo para contestar corresponderá à ==última das datas== a que se referem os incisos I a VI do caput."],
      ["§ 2º", "Havendo mais de um intimado, o prazo para cada um é ==contado individualmente=="]
    ], "Correio e oficial: conta da JUNTADA (do AR ou do mandado), não do dia em que a pessoa recebeu."),
    A("233", "Serventuário que excede prazo", [
      ["caput", "Incumbe ao juiz verificar se o serventuário excedeu, sem motivo legítimo, os prazos estabelecidos em lei."],
      ["§ 1º", "Constatada a falta, o juiz ordenará a ==instauração de processo administrativo==, na forma da lei."]
    ], ""),
    A("235", "Representação contra juiz que excede prazo", [
      ["caput", "Qualquer parte, o Ministério Público ou a Defensoria Pública poderá ==representar ao corregedor do tribunal ou ao Conselho Nacional de Justiça== contra juiz ou relator que injustificadamente exceder os prazos previstos em lei, regulamento ou regimento interno.", "2024"],
      ["§ 1º", "Distribuída a representação ao órgão competente e ouvido previamente o juiz, não sendo caso de arquivamento liminar, será instaurado procedimento para apuração da responsabilidade, com intimação do representado por meio eletrônico para, querendo, apresentar justificativa no prazo de ==15 (quinze) dias==.", "2024"],
      ["§ 2º", "Sem prejuízo das sanções administrativas cabíveis, em até ==48 (quarenta e oito) horas== após a apresentação ou não da justificativa de que trata o § 1º, se for o caso, o corregedor do tribunal ou o relator no Conselho Nacional de Justiça determinará a intimação do representado por meio eletrônico para que, ==em 10 (dez) dias, pratique o ato==.", "2024"],
      ["§ 3º", "Mantida a inércia, os autos serão ==remetidos ao substituto legal== do juiz ou do relator contra o qual se representou para decisão em ==10 (dez) dias==.", "2024"]
    ], "Sequência: justificativa 15 dias → intimação em 48 h → 10 dias para praticar → substituto decide em 10 dias.")
  ]},

  { titulo: "CPC – Citação e intimações",
    arts: [
    A("238", "Conceito de citação", [
      ["caput", "Citação é o ato pelo qual são ==convocados o réu, o executado ou o interessado para integrar a relação processual=="],
      ["Parágrafo único", "A citação será efetivada em até ==45 (quarenta e cinco) dias== a partir da propositura da ação."]
    ], ""),
    A("239", "Indispensabilidade da citação", [
      ["caput", "Para a validade do processo é indispensável a citação do réu ou do executado, ressalvadas as hipóteses de indeferimento da petição inicial ou de improcedência liminar do pedido."],
      ["§ 1º", "O ==comparecimento espontâneo== do réu ou do executado ==supre a falta ou a nulidade da citação==, fluindo a partir desta data o prazo para apresentação de contestação ou de embargos à execução.", "2006"]
    ], ""),
    A("240", "Efeitos da citação válida", [
      ["caput", "A citação válida, ==ainda quando ordenada por juízo incompetente==, ==induz litispendência, torna litigiosa a coisa e constitui em mora o devedor==, ressalvado o disposto nos arts. 397 e 398 da Lei nº 10.406, de 10 de janeiro de 2002 (Código Civil).", "06/07/11"],
      ["§ 1º", "A ==interrupção da prescrição==, operada pelo ==despacho que ordena a citação==, ainda que proferido por juízo incompetente, ==retroagirá à data de propositura da ação=="],
      ["§ 2º", "Incumbe ao autor adotar, no prazo de ==10 (dez) dias==, as providências necessárias para viabilizar a citação, sob pena de não se aplicar o disposto no § 1º.", "2011"],
      ["§ 3º", "A parte ==não será prejudicada pela demora imputável exclusivamente ao serviço judiciário=="]
    ], "Efeitos da citação: litispendência + coisa litigiosa + mora. Quem interrompe a prescrição é o DESPACHO que ordena a citação."),
    A("242", "Citação pessoal", [
      ["caput", "A citação será pessoal, podendo, no entanto, ser feita na pessoa do representante legal ou do procurador do réu, do executado ou do interessado."],
      ["§ 1º", "Na ausência do citando, a citação será feita na pessoa de seu ==mandatário, administrador, preposto ou gerente==, quando a ação se originar de ==atos por eles praticados==.", "06/10/11"],
      ["§ 3º", "A citação da União, dos Estados, do Distrito Federal, dos Municípios e de suas respectivas autarquias e fundações de direito público será realizada perante o ==órgão de Advocacia Pública== responsável por sua representação judicial."]
    ], ""),
    A("243", "Local da citação", [
      ["caput", "A citação poderá ser feita ==em qualquer lugar== em que se encontre o réu, o executado ou o interessado."],
      ["Parágrafo único", "O ==militar em serviço ativo== será citado ==na unidade em que estiver servindo==, se não for conhecida sua residência ou nela não for encontrado.", "2011"]
    ], ""),
    A("244", "Quando não se faz a citação", [
      ["caput", "==Não se fará a citação, salvo para evitar o perecimento do direito==:\nI – de quem estiver participando de ==ato de culto religioso==;\nII – de cônjuge, de companheiro ou de qualquer parente do morto, consanguíneo ou afim, em linha reta ou na linha colateral em segundo grau, ==no dia do falecimento e nos 7 (sete) dias seguintes==;\nIII – de ==noivos, nos 3 (três) primeiros dias seguintes ao casamento==;\nIV – de ==doente, enquanto grave o seu estado==.", "06/10/11/21"]
    ], "Luto: dia + 7 dias. Casamento: 3 dias. Culto religioso. Doente grave."),
    A("245", "Citando incapaz", [
      ["caput", "Não se fará citação quando se verificar que o citando é ==mentalmente incapaz ou está impossibilitado de recebê-la==.", "06/10/21"],
      ["§ 1º", "O oficial de justiça descreverá e certificará minuciosamente a ocorrência."],
      ["§ 2º", "Para examinar o citando, o juiz nomeará ==médico, que apresentará laudo no prazo de 5 (cinco) dias==.", "2010"],
      ["§ 4º", "Reconhecida a impossibilidade, o juiz ==nomeará curador ao citando==, observando, quanto à sua escolha, a preferência estabelecida em lei e restringindo a nomeação à causa."],
      ["§ 5º", "A citação será feita ==na pessoa do curador==, a quem incumbirá a defesa dos interesses do citando."]
    ], ""),
    A("246", "Citação eletrônica", [
      ["caput", "A citação será feita ==preferencialmente por meio eletrônico==, no prazo de até ==02 (dois) dias úteis==, contado da decisão que a determinar, por meio dos endereços eletrônicos indicados pelo citando no banco de dados do Poder Judiciário, conforme regulamento do Conselho Nacional de Justiça."],
      ["§ 1º-A", "A ausência de confirmação, em até ==03 (três) dias úteis==, contados do recebimento da citação eletrônica, implicará a realização da citação:\nI – pelo correio;\nII – por oficial de justiça;\nIII – pelo escrivão ou chefe de secretaria, se o citando comparecer em cartório;\nIV – por edital."],
      ["§ 1º-C", "Considera-se ==ato atentatório à dignidade da justiça==, passível de multa de até ==5% (cinco por cento) do valor da causa==, deixar de confirmar no prazo legal, sem justa causa, o recebimento da citação recebida por meio eletrônico."]
    ], ""),
    A("247", "Exceções à citação eletrônica ou postal", [
      ["caput", "A citação será feita por meio eletrônico ou pelo correio para qualquer comarca do País, ==exceto==:\nI – nas ==ações de estado==, observado o disposto no art. 695, § 3º;\nII – quando o citando for ==incapaz==;\nIII – quando o citando for ==pessoa de direito público==;\nIV – quando o citando residir em local ==não atendido pela entrega domiciliar== de correspondência;\nV – quando o ==autor, justificadamente, a requerer de outra forma==.", "06/10"]
    ], ""),
    A("252", "Citação com hora certa", [
      ["caput", "Quando, por ==2 (duas) vezes==, o oficial de justiça houver procurado o citando em seu domicílio ou residência sem o encontrar, deverá, ==havendo suspeita de ocultação==, intimar qualquer pessoa da família ou, em sua falta, qualquer vizinho de que, ==no dia útil imediato==, voltará a fim de efetuar a citação, na hora que designar."],
      ["Parágrafo único", "Nos condomínios edilícios ou nos loteamentos com controle de acesso, será válida a intimação a que se refere o caput feita a ==funcionário da portaria== responsável pelo recebimento de correspondência."]
    ], "No CPC são 2 tentativas + suspeita de ocultação. Depois, o escrivão manda carta em 10 dias (art. 254)."),
    A("256", "Citação por edital", [
      ["caput", "A citação por edital será feita:\nI – quando ==desconhecido ou incerto o citando==;\nII – quando ==ignorado, incerto ou inacessível o lugar== em que se encontrar o citando;\nIII – nos casos expressos em lei.", "2010"],
      ["§ 1º", "Considera-se inacessível, para efeito de citação por edital, o ==país que recusar o cumprimento de carta rogatória=="],
      ["§ 2º", "No caso de ser inacessível o lugar em que se encontrar o réu, a notícia de sua citação será divulgada também ==pelo rádio==, se na comarca houver emissora de radiodifusão."]
    ], ""),
    A("257", "Requisitos do edital", [
      ["caput", "São requisitos da citação por edital:\nIII – a determinação, pelo juiz, do prazo, que variará ==entre 20 (vinte) e 60 (sessenta) dias==, fluindo da data da publicação única ou, havendo mais de uma, da primeira;\nIV – a advertência de que será nomeado ==curador especial em caso de revelia=="]
    ], "Edital: CPC 20 a 60 dias; CPP 15 dias. No Juizado Cível NÃO há edital."),
    A("258", "Edital requerido com dolo", [
      ["caput", "A parte que requerer a citação por edital, alegando dolosamente a ocorrência das circunstâncias autorizadoras para sua realização, incorrerá em multa de ==5 (cinco) vezes o salário-mínimo=="],
      ["Parágrafo único", "A multa reverterá ==em benefício do citando=="]
    ], ""),
    A("272", "Intimação pelo órgão oficial", [
      ["caput", "Quando não realizadas por meio eletrônico, consideram-se feitas as intimações pela publicação dos atos no órgão oficial."],
      ["§ 2º", "==Sob pena de nulidade==, é indispensável que da publicação constem os ==nomes das partes e de seus advogados, com o respectivo número de inscrição na OAB==, ou, se assim requerido, da sociedade de advogados.", "2024"],
      ["§ 3º", "A grafia dos nomes das partes ==não deve conter abreviaturas==.", "2024"],
      ["§ 5º", "Constando dos autos pedido expresso para que as comunicações dos atos processuais sejam feitas em nome dos advogados indicados, o seu desatendimento ==implicará nulidade==.", "2024"],
      ["§ 6º", "A ==retirada dos autos do cartório ou da secretaria em carga== pelo advogado, por pessoa credenciada a pedido do advogado ou da sociedade de advogados, pela Advocacia Pública, pela Defensoria Pública ou pelo Ministério Público ==implicará intimação de qualquer decisão contida no processo retirado, ainda que pendente de publicação==.", "2024"]
    ], ""),
    A("274", "Intimação pelo correio e endereço", [
      ["caput", "Não dispondo a lei de outro modo, as intimações serão feitas às partes, aos seus representantes legais, aos advogados e aos demais sujeitos do processo ==pelo correio ou, se presentes em cartório, diretamente pelo escrivão== ou chefe de secretaria."],
      ["Parágrafo único", "==Presumem-se válidas as intimações dirigidas ao endereço constante dos autos==, ainda que não recebidas pessoalmente pelo interessado, se a modificação temporária ou definitiva não tiver sido devidamente comunicada ao juízo, fluindo os prazos a partir da juntada aos autos do comprovante de entrega da correspondência no primitivo endereço."]
    ], "")
  ]},

  { titulo: "CPC – Tutela provisória (urgência e evidência)",
    arts: [
    A("294", "Espécies de tutela provisória", [
      ["caput", "A tutela provisória pode fundamentar-se em ==urgência ou evidência=="],
      ["Parágrafo único", "A tutela provisória de urgência, ==cautelar ou antecipada==, pode ser concedida em caráter ==antecedente ou incidental=="]
    ], ""),
    A("300", "Requisitos da tutela de urgência", [
      ["caput", "A tutela de urgência será concedida quando houver elementos que evidenciem a ==probabilidade do direito== e o ==perigo de dano ou o risco ao resultado útil do processo==.", "2023"],
      ["§ 1º", "Para a concessão da tutela de urgência, o juiz pode, conforme o caso, exigir ==caução real ou fidejussória== idônea para ressarcir os danos que a outra parte possa vir a sofrer, podendo a caução ser ==dispensada se a parte economicamente hipossuficiente não puder oferecê-la==.", "2023"],
      ["§ 2º", "A tutela de urgência pode ser concedida ==liminarmente ou após justificação prévia==.", "2023"],
      ["§ 3º", "A tutela de urgência de natureza ==antecipada não será concedida quando houver perigo de irreversibilidade== dos efeitos da decisão.", "2023"]
    ], "Urgência = probabilidade do direito + perigo de dano. Evidência (art. 311) dispensa o perigo."),
    A("303", "Tutela antecipada antecedente", [
      ["caput", "Nos casos em que a urgência for ==contemporânea à propositura da ação==, a petição inicial pode limitar-se ao requerimento da tutela antecipada e à indicação do pedido de tutela final, com a exposição da lide, do direito que se busca realizar e do perigo de dano ou do risco ao resultado útil do processo.", "18/23"],
      ["§ 1º", "Concedida a tutela antecipada a que se refere o caput deste artigo:\nI – o autor deverá ==aditar a petição inicial==, com a complementação de sua argumentação, a juntada de novos documentos e a confirmação do pedido de tutela final, ==em 15 (quinze) dias== ou em outro prazo maior que o juiz fixar;\nII – o réu será citado e intimado para a audiência de conciliação ou de mediação na forma do art. 334;\nIII – não havendo autocomposição, o prazo para contestação será contado na forma do art. 335.", "2023"],
      ["§ 2º", "Não realizado o aditamento a que se refere o inciso I do § 1º deste artigo, o processo será ==extinto sem resolução do mérito==.", "2023"],
      ["§ 3º", "O aditamento a que se refere o inciso I do § 1º deste artigo dar-se-á ==nos mesmos autos, sem incidência de novas custas== processuais.", "2023"],
      ["§ 4º", "Na petição inicial a que se refere o caput deste artigo, o autor terá de indicar o ==valor da causa==, que deve levar em consideração o ==pedido de tutela final==.", "2023"],
      ["§ 6º", "Caso entenda que não há elementos para a concessão de tutela antecipada, o órgão jurisdicional determinará a ==emenda da petição inicial em até 05 (cinco) dias==, sob pena de ser indeferida e de o processo ser extinto sem resolução de mérito."]
    ], "Antecipada antecedente: aditamento em 15 dias. Cautelar antecedente: pedido principal em 30 dias (art. 308)."),
    A("304", "Estabilização da tutela antecipada", [
      ["caput", "A tutela antecipada, concedida nos termos do art. 303, ==torna-se estável se da decisão que a conceder não for interposto o respectivo recurso==.", "2018"],
      ["§ 1º", "No caso previsto no caput, ==o processo será extinto==.", "2018"],
      ["§ 2º", "Qualquer das partes poderá demandar a outra com o intuito de rever, reformar ou invalidar a tutela antecipada estabilizada nos termos do caput."],
      ["§ 3º", "A tutela antecipada ==conservará seus efeitos enquanto não revista, reformada ou invalidada== por decisão de mérito proferida na ação de que trata o § 2º.", "2024"],
      ["§ 4º", "Qualquer das partes poderá requerer o desarquivamento dos autos em que foi concedida a medida, para instruir a petição inicial da ação a que se refere o § 2º, ==prevento o juízo em que a tutela antecipada foi concedida==.", "2024"],
      ["§ 5º", "O direito de rever, reformar ou invalidar a tutela antecipada, previsto no § 2º deste artigo, ==extingue-se após 2 (dois) anos==, contados da ciência da decisão que extinguiu o processo, nos termos do § 1º.", "2024"],
      ["§ 6º", "A decisão que concede a tutela ==não fará coisa julgada==, mas a estabilidade dos respectivos efeitos só será afastada por decisão que a revir, reformar ou invalidar, proferida em ação ajuizada por uma das partes, nos termos do § 2º deste artigo.", "2024"]
    ], "Estabiliza se o réu não recorrer. Não faz coisa julgada; ação para rever em 2 anos."),
    A("306", "Cautelar antecedente – contestação", [
      ["caput", "O réu será citado para, no prazo de ==5 (cinco) dias==, contestar o pedido e indicar as provas que pretende produzir."]
    ], ""),
    A("308", "Pedido principal na cautelar antecedente", [
      ["caput", "Efetivada a tutela cautelar, o pedido principal terá de ser formulado pelo autor no prazo de ==30 (trinta) dias==, caso em que será apresentado ==nos mesmos autos== em que deduzido o pedido de tutela cautelar, ==não dependendo do adiantamento de novas custas== processuais.", "2021"],
      ["§ 1º", "O pedido principal ==pode ser formulado conjuntamente== com o pedido de tutela cautelar.", "2021"],
      ["§ 2º", "A ==causa de pedir poderá ser aditada== no momento de formulação do pedido principal.", "2021"],
      ["§ 3º", "Apresentado o pedido principal, as partes serão intimadas para a audiência de conciliação ou de mediação, na forma do art. 334, por seus advogados ou pessoalmente, ==sem necessidade de nova citação do réu==.", "2021"]
    ], ""),
    A("309", "Cessação da eficácia da cautelar", [
      ["caput", "Cessa a eficácia da tutela concedida em caráter antecedente, se:\nI – o autor ==não deduzir o pedido principal no prazo legal==;\nII – ==não for efetivada dentro de 30 (trinta) dias==;\nIII – o juiz julgar improcedente o pedido principal formulado pelo autor ou extinguir o processo sem resolução de mérito."],
      ["Parágrafo único", "Se por qualquer motivo cessar a eficácia da tutela cautelar, é ==vedado à parte renovar o pedido, salvo sob novo fundamento==.", "2021"]
    ], ""),
    A("311", "Tutela da evidência", [
      ["caput", "A tutela da evidência será concedida, ==independentemente da demonstração de perigo de dano== ou de risco ao resultado útil do processo, quando:\nI – ficar caracterizado o ==abuso do direito de defesa ou o manifesto propósito protelatório== da parte;\nII – as alegações de fato puderem ser comprovadas apenas documentalmente e houver ==tese firmada em julgamento de casos repetitivos ou em súmula vinculante==;\nIII – se tratar de pedido reipersecutório fundado em prova documental adequada do ==contrato de depósito==, caso em que será decretada a ordem de entrega do objeto custodiado, sob cominação de multa;\nIV – a petição inicial for instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu ==não oponha prova capaz de gerar dúvida razoável==.", "17/24"],
      ["Parágrafo único", "Nas hipóteses dos ==incisos II e III==, o juiz poderá ==decidir liminarmente=="]
    ], "Liminar na evidência: só incisos II (repetitivos/SV) e III (depósito).")
  ]},

  { titulo: "CPC – Petição inicial, pedido e improcedência liminar",
    arts: [
    A("319", "Requisitos da petição inicial", [
      ["caput", "A petição inicial indicará:\nI – o juízo a que é dirigida;\nII – os nomes, os prenomes, o estado civil, a existência de união estável, a profissão, o número de inscrição no CPF ou no CNPJ, o endereço eletrônico, o domicílio e a residência do autor e do réu;\nIII – o ==fato e os fundamentos jurídicos do pedido==;\nIV – o ==pedido com as suas especificações==;\nV – o ==valor da causa==;\nVI – as provas com que o autor pretende demonstrar a verdade dos fatos alegados;\nVII – a ==opção do autor pela realização ou não de audiência de conciliação ou de mediação=="]
    ], ""),
    A("320", "Documentos indispensáveis", [
      ["caput", "A petição inicial será instruída com os ==documentos indispensáveis à propositura da ação==.", "2006"]
    ], ""),
    A("321", "Emenda da inicial", [
      ["caput", "O juiz, ao verificar que a petição inicial não preenche os requisitos dos arts. 319 e 320 ou que apresenta defeitos e irregularidades capazes de dificultar o julgamento de mérito, determinará que o autor, no prazo de ==15 (quinze) dias==, a ==emende ou a complete, indicando com precisão o que deve ser corrigido== ou completado.", "2010"],
      ["Parágrafo único", "Se o autor não cumprir a diligência, o juiz ==indeferirá a petição inicial=="]
    ], ""),
    A("322", "Pedido certo", [
      ["caput", "O pedido deve ser certo."],
      ["§ 1º", "Compreendem-se no principal ==os juros legais, a correção monetária e as verbas de sucumbência, inclusive os honorários advocatícios==.", "2021"],
      ["§ 2º", "A interpretação do pedido considerará o ==conjunto da postulação== e observará o princípio da ==boa-fé==.", "2015"]
    ], "Pedidos implícitos: juros legais, correção, sucumbência e prestações sucessivas (art. 323)."),
    A("323", "Prestações sucessivas", [
      ["caput", "Na ação que tiver por objeto cumprimento de obrigação em prestações sucessivas, essas serão consideradas ==incluídas no pedido, independentemente de declaração expressa do autor==, e serão incluídas na condenação, enquanto durar a obrigação, se o devedor, no curso do processo, deixar de pagá-las ou de consigná-las.", "2021"]
    ], ""),
    A("324", "Pedido genérico", [
      ["caput", "O pedido deve ser determinado."],
      ["§ 1º", "É lícito, porém, formular ==pedido genérico==:\nI – nas ==ações universais==, se o autor não puder individuar os bens demandados;\nII – quando não for possível determinar, desde logo, as ==consequências do ato ou do fato==;\nIII – quando a determinação do objeto ou do valor da condenação ==depender de ato que deva ser praticado pelo réu=="]
    ], ""),
    A("325", "Pedido alternativo", [
      ["caput", "O pedido será ==alternativo== quando, pela natureza da obrigação, o ==devedor puder cumprir a prestação de mais de um modo==.", "2021"],
      ["Parágrafo único", "Quando, pela lei ou pelo contrato, a escolha couber ao devedor, o juiz lhe assegurará o direito de cumprir a prestação de um ou de outro modo, ==ainda que o autor não tenha formulado pedido alternativo=="]
    ], ""),
    A("326", "Pedido subsidiário", [
      ["caput", "É lícito formular mais de um pedido ==em ordem subsidiária==, a fim de que o juiz conheça do posterior, ==quando não acolher o anterior==.", "11/15/21"],
      ["Parágrafo único", "É lícito formular mais de um pedido, ==alternativamente, para que o juiz acolha um deles==.", "2011"]
    ], "Subsidiário = há ordem de preferência (o 2º só se o 1º falhar). Alternativo = qualquer um serve."),
    A("327", "Cumulação de pedidos", [
      ["caput", "É lícita a cumulação, em um único processo, contra o mesmo réu, de vários pedidos, ==ainda que entre eles não haja conexão==.", "11/15"],
      ["§ 1º", "São requisitos de admissibilidade da cumulação que:\nI – os pedidos sejam ==compatíveis entre si==;\nII – seja ==competente para conhecer deles o mesmo juízo==;\nIII – seja ==adequado para todos os pedidos o tipo de procedimento==.", "2011"],
      ["§ 3º", "O inciso I do § 1º ==não se aplica== às cumulações de pedidos de que trata o art. 326."]
    ], ""),
    A("329", "Alteração do pedido", [
      ["caput", "O autor poderá:\nI – ==até a citação==, aditar ou alterar o pedido ou a causa de pedir, ==independentemente de consentimento do réu==;\nII – ==até o saneamento== do processo, aditar ou alterar o pedido e a causa de pedir, ==com consentimento do réu==, assegurado o contraditório mediante a possibilidade de manifestação deste no prazo mínimo de 15 (quinze) dias, facultado o requerimento de prova suplementar.", "11/14/15/21"]
    ], "Até a citação: livre. Até o saneamento: com consentimento do réu. Depois: não pode mais."),
    A("330", "Indeferimento da petição inicial", [
      ["caput", "A petição inicial será indeferida quando:\nI – for ==inepta==;\nII – a parte for ==manifestamente ilegítima==;\nIII – o autor ==carecer de interesse processual==;\nIV – não atendidas as prescrições dos arts. 106 e 321.", "2018"],
      ["§ 1º", "Considera-se inepta a petição inicial quando:\nI – lhe ==faltar pedido ou causa de pedir==;\nII – o pedido for indeterminado, ressalvadas as hipóteses legais em que se permite o pedido genérico;\nIII – da narração dos fatos não decorrer logicamente a conclusão;\nIV – contiver pedidos incompatíveis entre si.", "2018"]
    ], ""),
    A("331", "Apelação contra o indeferimento", [
      ["caput", "Indeferida a petição inicial, o autor poderá apelar, facultado ao juiz, no prazo de ==5 (cinco) dias, retratar-se=="]
    ], ""),
    A("332", "Improcedência liminar do pedido", [
      ["caput", "Nas causas que ==dispensem a fase instrutória==, o juiz, ==independentemente da citação do réu==, julgará liminarmente improcedente o pedido que contrariar:\nI – enunciado de ==súmula do STF ou do STJ==;\nII – acórdão proferido pelo STF ou pelo STJ em julgamento de ==recursos repetitivos==;\nIII – entendimento firmado em ==incidente de resolução de demandas repetitivas ou de assunção de competência==;\nIV – enunciado de ==súmula de tribunal de justiça sobre direito local==.", "2018"],
      ["§ 1º", "O juiz também poderá julgar liminarmente improcedente o pedido se verificar, desde logo, a ocorrência de ==decadência ou de prescrição=="],
      ["§ 3º", "Interposta a apelação, o juiz poderá ==retratar-se em 5 (cinco) dias=="]
    ], "")
  ]},

  { titulo: "CPC – Audiência de conciliação, contestação, reconvenção e revelia",
    arts: [
    A("334", "Audiência de conciliação ou mediação", [
      ["caput", "Se a petição inicial preencher os requisitos essenciais e não for o caso de improcedência liminar do pedido, o juiz designará audiência de conciliação ou de mediação com ==antecedência mínima de 30 (trinta) dias==, devendo ser ==citado o réu com pelo menos 20 (vinte) dias de antecedência==.", "2024"],
      ["§ 4º", "A audiência ==não será realizada==:\nI – se ==ambas as partes== manifestarem, expressamente, desinteresse na composição consensual;\nII – quando ==não se admitir a autocomposição==.", "2024"],
      ["§ 5º", "O autor deverá indicar, na petição inicial, seu desinteresse na autocomposição, e o réu deverá fazê-lo, por petição, apresentada com ==10 (dez) dias de antecedência==, contados da data da audiência."],
      ["§ 8º", "O ==não comparecimento injustificado== do autor ou do réu à audiência de conciliação é considerado ==ato atentatório à dignidade da justiça== e será sancionado com multa de ==até dois por cento== da vantagem econômica pretendida ou do valor da causa, revertida em favor da União ou do Estado.", "2024"],
      ["§ 9º", "As partes ==devem estar acompanhadas por seus advogados ou defensores públicos==.", "2024"],
      ["§ 10", "A parte poderá ==constituir representante, por meio de procuração específica==, com poderes para negociar e transigir.", "2024"],
      ["§ 12", "A pauta das audiências de conciliação ou de mediação será organizada de modo a respeitar o intervalo mínimo de ==20 (vinte) minutos== entre o início de uma e o início da seguinte."]
    ], "Números: audiência com 30 dias de antecedência; réu citado com 20; réu desiste com 10; multa até 2%; pauta a cada 20 min."),
    A("335", "Prazo da contestação", [
      ["caput", "O réu poderá oferecer contestação, por petição, no prazo de ==15 (quinze) dias==, cujo termo inicial será a data:\nI – da ==audiência de conciliação ou de mediação==, ou da última sessão de conciliação, quando qualquer parte não comparecer ou, comparecendo, não houver autocomposição;\nII – do ==protocolo do pedido de cancelamento da audiência== apresentado pelo réu, quando ocorrer a hipótese do art. 334, § 4º, inciso I;\nIII – prevista no art. 231, de acordo com o modo como foi feita a citação, nos demais casos."]
    ], ""),
    A("336", "Princípio da eventualidade", [
      ["caput", "Incumbe ao réu alegar, na contestação, ==toda a matéria de defesa==, expondo as razões de fato e de direito com que impugna o pedido do autor e especificando as provas que pretende produzir.", "06/10"]
    ], ""),
    A("337", "Preliminares da contestação", [
      ["caput", "Incumbe ao réu, ==antes de discutir o mérito==, alegar:\nI – inexistência ou nulidade da citação;\nII – incompetência absoluta e relativa;\nIII – incorreção do valor da causa;\nIV – inépcia da petição inicial;\nV – perempção;\nVI – litispendência;\nVII – coisa julgada;\nVIII – conexão;\nIX – incapacidade da parte, defeito de representação ou falta de autorização;\nX – convenção de arbitragem;\nXI – ausência de legitimidade ou de interesse processual;\nXII – falta de caução ou de outra prestação que a lei exige como preliminar;\nXIII – indevida concessão do benefício de gratuidade de justiça."],
      ["§ 5º", "==Excetuadas a convenção de arbitragem e a incompetência relativa, o juiz conhecerá de ofício== das matérias enumeradas neste artigo."]
    ], "Só não se conhece de ofício: convenção de arbitragem e incompetência relativa."),
    A("343", "Reconvenção", [
      ["caput", "Na contestação, é lícito ao réu propor ==reconvenção para manifestar pretensão própria==, conexa com a ação principal ou com o fundamento da defesa.", "2010"],
      ["§ 1º", "Proposta a reconvenção, o autor será intimado, ==na pessoa de seu advogado==, para apresentar resposta no prazo de ==15 (quinze) dias=="],
      ["§ 2º", "A ==desistência da ação== ou a ocorrência de causa extintiva que impeça o exame de seu mérito ==não obsta ao prosseguimento do processo quanto à reconvenção==.", "2007"],
      ["§ 6º", "O réu pode propor reconvenção ==independentemente de oferecer contestação=="]
    ], "A reconvenção é autônoma: sobrevive à desistência da ação principal."),
    A("344", "Revelia", [
      ["caput", "Se o réu não contestar a ação, será considerado ==revel e presumir-se-ão verdadeiras as alegações de fato== formuladas pelo autor."]
    ], ""),
    A("345", "Quando a revelia não gera presunção", [
      ["caput", "A revelia ==não produz o efeito== mencionado no art. 344 se:\nI – havendo ==pluralidade de réus, algum deles contestar== a ação;\nII – o litígio versar sobre ==direitos indisponíveis==;\nIII – a petição inicial não estiver acompanhada de ==instrumento que a lei considere indispensável== à prova do ato;\nIV – as alegações de fato formuladas pelo autor forem ==inverossímeis ou estiverem em contradição com prova== constante dos autos.", "11/14"]
    ], ""),
    A("346", "Prazos contra o revel", [
      ["caput", "Os prazos contra o revel que não tenha patrono nos autos ==fluirão da data de publicação do ato decisório no órgão oficial==.", "2014"],
      ["Parágrafo único", "O revel ==poderá intervir no processo em qualquer fase, recebendo-o no estado em que se encontrar==.", "11/14"]
    ], "")
  ]},

  { titulo: "CPC – Saneamento, audiência de instrução e provas",
    arts: [
    A("357", "Saneamento e organização", [
      ["caput", "Não ocorrendo nenhuma das hipóteses deste Capítulo, deverá o juiz, em decisão de saneamento e de organização do processo:\nI – resolver as questões processuais pendentes, se houver;\nII – delimitar as questões de fato sobre as quais recairá a atividade probatória, especificando os meios de prova admitidos;\nIII – definir a distribuição do ônus da prova, observado o art. 373;\nIV – delimitar as questões de direito relevantes para a decisão do mérito;\nV – designar, se necessário, audiência de instrução e julgamento."],
      ["§ 6º", "O número de testemunhas arroladas ==não pode ser superior a 10 (dez), sendo 3 (três), no máximo, para a prova de cada fato=="]
    ], "Testemunhas no CPC: até 10, no máximo 3 por fato."),
    A("361", "Ordem das provas orais", [
      ["caput", "As provas orais serão produzidas em audiência, ouvindo-se nesta ordem, ==preferencialmente==:\nI – o ==perito e os assistentes técnicos==, que responderão aos quesitos de esclarecimentos requeridos no prazo e na forma do art. 477, caso não respondidos anteriormente por escrito;\nII – o ==autor e, em seguida, o réu==, que prestarão depoimentos pessoais;\nIII – as ==testemunhas arroladas pelo autor e pelo réu==, que serão inquiridas.", "2017"],
      ["Parágrafo único", "Enquanto depuserem o perito, os assistentes técnicos, as partes e as testemunhas, ==não poderão os advogados e o Ministério Público intervir ou apartear, sem licença do juiz=="]
    ], "Ordem: perito → autor → réu → testemunhas."),
    A("364", "Debates orais", [
      ["caput", "Finda a instrução, o juiz dará a palavra ao advogado do autor e do réu, bem como ao membro do Ministério Público, se for o caso de sua intervenção, sucessivamente, pelo prazo de ==20 (vinte) minutos para cada um, prorrogável por 10 (dez) minutos==, a critério do juiz.", "2017"],
      ["§ 2º", "Quando a causa apresentar questões complexas de fato ou de direito, o debate oral poderá ser substituído por ==razões finais escritas==, que serão apresentadas pelo autor e pelo réu, bem como pelo Ministério Público, se for o caso de sua intervenção, em ==prazos sucessivos de 15 (quinze) dias==, assegurada vista dos autos."]
    ], ""),
    A("367", "Termo e gravação da audiência", [
      ["caput", "O servidor lavrará, sob ditado do juiz, termo que conterá, em resumo, o ocorrido na audiência, bem como, por extenso, os despachos, as decisões e a sentença, se proferida no ato."],
      ["§ 5º", "A audiência ==poderá ser integralmente gravada em imagem e em áudio==, em meio digital ou analógico, desde que assegure o rápido acesso das partes e dos órgãos julgadores, observada a legislação específica.", "2010"],
      ["§ 6º", "A gravação a que se refere o § 5º também pode ser realizada ==diretamente por qualquer das partes, independentemente de autorização judicial=="]
    ], ""),
    A("381", "Produção antecipada da prova", [
      ["caput", "A produção antecipada da prova será admitida nos casos em que:\nI – haja fundado receio de que venha a tornar-se impossível ou muito difícil a verificação de certos fatos na pendência da ação;\nII – a prova a ser produzida seja suscetível de viabilizar a autocomposição ou outro meio adequado de solução de conflito;\nIII – o prévio conhecimento dos fatos possa justificar ou evitar o ajuizamento de ação."],
      ["§ 3º", "A produção antecipada da prova ==não previne a competência== do juízo para a ação que venha a ser proposta.", "2023"]
    ], ""),
    A("382", "Procedimento da produção antecipada", [
      ["caput", "Na petição, o requerente apresentará as razões que justificam a necessidade de antecipação da prova e mencionará com precisão os fatos sobre os quais a prova há de recair."],
      ["§ 1º", "O juiz determinará, de ofício ou a requerimento da parte, a ==citação de interessados== na produção da prova ou no fato a ser provado, ==salvo se inexistente caráter contencioso==.", "2023"],
      ["§ 2º", "O juiz ==não se pronunciará sobre a ocorrência ou a inocorrência do fato==, nem sobre as respectivas consequências jurídicas.", "2023"],
      ["§ 3º", "Os interessados poderão requerer a produção de qualquer prova no mesmo procedimento, desde que relacionada ao mesmo fato, salvo se a sua produção conjunta acarretar excessiva demora.", "2023"],
      ["§ 4º", "Neste procedimento, ==não se admitirá defesa ou recurso, salvo contra decisão que indeferir totalmente== a produção da prova pleiteada pelo requerente originário.", "2023"]
    ], ""),
    A("385", "Depoimento pessoal", [
      ["caput", "Cabe à parte requerer o ==depoimento pessoal da outra parte==, a fim de que esta seja interrogada na audiência de instrução e julgamento, sem prejuízo do poder do juiz de ordená-lo de ofício.", "2014"],
      ["§ 1º", "Se a parte, ==pessoalmente intimada== para prestar depoimento pessoal e ==advertida da pena de confesso==, não comparecer ou, comparecendo, se recusar a depor, o juiz aplicar-lhe-á a pena.", "2014"],
      ["§ 2º", "É vedado a quem ainda não depôs assistir ao interrogatório da outra parte."]
    ], ""),
    A("386", "Evasivas no depoimento", [
      ["caput", "Quando a parte, sem motivo justificado, deixar de responder ao que lhe for perguntado ou empregar evasivas, o juiz, apreciando as demais circunstâncias e os elementos de prova, ==declarará, na sentença, se houve recusa de depor==.", "2014"]
    ], ""),
    A("387", "Depoimento sem escritos", [
      ["caput", "A parte responderá pessoalmente sobre os fatos articulados, ==não podendo servir-se de escritos anteriormente preparados==, permitindo-lhe o juiz, todavia, a ==consulta a notas breves==, desde que objetivem completar esclarecimentos.", "2014"]
    ], ""),
    A("390", "Confissão judicial", [
      ["caput", "A confissão judicial pode ser ==espontânea ou provocada=="],
      ["§ 1º", "A confissão espontânea pode ser feita ==pela própria parte ou por representante com poder especial==.", "2007"],
      ["§ 2º", "A confissão provocada constará do termo de depoimento pessoal."]
    ], ""),
    A("442", "Admissibilidade da prova testemunhal", [
      ["caput", "A prova testemunhal é ==sempre admissível, não dispondo a lei de modo diverso==.", "2010"]
    ], ""),
    A("443", "Indeferimento de testemunhas", [
      ["caput", "O juiz indeferirá a inquirição de testemunhas sobre fatos:\nI – ==já provados por documento ou confissão== da parte;\nII – que ==só por documento ou por exame pericial== puderem ser provados.", "2010"]
    ], ""),
    A("446", "Prova de simulação e vícios", [
      ["caput", "É lícito à parte provar com testemunhas:\nI – nos ==contratos simulados==, a divergência entre a vontade real e a vontade declarada;\nII – nos contratos em geral, os ==vícios de consentimento==.", "2010"]
    ], ""),
    A("447", "Quem pode ser testemunha", [
      ["caput", "Podem depor como testemunhas todas as pessoas, ==exceto as incapazes, impedidas ou suspeitas==.", "2010"],
      ["§ 1º", "São ==incapazes==:\nI – o interdito por enfermidade ou deficiência mental;\nII – o que, acometido por enfermidade ou retardamento mental, ao tempo em que ocorreram os fatos, não podia discerni-los, ou, ao tempo em que deve depor, não está habilitado a transmitir as percepções;\nIII – o que tiver ==menos de 16 (dezesseis) anos==;\nIV – o ==cego e o surdo, quando a ciência do fato depender dos sentidos que lhes faltam=="],
      ["§ 2º", "São ==impedidos==:\nI – o ==cônjuge, o companheiro, o ascendente e o descendente em qualquer grau e o colateral, até o terceiro grau==, de alguma das partes, por consanguinidade ou afinidade, salvo se o exigir o interesse público ou, tratando-se de causa relativa ao estado da pessoa, não se puder obter de outro modo a prova que o juiz repute necessária ao julgamento do mérito;\nII – o que é ==parte na causa==;\nIII – o que ==intervém em nome de uma parte==, como o tutor, o representante legal da pessoa jurídica, o juiz, o advogado e outros que assistam ou tenham assistido as partes.", "2010"],
      ["§ 3º", "São ==suspeitos==:\nI – o ==inimigo da parte ou o seu amigo íntimo==;\nII – o que tiver ==interesse no litígio==.", "2010"],
      ["§ 4º", "Sendo necessário, pode o juiz admitir o depoimento das testemunhas menores, impedidas ou suspeitas."],
      ["§ 5º", "Os depoimentos referidos no § 4º serão prestados ==independentemente de compromisso==, e o juiz lhes atribuirá o valor que possam merecer."]
    ], "Incapaz (menor de 16, interdito, cego/surdo para o sentido que falta) × impedido (família, parte, quem atua pela parte) × suspeito (amigo/inimigo, interessado)."),
    A("449", "Local da oitiva", [
      ["caput", "Salvo disposição especial em contrário, as testemunhas devem ser ouvidas ==na sede do juízo==.", "2010"]
    ], ""),
    A("453", "Testemunha de outra comarca", [
      ["caput", "As testemunhas depõem, na audiência de instrução e julgamento, perante o juiz da causa, exceto:\nI – as que prestam depoimento antecipadamente;\nII – as que são inquiridas por carta."],
      ["§ 1º", "A oitiva de testemunha que residir em comarca, seção ou subseção judiciária diversa daquela onde tramita o processo ==poderá ser realizada por meio de videoconferência== ou outro recurso tecnológico de transmissão e recepção de sons e imagens em tempo real, o que poderá ocorrer, inclusive, durante a audiência de instrução e julgamento.", "2010"]
    ], ""),
    A("466", "Perito e assistentes técnicos", [
      ["caput", "O perito cumprirá escrupulosamente o encargo que lhe foi cometido, ==independentemente de termo de compromisso=="],
      ["§ 1º", "Os ==assistentes técnicos são de confiança da parte e não estão sujeitos a impedimento ou suspeição==.", "2021"]
    ], "Perito = sujeito imparcial (pode ser impedido/suspeito). Assistente técnico = da confiança da parte (não pode).")
  ]},

  { titulo: "CPC – Sentença e cumprimento",
    arts: [
    A("485", "Extinção sem resolução de mérito", [
      ["caput", "O juiz não resolverá o mérito quando:\nI – indeferir a petição inicial;\nII – o processo ficar ==parado durante mais de 1 (um) ano por negligência das partes==;\nIII – por não promover os atos e as diligências que lhe incumbir, o ==autor abandonar a causa por mais de 30 (trinta) dias==;\nIV – verificar a ausência de pressupostos de constituição e de desenvolvimento válido e regular do processo;\nV – reconhecer a existência de perempção, de litispendência ou de coisa julgada;\nVI – verificar ausência de legitimidade ou de interesse processual;\nVII – acolher a alegação de existência de convenção de arbitragem ou quando o juízo arbitral reconhecer sua competência;\nVIII – homologar a desistência da ação;\nIX – em caso de morte da parte, a ação for considerada intransmissível por disposição legal; e\nX – nos demais casos prescritos neste Código."],
      ["§ 4º", "Oferecida a contestação, o autor ==não poderá, sem o consentimento do réu, desistir da ação=="],
      ["§ 5º", "A desistência da ação pode ser apresentada ==até a sentença=="]
    ], ""),
    A("492", "Princípio da congruência", [
      ["caput", "É ==vedado ao juiz proferir decisão de natureza diversa da pedida==, bem como condenar a parte em ==quantidade superior ou em objeto diverso== do que lhe foi demandado.", "2013"],
      ["Parágrafo único", "A decisão deve ser ==certa, ainda que resolva relação jurídica condicional==.", "2013"]
    ], "Proibidas as sentenças extra petita (diversa) e ultra petita (além do pedido)."),
    A("494", "Alteração da sentença publicada", [
      ["caput", "Publicada a sentença, o juiz ==só poderá alterá-la==:\nI – para corrigir-lhe, ==de ofício ou a requerimento da parte, inexatidões materiais ou erros de cálculo==;\nII – por meio de ==embargos de declaração==.", "07/13"]
    ], ""),
    A("497", "Tutela específica", [
      ["caput", "Na ação que tenha por objeto a prestação de ==fazer ou de não fazer==, o juiz, se procedente o pedido, concederá a ==tutela específica== ou determinará providências que assegurem a obtenção de tutela pelo ==resultado prático equivalente==.", "2023"],
      ["Parágrafo único", "Para a concessão da tutela específica destinada a inibir a prática, a reiteração ou a continuação de um ilícito, ou a sua remoção, é ==irrelevante a demonstração da ocorrência de dano ou da existência de culpa ou dolo==.", "2023"]
    ], ""),
    A("499", "Conversão em perdas e danos", [
      ["caput", "A obrigação ==somente será convertida em perdas e danos se o autor o requerer ou se impossível a tutela específica== ou a obtenção de tutela pelo resultado prático equivalente.", "2023"]
    ], ""),
    A("500", "Perdas e danos e multa", [
      ["caput", "A indenização por perdas e danos dar-se-á ==sem prejuízo da multa== fixada periodicamente para compelir o réu ao cumprimento específico da obrigação.", "2023"]
    ], ""),
    A("501", "Declaração de vontade", [
      ["caput", "Na ação que tenha por objeto a ==emissão de declaração de vontade==, a sentença que julgar procedente o pedido, ==uma vez transitada em julgado, produzirá todos os efeitos da declaração não emitida==.", "2023"]
    ], ""),
    A("523", "Cumprimento de sentença – quantia certa", [
      ["caput", "No caso de condenação em quantia certa, ou já fixada em liquidação, e no caso de decisão sobre parcela incontroversa, o cumprimento definitivo da sentença far-se-á a requerimento do exequente, sendo o executado intimado para pagar o débito, no prazo de ==15 (quinze) dias==, acrescido de custas, se houver."],
      ["§ 1º", "Não ocorrendo pagamento voluntário no prazo do caput, o débito será acrescido de ==multa de dez por cento e, também, de honorários de advogado de dez por cento=="]
    ], "15 dias para pagar; não pagou: +10% multa +10% honorários. Depois, mais 15 dias para impugnar (art. 525)."),
    A("537", "Multa (astreintes)", [
      ["caput", "A multa ==independe de requerimento da parte== e poderá ser aplicada na fase de conhecimento, em tutela provisória ou na sentença, ou na fase de execução, desde que seja suficiente e compatível com a obrigação e que se determine prazo razoável para cumprimento do preceito.", "2013"],
      ["§ 1º", "O juiz poderá, ==de ofício ou a requerimento==, modificar o valor ou a periodicidade da ==multa vincenda== ou excluí-la, caso verifique que:\nI – se tornou insuficiente ou excessiva;\nII – o obrigado demonstrou cumprimento parcial superveniente da obrigação ou justa causa para o descumprimento.", "2013"],
      ["§ 2º", "O valor da multa será ==devido ao exequente=="]
    ], "")
  ]},

  { titulo: "CPC – Recursos",
    arts: [
    A("994", "Recursos cabíveis", [
      ["caput", "São cabíveis os seguintes recursos:\nI – apelação;\nII – agravo de instrumento;\nIII – agravo interno;\nIV – embargos de declaração;\nV – recurso ordinário;\nVI – recurso especial;\nVII – recurso extraordinário;\nVIII – agravo em recurso especial ou extraordinário;\nIX – embargos de divergência."]
    ], ""),
    A("997", "Recurso adesivo", [
      ["caput", "Cada parte interporá o recurso independentemente, no prazo e com observância das exigências legais.", "2012"],
      ["§ 1º", "Sendo ==vencidos autor e réu==, ao recurso interposto por qualquer deles ==poderá aderir o outro==.", "12/23"],
      ["§ 2º", "O recurso adesivo fica ==subordinado ao recurso independente==, sendo-lhe aplicáveis as mesmas regras deste quanto aos requisitos de admissibilidade e julgamento no tribunal, salvo disposição legal diversa, observado, ainda, o seguinte:\nI – será dirigido ao órgão perante o qual o recurso independente fora interposto, ==no prazo de que a parte dispõe para responder==;\nII – será admissível ==na apelação, no recurso extraordinário e no recurso especial==;\nIII – ==não será conhecido, se houver desistência do recurso principal== ou se for ele considerado inadmissível.", "12/23"]
    ], "Adesivo: só em apelação, RE e REsp (não cabe em agravo nem embargos). Cai junto com o principal."),
    A("998", "Desistência do recurso", [
      ["caput", "O recorrente poderá, ==a qualquer tempo, sem a anuência do recorrido ou dos litisconsortes, desistir do recurso==.", "12/14/18/23"],
      ["Parágrafo único", "A desistência do recurso ==não impede a análise de questão cuja repercussão geral já tenha sido reconhecida== e daquele objeto de julgamento de recursos extraordinários ou especiais repetitivos.", "2018"]
    ], "Desistir do RECURSO: sem anuência. Desistir da AÇÃO após contestação: precisa do réu (art. 485, § 4º)."),
    A("999", "Renúncia ao direito de recorrer", [
      ["caput", "A renúncia ao direito de recorrer ==independe da aceitação da outra parte==.", "18/23"]
    ], ""),
    A("1.000", "Aceitação da decisão", [
      ["caput", "A parte que ==aceitar expressa ou tacitamente a decisão não poderá recorrer==.", "18/23"],
      ["Parágrafo único", "Considera-se aceitação tácita a prática, sem nenhuma reserva, de ==ato incompatível com a vontade de recorrer=="]
    ], ""),
    A("1.001", "Despachos", [
      ["caput", "==Dos despachos não cabe recurso==.", "11/18"]
    ], ""),
    A("1.003", "Prazo dos recursos", [
      ["caput", "O prazo para interposição de recurso conta-se da data em que os advogados, a sociedade de advogados, a Advocacia Pública, a Defensoria Pública ou o Ministério Público são intimados da decisão."],
      ["§ 5º", "==Excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias=="]
    ], "CPC: tudo 15 dias, menos embargos de declaração (5 dias)."),
    A("1.004", "Restituição do prazo", [
      ["caput", "Se, durante o prazo para a interposição do recurso, sobrevier o ==falecimento da parte ou de seu advogado== ou ocorrer ==motivo de força maior== que suspenda o curso do processo, será tal prazo ==restituído== em proveito da parte, do herdeiro ou do sucessor, contra quem começará a correr novamente depois da intimação.", "2011"]
    ], ""),
    A("1.007", "Preparo", [
      ["caput", "No ato de interposição do recurso, o recorrente comprovará, quando exigido pela legislação pertinente, o respectivo ==preparo==, inclusive porte de remessa e de retorno, sob pena de ==deserção=="],
      ["§ 1º", "São ==dispensados de preparo==, inclusive porte de remessa e de retorno, os recursos interpostos pelo ==Ministério Público, pela União, pelo Distrito Federal, pelos Estados, pelos Municípios, e respectivas autarquias, e pelos que gozam de isenção legal==.", "2023"],
      ["§ 2º", "A ==insuficiência== no valor do preparo implicará deserção se o recorrente, intimado na pessoa de seu advogado, não vier a ==supri-lo no prazo de 5 (cinco) dias=="],
      ["§ 3º", "É ==dispensado o recolhimento do porte de remessa e de retorno no processo em autos eletrônicos==.", "2023"],
      ["§ 4º", "O recorrente que ==não comprovar==, no ato de interposição do recurso, o recolhimento do preparo, inclusive porte de remessa e de retorno, será intimado, na pessoa de seu advogado, para realizar o ==recolhimento em dobro==, sob pena de deserção.", "2023"],
      ["§ 6º", "Provando o recorrente ==justo impedimento==, o relator relevará a pena de deserção, por ==decisão irrecorrível==, fixando-lhe prazo de 5 (cinco) dias para efetuar o preparo.", "2023"],
      ["§ 7º", "O ==equívoco no preenchimento da guia de custas não implicará a aplicação da pena de deserção==, cabendo ao relator, na hipótese de dúvida quanto ao recolhimento, intimar o recorrente para sanar o vício no prazo de 5 (cinco) dias.", "2023"]
    ], "Pagou a menos → complementa em 5 dias. Não pagou nada → paga EM DOBRO."),
    A("1.009", "Apelação", [
      ["caput", "==Da sentença cabe apelação==.", "2024"],
      ["§ 1º", "As questões resolvidas na fase de conhecimento, se a decisão a seu respeito não comportar agravo de instrumento, ==não são cobertas pela preclusão== e devem ser suscitadas em ==preliminar de apelação==, eventualmente interposta contra a decisão final, ou nas contrarrazões."]
    ], ""),
    A("1.012", "Efeito suspensivo da apelação", [
      ["caput", "A apelação ==terá efeito suspensivo==.", "07/24"],
      ["§ 1º", "Além de outras hipóteses previstas em lei, ==começa a produzir efeitos imediatamente== após a sua publicação a sentença que:\nI – homologa ==divisão ou demarcação de terras==;\nII – ==condena a pagar alimentos==;\nIII – extingue sem resolução do mérito ou julga improcedentes os ==embargos do executado==;\nIV – julga procedente o pedido de ==instituição de arbitragem==;\nV – confirma, concede ou revoga ==tutela provisória==;\nVI – decreta a ==interdição==.", "07/24"],
      ["§ 2º", "Nos casos do § 1º, o apelado poderá promover o pedido de ==cumprimento provisório== depois de publicada a sentença.", "2024"],
      ["§ 3º", "O pedido de concessão de efeito suspensivo nas hipóteses do § 1º poderá ser formulado por requerimento dirigido ao:\nI – ==tribunal==, no período compreendido entre a interposição da apelação e sua distribuição, ficando o relator designado para seu exame prevento para julgá-la;\nII – ==relator==, se já distribuída a apelação.", "2024"]
    ], "Regra: apelação suspende. Exceções (efeito imediato): demarcação, alimentos, embargos do executado, arbitragem, tutela provisória, interdição."),
    A("1.014", "Fatos novos na apelação", [
      ["caput", "As questões de fato não propostas no juízo inferior poderão ser suscitadas na apelação, se a parte provar que deixou de fazê-lo por ==motivo de força maior==.", "2007"]
    ], ""),
    A("1.015", "Agravo de instrumento", [
      ["caput", "Cabe agravo de instrumento contra as decisões interlocutórias que versarem sobre:\nI – ==tutelas provisórias==;\nII – ==mérito do processo==;\nIII – rejeição da alegação de ==convenção de arbitragem==;\nIV – incidente de ==desconsideração da personalidade jurídica==;\nV – rejeição do pedido de ==gratuidade da justiça== ou acolhimento do pedido de sua revogação;\nVI – ==exibição ou posse de documento ou coisa==;\nVII – ==exclusão de litisconsorte==;\nVIII – rejeição do pedido de ==limitação do litisconsórcio==;\nIX – admissão ou inadmissão de ==intervenção de terceiros==;\nX – concessão, modificação ou revogação do ==efeito suspensivo aos embargos à execução==;\nXI – ==redistribuição do ônus da prova== nos termos do art. 373, § 1º;\nXIII – outros casos expressamente referidos em lei.", "11/24"],
      ["Parágrafo único", "Também caberá agravo de instrumento contra decisões interlocutórias proferidas na fase de ==liquidação de sentença ou de cumprimento de sentença, no processo de execução e no processo de inventário=="]
    ], "Rol taxativo (com mitigação pelo STJ). Decisão interlocutória fora da lista → discute-se na preliminar da apelação."),
    A("1.021", "Agravo interno", [
      ["caput", "Contra ==decisão proferida pelo relator== caberá agravo interno para o respectivo ==órgão colegiado==, observadas, quanto ao processamento, as regras do regimento interno do tribunal.", "17/24"],
      ["§ 4º", "Quando o agravo interno for declarado ==manifestamente inadmissível ou improcedente em votação unânime==, o órgão colegiado, em decisão fundamentada, condenará o agravante a pagar ao agravado multa fixada ==entre um e cinco por cento== do valor atualizado da causa.", "2024"]
    ], ""),
    A("1.022", "Embargos de declaração – cabimento", [
      ["caput", "Cabem embargos de declaração ==contra qualquer decisão judicial== para:\nI – esclarecer ==obscuridade== ou eliminar ==contradição==;\nII – suprir ==omissão== de ponto ou questão sobre o qual devia se pronunciar o juiz de ofício ou a requerimento;\nIII – corrigir ==erro material=="],
      ["Parágrafo único", "Considera-se omissa a decisão que:\nI – deixe de se manifestar sobre tese firmada em julgamento de casos repetitivos ou em incidente de assunção de competência aplicável ao caso sob julgamento;\nII – incorra em qualquer das condutas descritas no art. 489, § 1º.", "2021"]
    ], "OCOE: Obscuridade, Contradição, Omissão, Erro material."),
    A("1.023", "Embargos de declaração – prazo", [
      ["caput", "Os embargos serão opostos, no prazo de ==5 (cinco) dias==, em petição dirigida ao juiz, com indicação do erro, obscuridade, contradição ou omissão, e ==não se sujeitam a preparo==.", "13/21"],
      ["§ 2º", "O juiz intimará o embargado para, querendo, manifestar-se, no prazo de 5 (cinco) dias, sobre os embargos opostos, ==caso seu eventual acolhimento implique a modificação== da decisão embargada."]
    ], ""),
    A("1.025", "Prequestionamento ficto", [
      ["caput", "Consideram-se incluídos no acórdão os elementos que o embargante suscitou, para fins de ==pré-questionamento==, ainda que os embargos de declaração sejam inadmitidos ou rejeitados, caso o tribunal superior considere existentes erro, omissão, contradição ou obscuridade.", "2021"]
    ], ""),
    A("1.026", "Efeitos dos embargos de declaração", [
      ["caput", "Os embargos de declaração ==não possuem efeito suspensivo e interrompem o prazo== para a interposição de recurso.", "2021"],
      ["§ 2º", "Quando ==manifestamente protelatórios== os embargos de declaração, o juiz ou o tribunal, em decisão fundamentada, condenará o embargante a pagar ao embargado multa ==não excedente a dois por cento== sobre o valor atualizado da causa.", "2021"],
      ["§ 3º", "Na ==reiteração== de embargos de declaração manifestamente protelatórios, a multa será elevada a ==até dez por cento== sobre o valor atualizado da causa, e a interposição de qualquer recurso ficará condicionada ao depósito prévio do valor da multa, à exceção da Fazenda Pública e do beneficiário de gratuidade da justiça, que a recolherão ao final."],
      ["§ 4º", "==Não serão admitidos novos embargos== de declaração se os 2 (dois) anteriores houverem sido considerados protelatórios."]
    ], "INTERROMPEM (prazo recomeça do zero). Protelatórios: 2% → reiteração 10%.")
  ]},

  { titulo: "Lei 9.099/95 – Juizados Especiais Cíveis",
    arts: [
    A("3º", "Competência do Juizado Cível", [
      ["caput", "O Juizado Especial Cível tem competência para conciliação, processo e julgamento das ==causas cíveis de menor complexidade==, assim consideradas:\nI – as causas cujo valor ==não exceda a quarenta vezes o salário mínimo==;\nII – as enumeradas no art. 275, inciso II, do Código de Processo Civil;\nIII – a ==ação de despejo para uso próprio==;\nIV – as ==ações possessórias sobre bens imóveis== de valor não excedente ao fixado no inciso I deste artigo.", "12/23/24"],
      ["§ 1º", "Compete ao Juizado Especial promover a execução:\nI – dos seus julgados;\nII – dos títulos executivos extrajudiciais, no valor de até quarenta vezes o salário mínimo, observado o disposto no § 1º do art. 8º desta Lei."],
      ["§ 2º", "Ficam ==excluídas== da competência do Juizado Especial as causas de natureza ==alimentar, falimentar, fiscal e de interesse da Fazenda Pública==, e também as relativas a ==acidentes de trabalho, a resíduos e ao estado e capacidade das pessoas==, ainda que de cunho patrimonial.", "21/23/24"],
      ["§ 3º", "A opção pelo procedimento previsto nesta Lei importará em ==renúncia ao crédito excedente== ao limite estabelecido neste artigo, ==excetuada a hipótese de conciliação=="]
    ], "JEC: até 40 salários mínimos. JEFP (Fazenda): até 60. Fora do JEC: alimentos, falência, fiscal, Fazenda, acidente de trabalho, resíduos, estado e capacidade."),
    A("8º", "Partes no Juizado Cível", [
      ["caput", "==Não poderão ser partes==, no processo instituído por esta Lei, o ==incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil==.", "11/13/14/24"],
      ["§ 1º", "Somente serão admitidas a ==propor ação== perante o Juizado Especial:\nI – as ==pessoas físicas capazes==, excluídos os cessionários de direito de pessoas jurídicas;\nII – as pessoas enquadradas como ==microempreendedores individuais, microempresas e empresas de pequeno porte== na forma da Lei Complementar nº 123, de 14 de dezembro de 2006;\nIII – as pessoas jurídicas qualificadas como ==Organização da Sociedade Civil de Interesse Público (OSCIP)==, nos termos da Lei nº 9.790, de 23 de março de 1999;\nIV – as ==sociedades de crédito ao microempreendedor==, nos termos do art. 1º da Lei nº 10.194, de 14 de fevereiro de 2001.", "11/13/14/18/23"],
      ["§ 2º", "O ==maior de dezoito anos poderá ser autor, independentemente de assistência==, inclusive para fins de conciliação.", "17/24"]
    ], "Ninguém do “IPPEMI” no JEC: Incapaz, Preso, PJ de direito Público, Empresa pública da União, Massa falida, Insolvente civil."),
    A("9º", "Advogado no Juizado Cível", [
      ["caput", "Nas causas de valor ==até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado==; nas de valor superior, a assistência é ==obrigatória==.", "2017"],
      ["§ 3º", "O ==mandato ao advogado poderá ser verbal, salvo quanto aos poderes especiais==.", "21/24"],
      ["§ 4º", "O réu, sendo pessoa jurídica ou titular de firma individual, poderá ser representado por ==preposto credenciado==, munido de carta de preposição com poderes para transigir, ==sem haver necessidade de vínculo empregatício==.", "2017"]
    ], "Até 20 SM: advogado facultativo. De 20 a 40 SM: obrigatório. Recurso: sempre com advogado."),
    A("10", "Intervenção de terceiros", [
      ["caput", "==Não se admitirá==, no processo, ==qualquer forma de intervenção de terceiro nem de assistência==. ==Admitir-se-á o litisconsórcio==.", "2021"]
    ], ""),
    A("11", "Ministério Público", [
      ["caput", "O Ministério Público intervirá ==nos casos previstos em lei==.", "2011"]
    ], ""),
    A("12", "Atos em horário noturno", [
      ["caput", "Os atos processuais serão públicos e poderão realizar-se em ==horário noturno==, conforme dispuserem as normas de organização judiciária.", "10/15/21"]
    ], ""),
    A("12-A", "Prazos em dias úteis", [
      ["caput", "Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, para a prática de qualquer ato processual, inclusive para a interposição de recursos, computar-se-ão ==somente os dias úteis=="]
    ], ""),
    A("13", "Validade dos atos", [
      ["caput", "Os atos processuais serão válidos sempre que ==preencherem as finalidades para as quais forem realizados==, atendidos os critérios indicados no art. 2º desta Lei.", "10/15"],
      ["§ 1º", "==Não se pronunciará qualquer nulidade sem que tenha havido prejuízo==.", "10/15"],
      ["§ 2º", "A prática de atos processuais em outras comarcas poderá ser solicitada por ==qualquer meio idôneo de comunicação==.", "10/15"],
      ["§ 3º", "Apenas os ==atos considerados essenciais serão registrados resumidamente==, em notas manuscritas, datilografadas, taquigrafadas ou estenotipadas. Os demais atos poderão ser gravados em fita magnética ou equivalente, que será ==inutilizada após o trânsito em julgado== da decisão.", "2015"],
      ["§ 4º", "As ==normas locais== disporão sobre a conservação das peças do processo e demais documentos que o instruem.", "2010"]
    ], ""),
    A("14", "Pedido", [
      ["caput", "O processo instaurar-se-á com a apresentação do pedido, ==escrito ou oral==, à Secretaria do Juizado.", "2023"],
      ["§ 1º", "Do pedido constarão, de forma simples e em linguagem acessível:\nI – o nome, a qualificação e o endereço das partes;\nII – os fatos e os fundamentos, de forma sucinta;\nIII – o objeto e seu valor."],
      ["§ 2º", "É lícito formular ==pedido genérico== quando não for possível determinar, desde logo, a extensão da obrigação.", "2011"],
      ["§ 3º", "O ==pedido oral será reduzido a escrito pela Secretaria do Juizado==, podendo ser utilizado o sistema de fichas ou formulários impressos.", "2023"]
    ], "Tarefa típica de escrevente no Juizado: reduzir a termo o pedido oral."),
    A("15", "Pedidos alternativos ou cumulados", [
      ["caput", "Os pedidos mencionados no art. 3º desta Lei poderão ser ==alternativos ou cumulados==; nesta última hipótese, desde que ==conexos e a soma não ultrapasse o limite== fixado naquele dispositivo.", "2023"]
    ], ""),
    A("16", "Sessão de conciliação", [
      ["caput", "Registrado o pedido, ==independentemente de distribuição e autuação==, a Secretaria do Juizado designará a sessão de conciliação, a realizar-se no prazo de ==quinze dias==.", "17/23"]
    ], ""),
    A("17", "Comparecimento conjunto", [
      ["caput", "Comparecendo inicialmente ambas as partes, instaurar-se-á, desde logo, a sessão de conciliação, ==dispensados o registro prévio de pedido e a citação=="],
      ["Parágrafo único", "Havendo ==pedidos contrapostos==, poderá ser ==dispensada a contestação formal== e ambos serão apreciados na mesma sentença.", "2023"]
    ], ""),
    A("18", "Citação no Juizado Cível", [
      ["caput", "A citação far-se-á:\nI – por ==correspondência, com aviso de recebimento em mão própria==;\nII – tratando-se de pessoa jurídica ou firma individual, mediante entrega ao ==encarregado da recepção==, que será obrigatoriamente identificado;\nIII – sendo necessário, por ==oficial de justiça, independentemente de mandado ou carta precatória==.", "2012"],
      ["§ 2º", "==Não se fará citação por edital==.", "11/12/17/21"],
      ["§ 3º", "O ==comparecimento espontâneo suprirá a falta ou nulidade da citação==.", "11/12"]
    ], "Sem edital no Juizado (cível e criminal)."),
    A("19", "Intimações", [
      ["caput", "As intimações serão feitas na forma prevista para citação, ou por qualquer outro meio idôneo de comunicação."],
      ["§ 1º", "Dos atos praticados na audiência, ==considerar-se-ão desde logo cientes as partes==.", "2012"],
      ["§ 2º", "As partes comunicarão ao juízo as mudanças de endereço ocorridas no curso do processo, reputando-se ==eficazes as intimações enviadas ao local anteriormente indicado==, na ausência da comunicação."]
    ], "")
  ]},

  { titulo: "Lei 12.153/09 – Juizados Especiais da Fazenda Pública",
    arts: [
    A("2º", "Competência do JEFP", [
      ["caput", "É de competência dos Juizados Especiais da Fazenda Pública processar, conciliar e julgar causas cíveis de interesse dos Estados, do Distrito Federal, dos Territórios e dos Municípios, até o valor de ==60 (sessenta) salários mínimos==.", "14/21"],
      ["§ 1º", "==Não se incluem== na competência do Juizado Especial da Fazenda Pública:\nI – as ações de ==mandado de segurança, de desapropriação, de divisão e demarcação, populares, por improbidade administrativa, execuções fiscais== e as demandas sobre ==direitos ou interesses difusos e coletivos==;\nII – as causas sobre ==bens imóveis== dos Estados, Distrito Federal, Territórios e Municípios, autarquias e fundações públicas a eles vinculadas;\nIII – as causas que tenham como objeto a impugnação da ==pena de demissão== imposta a servidores públicos civis ou ==sanções disciplinares aplicadas a militares==.", "12/14/21"],
      ["§ 2º", "Quando a pretensão versar sobre obrigações vincendas, para fins de competência do Juizado Especial, a soma de ==12 (doze) parcelas vincendas== e de eventuais parcelas vencidas não poderá exceder o valor referido no caput deste artigo."],
      ["§ 4º", "No foro onde estiver instalado Juizado Especial da Fazenda Pública, a sua ==competência é absoluta==.", "2015"]
    ], "JEFP: até 60 SM e competência ABSOLUTA. No JEC (40 SM) a escolha é do autor."),
    A("3º", "Medidas cautelares e antecipatórias", [
      ["caput", "O juiz poderá, ==de ofício ou a requerimento das partes==, deferir quaisquer ==providências cautelares e antecipatórias== no curso do processo, para evitar dano de difícil ou de incerta reparação.", "15/18/21"]
    ], ""),
    A("4º", "Recursos no JEFP", [
      ["caput", "Exceto nos casos do art. 3º, ==somente será admitido recurso contra a sentença=="]
    ], ""),
    A("5º", "Partes no JEFP", [
      ["caput", "Podem ser partes no Juizado Especial da Fazenda Pública:\nI – como ==autores, as pessoas físicas e as microempresas e empresas de pequeno porte==, assim definidas na Lei Complementar nº 123, de 14 de dezembro de 2006;\nII – como ==réus, os Estados, o Distrito Federal, os Territórios e os Municípios, bem como autarquias, fundações e empresas públicas== a eles vinculadas.", "2021"]
    ], ""),
    A("7º", "Sem prazo diferenciado", [
      ["caput", "==Não haverá prazo diferenciado== para a prática de qualquer ato processual pelas pessoas jurídicas de direito público, inclusive a interposição de recursos, devendo a ==citação para a audiência de conciliação== ser efetuada com antecedência mínima de ==30 (trinta) dias==.", "21/24"]
    ], "Fazenda não tem prazo em dobro no JEFP."),
    A("8º", "Conciliação pelos procuradores", [
      ["caput", "Os representantes judiciais dos réus presentes à audiência ==poderão conciliar, transigir ou desistir== nos processos da competência dos Juizados Especiais, nos termos e nas hipóteses previstas na lei do respectivo ente da Federação.", "18/24"]
    ], ""),
    A("9º", "Documentação pela entidade ré", [
      ["caput", "A entidade ré deverá fornecer ao Juizado a documentação de que disponha para o esclarecimento da causa, apresentando-a ==até a instalação da audiência de conciliação==.", "2024"]
    ], ""),
    A("10", "Exame técnico", [
      ["caput", "Para efetuar o exame técnico necessário à conciliação ou ao julgamento da causa, o juiz nomeará pessoa habilitada, que apresentará o laudo ==até 5 (cinco) dias antes da audiência==.", "2024"]
    ], ""),
    A("11", "Sem reexame necessário", [
      ["caput", "Nas causas de que trata esta Lei, ==não haverá reexame necessário==.", "15/18/23/24"]
    ], "🔥 Muito cobrado: no JEFP não há remessa necessária."),
    A("12", "Obrigação de fazer", [
      ["caput", "O cumprimento do acordo ou da sentença, com trânsito em julgado, que imponham obrigação de fazer, não fazer ou entrega de coisa certa, será efetuado ==mediante ofício do juiz à autoridade citada para a causa==, com cópia da sentença ou do acordo.", "2015"]
    ], ""),
    A("13", "Pagamento de quantia certa", [
      ["caput", "Tratando-se de obrigação de pagar quantia certa, após o trânsito em julgado da decisão, o pagamento será efetuado:\nI – no prazo máximo de ==60 (sessenta) dias==, contado da entrega da requisição do juiz à autoridade citada para a causa, ==independentemente de precatório==, na hipótese do § 3º do art. 100 da Constituição Federal; ou\nII – mediante ==precatório==, caso o montante da condenação exceda o valor definido como obrigação de pequeno valor.", "18/23"],
      ["§ 1º", "Desatendida a requisição judicial, o juiz, imediatamente, determinará o ==sequestro do numerário== suficiente ao cumprimento da decisão, ==dispensada a audiência da Fazenda Pública==.", "2023"],
      ["§ 3º", "Até que se dê a publicação das leis de que trata o § 2º, os valores serão:\nI – ==40 (quarenta) salários mínimos, quanto aos Estados== e ao Distrito Federal;\nII – ==30 (trinta) salários mínimos, quanto aos Municípios=="],
      ["§ 4º", "São ==vedados o fracionamento, a repartição ou a quebra do valor da execução==, de modo que o pagamento se faça, em parte, na forma estabelecida no inciso I do caput e, em parte, mediante expedição de precatório, bem como a expedição de precatório complementar ou suplementar do valor pago.", "2023"],
      ["§ 6º", "O saque do valor depositado poderá ser feito pela parte autora, pessoalmente, em qualquer agência do banco depositário, ==independentemente de alvará==.", "2023"]
    ], "RPV: 60 dias. Pequeno valor (sem lei local): Estado 40 SM, Município 30 SM."),
    A("15", "Conciliadores e juízes leigos", [
      ["caput", "Serão designados, na forma da legislação dos Estados e do Distrito Federal, conciliadores e juízes leigos dos Juizados Especiais da Fazenda Pública, observadas as atribuições previstas nos arts. 22, 37 e 40 da Lei nº 9.099, de 26 de setembro de 1995.", "2023"],
      ["§ 1º", "Os conciliadores e juízes leigos são auxiliares da Justiça, recrutados, os primeiros, ==preferentemente, entre os bacharéis em Direito==, e os segundos, ==entre advogados com mais de 2 (dois) anos de experiência==.", "13/23"],
      ["§ 2º", "Os juízes leigos ficarão ==impedidos de exercer a advocacia perante todos os Juizados Especiais da Fazenda Pública instalados em território nacional==, enquanto no desempenho de suas funções.", "13/23"]
    ], "Juiz leigo: JEFP = advogado com mais de 2 anos; JEC (Lei 9.099, art. 7º) = mais de 5 anos."),
    A("16", "Papel do conciliador", [
      ["caput", "Cabe ao ==conciliador, sob a supervisão do juiz, conduzir a audiência de conciliação==.", "2023"],
      ["§ 1º", "Poderá o conciliador, para fins de encaminhamento da composição amigável, ==ouvir as partes e testemunhas== sobre os contornos fáticos da controvérsia.", "13/23"],
      ["§ 2º", "Não obtida a conciliação, caberá ao juiz presidir a instrução do processo, podendo ==dispensar novos depoimentos==, se entender suficientes para o julgamento da causa os esclarecimentos já constantes dos autos, e não houver impugnação das partes.", "2013"]
    ], ""),
    A("17", "Turmas Recursais", [
      ["caput", "As Turmas Recursais do Sistema dos Juizados Especiais são compostas por ==juízes em exercício no primeiro grau== de jurisdição, na forma da legislação dos Estados e do Distrito Federal, com ==mandato de 2 (dois) anos==, e integradas, preferencialmente, por juízes do Sistema dos Juizados Especiais.", "2013"],
      ["§ 2º", "==Não será permitida a recondução==, salvo quando não houver outro juiz na sede da Turma Recursal."]
    ], ""),
    A("18", "Pedido de uniformização", [
      ["caput", "Caberá ==pedido de uniformização de interpretação de lei== quando houver divergência entre decisões proferidas por Turmas Recursais sobre ==questões de direito material==.", "2024"],
      ["§ 1º", "O pedido fundado em divergência entre Turmas ==do mesmo Estado== será julgado em ==reunião conjunta das Turmas em conflito, sob a presidência de desembargador indicado pelo Tribunal de Justiça==.", "2024"],
      ["§ 3º", "Quando as Turmas de ==diferentes Estados== derem a lei federal interpretações divergentes, ou quando a decisão proferida estiver em ==contrariedade com súmula do STJ==, o pedido será ==por este julgado==.", "2024"]
    ], "Mesmo Estado → reunião das Turmas (presidida por desembargador). Estados diferentes ou contra súmula do STJ → STJ."),
    A("19", "Pedidos retidos", [
      ["caput", "Quando a orientação acolhida pelas Turmas de Uniformização de que trata o § 1º do art. 18 contrariar súmula do Superior Tribunal de Justiça, a parte interessada poderá provocar a manifestação deste, que dirimirá a divergência."],
      ["§ 1º", "Eventuais pedidos de uniformização fundados em questões idênticas e recebidos subsequentemente em quaisquer das Turmas Recursais ==ficarão retidos nos autos, aguardando pronunciamento do STJ==.", "2024"],
      ["§ 3º", "Se necessário, o relator pedirá informações ao Presidente da Turma Recursal ou Presidente da Turma de Uniformização e, nos casos previstos em lei, ouvirá o Ministério Público, no prazo de ==5 (cinco) dias==.", "2024"]
    ], "")
  ]}

  ]
});
})();
