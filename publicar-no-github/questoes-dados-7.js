// =============================================================
// QUESTÕES INÉDITAS – LOTE 7: Normas de Serviço da Corregedoria Geral (NSCGJ)
// Texto conferido no PDF. tj = artigo marcado no PDF como já cobrado no TJ-SP.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const N = "Normas da Corregedoria";
const A = n => "NSCGJ, " + n;

Q(N, "q7-nsc-1", A("art. 6º, § 1º"),
  "A fiscalização prevista e efetivada segundo as Normas de Serviço e as leis de organização judiciária denomina-se",
  ["correição extraordinária.", "correição ordinária.", "visita correcional.", "inspeção virtual.", "auditoria."],
  1, "ORDINÁRIA = a prevista nas normas. (TJ-SP 2017/23.)",
  "§ 1º A correição ordinária consiste na fiscalização prevista e efetivada segundo estas normas e leis de organização judiciária.");

Q(N, "q7-nsc-2", A("art. 6º, § 2º"),
  "A fiscalização excepcional, realizada a qualquer momento e sem prévio anúncio, podendo ser geral ou parcial, é a",
  ["correição ordinária.", "correição extraordinária.", "visita correcional.", "correição virtual.", "auditoria semanal."],
  1, "EXTRAORDINÁRIA: excepcional, sem aviso, geral ou parcial. (TJ-SP 2017/21/23/24.)",
  "§ 2º A correição extraordinária consiste em fiscalização excepcional, realizada a qualquer momento e sem prévio anúncio e poderá ser geral ou parcial, conforme as necessidades e conveniência do serviço correcional.");

Q(N, "q7-nsc-3", A("art. 6º, § 3º"),
  "A fiscalização direcionada a verificar o saneamento de irregularidades constatadas em correições é a",
  ["correição ordinária.", "correição extraordinária.", "visita correcional.", "sindicância.", "apuração preliminar."],
  2, "VISITA CORRECIONAL: verificação da regularidade, saneamento ou exame de aspecto específico. (TJ-SP 2017/23.)",
  "§ 3º A visita correcional consiste na fiscalização direcionada à verificação da regularidade de funcionamento da unidade, do saneamento de irregularidades constatadas em correições ou ao exame de algum aspecto da regularidade ou da continuidade dos serviços e atos praticados.");

Q(N, "q7-nsc-4", A("art. 6º, § 4º"),
  "As atas de correição ordinária e de visita correcional devem ser encaminhadas à Corregedoria Geral, respectivamente, em até",
  ["30 e 10 dias.", "60 e 15 dias.", "15 e 60 dias.", "90 e 30 dias.", "60 e 30 dias."],
  1, "Ordinária: 60 dias. Extraordinária ou visita: 15 dias. (TJ-SP 2023/24.)",
  "§ 4º As atas das correições e visitas serão encaminhadas à Corregedoria Geral da Justiça nos prazos que seguem: I - correição ordinária – até 60 (sessenta) dias após realizada; II - correição extraordinária ou visita correcional – até 15 (quinze) dias após realizada.");

Q(N, "q7-nsc-5", A("art. 6º, § 5º"),
  "Com vistas ao controle permanente das atividades, a Corregedoria Geral implementará, gradativamente, a",
  ["correição presencial semanal.", "correição virtual.", "auditoria externa.", "visita diária.", "correição por amostragem."],
  1, "CORREIÇÃO VIRTUAL. (TJ-SP 2017/23.)",
  "§ 5º A Corregedoria Geral da Justiça implementará, gradativamente, a correição virtual, com vistas ao controle permanente das atividades subordinadas à sua disciplina.");

Q(N, "q7-nsc-6", A("art. 7º"),
  "A designação do Corregedor Permanente poderá ser alterada, por interesse público ou conveniência da administração, pelo",
  ["Presidente do Tribunal, livremente.", "Corregedor Geral da Justiça, com aprovação do Conselho Superior da Magistratura.", "Juiz Diretor do Fórum.", "Órgão Especial.", "próprio juiz."],
  1, "Corregedor Geral + aprovação do CSM. Sem alteração no início do ano, valem as designações anteriores. (TJ-SP 2024.)",
  "§ 1º O Corregedor Geral da Justiça, com aprovação do Conselho Superior da Magistratura, poderá, por motivo de interesse público ou conveniência da administração, alterar a designação do Corregedor Permanente. §2º Se não houver alteração no início do ano judiciário, prevalecerão as designações do ano anterior.");

Q(N, "q7-nsc-7", A("art. 8º"),
  "O Juiz Corregedor Permanente efetuará correição ordinária em todas as serventias sob sua fiscalização",
  ["a cada seis meses, em junho e dezembro.", "uma vez por ano, de preferência no mês de dezembro.", "a cada dois anos.", "mensalmente.", "uma vez por ano, obrigatoriamente em janeiro."],
  1, "Anual, DE PREFERÊNCIA em DEZEMBRO. (TJ-SP 2021/23/24.)",
  "Art. 8º O Juiz Corregedor Permanente efetuará, uma vez por ano, de preferência no mês de dezembro, correição ordinária em todas as serventias, repartições e demais estabelecimentos sujeitos à sua fiscalização correcional, lavrando-se o correspondente termo no livro próprio.");

Q(N, "q7-nsc-8", A("art. 8º, § 1º"),
  "A correição ordinária será anunciada por edital afixado no átrio do fórum e publicado no DJE com pelo menos",
  ["5 dias de antecedência.", "10 dias de antecedência.", "15 dias de antecedência, comunicada também à OAB da subseção.", "30 dias de antecedência.", "48 horas de antecedência."],
  2, "15 DIAS + comunicação à OAB. (TJ-SP 2023.)",
  "§ 1º A correição ordinária será anunciada por edital, afixado no átrio do fórum e publicado no Diário da Justiça Eletrônico, com pelo menos quinze dias de antecedência, bem como comunicada à Ordem dos Advogados do Brasil da respectiva subseção.");

