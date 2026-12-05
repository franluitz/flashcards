// =============================================================
// LEITURA DA LEI SECA – NORMAS DE SERVIÇO DA CORREGEDORIA GERAL (NSCGJ)
// Tomo I – Cap. II (Função Correcional), Cap. III (Ofícios de Justiça)
// e Cap. XI (Processo Eletrônico) – artigos do edital de Escrevente.
// Texto normativo: domínio público. Anos = provas TJ-SP (VUNESP) em que
// o dispositivo já foi cobrado (fato público). Trechos omitidos: […].
// ==trecho== = grifo do app. Dicas 💡 = comentários próprios do app.
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];
const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "normas",
  titulo: "Normas da Corregedoria",
  sub: "NSCGJ (Tomo I) – Cap. II, III e XI: função correcional, ofícios de justiça e processo eletrônico",
  secoes: [

  { titulo: "Função correcional",
    sub: "Capítulo II, Seção I – arts. 5º a 14",
    arts: [
    A("5º", "Conceito de função correcional", [
      ["caput", "A função correcional consiste na ==orientação, reorganização e fiscalização== dos órgãos e serviços judiciários de ==primeira instância==, bem como na fiscalização dos estabelecimentos prisionais e dos demais estabelecimentos em relação aos quais, por imposição legal, esses deveres forem atribuídos ao Poder Judiciário e é exercida, no Estado de São Paulo, pelo ==Corregedor Geral da Justiça== e, nos limites de suas atribuições, pelos ==Juízes de Primeiro Grau==."],
      ["§ 1º", "No desempenho da função correcional, poderão ser editadas ordens de serviço e demais atos administrativos de orientação e disciplina, corrigidos os erros e sancionadas as infrações, ==após regular procedimento administrativo disciplinar==, sem prejuízo de apurações civis e criminais."],
      ["§ 2º", "As ordens de serviço e demais atos administrativos editados pelo Juiz Corregedor Permanente serão encaminhados à Corregedoria Geral da Justiça para ==revisão hierárquica=="],
      ["§ 3º", "Consultas sobre aplicação ou interpretação destas Normas de Serviço serão apreciadas pelo ==Juiz Corregedor Permanente== que, a requerimento do interessado ou de ofício se houver dúvida fundada devidamente justificada, submeterá suas decisões à Corregedoria Geral da Justiça."]
    ]),
    A("6º", "Formas de exercício: correições e visitas", [
      ["caput", "A função correcional será exercida em ==caráter permanente== e mediante ==correições ordinárias ou extraordinárias e visitas correcionais=="],
      ["§ 1º", "A ==correição ordinária== consiste na fiscalização ==prevista e efetivada segundo estas normas== e leis de organização judiciária.", "2017/23"],
      ["§ 2º", "A ==correição extraordinária== consiste em fiscalização ==excepcional, realizada a qualquer momento e sem prévio anúncio== e poderá ser ==geral ou parcial==, conforme as necessidades e conveniência do serviço correcional.", "2017/21/23/24"],
      ["§ 3º", "A ==visita correcional== consiste na fiscalização ==direcionada== à verificação da regularidade de funcionamento da unidade, do saneamento de irregularidades constatadas em correições ou ao exame de algum aspecto da regularidade ou da continuidade dos serviços e atos praticados.", "2017/23"],
      ["§ 4º", "As atas das correições e visitas serão encaminhadas à Corregedoria Geral da Justiça nos prazos que seguem:\nI - correição ordinária – até ==60 (sessenta) dias== após realizada;\nII - correição extraordinária ou visita correcional – até ==15 (quinze) dias== após realizada.", "2023/24"],
      ["§ 5º", "A Corregedoria Geral da Justiça implementará, ==gradativamente==, a ==correição virtual==, com vistas ao controle permanente das atividades subordinadas à sua disciplina.", "2017/23"]
    ], "Ordinária = PREVISTA (calendário). Extraordinária = SURPRESA (a qualquer momento, sem aviso, geral ou parcial). Visita = DIRECIONADA a um ponto. Ata: ordinária 60 dias; extraordinária/visita 15 dias."),
    A("7º", "Corregedoria Permanente", [
      ["caput", "A Corregedoria Permanente será exercida pelo juiz a que a normatividade correcional cometer tal atribuição."],
      ["§ 1º", "O ==Corregedor Geral da Justiça, com aprovação do Conselho Superior da Magistratura==, poderá, por motivo de interesse público ou conveniência da administração, ==alterar a designação do Corregedor Permanente==.", "2024"],
      ["§ 2º", "Se não houver alteração no início do ano judiciário, ==prevalecerão as designações do ano anterior=="]
    ]),
    A("8º", "Correição ordinária anual", [
      ["caput", "O Juiz Corregedor Permanente efetuará, ==uma vez por ano, de preferência no mês de dezembro==, correição ordinária em todas as serventias, repartições e demais estabelecimentos sujeitos à sua fiscalização correcional, lavrando-se o correspondente termo no livro próprio.", "2021/23/24"],
      ["§ 1º", "A correição ordinária será anunciada por ==edital==, afixado no átrio do fórum e publicado no Diário da Justiça Eletrônico, com pelo menos ==quinze dias de antecedência==, bem como ==comunicada à Ordem dos Advogados do Brasil== da respectiva subseção.", "2023"],
      ["§ 2º", "O Juiz Corregedor Permanente seguirá o termo padrão de correição disponibilizado pela Corregedoria Geral da Justiça."],
      ["§ 3º", "É ==dispensada a correição ordinária anual== estabelecida no caput para os ==distritos policiais==. Prevalecem, contudo, as ==inspeções mensais nos estabelecimentos penais==, nos termos da Resolução CNJ 47/2007."]
    ], "Correição ordinária: 1x por ano, preferência DEZEMBRO, edital com 15 dias de antecedência + aviso à OAB."),
    A("9º", "Visita correcional ao assumir", [
      ["caput", "Em até ==30 (trinta) dias depois de assumir== a corregedoria permanente em caráter definitivo, o juiz fará ==visita correcional== às unidades sob sua corregedoria, com o intuito de constatar a regularidade dos serviços, observado o modelo disponibilizado.", "2021"],
      ["§ 1º", "A visita correcional ==independe de edital== ou qualquer outra providência e dela se lançará ==sucinto termo no livro de visitas e correições==, no qual também constarão as determinações que o Juiz Corregedor Permanente eventualmente fizer no momento.", "2024"],
      ["§ 2º", "Se o juiz assumir a corregedoria permanente em caráter definitivo ==a partir do mês de novembro==, a correição geral ordinária ==prescindirá da visita correcional=="]
    ], "Correição ordinária precisa de edital; visita correcional NÃO precisa."),
    A("10 e 11", "Escrivão e servidores na correição", [
      ["caput", "Art. 10. O ==escrivão auxiliará== o Juiz Corregedor Permanente nas diligências correcionais, facultada a nomeação de ==escrivão 'ad hoc'== entre os demais servidores da unidade.", "2024"],
      ["Art. 11", "Durante os serviços correcionais, ==todos os funcionários da unidade permanecerão à disposição== do Corregedor Geral da Justiça, dos Juízes Assessores da Corregedoria Geral ou do Juiz Corregedor Permanente, sem prejuízo de requisição de auxílio externo ou de ==requisição de força policial==.", "2024"]
    ]),
    A("12", "Visto nos livros", [
      ["caput", "Os livros e classificadores obrigatórios previstos nestas Normas de Serviço serão submetidos ao Juiz Corregedor Permanente ==para visto por ocasião das correições== ordinárias ou extraordinárias e sempre que forem por este requisitados."],
      ["Parágrafo único", "No caso de registros controlados exclusivamente pela via eletrônica, os ==relatórios de pendências gerados pelo sistema== informatizado serão vistados pelo juiz.", "2021"]
    ]),
    A("13 e 14", "Visita mensal a estabelecimentos prisionais", [
      ["caput", "Art. 13. Os estabelecimentos prisionais e outros destinados ao recolhimento de pessoas, sujeitos à atividade correcional do juízo, serão visitados ==uma vez por mês== (art. 66, inciso VII, da LEP).", "2021/24"],
      ["§ 1º", "Realizará a visita o Juiz Corregedor Permanente ou o juiz a quem, por decisão do Corregedor Geral da Justiça, essa atribuição for delegada."],
      ["§ 2º", "A inspeção mensal será registrada em ==termo sucinto no Livro de Visitas e Correições==, podendo conter unicamente o registro da presença, sem prejuízo do cadastro eletrônico da inspeção perante o Conselho Nacional de Justiça e, após sua lavratura, cópia será encaminhada à autoridade administrativa da unidade prisional, para arquivamento em livro de folhas soltas."],
      ["§ 3º", "Ressalvado o afastamento deferido por prazo ==igual ou superior a trinta dias==, ou motivo relevante devidamente comunicado à Corregedoria Geral da Justiça, o Juiz Corregedor Permanente realizará, ==pessoalmente==, as visitas mensais, vedada a atribuição dessa atividade ao juiz que estiver respondendo pela vara por período inferior."],
      ["Art. 14", "A sistemática prevista no art. 13 ==não desobriga a visita mensal às Cadeias Públicas==, sob responsabilidade tanto dos Juízes de Varas Privativas de Execuções Criminais como daqueles que acumulem outros serviços anexos."]
    ], "Presídio: visita MENSAL. Serventia: correição ANUAL. Distrito policial: dispensado da correição anual.")
    ]
  },

  { titulo: "Apurações, sindicâncias e processos administrativos",
    sub: "Capítulo II, Subseção II – arts. 15 a 18",
    arts: [
    A("15", "Tipos de procedimento disciplinar", [
      ["caput", "As apurações preliminares, as sindicâncias e os processos administrativos relativos ao pessoal das serventias judiciais tramitarão ==no formato digital== e serão instaurados e processados pelos ==Juízes Corregedores Permanentes== a que, na atualidade do procedimento, estiverem subordinados os servidores […], devendo ser observado o tipo de procedimento disciplinar:"],
      ["I", "==Apuração preliminar==: quando a infração ==não estiver suficientemente caracterizada ou definida a autoria==. Ao final, poderá ser arquivada ou ensejar a instauração de Sindicância ou Processo Administrativo;", "2024"],
      ["II", "==Sindicância==: quando a falta disciplinar, por sua natureza, possa determinar as penas de ==repreensão, suspensão ou multa==;", "2021"],
      ["III", "==Processo Administrativo==: quando a falta disciplinar, por sua natureza, possa determinar as penas de ==demissão ou dispensa, demissão ou dispensa a bem do serviço público e cassação de aposentadoria==.", "2021"],
      ["§ 1º", "Os procedimentos disciplinares previstos nos incisos I, II e III serão ==instaurados por Portaria, dispensado o registro em livro==, com a descrição dos fatos e a identificação do servidor (nome completo, matrícula, cargo e posto de trabalho), ==exceto nas apurações preliminares em que não houver autoria definida==.", "2024"],
      ["§ 2º", "Instaurado o procedimento, o Juiz Corregedor Permanente determinará o encaminhamento do ofício de comunicação ao distribuidor, por e-mail institucional e no formato pdf […]."],
      ["§ 3º", "Recebido o ofício, o Distribuidor providenciará o cadastro no sistema informatizado com distribuição por direcionamento […]. Em razão da natureza da ação, a anotação de ==segredo de justiça será gerada automaticamente== pelo sistema informatizado na distribuição dos procedimentos disciplinares."],
      ["§ 4º", "Nos procedimentos disciplinares decorrentes de reclamação apresentada fisicamente, […] concedendo-se o prazo de ==45 dias para sua retirada== pelo reclamante, sob pena de inutilização, vedado o peticionamento eletrônico inicial."],
      ["§ 5º", "O ==Corregedor Geral da Justiça poderá avocar== procedimento disciplinar ==em qualquer fase==, ou instaurá-lo originariamente, a pedido ou de ofício, designar Juiz Corregedor Processante para todos os atos pertinentes e atribuir serviços auxiliares a unidade diversa daquela a que estiver vinculado o servidor."],
      ["§ 6º", "Os prazos relativos a procedimentos disciplinares serão contados em ==dias corridos== e ficarão ==suspensos no período de 20 de dezembro a 20 de janeiro=="]
    ], "Autoria incerta → APURAÇÃO PRELIMINAR. Pena leve (repreensão, suspensão, multa) → SINDICÂNCIA. Pena expulsiva (demissão, cassação) → PROCESSO ADMINISTRATIVO. Todos por PORTARIA."),
    A("16 a 18", "Comunicação, recurso e poderes do Corregedor Geral", [
      ["caput", "Art. 16. Os Juízes Corregedores Permanentes ==comunicarão à Corregedoria Geral== da Justiça a instauração, a decisão final e as medidas cautelares impostas ou revogadas em qualquer procedimento administrativo de natureza disciplinar, por meio de mensagem eletrônica […]."],
      ["Art. 17", "Eventuais recursos serão interpostos eletronicamente e, após mantida a decisão, ou reformada parcialmente […], remetidos à Corregedoria Geral da Justiça […].\nParágrafo único. Nos casos de ==proposta de demissão ou dispensa==, demissão ou dispensa a bem do serviço público, ou cassação de aposentadoria, os autos serão ==sempre redistribuídos à Corregedoria Geral== para apreciação, ==independentemente da não interposição de recurso=="],
      ["Art. 18", "Sem prejuízo da atribuição ao Juiz Corregedor Permanente, o Corregedor Geral da Justiça poderá ==aplicar, originariamente, as sanções cabíveis== e, ==enquanto não prescrita a infração==, reexaminar, de ofício ou mediante provocação, ==decisões absolutórias ou de arquivamento=="]
    ], "Proposta de demissão sobe SEMPRE para a Corregedoria Geral, mesmo sem recurso (espécie de 'reexame necessário').")
    ]
  },

  { titulo: "Ofícios de justiça: atendimento e atribuições",
    sub: "Capítulo III, Seções I e II – arts. 26 a 29",
    arts: [
    A("27 e 27-A", "Atendimento prioritário", [
      ["caput", "Art. 27. Os servidores da justiça darão atendimento prioritário às ==pessoas portadoras de deficiência, aos idosos, às gestantes, às lactantes e às pessoas acompanhadas por crianças de colo==, mediante garantia de lugar privilegiado em filas, distribuição de senhas com numeração adequada ao atendimento preferencial, alocação de espaço para atendimento exclusivo no balcão, ou implantação de qualquer outro sistema que, observadas as peculiaridades existentes, assegure a prioridade.", "2015"],
      ["Art. 27-A", "A prioridade de que trata o artigo 27 se aplica às ==advogadas públicas e privadas, promotoras e procuradoras do Ministério Público gestantes ou lactantes==, e a qualquer pessoa com criança de colo, inclusive para preferência nas audiências de primeiro grau de jurisdição e nas sessões de julgamento dos Colégios Recursais, ==desde que haja requerimento prévio==, observada a ordem dos requerimentos e respeitados os demais beneficiários da Lei nº 10.048/2000 que disciplina o atendimento prioritário."]
    ]),
    A("28 e 29", "Atribuições dos ofícios de justiça", [
      ["caput", "Art. 28. Atribuir-se-ão aos ofícios de justiça os serviços inerentes à competência das respectivas varas e da Corregedoria Permanente.\nArt. 29. Competem aos ofícios de justiça os ==serviços do foro judicial==, atribuindo-se-lhes a ==numeração ordinal e a denominação da respectiva vara==, onde houver mais de uma.", "2013"],
      ["§ 1º", "Nas comarcas com ==mais de uma vara==, haverá um ==ofício ou seção de distribuição judicial==, ao qual incumbem os serviços de ==distribuição e partidoria==, e, nos termos da lei, do ==arquivo geral==.", "2013"],
      ["§ 2º", "Nas comarcas em que existir ==uma única vara e um único ofício== de justiça, ==a este competem== as atribuições dos serviços de distribuição e partidoria.", "2007/13"]
    ], "Várias varas → existe um distribuidor próprio. Vara única → o próprio ofício faz distribuição e partidoria.")
    ]
  },

  { titulo: "Sistema informatizado oficial",
    sub: "Capítulo III, Seção V – arts. 46 a 62",
    arts: [
    A("47", "Adaptação ao sistema e número de controle", [
      ["caput", "Os servidores dos ofícios de justiça deverão se ==adaptar continuamente às evoluções do sistema informatizado oficial==, utilizando plenamente as funcionalidades disponibilizadas para a realização dos atos pertinentes ao serviço (emissão de certidões, ofícios, mandados, cargas de autos etc.).", "2014"],
      ["Parágrafo único", "Para efeito de divisão do trabalho entre os escreventes técnicos judiciários, oficiais de justiça e juízes, e outras providências necessárias à ordem do serviço, o sistema informatizado atribuirá a cada processo distribuído um ==número de controle interno da unidade judicial==, ==sem prejuízo do número do processo== (número do protocolo que seguirá ==série única==).", "2017"]
    ]),
    A("49 a 51", "Segurança do sistema", [
      ["caput", "Art. 49. Os níveis de acesso às informações e o respectivo credenciamento (senha) dos funcionários, para operação do SAJ/PG, serão estabelecidos em expediente interno pela ==Corregedoria Geral da Justiça, com a participação da Secretaria de Tecnologia da Informação - STI=="],
      ["§ 1º", "É ==vedado ao funcionário credenciado ceder a respectiva senha== ou permitir que outrem, funcionário ou não, use-a para acessar indevidamente o sistema informatizado.", "2014/17/24"],
      ["§ 2º", "Os escrivães judiciais comunicarão ==prontamente à STI== as alterações no quadro funcional da unidade, para o processamento da revogação ou novo credenciamento."],
      ["Art. 50", "As alterações, exclusões e retificações feitas de modo geral nos dados registrados pelo sistema serão definidas por ==níveis de criticidade==, cujo acesso a Corregedoria Geral da Justiça estabelecerá. Os dados retificados, alterados ou excluídos ==serão conservados pelo sistema== e todas as operações realizadas vinculadas ao usuário que as realiza."],
      ["Art. 51", "Os escrivães judiciais do serviço de distribuição e dos ofícios de justiça realizarão ==auditoria semanal== no sistema, de acordo com os níveis de criticidade definidos, comunicando à Corregedoria Geral da Justiça qualquer irregularidade.", "2018/24"]
    ], "Senha é pessoal: ceder é proibido mesmo para outro servidor. Auditoria do escrivão: SEMANAL."),
    A("53 e 54", "Cadastro completo", [
      ["caput", "Art. 53. A inserção de dados no sistema informatizado oficial será a ==mais completa e abrangente possível==, de modo que todas as ocorrências do processo físico constem do ambiente virtual, formando banco de dados que servirá de memória permanente."],
      ["§ 1º", "O cadastro conterá as principais informações a respeito do processo, de modo a individualizá-lo com exatidão (==qualificação das partes e de eventuais representantes, advogados e os respectivos números de inscrição na OAB, valor da causa, objeto da ação== etc).", "2018"],
      ["§ 3º", "O ==arquivamento dos autos será precedido da conferência== e eventual atualização do cadastro, para que nele figurem os dados necessários à extração de certidão."],
      ["Art. 54", "[…] § 1º Todos os litisconsortes, intervenientes e terceiros interessados, bem como seus respectivos representantes, serão cadastrados."],
      ["Art. 54, § 2º", "==Não será admitida exclusão de parte== no processo, procedendo-se à sua ==baixa==, quando necessário.", "2018"]
    ], "Parte nunca é EXCLUÍDA do sistema: faz-se BAIXA."),
    A("55 e 56", "Qualificação das partes, vítimas e testemunhas", [
      ["caput", "Art. 55. A qualificação das partes será lançada no sistema informatizado oficial da forma mais completa possível […].\n§ 2º Incumbirá aos ==distribuidores e aos ofícios de justiça== o cadastramento dos dados constantes das petições iniciais."],
      ["§ 3º", "As ==vítimas identificadas na denúncia ou queixa==, e também as ==testemunhas de processo criminal== – sejam estas de acusação, defesa ou comuns –, terão suas qualificações lançadas no sistema informatizado oficial, ==exceto quando, ao darem conta de coação ou grave ameaça, após deferimento do juiz==, pedirem para não haver identificação de seus dados de qualificação e endereço.", "2014/17/18/24"],
      ["Art. 56", "Os dados obrigatórios previstos no art. 55 serão apresentados pelos ==requerentes, na petição inicial==, e pelos ==requeridos, na primeira oportunidade de postulação== em juízo (contestação, juntada de procuração, pedido de vista, defesa preliminar, pedido de revogação de prisão preventiva etc.).\n§ 1º Não se impõe a obrigação prevista neste artigo:\nI - para as ações nas quais essas exigências ==comprometam o acesso à Justiça==, conforme prudente arbítrio do juiz a quem for distribuído o feito;\nII - quando a parte ==não estiver inscrita no CPF ou CNPJ==, caso em que deverá firmar declaração expressa nesse sentido, respondendo pela veracidade da afirmação."]
    ], "Vítima/testemunha só fica sem dados no sistema se: (1) relatar coação ou grave ameaça + (2) pedir + (3) o juiz deferir."),
    A("57", "Controle exclusivamente pelo sistema (fim das fichas)", [
      ["caput", "Nos ofícios de justiça, o registro e controle da movimentação dos feitos realizar-se-ão ==exclusivamente pelo sistema informatizado oficial==, ==vedadas a elaboração de fichário por nome de autor e a utilização de fichas individuais== materializadas em papel ou constantes de outros sistemas informatizados.", "2011/14/18/24"],
      ["§ 1º", "Os ofícios de justiça ==conservarão as fichas== que compõem o fichário por nome de autor, até então materializadas em papel, ==podendo inutilizá-las desde que todos os dados== que delas constem ==sejam anotados no sistema==, de forma a possibilitar a extração de certidões.", "2010/11"],
      ["§ 2º", "As fichas individuais serão encerradas e mantidas em local próprio no ofício de justiça, ==até a extinção dos processos== a que se referem, e serão ==grampeadas na contracapa dos autos==, por ocasião de seu arquivamento, podendo, no entanto, ser inutilizadas desde que anotados no sistema informatizado oficial todos os dados que delas constem de forma a possibilitar a extração de certidões.", "2011"],
      ["§ 3º", "O procedimento de inutilização das fichas em nome do autor e das fichas individuais será realizado no âmbito e sob a ==responsabilidade do Juiz Corregedor Permanente==, o qual verificará a pertinência da medida, a presença de registro eletrônico de todas as fichas, conservação dos documentos de valor histórico, a segurança de todo o processo […].", "2013"]
    ], "Ficha de papel: proibido criar novas; as antigas só podem ser inutilizadas depois de tudo lançado no sistema, sob responsabilidade do Juiz Corregedor Permanente."),
    A("58", "Cadastro de cartas precatórias", [
      ["caput", "As cartas precatórias serão cadastradas no sistema informatizado seguindo ==as mesmas regras dos processos comuns==, consignando-se, ainda, a ==indicação completa do juízo deprecante, e não apenas da comarca de origem==, os nomes das partes, a natureza da ação e a diligência deprecada.", "2017"],
      ["Parágrafo único", "As movimentações pertinentes, como a devolução à origem ou o retorno para novas diligências, e respectivas datas, também serão anotadas no sistema."]
    ]),
    A("61 e 62", "Competências do ofício no cadastro", [
      ["caput", "Art. 61. Compete aos ofícios de justiça:\nI - ==cadastrar diretamente== no sistema informatizado oficial qualquer dos dados constantes dos arts. 54 e 55, quando forem conhecidas, necessitarem de retificação ou sofrerem alteração ==após a distribuição==;", "2014"],
      ["II", "na hipótese de expedição de ==certidão de homonímia==, a inserção, no sistema informatizado oficial, dos eventuais dados de qualificação ainda não lançados no sistema, também ==certificando a adoção dessa providência== no documento;", "2017"],
      ["III e IV", "III - cadastrar, no sistema informatizado oficial, a decretação do ==segredo de justiça==, a concessão da ==justiça gratuita==, o deferimento da ==tramitação prioritária== do processo (idosos, pessoa com deficiência, portadores de doenças graves), ou o reconhecimento de qualquer benefício processual a alguma das partes;\nIV - proceder às alterações devidas no sistema, na hipótese de determinação judicial de retificação do procedimento da ação para ordinário ou sumário."],
      ["§ 1º", "Na hipótese constante do inciso II deste artigo, tratando-se de ==feito não cadastrado==, a providência será ==precedida de específico cadastramento==.", "2017"],
      ["§ 2º", "O segredo de justiça poderá, ainda, ser ==gerado automaticamente pelo sistema== informatizado, a depender da natureza da ação.", "2024"],
      ["Art. 62", "Quando a mesma parte estiver vinculada a processos que tramitam em outros ofícios de justiça, as eventuais ==retificações de seus dados não serão aplicadas aos feitos de outro juízo==.", "2017/24"]
    ], "Retificação de dados da parte vale só para os processos DAQUELE ofício.")
    ]
  },

  { titulo: "Livros e classificadores obrigatórios",
    sub: "Capítulo III, Seção VI – arts. 63 a 79",
    arts: [
    A("63 e 64", "Livros obrigatórios", [
      ["caput", "Art. 63. Os ofícios de justiça em geral possuirão os seguintes livros:\nI - ==Visitas e Correições==;\nII - ==Protocolo de Autos e Papéis em Geral==;\nIII – Revogado;\nIV - ==Registro de Feitos Administrativos== (sindicâncias, procedimentos disciplinares, representações, etc.);\nV - ==Registro das decisões terminativas proferidas em feitos administrativos==;\nVI - pertinentes à Corregedoria Permanente, previstos no art. 23, quando for o caso e no que couber.", "2011"],
      ["Art. 64", "Os Ofícios de Justiça manterão também:\nI - Livro de Cargas de Mandados, salvo se as respectivas varas forem atendidas pelas Seções Administrativa de Distribuição de Mandados;\nII - controle […] da remessa e recebimento de feitos aos Tribunais, até que seja implementado no sistema informatizado oficial o controle eletrônico;\nIII - controle do horário de entrada e saída por intermédio do livro ponto ou do relógio mecânico, caso existam servidores não cadastrados no sistema de ponto biométrico;\nIV - Livro de Registro Geral de Feitos, com índice, se não estiverem integrados ao sistema informatizado oficial;\nV - Livro de Registro de Sentença, ==salvo se cadastrada no sistema== informatizado oficial, com assinatura digital […]."]
    ], "4 livros que todo ofício tem (art. 63): Visitas e Correições · Protocolo de Autos e Papéis · Registro de Feitos Administrativos · Registro das decisões terminativas administrativas."),
    A("66 e 67", "Abertura dos livros e Livro Eletrônico de Visitas", [
      ["caput", "Art. 66. Os livros em geral, inclusive de folhas soltas, serão ==abertos, numerados, autenticados e encerrados pelo escrivão judicial==, sempre na mesma oportunidade, podendo ser utilizado, para este fim, processo mecânico de autenticação previamente aprovado pelo Juiz Corregedor Permanente, ==vedada a substituição de folhas==."],
      ["Art. 67", "O ==Livro Eletrônico de Visitas e Correições== será formado a partir do cadastro e distribuição do expediente administrativo digital. Nele serão armazenadas as atas de visitas e correições, conforme padrão estabelecido pela Corregedoria Geral da Justiça. As atas serão assinadas pelo ==Juiz Corregedor Permanente, pelo Escrivão Judicial e demais servidores== da Unidade.", "2013"],
      ["Art. 67, § 3º", "Após a digitalização e inserção do conteúdo dos livros físicos de visitas e correições no expediente administrativo digital, o suporte físico permanecerá na Unidade Judicial ou Administrativa pelo prazo de ==2 (dois) anos==, podendo ser inutilizado […]."]
    ]),
    A("69", "Carga eletrônica de autos", [
      ["caput", "A carga e descarga de autos entre os ==usuários internos== do sistema informatizado oficial serão feitas ==eletronicamente== e controladas exclusivamente por intermédio do sistema, onde serão registrados, obrigatoriamente, no campo próprio, o envio, o recebimento e a devolução, com indicação de ==data e de usuário responsável== por cada ato.", "2007"],
      ["§ 1º", "Para os ==usuários externos== (Ministério Público, Defensoria Pública, Procuradorias etc.) as cargas serão efetuadas no sistema informatizado e terão ==recebimento automático==, devendo ser impresso relatório da carga em ==duas vias== para que haja o lançamento efetivo do recebimento pelo destinatário […]."],
      ["§ 3º", "Em caso de ==indisponibilidade do sistema== informatizado as cargas serão registradas no ==Livro Protocolo de Autos e Papéis em Geral==. Restabelecido o sistema, será feito o registro da carga no sistema para controle, anotando-se no livro."]
    ]),
    A("72", "Registro de sentenças", [
      ["caput", "O Livro Registro de Sentenças formar-se-á pelas vias emitidas para tal fim, numeradas em ==série anual renovável== (1/80, 2/80, 3/80, ... , 1/82, 2/82 etc.) e autenticadas pelo escrivão judicial […]."],
      ["§ 1º", "O registro previsto neste artigo far-se-á em até ==5 (cinco) dias após a baixa dos autos em cartório== pelo juiz."],
      ["§ 6º", "As sentenças cadastradas no sistema informatizado oficial ==com assinatura digital ficam dispensadas== da funcionalidade do registro, bem como da elaboração de livro próprio e da certidão prevista no § 5º deste artigo."]
    ]),
    A("74", "Conservação e inutilização de livros", [
      ["caput", "Os livros em andamento ou findos serão bem conservados, em local adequado e seguro dentro do ofício de justiça […]."],
      ["§ 1º", "O ==desaparecimento e a danificação== de qualquer livro serão ==comunicados imediatamente ao Juiz Corregedor Permanente==. A sua restauração será feita desde logo, sob a supervisão do juiz e à vista dos elementos existentes."],
      ["§ 2º", "Após revisados e decorridos ==2 (dois) anos do último registro== efetuado, os ==livros de cargas de autos e mandados==, desde que reputados sem utilidade para conservação em arquivo pelo escrivão judicial, poderão ser inutilizados, ==mediante prévia autorização do Juiz Corregedor Permanente==. A autorização […] será arquivada em classificador próprio, com certidão da data e da forma de inutilização.", "2013"]
    ]),
    A("75", "Classificadores obrigatórios", [
      ["caput", "Os ofícios de justiça possuirão os seguintes classificadores:\nI - para ==atos normativos e decisões da Corregedoria Permanente==, com índice por assunto;\nII - para ==cópias de ofícios expedidos==;\nIII - para ==ofícios recebidos==;\nIV - para ==GRD - guias de recolhimento de diligências== do oficial de justiça;\nV - (Revogado);\nVI – (Revogado);\nVII - para ==relatórios de cargas eletrônicas==;\nVIII - para ==petições e documentos desentranhados== e para petições que não sejam passíveis de juntada aos autos;\nIX - para ==autorizações e certidões de inutilização== de livros e classificadores obrigatórios.", "2014"]
    ]),
    A("78 e 79", "Prazos de guarda", [
      ["caput", "Art. 78. Os ofícios e mensagens eletrônicas expedidos e recebidos, mencionados nos incisos II, III e VI do art. 75, serão conservadas pelo prazo de ==01 (um) ano==, a partir da data de expedição ou do recebimento pelo ofício de justiça.\nParágrafo único. Decorrido o prazo estabelecido, e desde que reputados sem utilidade […], serão inutilizados, mediante a autorização do Juiz Corregedor Permanente […]."],
      ["Art. 79", "As ==guias de recolhimento de diligências== do oficial de justiça serão conservadas pelo prazo mínimo de ==dois anos== contados do arquivamento […]."]
    ], "Guarda: ofícios = 1 ano · GRD = 2 anos · livros de carga = 2 anos do último registro.")
    ]
  },

  { titulo: "Escrituração",
    sub: "Capítulo III, Seção VII – arts. 80 a 86",
    arts: [
    A("80", "Requisitos da escrituração", [
      ["caput", "Na lavratura de atos, termos, requisições, ordens, autorizações, informações, certidões ou traslados, que constarão de livros, autos de processo, ou papéis avulsos, excluídas as autuações e capas, serão observados os seguintes requisitos:\nI - o papel utilizado terá ==fundo inteiramente branco ou ser reciclado==, salvo disposição expressa em contrário;\nII - a escrituração será sempre feita ==em vernáculo, preferencialmente por meio eletrônico, com tinta preta ou azul, indelével==;\nIII - os ==numerais serão expressos em algarismos e por extenso==;\nIV - os ==espaços em branco== e não aproveitados, nos livros e autos de processo, ==serão inutilizados==;\nV - as assinaturas deverão ser colhidas ==imediatamente após a lavratura== do ato ou termo, e identificadas com o nome por extenso do signatário.", "2011"]
    ]),
    A("81", "Práticas a EVITAR", [
      ["caput", "Na escrituração serão ==evitadas== as seguintes práticas:\nI - ==entrelinhas, erros de digitação, omissões, emendas, rasuras ou borrões==;\nII - anotações de ==\"sem efeito\"==;\nIII - ==anotações a lápis== nos livros e autos de processo, mesmo que a título provisório.", "2010/11/12/18/23"],
      ["§ 1º", "Na ocorrência das irregularidades previstas no inciso I, far-se-ão as ==devidas ressalvas, antes da subscrição do ato==, de forma legível e autenticada."],
      ["§ 2º", "As anotações previstas no inciso II, quando estritamente necessárias, sempre serão ==datadas e autenticadas com a assinatura== de quem as haja lançado nos autos.", "2011"]
    ], "Art. 81 = EVITAR (rasura, 'sem efeito', lápis) — se acontecer, ressalva/autentica. Art. 82 = VEDADO (borracha, corretivo, assinar em branco, abreviatura, chancela do juiz). A banca troca um pelo outro!"),
    A("82", "Práticas VEDADAS", [
      ["caput", "Na escrituração é ==vedada==:\nI - a utilização de ==borracha ou raspagem== por outro meio mecânico, bem como a uso de ==corretivo, detergente ou outro meio químico== de correção;\nII - a ==assinatura de atos ou termos em branco==, total ou parcialmente;\nIII - a utilização de ==abreviaturas, abreviações, acrônimos, siglas ou símbolos==, excetuando-se as formas consagradas pelo Vocabulário Ortográfico da Língua Portuguesa da Academia Brasileira de Letras, as adotadas por órgãos oficiais e as convencionadas por determinada área do conhecimento humano;\nIV - a utilização de ==chancela==, ou de qualquer recurso que propicie a ==reprodução mecânica da assinatura do juiz==.", "2010/11/12/18/23/24"]
    ]),
    A("83", "Clareza e qualificação", [
      ["caput", "A escrituração de termos, atos e papéis em geral observará os critérios da ==clareza, objetividade e síntese==, sem descuidar da perfeita individualização de pessoas, fatos ou coisas, quando necessária.\n§ 1º […] I – tratando-se de pessoa física, constarão o nome completo e o número de inscrição no CPF ou o número do RG ou, faltante este último, a filiação […];\n§ 2º Nos ofícios e cartas precatórias expedidas, constarão a comarca, a vara e o endereço completo do Fórum remetente, inclusive com o número do código de endereçamento postal (CEP), telefone e o correio eletrônico (e-mail) institucional."]
    ]),
    A("84", "Identificação de quem assina e certificação da firma do juiz", [
      ["caput", "Os instrumentos de ordens, requisições, precatórias, ofícios e autorizações judiciais, bem como dos demais atos e termos processuais (sentenças, decisões e despachos), conterão, de forma legível, o ==nome completo, o cargo ou função== da autoridade judiciária e dos servidores que os lavrem, confiram e subscrevam, a fim de se permitir a rápida identificação.", "2010/11/24"],
      ["§ 1º", "O ==escrivão certificará a autenticidade da firma do juiz== que subscreveu o documento, indicando-lhe o nome, o cargo e o exercício no juízo, nas seguintes hipóteses:\nI - na expedição de ==alvarás de soltura, mandados ou contramandados de prisão, requisições de preso== e demais atos para os quais a lei exige certificação de autenticidade;\nII - quando houver ==dúvida sobre a autenticidade== da firma.", "2018"],
      ["§ 2º", "Nos ofícios de justiça contemplados com sistema informatizado oficial, que permita a utilização da ferramenta consistente na ==assinatura por certificação digital, dispensa-se a certificação== de autenticidade da assinatura do juiz."]
    ]),
    A("85", "Quem assina: escrivão x juiz", [
      ["caput", "Os ==mandados, as cartas postais, os ofícios gerais de comunicação==, expedidos em cumprimento de ato judicial, em não havendo determinação do juiz em sentido contrário, serão ==assinados pelos escrivães, declarando que o fazem por ordem do juiz==.", "2018/23"],
      ["§ 1º", "A ==subscrição do juiz é obrigatória== quando:\nI - a lei ou estas Normas de Serviço expressamente o exigirem (por exemplo, ==busca e apreensão cautelar, prisão, contramandado de prisão e alvará de soltura, alvarás em geral, levantamento de depósito judicial, ordem de arrombamento== explícita ou implícita etc);\nII - houver determinação de ==desconto de pensão alimentícia==;\nIII - os documentos ou papéis forem ==dirigidos a autoridades== (por exemplo, membros do Poder Judiciário, do Ministério Público e do Poder Legislativo; chefe do Poder Executivo; Delegados de Polícia; Comandantes da Polícia Militar e das Forças Armadas).", "2023/24"],
      ["§ 2º", "A emissão de ==cartas postais==, considerada inclusive a expedição por meio eletrônico, ==independerão da assinatura do escrivão ou escreventes==, desde que do documento conste o nome e o cargo do funcionário emitente, inexista determinação do juiz em sentido contrário, a hipótese não se enquadre nas disposições contidas no § 1º deste artigo […].", "2024"]
    ], "Regra: o ESCRIVÃO assina 'por ordem do juiz'. Exceções em que o JUIZ assina: prisão/soltura, alvarás, busca e apreensão, arrombamento, desconto de pensão e tudo dirigido a AUTORIDADE.")
    ]
  },

  { titulo: "Autuação, juntada e movimentação dos autos",
    sub: "Capítulo III, Seção VIII – arts. 87 a 99",
    arts: [
    A("87 e 88", "Autuação e tarjas", [
      ["caput", "Art. 87. Ao receber a petição inicial ou a denúncia, o ofício de justiça providenciará, em ==24 (vinte e quatro) horas, a autuação==, nela afixando a etiqueta que, gerada pelo sistema informatizado e oriunda do distribuidor, atribui número ao processo e traz outros dados relevantes (juízo, natureza do feito, nomes das partes, data etc.).\nParágrafo único. É ==dispensada a lavratura de certidão==, no interior dos autos, da autuação e do registro do processo.", "2015"],
      ["Art. 88", "O ofício de justiça afixará nas autuações ==tarjas coloridas, na posição horizontal==, para assinalar situações especiais descritas nestas Normas de Serviço.", "2018"]
    ]),
    A("89 e 90", "Volumes e numeração", [
      ["caput", "Art. 89. Os autos de processos ==não excederão de 200 (duzentas) folhas em cada volume==, salvo determinação judicial expressa em contrário ou para manter peça processual com seus documentos anexos, podendo, nestes casos, ser encerrado com mais ou menos folhas.", "2007/10/11/13/15"],
      ["§ 1º", "O encerramento e a abertura dos novos volumes serão certificados em folhas regularmente numeradas, prosseguindo-se a numeração ==sem solução de continuidade== no volume subsequente."],
      ["§ 2º", "A numeração ordinal indicativa de novos volumes será destacada nas respectivas autuações e anotada na autuação do primeiro volume."],
      ["Art. 90", "Nos feitos antecedidos por procedimentos preparatórios, a peça inaugural (petição inicial de ação civil pública, representação […], denúncia em ação penal pública etc.) terá numeração própria, apondo-se o número da folha, ==seguido da letra \"i\" (1-i; 2-i; 3-i...)==, de tal forma que a numeração dos mencionados procedimentos preparatórios (inquéritos civis, […] inquéritos policiais etc.) seja sempre aproveitada integralmente."]
    ], "🔥 200 folhas por volume — um dos dispositivos mais cobrados. Exceções: ordem do juiz ou para não separar peça dos seus anexos."),
    A("91", "Numeração das folhas", [
      ["caput", "Os ==escrivães judiciais ou, sob sua supervisão, os escreventes== zelarão pela correta numeração das folhas dos autos.", "2018"],
      ["§ 1º", "Em caso de erro na numeração, certificar-se-á a ocorrência, sendo ==vedada a renumeração=="],
      ["§ 2º", "Na hipótese de ==numeração repetida==, acrescentar-se-á apenas ==uma letra do alfabeto==, em sequência (188-a, 188-b, 188-c etc.), certificando-se.", "2018"]
    ]),
    A("92", "Petições só pelo protocolo", [
      ["caput", "É ==vedado aos ofícios de justiça receber e juntar petições que não tenham sido encaminhadas pelo setor de protocolo==, salvo:\nI – quanto às petições de requerimento de ==juntada de procuração ou de substabelecimento== apresentadas pelo interessado diretamente ao ofício de justiça, caso em que o termo de juntada mencionará esta circunstância;\nII – quando houver, em cada caso concreto, ==expressa decisão fundamentada do juiz== do feito dispensando o protocolo no setor próprio.", "2012/17/18/23"]
    ], "Só 2 exceções ao protocolo: procuração/substabelecimento OU decisão fundamentada do juiz no caso concreto."),
    A("93", "Termo de juntada", [
      ["caput", "Por ocasião da juntada de petições e documentos (ofícios recebidos, laudos, mandados, precatórias etc.), lavrar-se-á o respectivo ==termo de juntada==.", "2010"],
      ["§ 1º", "Para a juntada, ==na mesma oportunidade, de duas ou mais petições== ou documentos, será confeccionado ==um único termo de juntada com a relação das peças==.", "2015"],
      ["§ 2º", "É ==vedado o lançamento do termo de juntada na própria petição== o documento a serem encartados aos autos.", "2012/17"],
      ["§ 3º", "Recebidas petições via ==fac-símile ou por correio eletrônico== (e-mail) diretamente no ofício de justiça ou na vara, será ==imediatamente lançado número de protocolo no corpo do documento==, para oportuno controle dos prazos previstos no caput e parágrafo único do art. 2º da Lei Federal nº 9.800, de 26.05.1999.", "2010"],
      ["§ 4º", "Recebida petição inicial ou intermediária acompanhada de ==objetos de inviável entranhamento== aos autos do processo, o escrivão deverá ==conferir, arrolar e quantificá-los, lavrando certidão==, sempre que possível na presença do interessado, mantendo-os ==sob sua guarda e responsabilidade até encerramento da demanda==.", "2012/14/17"]
    ]),
    A("94 a 96", "Certificação dos atos, verso e cotas", [
      ["caput", "Art. 94. ==Todos os atos e termos do processo serão certificados nos autos e anotados no sistema== informatizado oficial.", "2014/18"],
      ["Parágrafo único", "==Dispensa-se a certificação== e anotação de que trata o caput com relação à emissão de documento que passe a fazer ==imediatamente parte integrante dos autos (ofícios expedidos, mandados, etc.)==, por original ou por cópia, rubricado pelo emitente. A data constante do documento deverá corresponder à de sua efetiva emissão.", "2018"],
      ["Art. 95", "Ressalvado o disposto no art. 140, é ==vedado o lançamento de termos no verso== de petições, documentos, guias etc., devendo ser usada, quando necessária, outra folha, com inutilização dos espaços em branco."],
      ["Art. 96", "São ==vedados o lançamento de cotas marginais ou interlineares== nos autos, a prática de ==sublinhar palavras== à tinta ou a lápis, ou o emprego de ==expressões injuriosas== nos escritos apresentados no processo, incumbindo ao serventuário, ao constatar a irregularidade, ==comunicá-la imediatamente ao juiz==.", "2018"]
    ]),
    A("97", "Prazos do cartório: conclusão e execução", [
      ["caput", "Deverá ser feita ==conclusão dos autos no prazo de 1 (um) dia== e ==executados os atos processuais no prazo de 5 (cinco) dias==.", "2007/10/12/15/21"],
      ["§ 1º", "Os juízes atenderão, preferencialmente, à ==ordem cronológica de conclusão== para proferir sentença ou acórdão."],
      ["§ 2º", "O escrivão atenderá, preferencialmente, a ==ordem cronológica de recebimento== para publicação e efetivação dos pronunciamentos judiciais."]
    ], "Conclusão: 1 dia. Execução dos atos: 5 dias. (Mesmos prazos do art. 228 do CPC.)"),
    A("98", "Termos de movimentação", [
      ["caput", "Constarão dos termos de movimentação dos processos a ==data do efetivo encaminhamento== dos autos e, sempre que possível, os nomes, por extenso, dos juízes, representantes do Ministério Público, advogados ou daqueles a quem se refiram."],
      ["§ 1º", "São ==vedados, sob qualquer pretexto, termos de conclusão ou de vista sem data== ou, ainda, a ==permanência dos autos em cartório depois de assinados== os respectivos termos."],
      ["§ 3º", "Todas as conclusões ao juiz serão anotadas no sistema informatizado, acrescendo-se a carga, em meio físico ou eletrônico, ==somente quanto aos autos conclusos que não receberem despacho ou não forem sentenciados até o final do expediente do dia==.", "2015"],
      ["§ 4º", "Se o ==juiz se recusar a assinar==, consignar-se-á essa ocorrência no assentamento da carga.", "2010/11"],
      ["§ 5º", "A conclusão dos autos ao juiz será efetuada ==diariamente, sem limitação de número==.", "2015"]
    ]),
    A("99", "Processo parado: 30 dias", [
      ["caput", "Nenhum processo permanecerá paralisado em cartório, além dos prazos legais ou fixados, ou ficará ==sem andamento por mais de 30 (trinta) dias==, no aguardo de diligências (informações, respostas a ofícios ou requisições, providências das partes etc.).", "2007/10/11"],
      ["Parágrafo único", "Decorrido o prazo de 30 (trinta) dias, o ofício de justiça ==reiterará a diligência uma única vez== e, em caso de não atendimento, ==será aberta conclusão ao juiz==, para as providências cabíveis.", "2007"]
    ], "30 dias parado → reitera UMA vez → se não atendido, conclusão ao juiz.")
    ]
  },

  { titulo: "Certidões",
    sub: "Capítulo III, Seção X – arts. 104 e 104-A",
    arts: [
    A("104", "Expedição de certidões", [
      ["caput", "A expedição de certidões em breve relatório ou de inteiro teor compete ==exclusivamente aos ofícios de justiça==."],
      ["§ 1º", "Sempre que possível, as certidões serão expedidas ==com base nos assentamentos constantes do sistema== informatizado, cabendo ao escrivão dar a sua fé pública do que nele constar ou não, admitida, de qualquer forma, a consulta aos autos de processos em andamento ou findos, livros ou papéis a seu cargo […].", "2024"],
      ["§ 2º", "As certidões serão expedidas no prazo de ==5 (cinco) dias==, contados da data do recebimento do respectivo pedido pelo ofício de justiça, fornecido ao interessado protocolo de requerimento.", "2006/07/10/11/12/13/24"],
      ["§ 3º", "Serão atendidos em ==5 (cinco) dias úteis== os pedidos de ==certidões de objeto e pé formulados pelo correio eletrônico (e-mail) institucional de um ofício de justiça para outro==. A certidão será elaborada e encaminhada pelo ofício de Justiça diretamente à unidade solicitante.", "2012/13/24"],
      ["§ 4º", "Se houver necessidade de requisição de autos do Arquivo Geral, os prazos deste artigo contar-se-ão ==do recebimento do feito pelo ofício== de justiça."],
      ["§ 5º", "A expedição de certidão de processos que correm em ==segredo de justiça dependerá de despacho do juiz== competente, ==exceto se requerida por parte ou procurador regularmente habilitado== nos autos.", "2024"]
    ], "🔥 Certidão: 5 dias (o dispositivo mais cobrado das Normas). Entre ofícios, por e-mail: 5 dias ÚTEIS. Para protesto (art. 104-A): 3 dias."),
    A("104-A", "Certidão para protesto de decisão judicial", [
      ["caput", "A ==requerimento escrito do credor==, tratando-se de ==decisão judicial, transitada em julgado==, que reconheça a existência de obrigação de ==pagar quantia certa ou alimentos==, expedir-se-á certidão de teor da decisão para fins de ==protesto extrajudicial== […]."],
      ["§ 1º", "As certidões serão expedidas no prazo de ==três (03) dias==, contados da data do recebimento do respectivo pedido pelo ofício de justiça."],
      ["§ 3º e § 4º", "§ 3º Em todos os casos, a certidão será levada a protesto ==sob a responsabilidade do credor==.\n§ 4º A requerimento do executado, o protesto será ==cancelado por determinação do juiz==, mediante ofício a ser expedido ao cartório, no prazo de ==3 (três) dias==, contado da data de protocolo do requerimento, desde que comprovada a ==satisfação integral== da obrigação."]
    ])
    ]
  },

  { titulo: "Comunicações eletrônicas, precatórias e intimações",
    sub: "Capítulo III, Seções XII a XV – arts. 111 a 142 (seleção)",
    arts: [
    A("112 a 115", "Comunicações eletrônicas entre ofícios", [
      ["caput", "Art. 112. Ressalvada a utilização dos meios convencionais no caso de indisponibilidade do sistema […], as comunicações oficiais que transitem entre os ofícios de justiça serão ==por meio eletrônico== […].\nArt. 113. Serão transmitidas eletronicamente: I - informações que devam ser prestadas à segunda instância […]; II - ofícios; III - comunicações; IV - solicitações; V - pedidos e encaminhamento de certidões de objeto e pé, certidões criminais e certidões de distribuição; VI - ==cartas precatórias, nos casos de urgência==.\nArt. 114. A transmissão eletrônica de informações e documentos será realizada por ==dirigente, escrivão judicial, chefe de seção e escrevente técnico judiciário==."],
      ["Art. 115", "O remetente da comunicação eletrônica deverá:\nI - utilizar ==seu correio eletrônico (e-mail) institucional, e não o da unidade== em que lotado, para enviar a mensagem;\nII - preencher o campo \"para\" com o endereço eletrônico da unidade destinatária e o campo ==\"assunto\" com o número do processo== e a especificação de uma hipótese do art. 113;\n[…]\nV - anexar à mensagem os documentos necessários, ==no padrão PDF e sem restrição de impressão ou salvamento==;\nVI - selecionar as opções de ==confirmação de entrega e de confirmação de leitura==;\nVII - ==assinar a mensagem com seu certificado digital==;\n[…]"]
    ], "O servidor envia pelo e-mail institucional DELE (não o da vara), com nº do processo no assunto, anexo em PDF e confirmação de leitura."),
    A("116 a 118", "Recebimento e presunção de leitura", [
      ["caput", "Art. 116. O ofício de justiça que receber a mensagem deverá:\nI - expedir eletronicamente as ==confirmações de entrega e de leitura==, que ==valerão como protocolo==;\n[…]\nArt. 118. Na ausência da expedição de confirmação de entrega e leitura pelo destinatário da mensagem, ==presumir-se-ão recebidas e lidas as mensagens no primeiro dia útil subsequente ao do envio==.\nParágrafo único. Tratando-se de medidas urgentes, se frustrada a entrega, ou se não confirmados o recebimento e a leitura até o dia seguinte à transmissão, o remetente entrará em ==contato telefônico== com o destinatário e, se o caso, reenviará a mensagem, de tudo lavrando-se certidão nos autos."]
    ]),
    A("121-A", "Infojud", [
      ["caput", "A solicitação e o recebimento de informações da ==Receita Federal== do Brasil relacionadas a endereço ou a situação econômico-financeira da parte em processo judicial serão realizadas pelo ==sistema Infojud==, diretamente pelos Magistrados ou servidores indicados, sendo ==obrigatório o uso do Certificado Digital - ICP Brasil, Padrão A-3==.", "2023"]
    ]),
    A("122 a 130", "Cartas precatórias (destaques)", [
      ["caput", "Art. 122. A carta precatória será confeccionada em ==03 (três) vias==, servindo, uma delas, de contrafé.\n[…]\n§ 3º Se a ordem judicial ==puder ser cumprida remotamente, o ato não será deprecado==, salvo nas situações abaixo e desde que estejam devidamente fundamentadas […]: a. Não disponibilização de data para a realização de audiência em Estação Passiva […], em ==30 dias para processos em que há réu preso ou menor internado, ou 90 dias para os demais casos== […].\nArt. 123. Constatado que o ato pode ser cumprido em endereço de jurisdição diversa […], deverá o juízo deprecado ==encaminhá-la ao juízo competente, comunicando== tal fato ao juízo deprecante.\nArt. 124. O juízo deprecado ==devolverá a carta precatória, independentemente de cumprimento, quando não devidamente instruída== e não houver regularização no prazo determinado.\nArt. 125. As cartas precatórias ==não serão autuadas== […].\nArt. 126. As cartas precatórias, quando possível, ==servirão como mandado==.\n[…]\nArt. 129. Ao retornar cumprida a precatória, o escrivão judicial juntará, aos autos principais, ==apenas as peças essenciais== […]."]
    ], "Precatória tem caráter itinerante: endereço em outra jurisdição → o deprecado REMETE ao juízo certo e avisa o deprecante (não devolve)."),
    A("132 a 135", "Intimações", [
      ["caput", "Art. 132. A intimação dos atos e termos do processo ou de expediente administrativo far-se-á, sempre que possível, ==por meio eletrônico e mediante publicação no Diário da Justiça Eletrônico==.\nParágrafo único. É ==vedado ao servidor== dos ofícios de justiça ==prestar informações por telefone== aos advogados, aos membros do Ministério Público, às partes e ao público em geral acerca dos atos e termos do processo.\nArt. 133. Os despachos, decisões interlocutórias e sentenças devem ser encaminhados à publicação no Diário da Justiça Eletrônico, dentro do prazo máximo de ==3 (três) dias==, a contar da devolução dos autos em cartório.\n[…]\nArt. 135. Nas intimações pela imprensa: I - quando qualquer das partes estiver representada nos autos por mais de 1 (um) advogado, o ofício de justiça fará constar o nome de qualquer subscritor […], a não ser que a parte indique outro ou, ==no máximo, 2 (dois) nomes==, ou indique o nome da sociedade de advogados […]; II - as ==decisões interlocutórias e sentenças serão publicadas somente na sua parte dispositiva== […]."]
    ], "Servidor NÃO dá informação processual por telefone. Publicação no DJE: até 3 dias da devolução dos autos."),
    A("136 a 138", "Nulidade, correção e segredo na publicação", [
      ["caput", "Art. 136. A publicação omissa em relação aos requisitos constantes dos arts. 134 e 135 e ==que cause efetivo prejuízo== a qualquer das partes será considerada nula.\nArt. 137. Quando ocorrer erro ou omissão de elemento indispensável na publicação, ==independentemente de despacho ou de reclamação== da parte, proceder-se-á imediatamente à retificação e nova publicação […].\nArt. 138. Da publicação no Diário da Justiça Eletrônico a respeito de processos sujeitos ao segredo de justiça constarão ==as iniciais das partes==."]
    ])
    ]
  },

  { titulo: "Audiências",
    sub: "Capítulo III, Seção XVI – arts. 143 a 156-A (seleção)",
    arts: [
    A("143 a 148", "Disposições gerais das audiências", [
      ["caput", "Art. 143. A ==designação de audiências é atribuição exclusiva e indelegável do juiz==, salvo nos juizados especiais.\nArt. 144. Havendo adiamento, ou nova designação para continuação, a nova data será marcada ==no próprio termo==, com ciência imediata aos comparecentes.\nArt. 145. Os termos de audiência serão: I - lavrados ==sob ditado do juiz==; II - ==rubricados em todas as suas folhas pelo juiz==; III - subscritos pelo juiz, advogados, órgão do Ministério Público e o escrevente […]; IV - juntados aos autos, em sua versão original.\n[…]\nArt. 148. O servidor encarregado dos registros e audiências examinará, ==10 (dez) dias antes== das datas designadas para audiências, os respectivos processos, para verificar se todas as providências de intimação ou requisição de partes e testemunhas foram tomadas […]."]
    ], "Escrevente confere a pauta 10 dias antes da audiência."),
    A("150 a 154", "Gravação de audiências", [
      ["caput", "Art. 150. As audiências serão gravadas diretamente no sistema informatizado oficial e armazenadas em ==ambiente de nuvem== […].\nArt. 152. Os depoimentos registrados em meio audiovisual ==não serão objeto de transcrição==.\nParágrafo único. A transcrição […] somente será feita pelo respectivo ofício se houver interposição de recurso e for impossível o envio da documentação eletrônica.\nArt. 153. Depois do trânsito em julgado, o registro de audiência permanecerá armazenado […] até o decurso do ==prazo para o ajuizamento de ação rescisória== no processo de natureza civil e ==após a extinção da pena== no processo penal."]
    ]),
    A("156-A", "Estações Passivas", [
      ["caput", "É ==vedada a expedição de carta precatória para a realização de oitivas== de forma presencial ou remota, ==em outras Comarcas do Estado de São Paulo==, observadas as exceções do § 3º do artigo 122 das NSCGJ.\n§ 1º O ==domicílio da pessoa a ser ouvida determina a Estação Passiva== a receber o agendamento […].\n§ 2º Determinada a oitiva remota, a Unidade Judicial agendará, diretamente na agenda eletrônica da respectiva Estação Passiva, a data e o horário para sua realização."]
    ], "Dentro de SP, oitiva em outra comarca não vai por precatória: agenda-se na Estação Passiva do domicílio do depoente.")
    ]
  },

  { titulo: "Consulta e carga dos autos",
    sub: "Capítulo III, Seção XVII – arts. 157 a 169",
    arts: [
    A("157", "Acesso aos autos no balcão", [
      ["caput", "O acesso aos autos judiciais e administrativos de processos em andamento ou findos, ==mesmo sem procuração==, quando ==não estejam sujeitos a segredo de justiça==, é assegurado aos ==advogados, estagiários de Direito e ao público em geral==, por meio do exame em balcão do ofício de justiça ou seção administrativa, podendo ser tomados apontamentos, solicitadas cópias reprográficas, bem como utilizado ==escâner portátil ou máquina fotográfica==, ==vedado, nestas hipóteses, o desencarte das peças== processuais para reprodução.", "2012/13/14/18/23"],
      ["Parágrafo único", "Os escrivães judiciais e os chefes de seção judiciária manterão, pessoalmente ou mediante servidor designado, ==rigorosa vigilância sobre os autos== dos processos, sobretudo quando do seu exame, por qualquer pessoa, no balcão do ofício de justiça ou seção administrativa.", "2014"]
    ], "Processo público: QUALQUER pessoa pode consultar no balcão e fotografar, mas não pode desencartar peças."),
    A("158 e 159", "Carga para cópia por advogado sem procuração", [
      ["caput", "Art. 158. Para garantia do direito de acesso aos autos que não corram em segredo de justiça, poderão os ==advogados ou estagiários de Direito, regularmente inscritos na OAB, que não tenham sido constituídos procuradores== de quaisquer das partes, retirar os autos para cópia, ==pelo período de 1 (uma) hora==, mediante controle de movimentação física, devendo o serventuário ==consultar ao sítio da Ordem dos Advogados do Brasil== da Internet, à vista da Carteira da OAB […], com impressão dos dados obtidos […].", "2013/14/23"],
      ["Parágrafo único", "A carga rápida de que trata este artigo também será concedida à ==pessoa credenciada pelo advogado== ou sociedade de advogados, não sendo dispensada a consulta ao sítio da OAB […]. O preposto deverá apresentar, além da autorização prevista no § 7º do artigo 272 do CPC, o respectivo documento de identidade."],
      ["Art. 159", "Nos ==casos complexos ou com pluralidade de interesses==, a fim de que não seja prejudicado nem o andamento do feito e nem o acesso aos autos, fica autorizada a ==retirada de cópias de todo o feito==, que ficarão à disposição para consulta dos interessados.", "2014"]
    ]),
    A("160", "Processos em segredo de justiça", [
      ["caput", "Na hipótese de os processos correrem em segredo de justiça, o seu exame, em cartório, será ==restrito às partes e a seus procuradores devidamente constituídos==.", "2006/12/13"],
      ["§ 1º", "As ==entidades que reconhecidamente prestam serviços de assistência judiciária== poderão, por intermédio de advogado com procuração nos autos, autorizar a consulta de processos que tramitam em segredo de justiça em cartório pelos ==acadêmicos de Direito não inscritos na OAB==. Referida autorização deverá conter o nome do acadêmico, o número de seu RG e o número e/ou nome das partes do processo a que se refere a autorização, que será juntada posteriormente aos autos.", "2011/13/14"],
      ["§ 2º", "É ==vedado o acesso== a autos de processos que correm em segredo de justiça ==por estagiários não inscritos ou com inscrição vencida na OAB==.", "2011"]
    ], "Segredo: só partes e procuradores. Exceção: acadêmico de entidade de assistência judiciária, autorizado por advogado com procuração."),
    A("161", "Quem pode fazer carga", [
      ["caput", "A ==carga de autos== judiciais e administrativos ==em andamento== no cartório é reservada unicamente a ==advogados ou estagiários de Direito regularmente inscritos na OAB, constituídos procuradores== de alguma das partes, ressalvado, nos ==processos findos e que não estejam sujeitos a segredo de justiça, a carga por advogado mesmo sem procuração, pelo prazo de 10 (dez) dias==.", "2007/13/18"],
      ["Parágrafo único", "A carga de autos também poderá ser realizada por ==pessoa credenciada== a pedido do advogado ou da sociedade de advogados, pela Advocacia Pública, pela Defensoria Pública ou pelo Ministério Público, o que ==implicará intimação de qualquer decisão contida no processo retirado==, ainda que pendente de publicação."]
    ], "Sem procuração: em andamento → só carga rápida de 1 hora para cópia; processo FINDO e público → carga de 10 dias."),
    A("164", "Carga durante prazo", [
      ["caput", "==Não havendo fluência de prazo==, os autos somente serão retirados em carga ==mediante requerimento==.", "2012/18/23"],
      ["§ 1º", "Na fluência de prazo, os autos não sairão do ofício de justiça, salvo nas hipóteses expressamente previstas na legislação vigente […]."],
      ["§ 2º", "Na ==fluência de prazo comum==, só ==em conjunto ou mediante prévio ajuste por petição== nos autos os procuradores das partes ou seus prepostos retirarão os autos, ressalvada a obtenção de cópias para a qual cada procurador ou preposto poderá retirá-los pelo prazo de ==2 (duas) a 6 (seis) horas==, mediante carga, ==independentemente de ajuste==, observado o término do expediente forense.", "2007/11/12/23"]
    ], "Prazo comum: retirada conjunta ou com ajuste; para cópia, 2 a 6 horas sem ajuste (CPC art. 107, § 3º)."),
    A("165 e 166", "Carga rápida e documento do advogado", [
      ["caput", "Art. 165. A ==carga rápida== dos autos será concedida pelo escrivão ou o escrevente responsável pelo atendimento, pelo período de ==uma hora==, mediante controle de movimentação física dos autos […], respeitado o seguinte procedimento:\nI - os requerimentos serão recepcionados e atendidos, desde que formulados ==até 1 (uma) hora antes do término do expediente== forense;\nII - o formulário de controle de movimentação física será juntado aos autos no exato momento de sua devolução ao ofício de justiça, certificando-se o respectivo período de vista;\nIII - na hipótese dos autos não serem restituídos no período fixado, competirá ao escrivão judicial ==representar, no prazo de 24 (vinte e quatro) horas, ao Juiz Corregedor Permanente== […].", "2012"],
      ["Art. 166", "É ==vedada a retenção do documento de identificação do advogado ou do estagiário== de Direito no ofício de justiça, para a finalidade de controle de carga de autos, em qualquer modalidade ou circunstância.", "2018/23"]
    ]),
    A("167 e 168", "Não devolução dos autos", [
      ["caput", "Art. 167. O advogado deve restituir, no prazo legal, os autos que tiver retirado do ofício de justiça. Se ==intimado pessoalmente o advogado não devolver os autos no prazo de 3 (três) dias==, ==perderá o direito à vista fora de cartório e incorrerá em multa correspondente à metade do salário mínimo==.", "2012/18"],
      ["§ 1º", "Verificada a falta, o juiz ==comunicará o fato à seção local da OAB== para procedimento disciplinar e imposição das penalidades."],
      ["Art. 168", "O escrivão ou o chefe de seção deverá, ==mensalmente, até o décimo dia útil do mês subsequente==, verificar o cumprimento dos prazos de devolução dos autos retirados, relacionar, em duas vias, os autos em poder das partes além dos prazos legais […]."]
    ], "Intimado e não devolveu em 3 dias → perde a vista fora do cartório + multa de ½ salário mínimo + comunicação à OAB.")
    ]
  },

  { titulo: "Desentranhamento e arquivamento",
    sub: "Capítulo III, Seções XVIII e XIX – arts. 170 a 189 (seleção)",
    arts: [
    A("170 e 171", "Desentranhamento", [
      ["caput", "Art. 170. O desentranhamento de peças e de documentos, ==facultada a substituição por cópia simples==, poderá ser ==requerido pelo interessado ou determinado de ofício pelo juiz==.", "2006/10/11"],
      ["Art. 171", "==Não haverá substituição== das peças ou dos documentos desentranhados por cópia quando, a critério do juiz do processo, referirem-se a:\nI - ==manifestação intempestiva== do peticionário;\nII - documentação ==evidentemente estranha aos autos==;\nIII - documentos que ==não tenham servido de base== para fundamentação de qualquer decisão proferida nos autos ou para a manifestação da parte contrária."],
      ["Art. 171, § 1º", "Nestas hipóteses, será colocada ==uma folha em branco no lugar== das peças ou documentos desentranhados, anotando-se a folha dos autos em que lançada a certidão de desentranhamento, ==vedada a renumeração== das folhas do processo.", "2011"]
    ]),
    A("172 a 174", "Guarda e devolução do desentranhado", [
      ["caput", "Art. 172. Deferido ou determinado de ofício o desentranhamento, caberá ao ofício de justiça: I - desentranhar as peças, certificando-se; II - manter os documentos em local adequado, para sua posterior entrega; III - ==intimar o interessado a retirar a documentação no prazo de 5 (cinco) dias==, se outro não for assinalado pelo Juiz."],
      ["§ 2º", "As peças desentranhadas dos autos, enquanto não entregues ao interessado, serão ==guardadas em classificador próprio==, sendo ==vedado grampeá-las na contracapa== dos autos.", "2011"],
      ["§ 3º", "A devolução de peças desentranhadas efetuar-se-á ==mediante termo nos autos==, lançado imediatamente após a certidão de desentranhamento, constando o nome e documento de identificação de quem as recebeu em devolução, além do competente recibo.", "2011"],
      ["Art. 174", "Transitada em julgado a sentença, os ==objetos anexados== às manifestações processuais serão devolvidos às partes ou seus procuradores, mediante solicitação ou intimação para retirada ==em até 30 (trinta) dias, sob pena de destruição==.", "2014"]
    ]),
    A("176 a 179", "Arquivamento", [
      ["caput", "Art. 176. ==Nenhum processo será arquivado sem sentença definitiva ou decisão terminativa== […], salvo os casos legais de suspensão do processo por prazo indeterminado […].\nArt. 177. Após a publicação da decisão que determinou o arquivamento, os processos ==permanecerão no ofício de justiça por 30 (trinta) dias== […].\nArt. 179. É autorizado o ==arquivo provisório== de processos que se encontrem em fase de execução de título judicial ==há mais de 01 (um) ano e nos quais não tenham sido localizados bens== do executado […]. Os processos arquivados provisoriamente deverão ser ==excluídos das estatísticas mensais==."]
    ]),
    A("180 a 182", "Arquivo terceirizado e desarquivamento", [
      ["caput", "Art. 180. Fica ==vedada às partes e advogados a consulta ou retirada de processos nos depósitos do Arquivo Terceirizado==.", "2024"],
      ["Art. 181", "O interessado ==consultará o processo no ofício de justiça onde tramitou== o processo objeto do pedido de desarquivamento, promovendo a unidade judicial a requisição no sistema da empresa terceirizada (SGDAU), observando o ==prévio recolhimento da taxa de desarquivamento==, quando não se tratar de pedidos abrangidos pela gratuidade judiciária ou isenção.", "2024"],
      ["Art. 181, parágrafo único", "O interessado no desarquivamento será intimado, por qualquer meio idôneo de comunicação, da chegada dos autos ao cartório e do prazo de ==30 (trinta) dias para manifestação==, bem como de que, decorrido o prazo sem manifestação, ==os autos retornarão ao arquivo==.", "2024"],
      ["Art. 182, parágrafo único", "A ==extração de cópia reprográfica ou certidão de processos com segredo de justiça==, bem como o ==desentranhamento de documentos==, dependerão de ==despacho do juiz competente==.", "2024"]
    ]),
    A("188 e 189", "Taxa e requisição de desarquivamento", [
      ["caput", "Art. 188. Os requerimentos de desarquivamento de autos, ressalvadas as exceções legais, serão instruídos com o ==comprovante de recolhimento da respectiva taxa==.\nParágrafo único. Na ausência da guia de recolhimento, o advogado […] será intimado a recolher as respectivas custas, no prazo de ==05 (cinco) dias==, sob pena de não prosseguimento da solicitação.\nArt. 189. […] § 4º Não será permitida a ==reiteração de requisição antes de decorridos 10 (dez) dias úteis== contados da data de requisição no sistema da empresa terceirizada (SGDAU)."]
    ])
    ]
  },

  { titulo: "Processo eletrônico",
    sub: "Capítulo XI – arts. 1.189 a 1.301 (seleção)",
    arts: [
    A("1.189 a 1.191", "Conceito e acesso ao sistema", [
      ["caput", "Art. 1.189. Processo eletrônico é o processo judicial cujas peças, documentos e atos processuais constituem um ==conjunto de arquivos digitais==, que tramitam e são transmitidos, comunicados, armazenados e consultados por meio eletrônico, nos termos da ==Lei nº 11.419==, de 19 de dezembro de 2006.\nArt. 1.191. O acesso ao sistema de processamento eletrônico será feito:\nI - no sítio eletrônico do Tribunal de Justiça do Estado de São Paulo na internet, por qualquer pessoa credenciada, mediante uso de ==certificação digital (ICP-Brasil – Padrão A3)==;\nII - pelos ==entes conveniados==, por meio seguro da integração de sistemas;\nIII - nos ==sistemas internos==, por magistrados, servidores, funcionários e terceiros autorizados pelo Tribunal de Justiça do Estado de São Paulo.", "2023"],
      ["Parágrafo único", "O ==uso inadequado== do sistema de processamento eletrônico do Tribunal de Justiça do Estado de São Paulo que venha a causar prejuízo às partes ou à atividade jurisdicional importará ==bloqueio do cadastro do usuário==, sem prejuízo das demais cominações legais.", "2015"]
    ]),
    A("1.192 a 1.195", "Assinatura digital e documento original", [
      ["caput", "Art. 1.192. A autenticidade e integridade dos atos e peças processuais serão garantidas por sistema de segurança eletrônica, mediante uso de certificação digital (ICP-Brasil – Padrão A3)."],
      ["§ 1º", "Os documentos ==produzidos de forma eletrônica serão assinados digitalmente por seu autor==, como garantia da origem e de seu signatário.", "2023"],
      ["§ 3º e § 4º", "§ 3º ==Fazem a mesma prova que os originais as reproduções digitalizadas== de qualquer documento, público ou particular, quando juntados aos autos pelos órgãos da Justiça e seus auxiliares, pelo Ministério Público […], por advogados públicos ou privados, ressalvada a ==alegação motivada e fundamentada de adulteração== […].\n§ 4º Os originais dos documentos digitalizados […] deverão ser ==preservados pelo seu detentor até o final do prazo para interposição de ação rescisória== […]."],
      ["Art. 1.193", "É de ==exclusiva responsabilidade do titular de certificação digital o uso e sigilo da chave privada== da sua identidade digital, ==não sendo oponível, em nenhuma hipótese, alegação de seu uso indevido==.", "2018/23"],
      ["Art. 1.195", "Será ==considerada original a versão armazenada no servidor do Tribunal de Justiça== do Estado de São Paulo, enquanto o processo estiver em tramitação ou arquivado.", "2018"]
    ], "Certificado digital é como a senha (art. 49): é pessoal, e o titular responde por qualquer uso — não adianta alegar que outra pessoa usou."),
    A("1.197 e 1.198", "Formação do processo e tempestividade", [
      ["caput", "Art. 1.197. A ==correta formação do processo eletrônico constitui responsabilidade do advogado== ou procurador, que deverá carregar as peças essenciais e documentos na ordem que devam aparecer no processo: I – petição; II – procuração; III – documentos pessoais e/ou atos constitutivos; IV – documentos necessários à instrução da causa e; V – comprovante do recolhimento das despesas processuais, se o caso.\nArt. 1.198. Os atos processuais das partes consideram-se realizados no dia e na hora de seu ==recebimento no sistema== […].\n§ 1º A petição será considerada tempestiva quando recebida ==até as 24 (vinte e quatro) horas do último dia do prazo, considerada a hora oficial de Brasília==.\n§ 2º Considera-se prorrogado o prazo até as 24 horas do primeiro dia útil subsequente ao vencimento quando este ocorrer em dia sem expediente forense.\n§ 3º As petições recebidas em dias sem expediente forense serão consideradas protocoladas no primeiro dia útil seguinte."]
    ]),
    A("1.201 a 1.205", "Suspensão de prazos e indisponibilidade do sistema", [
      ["caput", "Art. 1.201. A ==suspensão dos prazos processuais não impedirá o encaminhamento de petições== e a movimentação de processos eletrônicos.\nArt. 1.202. Caracteriza indisponibilidade do sistema […] a falta de oferta ao público externo dos seguintes serviços: I - consulta aos autos digitais; II - transmissão eletrônica de peças processuais, inclusive da petição eletrônica; III – acesso a citações, intimações ou notificações eletrônicas.\nParágrafo único. As ==falhas de transmissão de dados entre as estações de trabalho do público externo== e a rede de comunicação pública, assim como a impossibilidade técnica que decorrerem de ==falhas nos equipamentos ou programas dos usuários, não caracterizarão indisponibilidade==.\n[…]\nArt. 1.205. Nos casos de indisponibilidade do sistema […]: I - ==prorroga-se, automaticamente, para o primeiro dia útil seguinte== à solução do problema, o termo final para a prática de ato processual sujeito a prazo que vencer no dia da ocorrência da indisponibilidade, desde que ela: a) seja ==superior a 60 (sessenta) minutos==, ininterruptos ou não, se ocorrida ==entre as 6h00 e 23h00==; b) ==ocorra entre as 23h e 24h==.\n[…]\n§ 1º As indisponibilidades ocorridas ==entre a 0h00 e às 6h00== dos dias de expediente forense e as ocorridas em ==feriados e finais de semana==, a qualquer hora, ==não produzirão o efeito== do inciso I deste artigo."]
    ], "Prorroga o prazo: queda > 60 min entre 6h e 23h, OU qualquer queda entre 23h e 24h. Não prorroga: madrugada (0h–6h), fim de semana/feriado e problema no computador do usuário."),
    A("1.205-A e 1.205-B", "Indisponibilidade severa", [
      ["caput", "Art. 1.205-A. Na hipótese de \"indisponibilidade severa\" a indisponibilidade, lentidão ou intermitência ==superior a 3 (três) horas==, ininterruptas ou não, no período ==entre 9h00 e 19h00, em dias úteis== […].\nArt. 1.205-B. A indisponibilidade severa por ==dois ou mais dias consecutivos== implica, nos feitos digitais […], ==suspensão automática dos prazos processuais a partir do segundo dia== de indisponibilidade.\n[…]\n§ 3º A suspensão dos prazos processuais na forma deste artigo ==não prejudica a realização de audiências== ou outros atos processuais."]
    ]),
    A("1.220 a 1.222", "Petições intermediárias e protocolo", [
      ["caput", "Art. 1.220. As ==petições intermediárias serão apresentadas pelo peticionamento eletrônico== e encaminhadas diretamente ao ofício de justiça correspondente.", "2023/24"],
      ["Art. 1.220, parágrafo único", "Na hipótese de ==materialização do processo==, cuja tramitação era em meio eletrônico, ==passarão a ser admitidas petições em meio físico==. Retomada a tramitação no meio eletrônico, não mais serão admitidas petições em meio físico.", "2023/24"],
      ["Art. 1.221", "Ressalvado o disposto neste Capítulo, os ==Setores de Protocolo== do Tribunal de Justiça do Estado de São Paulo ==não poderão receber petições em papel dirigidas aos processos que tramitam eletronicamente==.", "2023"],
      ["Art. 1.221, § 1º", "Em caso de recebimento indevido, caberá ao ==Setor de Protocolo de origem cancelar o protocolo e intimar o peticionário pelo DJE== para retirada da petição. Se o Ofício de Justiça verificar o recebimento indevido ==antes do cadastramento, devolverá a petição ao protocolo== de origem. Se a verificação ocorrer ==após o cadastramento== da petição pelo Ofício de Justiça, ==caberá a este adotar as providências== necessárias para a devida regularização.", "2023/24"],
      ["Art. 1.221, § 2º", "Admitir-se-á, nos ==Foros Digitais, o protocolo integrado de petições em papel dirigidas a processos físicos== em tramitação nas demais Comarcas do Estado.", "2023"],
      ["Art. 1.222", "Em caso de ==indisponibilidade do serviço de peticionamento eletrônico== ou impossibilidade técnica, a petição intermediária em papel será recebida desde que observados os requisitos do § 4º do artigo 1.205 destas Normas de Serviço.", "2023/24"],
      ["Art. 1.222, § 1º", "==Deferida a juntada pelo juiz== do feito, o ofício de justiça protocolará a petição, ==dispensada a remessa para o Setor de Protocolo==, e caso verifique o funcionamento do sistema informatizado, procederá à digitalização das peças e o trâmite eletrônico regular do processo.", "2023"],
      ["Art. 1.222, § 3º", "Nos casos dos parágrafos anteriores, cientificar-se-á o requerente de que terá ==45 (quarenta e cinco) dias, a partir da digitalização, para retirar a petição==, sob pena de inutilização da peça e dos documentos pelo ofício de justiça."]
    ], "Papel em processo digital: regra NÃO. Exceções: processo materializado, ou sistema fora do ar + risco de perecimento de direito + juiz admitir. Papel retirado em 45 dias."),
    A("1.224 e 1.225", "Consulta e segredo de justiça no processo eletrônico", [
      ["caput", "Art. 1.224. É ==livre a consulta==, no sítio do Tribunal de Justiça do Estado de São Paulo, às ==movimentações processuais, inteiro teor das decisões, sentenças, votos, acórdãos e aos mandados de prisão registrados no BNMP==.", "2017/18/21"],
      ["§ 1º", "O ==advogado, o defensor público, as partes e o membro do Ministério Público, cadastrados e habilitados nos autos==, terão acesso a ==todo o conteúdo== do processo eletrônico.", "2018"],
      ["§ 2º", "Os advogados, defensores públicos, procuradores e membros do Ministério Público, ==não vinculados a processo, previamente identificados==, poderão acessar todos os atos e documentos processuais armazenados, ==salvo nos casos de processos em sigilo ou segredo de justiça==.", "2017/18/21/23"],
      ["Art. 1.225", "Os processos que tramitam no sistema de processamento eletrônico do Tribunal de Justiça do Estado de São Paulo, em ==segredo de justiça, só poderão ser consultados pelas partes e procuradores habilitados== a atuar no processo.\n§ 1° A indicação de que um processo está submetido a segredo de justiça deverá ser incluída no sistema […]: I - no ato do ajuizamento por indicação do advogado, procurador ou autoridade policial; II - no ato da transmissão, quando se tratar de recurso interposto em primeiro grau, pelo órgão judicial de origem; III – por determinação do juiz ou do relator; IV – automaticamente, por expressa previsão legal […].", "2018/21"],
      ["Art. 1.225, § 2º", "A indicação implica impossibilidade de consulta dos autos por quem não seja parte no processo […] e é ==presumida válida, até decisão judicial em sentido contrário==, de ofício ou a requerimento da parte.\n§ 3º A indicação proveniente do advogado ou procurador será submetida à ==imediata análise pelo juiz==.", "2017"]
    ], "Público em geral: movimentações e decisões (inteiro teor). Advogado/MP/DP sem vínculo e identificado: autos inteiros, exceto sigilo/segredo. Segredo: só partes e procuradores habilitados."),
    A("1.226 e 1.226-A", "Senhas de acesso à íntegra dos autos", [
      ["caput", "Art. 1.226. A consulta da íntegra de processos eletrônicos na internet observará as seguintes regras:\nI - os advogados, após cadastramento no Portal E-Saj […], poderão consultar a íntegra de processos públicos e a íntegra de processos em que decretado o segredo de justiça, desde que, no último caso, estejam vinculados por força de procuração nos autos;"],
      ["II", "às ==partes será fornecida senha== para acesso à íntegra de seu processo eletrônico ==juntamente com a citação ou quando solicitada==, sendo possível o requerimento e a retirada pelo advogado constituído, circunstância essa que deverá ser certificada nos autos;", "2021"],
      ["III", "Para consulta da íntegra dos autos digitais na internet será fornecida senha de acesso a ==terceiros legitimamente interessados para autos que tramitem em sigilo, peritos, assistentes e outros auxiliares da justiça== nomeados nos autos, de acordo com o tipo de participação no processo, ==mediante autorização do magistrado==;", "2018"],
      ["Art. 1.226-A", "O acesso à íntegra dos processos digitais que ==não tramitem sob segredo de justiça a terceiro interessado== será franqueado mediante uso de ==senha pessoal e intransferível==, disponibilizada para utilização pelo período de ==24 (vinte e quatro) horas após a sua emissão==.\n§ 1º O terceiro interessado encaminhará requerimento próprio contendo sua qualificação e a declaração de responsabilidade pessoal pelo conteúdo das informações acessadas […].\n§ 2º A Unidade Judicial confirmará a identidade do solicitante por meio de ==videoconferência==, sendo necessária a exibição do documento pessoal.", "2018/21"]
    ], "Terceiro em processo público: senha válida por 24 horas. Terceiro em processo sigiloso: só com autorização do juiz."),
    A("1.228, 1.237 e 1.238", "Modelos de expedientes", [
      ["caput", "Art. 1.228. Aplicam-se aos Ofícios de Justiça Digitais e ao processo eletrônico, ==subsidiariamente, e no que compatível==, os dispositivos previstos nos demais capítulos destas Normas de Serviço.", "2023"],
      ["Art. 1.237", "Na elaboração dos documentos, serão utilizados os ==modelos de expediente institucionais padronizados, autorizados e aprovados pela Corregedoria Geral da Justiça==.\nParágrafo único. Os modelos institucionais possuirão a respectiva movimentação vinculada, a fim de garantir estatísticas fidedignas.", "2023"],
      ["Art. 1.238", "A ==criação de modelos de grupo ou usuário== realizar-se-á a partir dos ==modelos institucionais ou da autoria intelectual do magistrado== e somente será permitida para as seguintes categorias: I - ajuizamentos; II - atos ordinatórios; III - autos; IV - cartas precatórias / rogatórias; V - certidões de cartório; VI - decisões; VII - despachos; VIII - editais; IX - expedientes do Distribuidor; X - formais; XI - mandados - outros; XII - ofícios; XIII - requerimentos; XIV - sentenças; XV - Setor Técnico - Assistente Social; XVI - Setor Técnico - Psicologia; XVII - termo; XVIII - termos de audiência.", "2017/23"],
      ["Art. 1.238, § 3º", "Sempre que cabível, a fim de possibilitar ==trabalho em lote e filtro nas filas== de trabalho pela serventia judicial, deverão ser utilizados ==modelos de grupo== […]: […] g) Marcação do teor do documento para fins de publicação e emissão de atos (==Ctrl + M==).", "2023"]
    ]),
    A("1.240 e 1.248-A", "Conclusão, vista e intimação por portal", [
      ["caput", "Art. 1.240. São ==dispensados os termos de conclusão e de vista nos autos digitais==. Parágrafo único. Será gerada a movimentação específica no momento do encaminhamento à fila de trabalho […].\nArt. 1.248-A. Nas intimações realizadas por meio de Portal Eletrônico: […] II - considerar-se-á realizada a intimação ==no dia em que o intimando efetivar a consulta eletrônica== ao teor da intimação […]; III - […] nos casos em que a consulta se dê em dia não útil, a intimação será considerada como realizada no primeiro dia útil seguinte; IV - a consulta […] deverá ser feita em até ==10 (dez) dias corridos== contados da data do envio da intimação, ==sob pena de considerar-se a intimação automaticamente realizada== na data do término desse prazo […]."]
    ], "Portal (MP, DP, Fazenda): intimado quando abre; se não abrir em 10 dias corridos, intimação automática ('período de graça')."),
    A("1.258 e 1.259", "Guarda de papéis digitalizados", [
      ["caput", "Art. 1.258. […] § 2º Depois de digitalizados e juntados aos autos digitais, serão mantidos no ofício de justiça, pelo prazo de ==45 (quarenta e cinco) dias==, findos os quais, salvo determinação do juiz do feito em sentido contrário, serão inutilizados e encaminhados à reciclagem […].\nArt. 1.259. Os documentos cuja digitalização em PDF seja tecnicamente inviável devido ao grande volume, por motivo de ilegibilidade […], em razão do meio em que originalmente produzidos (como mídias, mapas, plantas, radiografias e assemelhados) ou por que devam ser entregues no original serão ==apresentados ao ofício de justiça no prazo de 10 (dez) dias== contados do envio de petição eletrônica comunicando o fato, os quais serão devolvidos à parte após o trânsito em julgado ou quando determinado pelo juiz do feito […]."]
    ], "Número mágico do processo eletrônico: 45 DIAS para guardar/retirar papel já digitalizado.")
    ]
  }

  ]
});
})();