Q(N, "q7-nsc-9", A("art. 9º"),
  "Ao assumir a corregedoria permanente em caráter definitivo, o juiz fará visita correcional às unidades em até",
  ["10 dias.", "15 dias.", "30 dias.", "60 dias.", "90 dias."],
  2, "30 DIAS. A visita independe de edital. (TJ-SP 2021/24.)",
  "Art. 9º Em até 30 (trinta) dias depois de assumir a corregedoria permanente em caráter definitivo, o juiz fará visita correcional às unidades sob sua corregedoria (...). § 1º A visita correcional independe de edital ou qualquer outra providência (...).");

Q(N, "q7-nsc-10", A("art. 10"),
  "Nas diligências correcionais, o Juiz Corregedor Permanente será auxiliado",
  ["pelo oficial de justiça mais antigo.", "pelo escrivão, facultada a nomeação de escrivão \"ad hoc\" entre os demais servidores da unidade.", "por servidor da Corregedoria Geral, obrigatoriamente.", "pelo promotor de justiça.", "por um advogado indicado pela OAB."],
  1, "Escrivão, ou escrivão AD HOC da própria unidade. (TJ-SP 2024.)",
  "Art. 10. O escrivão auxiliará o Juiz Corregedor Permanente nas diligências correcionais, facultada a nomeação de escrivão ‘ad hoc’ entre os demais servidores da unidade.");

Q(N, "q7-nsc-11", A("art. 11"),
  "Durante os serviços correcionais, os funcionários da unidade",
  ["podem gozar férias normalmente.", "permanecerão à disposição do Corregedor Geral, dos Juízes Assessores ou do Juiz Corregedor Permanente.", "ficam dispensados do expediente.", "devem trabalhar remotamente.", "só atendem advogados."],
  1, "Todos à disposição, sem prejuízo de auxílio externo ou força policial. (TJ-SP 2024.)",
  "Art. 11. Durante os serviços correcionais, todos os funcionários da unidade permanecerão à disposição do Corregedor Geral da Justiça, dos Juízes Assessores da Corregedoria Geral ou do Juiz Corregedor Permanente, sem prejuízo de requisição de auxílio externo ou de requisição de força policial.");

Q(N, "q7-nsc-12", A("art. 13"),
  "Os estabelecimentos prisionais sujeitos à atividade correcional do juízo serão visitados",
  ["uma vez por ano.", "uma vez por semestre.", "uma vez por mês.", "uma vez por semana.", "somente quando houver denúncia."],
  2, "MENSALMENTE (art. 66, VII, da LEP). (TJ-SP 2021/24.)",
  "Art. 13. Os estabelecimentos prisionais e outros destinados ao recolhimento de pessoas, sujeitos à atividade correcional do juízo, serão visitados uma vez por mês (art. 66, inciso VII, da LEP).");

Q(N, "q7-nsc-13", A("art. 12, parágrafo único"),
  "No caso de registros controlados exclusivamente pela via eletrônica, na correição",
  ["os livros físicos devem ser impressos.", "os relatórios de pendências gerados pelo sistema serão vistados pelo juiz.", "não há fiscalização.", "o escrivão assina sozinho.", "a Corregedoria Geral faz a conferência."],
  1, "Relatórios de pendências do sistema são VISTADOS pelo juiz. (TJ-SP 2021.)",
  "Parágrafo único. No caso de registros controlados exclusivamente pela via eletrônica, os relatórios de pendências gerados pelo sistema informatizado serão vistados pelo juiz.");

Q(N, "q7-nsc-14", A("procedimentos disciplinares"),
  "Nas Normas da Corregedoria, quando a falta disciplinar puder determinar as penas de repreensão, suspensão ou multa, instaura-se",
  ["apuração preliminar.", "sindicância.", "processo administrativo.", "inquérito.", "correição extraordinária."],
  1, "Sindicância: penas leves. Processo administrativo: demissão/dispensa e cassação. Apuração preliminar: infração ou autoria indefinidas. (TJ-SP 2021/24.)",
  "I – Apuração preliminar: quando a infração não estiver suficientemente caracterizada ou definida a autoria (...); II – Sindicância: quando a falta disciplinar, por sua natureza, possa determinar as penas de repreensão, suspensão ou multa; III – Processo Administrativo: quando a falta disciplinar, por sua natureza, possa determinar as penas de demissão ou dispensa (...) e cassação de aposentadoria.");

Q(N, "q7-nsc-15", A("procedimentos disciplinares, § 1º"),
  "Os procedimentos disciplinares nas Normas da Corregedoria serão instaurados por",
  ["despacho em livro próprio.", "Portaria, dispensado o registro em livro, com descrição dos fatos e identificação do servidor, exceto nas apurações preliminares sem autoria definida.", "ofício ao Corregedor Geral.", "edital.", "termo de audiência."],
  1, "PORTARIA, sem registro em livro; identificação dispensada quando não há autoria definida. (TJ-SP 2024.)",
  "§ 1° Os procedimentos disciplinares previstos nos incisos I, II e III serão instaurados por Portaria, dispensado o registro em livro, com a descrição dos fatos e a identificação do servidor (nome completo, matrícula, cargo e posto de trabalho), exceto nas apurações preliminares em que não houver autoria definida.");

Q(N, "q7-nsc-16", A("art. 27"),
  "Os servidores da justiça darão atendimento prioritário, entre outros,",
  ["somente a advogados.", "às pessoas com deficiência, idosos, gestantes, lactantes e pessoas com crianças de colo.", "apenas a idosos acima de 80 anos.", "a servidores públicos.", "a quem chegar primeiro."],
  1, "Prioridade com lugar em filas, senhas e espaço no balcão. (TJ-SP 2015.)",
  "Art. 27. Os servidores da justiça darão atendimento prioritário às pessoas portadoras de deficiência, aos idosos, às gestantes, às lactantes e às pessoas acompanhadas por crianças de colo, mediante garantia de lugar privilegiado em filas, distribuição de senhas com numeração adequada ao atendimento preferencial, alocação de espaço para atendimento exclusivo no balcão (...).");

Q(N, "q7-nsc-17", A("art. 29, §§ 1º e 2º"),
  "Nas comarcas em que existir uma única vara e um único ofício de justiça, os serviços de distribuição e partidoria competem",
  ["ao ofício de distribuição da comarca vizinha.", "ao próprio ofício de justiça.", "ao juiz diretor do fórum.", "à Corregedoria Geral.", "ao cartório de registro civil."],
  1, "Vara única: o próprio ofício de justiça. Mais de uma vara: ofício ou seção de distribuição. (TJ-SP 2007/13.)",
  "§ 1º Nas comarcas com mais de uma vara, haverá um ofício ou seção de distribuição judicial (...). § 2º Nas comarcas em que existir uma única vara e um único ofício de justiça, a este competem as atribuições dos serviços de distribuição e partidoria.");

Q(N, "q7-nsc-18", A("art. 47, parágrafo único"),
  "Para divisão do trabalho entre escreventes, oficiais de justiça e juízes, o sistema informatizado atribuirá a cada processo distribuído",
  ["um novo número de protocolo.", "um número de controle interno da unidade, sem prejuízo do número do processo.", "uma cor de tarja.", "um código de barras do escrevente.", "o nome do juiz."],
  1, "Número de CONTROLE INTERNO, sem prejuízo do número do processo (série única). (TJ-SP 2017.)",
  "Parágrafo único. Para efeito de divisão do trabalho entre os escreventes técnicos judiciários, oficiais de justiça e juízes (...), o sistema informatizado atribuirá a cada processo distribuído um número de controle interno da unidade judicial, sem prejuízo do número do processo (número do protocolo que seguirá série única).");

Q(N, "q7-nsc-19", A("art. 48, § 1º"),
  "Um escrevente empresta sua senha do sistema a um estagiário para adiantar o serviço. Segundo as Normas,",
  ["a conduta é permitida se houver supervisão.", "é vedado ceder a senha ou permitir que outrem, funcionário ou não, a use.", "é permitido a estagiários.", "depende de autorização do escrivão.", "só é vedado fora do expediente."],
  1, "VEDADO ceder a senha a qualquer pessoa. (TJ-SP 2014/17/24.)",
  "§ 1º É vedado ao funcionário credenciado ceder a respectiva senha ou permitir que outrem, funcionário ou não, use-a para acessar indevidamente o sistema informatizado.");

Q(N, "q7-nsc-20", A("art. 51"),
  "Os escrivães judiciais do serviço de distribuição e dos ofícios de justiça realizarão auditoria no sistema",
  ["diariamente.", "semanalmente, conforme os níveis de criticidade, comunicando irregularidades à Corregedoria Geral.", "mensalmente.", "semestralmente.", "anualmente, na correição."],
  1, "Auditoria SEMANAL. (TJ-SP 2018/24.)",
  "Art. 51. Os escrivães judiciais do serviço de distribuição e dos ofícios de justiça realizarão auditoria semanal no sistema, de acordo com os níveis de criticidade definidos, comunicando à Corregedoria Geral da Justiça qualquer irregularidade.");

Q(N, "q7-nsc-21", A("art. 54, § 2º"),
  "Quando necessário retirar uma parte do cadastro do processo no sistema,",
  ["exclui-se a parte do sistema.", "não será admitida exclusão, procedendo-se à sua baixa.", "apaga-se o registro e certifica-se.", "renumera-se o cadastro.", "abre-se novo processo."],
  1, "Não se EXCLUI parte: faz-se a BAIXA. (TJ-SP 2018.)",
  "§ 2º Não será admitida exclusão de parte no processo, procedendo-se à sua baixa, quando necessário.");

Q(N, "q7-nsc-22", A("art. 55, § 3º"),
  "As vítimas e testemunhas de processo criminal terão suas qualificações lançadas no sistema, EXCETO quando",
  ["forem servidores públicos.", "relatarem coação ou grave ameaça e, após deferimento do juiz, pedirem para não haver identificação de seus dados.", "forem menores.", "residirem em outra comarca.", "o advogado pedir."],
  1, "Coação ou grave ameaça + deferimento judicial. (TJ-SP 2014/17/18/24.)",
  "§ 3º As vítimas identificadas na denúncia ou queixa, e também as testemunhas de processo criminal (...) terão suas qualificações lançadas no sistema informatizado oficial, exceto quando, ao darem conta de coação ou grave ameaça, após deferimento do juiz, pedirem para não haver identificação de seus dados (...).");

Q(N, "q7-nsc-23", A("art. 57"),
  "Nos ofícios de justiça, o registro e controle da movimentação dos feitos realizar-se-ão",
  ["em fichas de papel por nome de autor.", "exclusivamente pelo sistema informatizado oficial, vedados fichários em papel ou outros sistemas.", "em planilhas eletrônicas próprias.", "em livro de registro geral.", "por qualquer meio que o escrivão escolher."],
  1, "EXCLUSIVAMENTE no sistema oficial. (TJ-SP 2011/14/18/24.)",
  "Art. 57. Nos ofícios de justiça, o registro e controle da movimentação dos feitos realizar-se-ão exclusivamente pelo sistema informatizado oficial, vedadas a elaboração de fichário por nome de autor e a utilização de fichas individuais materializadas em papel ou constantes de outros sistemas informatizados.");

Q(N, "q7-nsc-24", A("art. 57, § 3º"),
  "A inutilização das fichas em nome do autor e das fichas individuais será realizada sob a responsabilidade",
  ["do escrivão judicial.", "do Juiz Corregedor Permanente.", "do Corregedor Geral.", "do Arquivo Geral.", "do diretor do fórum."],
  1, "Juiz CORREGEDOR PERMANENTE verifica pertinência, registro eletrônico e valor histórico. (TJ-SP 2013.)",
  "§ 3º O procedimento de inutilização das fichas em nome do autor e das fichas individuais será realizado no âmbito e sob a responsabilidade do Juiz Corregedor Permanente (...).");

Q(N, "q7-nsc-25", A("art. 58"),
  "No cadastro da carta precatória no sistema, deve constar",
  ["apenas a comarca de origem.", "a indicação completa do juízo deprecante, e não apenas a comarca, os nomes das partes, a natureza da ação e a diligência deprecada.", "somente o número do processo de origem.", "o nome do juiz deprecado.", "o valor da causa apenas."],
  1, "Juízo deprecante COMPLETO, não só a comarca. (TJ-SP 2017.)",
  "Art. 58. As cartas precatórias serão cadastradas no sistema informatizado seguindo as mesmas regras dos processos comuns, consignando-se, ainda, a indicação completa do juízo deprecante, e não apenas da comarca de origem, os nomes das partes, a natureza da ação e a diligência deprecada.");

Q(N, "q7-nsc-26", A("art. 61, § 2º"),
  "Segundo as Normas da Corregedoria, o segredo de justiça",
  ["só pode ser cadastrado pelo juiz.", "poderá ser gerado automaticamente pelo sistema, a depender da natureza da ação.", "não é registrado no sistema.", "é sempre manual.", "depende de pedido das partes."],
  1, "Pode ser AUTOMÁTICO conforme a natureza da ação. (TJ-SP 2024.)",
  "§ 2º O segredo de justiça poderá, ainda, ser gerado automaticamente pelo sistema informatizado, a depender da natureza da ação.");

Q(N, "q7-nsc-27", A("art. 62"),
  "Quando a mesma parte estiver vinculada a processos em outros ofícios de justiça, a retificação de seus dados feita em um ofício",
  ["aplica-se automaticamente a todos os processos.", "não será aplicada aos feitos de outro juízo.", "depende de autorização do Corregedor Geral.", "deve ser comunicada por ofício.", "é proibida."],
  1, "Retificação NÃO se estende a feitos de outro juízo. (TJ-SP 2017/24.)",
  "Art. 62. Quando a mesma parte estiver vinculada a processos que tramitam em outros ofícios de justiça, as eventuais retificações de seus dados não serão aplicadas aos feitos de outro juízo.");

Q(N, "q7-nsc-28", A("art. 67"),
  "O Livro Eletrônico de Visitas e Correições é formado a partir",
  ["de folhas avulsas encadernadas.", "do cadastro e distribuição do expediente administrativo digital, armazenando as atas.", "das sentenças.", "do livro de carga.", "das certidões."],
  1, "Expediente administrativo DIGITAL; atas assinadas pelo juiz, escrivão e servidores. (TJ-SP 2013.)",
  "Art. 67. O Livro Eletrônico de Visitas e Correições será formado a partir do cadastro e distribuição do expediente administrativo digital. Nele serão armazenadas as atas de visitas e correições (...).");

Q(N, "q7-nsc-29", A("art. 69"),
  "A carga e descarga de autos entre usuários internos do sistema serão feitas",
  ["em livro de carga físico.", "eletronicamente, controladas exclusivamente pelo sistema, com registro do envio, recebimento e devolução, data e usuário.", "por recibo em papel.", "verbalmente.", "por planilha do escrivão."],
  1, "Eletrônica e exclusivamente pelo sistema. (TJ-SP 2007.)",
  "Art. 69. A carga e descarga de autos entre os usuários internos do sistema informatizado oficial serão feitas eletronicamente e controladas exclusivamente por intermédio do sistema (...).");

Q(N, "q7-nsc-30", A("art. 74, § 2º"),
  "Livros de cargas de autos e mandados, revisados e sem utilidade, poderão ser inutilizados após",
  ["1 ano do último registro, sem autorização.", "2 anos do último registro, mediante prévia autorização do Juiz Corregedor Permanente.", "5 anos, por decisão do escrivão.", "10 anos.", "nunca."],
  1, "2 ANOS + autorização do Corregedor Permanente. (TJ-SP 2013.)",
  "§ 2º Após revisados e decorridos 2 (dois) anos do último registro efetuado, os livros de cargas de autos e mandados, desde que reputados sem utilidade para conservação em arquivo pelo escrivão judicial, poderão ser inutilizados, mediante prévia autorização do Juiz Corregedor Permanente.");

Q(N, "q7-nsc-31", A("art. 80, I"),
  "Na lavratura de atos e termos, o papel utilizado deverá ter",
  ["timbre colorido.", "fundo inteiramente branco ou ser reciclado, salvo disposição expressa.", "marca d'água.", "fundo amarelo.", "qualquer cor."],
  1, "Fundo BRANCO ou RECICLADO. (TJ-SP 2011.)",
  "I - o papel utilizado terá fundo inteiramente branco ou ser reciclado, salvo disposição expressa em contrário (...).");

Q(N, "q7-nsc-32", A("art. 81"),
  "Na escrituração, serão EVITADAS as seguintes práticas:",
  ["uso de caneta azul.", "entrelinhas, emendas, rasuras, anotações de \"sem efeito\" e anotações a lápis, mesmo provisórias.", "numeração das folhas.", "certificação de atos.", "assinatura legível."],
  1, "Evitam-se (art. 81); são VEDADOS borracha, corretivo e assinatura em branco (art. 82). (Muito cobrado.)",
  "Art. 81. Na escrituração serão evitadas as seguintes práticas: I - entrelinhas, erros de digitação, omissões, emendas, rasuras ou borrões; II - anotações de “sem efeito”; III - anotações a lápis nos livros e autos de processo, mesmo que a título provisório.");

Q(N, "q7-nsc-33", A("art. 81, § 2º"),
  "As anotações de \"sem efeito\", quando estritamente necessárias,",
  ["são proibidas.", "serão sempre datadas e autenticadas com a assinatura de quem as lançou.", "podem ser feitas a lápis.", "dispensam assinatura.", "dependem de despacho."],
  1, "Datadas e assinadas por quem lançou. (TJ-SP 2011.)",
  "§ 2º As anotações previstas no inciso II, quando estritamente necessárias, sempre serão datadas e autenticadas com a assinatura de quem as haja lançado nos autos.");

Q(N, "q7-nsc-34", A("art. 82"),
  "Na escrituração é VEDADA",
  ["a numeração com carimbo.", "a utilização de borracha, raspagem ou corretivo e a assinatura de atos ou termos em branco.", "a certificação por servidor.", "a juntada de documentos.", "a escrita com caneta preta."],
  1, "Vedados: borracha, raspagem, corretivo e meio químico; assinatura em branco. (TJ-SP várias vezes.)",
  "Art. 82. Na escrituração é vedada: I - a utilização de borracha ou raspagem por outro meio mecânico, bem como a uso de corretivo, detergente ou outro meio químico de correção; II - a assinatura de atos ou termos em branco, total ou parcialmente;");

Q(N, "q7-nsc-35", A("art. 84"),
  "Os instrumentos de ordens, precatórias, ofícios e demais atos processuais conterão, de forma legível,",
  ["apenas a rubrica do servidor.", "o nome completo e o cargo ou função da autoridade judiciária e dos servidores que os lavrem, confiram e subscrevam.", "o número da OAB do advogado.", "a matrícula do juiz.", "o carimbo do cartório apenas."],
  1, "Nome completo + cargo, para rápida identificação. (TJ-SP 2010/11/24.)",
  "Art. 84. Os instrumentos de ordens, requisições, precatórias, ofícios e autorizações judiciais, bem como dos demais atos e termos processuais (...), conterão, de forma legível, o nome completo, o cargo ou função da autoridade judiciária e dos servidores que os lavrem, confiram e subscrevam (...).");

Q(N, "q7-nsc-36", A("art. 84, § 1º"),
  "O escrivão certificará a autenticidade da firma do juiz, indicando nome, cargo e exercício no juízo, na expedição de",
  ["certidões de objeto e pé.", "alvarás de soltura, mandados ou contramandados de prisão e requisições de preso.", "ofícios comuns.", "cartas de citação postal.", "termos de juntada."],
  1, "Atos de prisão e soltura, entre outros. (TJ-SP 2018.)",
  "§ 1º O escrivão certificará a autenticidade da firma do juiz que subscreveu o documento (...): I - na expedição de alvarás de soltura, mandados ou contramandados de prisão, requisições de preso e demais atos para os quais a lei exige certificação de autenticidade;");

Q(N, "q7-nsc-37", A("art. 85"),
  "Os mandados, cartas postais e ofícios gerais de comunicação, expedidos em cumprimento de ato judicial, salvo determinação contrária do juiz, serão assinados",
  ["sempre pelo juiz.", "pelos escrivães, declarando que o fazem por ordem do juiz.", "pelo oficial de justiça.", "pelo diretor do fórum.", "pelo advogado."],
  1, "Escrivão assina \"por ordem do juiz\". (TJ-SP 2018/23.)",
  "Art. 85. Os mandados, as cartas postais, os ofícios gerais de comunicação, expedidos em cumprimento de ato judicial, em não havendo determinação do juiz em sentido contrário, serão assinados pelos escrivães, declarando que o fazem por ordem do juiz.");

Q(N, "q7-nsc-38", A("art. 85, § 1º"),
  "A subscrição do juiz é OBRIGATÓRIA, por exemplo, em",
  ["carta postal de citação.", "mandado de prisão, alvará de soltura e levantamento de depósito judicial.", "ofício de mera comunicação.", "certidão de objeto e pé.", "termo de juntada."],
  1, "Prisão, contramandado, alvarás, levantamento de depósito, busca e apreensão, arrombamento. (TJ-SP 2023/24.)",
  "§ 1º A subscrição do juiz é obrigatória quando: I - a lei ou estas Normas de Serviço expressamente o exigirem (por exemplo, busca e apreensão cautelar, prisão, contramandado de prisão e alvará de soltura, alvarás em geral, levantamento de depósito judicial, ordem de arrombamento explícita ou implícita etc);");

Q(N, "q7-nsc-39", A("art. 85, § 2º"),
  "A emissão de cartas postais, inclusive por meio eletrônico,",
  ["exige sempre a assinatura do juiz.", "independerá da assinatura do escrivão ou escreventes, desde que conste o nome e o cargo do emitente e não haja determinação contrária do juiz.", "exige assinatura de dois servidores.", "é vedada.", "depende de carimbo."],
  1, "Dispensa assinatura se constar nome e cargo do emitente. (TJ-SP 2024.)",
  "§ 2º A emissão de cartas postais, considerada inclusive a expedição por meio eletrônico, independerão da assinatura do escrivão ou escreventes, desde que do documento conste o nome e o cargo do funcionário emitente, inexista determinação do juiz em sentido contrário (...).");

Q(N, "q7-nsc-40", A("art. 87"),
  "Ao receber a petição inicial ou a denúncia, o ofício de justiça providenciará a autuação em",
  ["24 horas.", "48 horas.", "5 dias.", "1 dia útil após o despacho.", "10 dias."],
  0, "24 HORAS, com a etiqueta do distribuidor. (TJ-SP 2015.)",
  "Art. 87. Ao receber a petição inicial ou a denúncia, o ofício de justiça providenciará, em 24 (vinte e quatro) horas, a autuação, nela afixando a etiqueta que, gerada pelo sistema informatizado e oriunda do distribuidor, atribui número ao processo (...).");

Q(N, "q7-nsc-41", A("art. 88"),
  "Para assinalar situações especiais descritas nas Normas, o ofício de justiça afixará nas autuações",
  ["carimbos vermelhos.", "tarjas coloridas, na posição horizontal.", "etiquetas verticais.", "clipes coloridos.", "fitas adesivas."],
  1, "Tarjas coloridas HORIZONTAIS. (TJ-SP 2018.)",
  "Art. 88. O ofício de justiça afixará nas autuações tarjas coloridas, na posição horizontal, para assinalar situações especiais descritas nestas Normas de Serviço.");

Q(N, "q7-nsc-42", A("art. 89"),
  "Um volume de autos físicos chegou a 200 folhas, mas a próxima peça tem 30 folhas de documentos anexos. Segundo as Normas,",
  ["é obrigatório abrir novo volume antes da peça.", "o volume pode ser encerrado com mais folhas para manter a peça com seus documentos.", "a peça deve ser dividida.", "os anexos ficam em pasta separada.", "o limite é de 300 folhas."],
  1, "Limite de 200 folhas, salvo ordem judicial ou para manter peça com seus documentos. (Muito cobrado.)",
  "Art. 89. Os autos de processos não excederão de 200 (duzentas) folhas em cada volume, salvo determinação judicial expressa em contrário ou para manter peça processual com seus documentos anexos, podendo, nestes casos, ser encerrado com mais ou menos folhas.");

Q(N, "q7-nsc-43", A("art. 91"),
  "Constatado erro na numeração das folhas dos autos,",
  ["renumeram-se todas as folhas.", "certifica-se a ocorrência, vedada a renumeração; em numeração repetida, acrescenta-se letra (188-a, 188-b).", "risca-se o número errado.", "usa-se corretivo.", "desentranham-se as folhas."],
  1, "Certificar, NUNCA renumerar; repetição: letras em sequência. (TJ-SP 2018.)",
  "§ 1º Em caso de erro na numeração, certificar-se-á a ocorrência, sendo vedada a renumeração. § 2º Na hipótese de numeração repetida, acrescentar-se-á apenas uma letra do alfabeto, em sequência (188-a, 188-b, 188-c etc.), certificando-se.");

Q(N, "q7-nsc-44", A("art. 92"),
  "É vedado aos ofícios de justiça receber e juntar petições não encaminhadas pelo protocolo, salvo, por exemplo,",
  ["petições de qualquer advogado.", "petições de juntada de procuração ou substabelecimento apresentadas pelo interessado diretamente ao ofício.", "petições iniciais.", "recursos de apelação.", "contestações."],
  1, "Exceção típica: procuração e substabelecimento entregues diretamente. (TJ-SP 2012/17/18/23.)",
  "Art. 92. É vedado aos ofícios de justiça receber e juntar petições que não tenham sido encaminhadas pelo setor de protocolo, salvo: I – quanto às petições de requerimento de juntada de procuração ou de substabelecimento apresentadas pelo interessado diretamente ao ofício de justiça (...).");

Q(N, "q7-nsc-45", A("art. 93, §§ 1º e 2º"),
  "Para juntar, na mesma oportunidade, três petições aos autos, o escrevente deve",
  ["lavrar três termos de juntada.", "confeccionar um único termo de juntada com a relação das peças, vedado lançá-lo na própria petição.", "lançar o termo no verso de cada petição.", "dispensar o termo.", "pedir despacho do juiz."],
  1, "UM termo com a relação; vedado lançar na própria petição. (TJ-SP 2012/15/17.)",
  "§ 1º Para a juntada, na mesma oportunidade, de duas ou mais petições ou documentos, será confeccionado um único termo de juntada com a relação das peças. § 2º É vedado o lançamento do termo de juntada na própria petição o documento a serem encartados aos autos.");

Q(N, "q7-nsc-46", A("art. 93, § 4º"),
  "Recebida petição acompanhada de objetos de inviável entranhamento nos autos, o escrivão deverá",
  ["devolvê-los ao interessado.", "conferir, arrolar e quantificá-los, lavrando certidão, mantendo-os sob sua guarda até o encerramento da demanda.", "descartá-los.", "enviá-los ao Arquivo Geral.", "fotografar e destruir."],
  1, "Conferir, arrolar, quantificar, certificar e GUARDAR. (TJ-SP 2012/14/17.)",
  "§ 4º Recebida petição inicial ou intermediária acompanhada de objetos de inviável entranhamento aos autos do processo, o escrivão deverá conferir, arrolar e quantificá-los, lavrando certidão, sempre que possível na presença do interessado, mantendo-os sob sua guarda e responsabilidade até encerramento da demanda.");

Q(N, "q7-nsc-47", A("art. 94"),
  "Dispensa-se a certificação e anotação no sistema quanto à emissão de",
  ["sentença.", "documento que passe a fazer imediatamente parte integrante dos autos, como ofícios expedidos e mandados, rubricado pelo emitente.", "termo de juntada.", "conclusão ao juiz.", "certidão de trânsito."],
  1, "Regra: tudo certificado e anotado; exceção: documento que já integra os autos (original ou cópia rubricada). (TJ-SP 2014/18.)",
  "Art. 94. Todos os atos e termos do processo serão certificados nos autos e anotados no sistema informatizado oficial. Parágrafo único. Dispensa-se a certificação e anotação (...) com relação à emissão de documento que passe a fazer imediatamente parte integrante dos autos (ofícios expedidos, mandados, etc.), por original ou por cópia, rubricado pelo emitente.");

Q(N, "q7-nsc-48", A("art. 96"),
  "Constatando expressões injuriosas em petição ou cotas marginais nos autos, o serventuário deve",
  ["riscar as expressões.", "comunicar imediatamente a irregularidade ao juiz.", "devolver a petição.", "aplicar multa ao advogado.", "ignorar."],
  1, "Vedadas cotas marginais, sublinhados e expressões injuriosas; o servidor COMUNICA AO JUIZ. (TJ-SP 2018.)",
  "Art. 96. São vedados o lançamento de cotas marginais ou interlineares nos autos, a prática de sublinhar palavras à tinta ou a lápis, ou o emprego de expressões injuriosas nos escritos apresentados no processo, incumbindo ao serventuário, ao constatar a irregularidade, comunicá-la imediatamente ao juiz.");

Q(N, "q7-nsc-49", A("art. 97"),
  "Segundo as Normas da Corregedoria, a conclusão dos autos deve ser feita em ______ e os atos processuais executados em ______.",
  ["1 dia — 5 dias", "24 horas — 10 dias", "2 dias — 5 dias", "5 dias — 1 dia", "1 dia — 15 dias"],
  0, "Conclusão: 1 dia. Execução: 5 dias. (TJ-SP 2007/10/12/15/21.)",
  "Art. 97. Deverá ser feita conclusão dos autos no prazo de 1 (um) dia e executados os atos processuais no prazo de 5 (cinco) dias.");

Q(N, "q7-nsc-50", A("art. 97, §§ 4º e 5º"),
  "Sobre a conclusão dos autos ao juiz, é correto afirmar:",
  ["há limite diário de 50 processos.", "é efetuada diariamente, sem limitação de número; se o juiz se recusar a assinar a carga, consigna-se a ocorrência.", "só ocorre às sextas-feiras.", "depende de pedido das partes.", "é feita semanalmente."],
  1, "Diária, SEM LIMITE; recusa do juiz é consignada no assentamento da carga. (TJ-SP 2010/11/15.)",
  "§ 4º Se o juiz se recusar a assinar, consignar-se-á essa ocorrência no assentamento da carga. § 5º A conclusão dos autos ao juiz será efetuada diariamente, sem limitação de número.");

Q(N, "q7-nsc-51", A("art. 99"),
  "Um processo aguarda resposta a ofício há 30 dias. Segundo as Normas, o ofício de justiça deve",
  ["aguardar indefinidamente.", "reiterar a diligência uma única vez e, sem atendimento, abrir conclusão ao juiz.", "arquivar o processo.", "reiterar mensalmente.", "extinguir o feito."],
  1, "Máximo 30 dias parado; reitera UMA vez; depois, conclusão. (TJ-SP 2007/10/11.)",
  "Art. 99. Nenhum processo permanecerá paralisado em cartório, além dos prazos legais ou fixados, ou ficará sem andamento por mais de 30 (trinta) dias, no aguardo de diligências (...). Parágrafo único. Decorrido o prazo de 30 (trinta) dias, o ofício de justiça reiterará a diligência uma única vez e, em caso de não atendimento, será aberta conclusão ao juiz (...).");

Q(N, "q7-nsc-52", A("art. 104, § 2º"),
  "As certidões serão expedidas pelo ofício de justiça no prazo de",
  ["24 horas.", "48 horas.", "5 dias, contados do recebimento do pedido, fornecido protocolo ao interessado.", "10 dias.", "15 dias."],
  2, "5 DIAS. (Um dos mais cobrados: TJ-SP 2006/07/10/11/12/13/24.)",
  "§ 2º As certidões serão expedidas no prazo de 5 (cinco) dias, contados da data do recebimento do respectivo pedido pelo ofício de justiça, fornecido ao interessado protocolo de requerimento.");

Q(N, "q7-nsc-53", A("art. 104, § 3º"),
  "Pedidos de certidão de objeto e pé feitos pelo e-mail institucional de um ofício de justiça para outro serão atendidos em",
  ["24 horas.", "2 dias.", "5 dias úteis, encaminhada a certidão diretamente à unidade solicitante.", "10 dias úteis.", "30 dias."],
  2, "5 DIAS ÚTEIS, envio direto à unidade. (TJ-SP 2012/13/24.)",
  "§ 3º Serão atendidos em 5 (cinco) dias úteis os pedidos de certidões de objeto e pé formulados pelo correio eletrônico (e-mail) institucional de um ofício de justiça para outro. A certidão será elaborada e encaminhada pelo ofício de Justiça diretamente à unidade solicitante.");

Q(N, "q7-nsc-54", A("art. 104, § 5º"),
  "A expedição de certidão de processo que corre em segredo de justiça",
  ["é livre.", "dependerá de despacho do juiz, exceto se requerida por parte ou procurador regularmente habilitado nos autos.", "é proibida em qualquer caso.", "depende do Corregedor Geral.", "só é feita ao Ministério Público."],
  1, "Precisa de despacho, salvo pedido de parte ou procurador habilitado. (TJ-SP 2024.)",
  "§ 5º A expedição de certidão de processos que correm em segredo de justiça dependerá de despacho do juiz competente, exceto se requerida por parte ou procurador regularmente habilitado nos autos.");

Q(N, "q7-nsc-55", A("art. 104, § 1º"),
  "Sempre que possível, as certidões serão expedidas com base",
  ["nos autos físicos apenas.", "nos assentamentos do sistema informatizado, cabendo ao escrivão dar fé pública do que nele constar ou não.", "nas declarações das partes.", "em informações verbais.", "no livro de protocolo."],
  1, "Base: sistema informatizado, com fé pública do escrivão. (TJ-SP 2024.)",
  "§ 1º Sempre que possível, as certidões serão expedidas com base nos assentamentos constantes do sistema informatizado, cabendo ao escrivão dar a sua fé pública do que nele constar ou não (...).");

Q(N, "q7-nsc-56", A("art. 121-A"),
  "A solicitação de informações da Receita Federal sobre endereço ou situação econômico-financeira da parte será feita pelo sistema",
  ["Bacenjud.", "Renajud.", "Infojud, sendo obrigatório o uso de Certificado Digital ICP-Brasil, padrão A-3.", "Serasajud.", "SAJ."],
  2, "INFOJUD + certificado A-3. (TJ-SP 2023.)",
  "Art. 121-A. A solicitação e o recebimento de informações da Receita Federal do Brasil relacionadas a endereço ou a situação econômico-financeira da parte em processo judicial serão realizadas pelo sistema Infojud, diretamente pelos Magistrados ou servidores indicados, sendo obrigatório o uso do Certificado Digital - ICP Brasil, Padrão A-3.");

Q(N, "q7-nsc-57", A("art. 157"),
  "O acesso aos autos de processos não sujeitos a segredo de justiça, em andamento ou findos, mesmo sem procuração, é assegurado",
  ["somente aos advogados constituídos.", "aos advogados, estagiários de Direito e ao público em geral, por exame em balcão.", "apenas às partes.", "somente com autorização do juiz.", "apenas a advogados com procuração."],
  1, "Advogados, estagiários e PÚBLICO EM GERAL, no balcão. (TJ-SP 2012/13/14/18/23.)",
  "Art. 157. O acesso aos autos judiciais e administrativos de processos em andamento ou findos, mesmo sem procuração, quando não estejam sujeitos a segredo de justiça, é assegurado aos advogados, estagiários de Direito e ao público em geral, por meio do exame em balcão do ofício de justiça ou seção administrativa (...).");

Q(N, "q7-nsc-58", A("art. 158"),
  "Advogado inscrito na OAB, sem procuração nos autos, quer retirar processo que não corre em segredo para tirar cópias. Poderá fazê-lo",
  ["por 24 horas.", "pelo período de 1 hora, mediante controle de movimentação física.", "por 5 dias.", "não poderá retirar.", "somente com autorização do juiz."],
  1, "Carga rápida de 1 HORA. (TJ-SP 2013/14/23.)",
  "Art. 158. Para garantia do direito de acesso aos autos que não corram em segredo de justiça, poderão os advogados ou estagiários de Direito, regularmente inscritos na OAB, que não tenham sido constituídos procuradores de quaisquer das partes, retirar os autos para cópia, pelo período de 1 (uma) hora, mediante controle de movimentação física (...).");

Q(N, "q7-nsc-59", A("art. 159"),
  "Nos casos complexos ou com pluralidade de interesses, para não prejudicar o andamento nem o acesso aos autos,",
  ["proíbe-se a consulta.", "fica autorizada a retirada de cópias de todo o feito, que ficarão à disposição para consulta.", "suspende-se o processo.", "só o juiz consulta.", "os autos vão ao arquivo."],
  1, "Cópias integrais à disposição dos interessados. (TJ-SP 2014.)",
  "Art. 159. Nos casos complexos ou com pluralidade de interesses, a fim de que não seja prejudicado nem o andamento do feito e nem o acesso aos autos, fica autorizada a retirada de cópias de todo o feito, que ficarão à disposição para consulta dos interessados.");

Q(N, "q7-nsc-60", A("art. 157, parágrafo único"),
  "Durante o exame dos autos no balcão por qualquer pessoa, os escrivães e chefes de seção",
  ["podem se ausentar.", "manterão, pessoalmente ou por servidor designado, rigorosa vigilância sobre os autos.", "devem fotografar o consulente.", "exigem procuração.", "cobram taxa de consulta."],
  1, "RIGOROSA VIGILÂNCIA. (TJ-SP 2014.)",
  "Parágrafo único. Os escrivães judiciais e os chefes de seção judiciária manterão, pessoalmente ou mediante servidor designado, rigorosa vigilância sobre os autos dos processos, sobretudo quando do seu exame, por qualquer pessoa, no balcão (...).");

Q(N, "q7-nsc-61", A("art. 93, § 3º"),
  "Recebida petição por e-mail diretamente na vara, o servidor deverá",
  ["descartá-la.", "lançar imediatamente número de protocolo no corpo do documento, para controle dos prazos da Lei 9.800/99.", "aguardar o original sem registrar.", "devolvê-la ao remetente.", "imprimir sem registro."],
  1, "Protocolo imediato no corpo do documento (Lei 9.800/99). (TJ-SP 2010.)",
  "§ 3º Recebidas petições via fac-símile ou por correio eletrônico (e-mail) diretamente no ofício de justiça ou na vara, será imediatamente lançado número de protocolo no corpo do documento, para oportuno controle dos prazos previstos no caput e parágrafo único do art. 2º da Lei Federal nº 9.800 (...).");

Q(N, "q7-nsc-62", A("art. 63"),
  "Entre os livros que os ofícios de justiça em geral possuirão está o de",
  ["Visitas e Correições.", "Ponto dos advogados.", "Registro de Imóveis.", "Notas.", "Casamentos."],
  0, "Livros: Visitas e Correições; Protocolo de Autos e Papéis em Geral; entre outros. (TJ-SP 2011.)",
  "Art. 63. Os ofícios de justiça em geral possuirão os seguintes livros: I - Visitas e Correições; II - Protocolo de Autos e Papéis em Geral; (...)");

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
