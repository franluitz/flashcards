// =============================================================
// QUESTÕES INÉDITAS – LOTE 9: Direito Processual Penal (CPP e Lei 9.099/95)
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Direito Processual Penal";
const A = n => "CPP, " + n, J = n => "Lei 9.099/95, " + n;

Q(P, "q9-ppe-1", A("art. 251"),
  "Ao juiz incumbirá prover à regularidade do processo e manter a ordem no curso dos respectivos atos, podendo, para tal fim,",
  ["prender qualquer advogado.", "requisitar a força pública.", "suspender o processo por 1 ano.", "anular atos das partes.", "nomear promotor ad hoc."],
  1, "Art. 251: pode requisitar FORÇA PÚBLICA.",
  "Art. 251. Ao juiz incumbirá prover à regularidade do processo e manter a ordem no curso dos respectivos atos, podendo, para tal fim, requisitar a força pública.");

Q(P, "q9-ppe-2", A("art. 252, II"),
  "O juiz NÃO poderá exercer jurisdição no processo em que",
  ["for amigo do advogado de defesa.", "ele próprio houver desempenhado função de juiz em outra instância, pronunciando-se sobre a questão.", "a vítima for sua vizinha.", "o réu for funcionário público.", "houver mais de dez réus."],
  1, "Art. 252 = IMPEDIMENTO (objetivo): ex. ter atuado em outra instância, ter sido testemunha, parente atuante etc.",
  "Art. 252. O juiz não poderá exercer jurisdição no processo em que: I - tiver funcionado seu cônjuge ou parente (...); II - ele próprio houver desempenhado qualquer dessas funções ou servido como testemunha; III - tiver funcionado como juiz de outra instância, pronunciando-se, de fato ou de direito, sobre a questão; (...)");

Q(P, "q9-ppe-3", A("art. 254"),
  "O juiz dar-se-á por suspeito, e, se não o fizer, poderá ser recusado por qualquer das partes, se",
  ["tiver funcionado como juiz em outra instância.", "for amigo íntimo ou inimigo capital de qualquer delas.", "tiver sido testemunha no processo.", "seu cônjuge for o promotor do caso.", "for parente do perito."],
  1, "Amizade íntima/inimizade capital = SUSPEIÇÃO (art. 254). As demais (em geral) são impedimento.",
  "Art. 254. O juiz dar-se-á por suspeito, e, se não o fizer, poderá ser recusado por qualquer das partes: I - se for amigo íntimo ou inimigo capital de qualquer deles; II - se ele, seu cônjuge, ascendente ou descendente, estiver respondendo a processo por fato análogo (...); IV - se tiver aconselhado qualquer das partes; (...)");

Q(P, "q9-ppe-4", A("art. 256"),
  "A suspeição NÃO poderá ser declarada nem reconhecida quando",
  ["o juiz for amigo do réu.", "a parte injuriar o juiz ou de propósito der motivo para criá-la.", "houver parentesco com a vítima.", "o juiz tiver aconselhado a parte.", "o juiz for credor da parte."],
  1, "Quem provoca a suspeição de propósito não pode se beneficiar dela.",
  "Art. 256. A suspeição não poderá ser declarada nem reconhecida, quando a parte injuriar o juiz ou de propósito der motivo para criá-la.");

Q(P, "q9-ppe-5", A("art. 257"),
  "Ao Ministério Público cabe, segundo o CPP,",
  ["apenas fiscalizar a execução da pena.", "promover, privativamente, a ação penal pública e fiscalizar a execução da lei.", "julgar crimes de menor potencial ofensivo.", "defender o réu sem advogado.", "presidir o inquérito policial."],
  1, "MP: titular PRIVATIVO da ação penal pública e fiscal da lei.",
  "Art. 257. Ao Ministério Público cabe: I - promover, privativamente, a ação penal pública, na forma estabelecida neste Código; e II - fiscalizar a execução da lei.");

Q(P, "q9-ppe-6", A("art. 258"),
  "Os órgãos do Ministério Público não funcionarão nos processos em que o juiz ou qualquer das partes for seu",
  ["vizinho.", "cônjuge, ou parente até o terceiro grau, inclusive, e a eles se estendem, no que couber, as prescrições sobre suspeição e impedimento dos juízes.", "colega de faculdade.", "credor.", "conterrâneo."],
  1, "Art. 258.",
  "Art. 258. Os órgãos do Ministério Público não funcionarão nos processos em que o juiz ou qualquer das partes for seu cônjuge, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, e a eles se estendem, no que lhes for aplicável, as prescrições relativas à suspeição e aos impedimentos dos juízes.", false);

Q(P, "q9-ppe-7", A("art. 261"),
  "Nenhum acusado, ainda que ausente ou foragido, será processado ou julgado",
  ["sem a presença do MP.", "sem defensor.", "sem interrogatório.", "sem prova pericial.", "sem testemunhas."],
  1, "Defesa técnica é indispensável.",
  "Art. 261. Nenhum acusado, ainda que ausente ou foragido, será processado ou julgado sem defensor.");

Q(P, "q9-ppe-8", A("art. 263"),
  "Se o acusado não tiver defensor, ser-lhe-á nomeado um pelo juiz, ressalvado o seu direito de",
  ["não comparecer ao interrogatório.", "a todo tempo nomear outro de sua confiança, ou defender-se, caso tenha habilitação.", "recusar qualquer defensor.", "escolher o juiz.", "dispensar a defesa."],
  1, "Pode trocar a qualquer tempo; o não pobre paga honorários do dativo. (TJ-SP.)",
  "Art. 263. Se o acusado não o tiver, ser-lhe-á nomeado defensor pelo juiz, ressalvado o seu direito de, a todo tempo, nomear outro de sua confiança, ou a si mesmo defender-se, caso tenha habilitação. Parágrafo único. O acusado, que não for pobre, será obrigado a pagar os honorários do defensor dativo, arbitrados pelo juiz.");

Q(P, "q9-ppe-9", A("art. 265"),
  "O advogado de um réu abandonou o processo sem motivo justo e sem avisar o juiz. Segundo a redação ATUAL do Código de Processo Penal, ele",
  ["pagará multa de 10 a 100 salários mínimos, aplicada pelo juiz do processo.", "responderá por infração disciplinar perante o órgão correicional competente.", "pagará multa de 1 a 10 salários mínimos, aplicada pelo juiz do processo.", "responderá por crime de desobediência, além de pagar os honorários do dativo.", "ficará impedido de atuar no processo, sem nenhuma outra consequência legal."],
  1, "ATUALIZAÇÃO: a Lei 14.752/2023 acabou com a multa de 10 a 100 salários mínimos. Hoje o abandono sem justo motivo é infração DISCIPLINAR, apurada pelo órgão correicional (a OAB). PDFs antigos ainda trazem a multa.",
  "Em resumo, o art. 265 (redação da Lei nº 14.752/2023) diz que o defensor não pode abandonar o processo sem justo motivo, previamente comunicado ao juiz, sob pena de responder por infração disciplinar perante o órgão correicional competente.", false);

Q(P, "q9-ppe-10", A("art. 268"),
  "Em todos os termos da ação pública, poderá intervir, como assistente do Ministério Público,",
  ["qualquer cidadão.", "o ofendido ou seu representante legal, ou, na falta, o cônjuge, ascendente, descendente ou irmão.", "a Defensoria Pública.", "o delegado.", "o advogado do réu."],
  1, "Assistente: ofendido ou sucessores do art. 31.",
  "Art. 268. Em todos os termos da ação pública, poderá intervir, como assistente do Ministério Público, o ofendido ou seu representante legal, ou, na falta, qualquer das pessoas mencionadas no Art. 31.", false);

Q(P, "q9-ppe-11", A("art. 269"),
  "O assistente do Ministério Público será admitido",
  ["somente antes do recebimento da denúncia.", "enquanto não passar em julgado a sentença, recebendo a causa no estado em que se achar.", "apenas na fase recursal.", "até a audiência de instrução.", "em qualquer tempo, com repetição dos atos."],
  1, "Até o trânsito em julgado; recebe a causa no estado em que estiver.",
  "Art. 269. O assistente será admitido enquanto não passar em julgado a sentença e receberá a causa no estado em que se achar.", false);

Q(P, "q9-ppe-12", A("art. 351"),
  "A citação inicial no processo penal far-se-á, em regra,",
  ["por edital.", "por mandado, quando o réu estiver no território sujeito à jurisdição do juiz que a houver ordenado.", "por carta com AR.", "por telefone.", "por e-mail."],
  1, "Regra: MANDADO. Fora da jurisdição: precatória. No processo penal não há citação postal.",
  "Art. 351. A citação inicial far-se-á por mandado, quando o réu estiver no território sujeito à jurisdição do juiz que a houver ordenado.");

Q(P, "q9-ppe-13", A("art. 357"),
  "São requisitos da citação por mandado a leitura do mandado ao citando pelo oficial e a entrega da contrafé, na qual se mencionarão",
  ["apenas o nome do juiz.", "dia e hora da citação.", "o valor da fiança.", "o nome das testemunhas.", "a pena mínima."],
  1, "Requisitos intrínsecos: leitura e contrafé com dia e hora; e declaração do oficial de entrega e aceitação ou recusa.",
  "Art. 357. São requisitos da citação por mandado: I - leitura do mandado ao citando pelo oficial e entrega da contrafé, na qual se mencionarão dia e hora da citação; II - declaração do oficial, na certidão, da entrega da contrafé, e sua aceitação ou recusa.");

Q(P, "q9-ppe-14", A("art. 360"),
  "Se o réu estiver preso, será",
  ["citado por edital.", "pessoalmente citado.", "citado na pessoa do diretor do presídio.", "intimado por advogado.", "dispensado de citação."],
  1, "Réu preso: citação PESSOAL. (TJ-SP.)",
  "Art. 360. Se o réu estiver preso, será pessoalmente citado.");

Q(P, "q9-ppe-15", A("art. 361"),
  "Se o réu não for encontrado, será citado por edital, com o prazo de",
  ["5 dias.", "10 dias.", "15 dias.", "30 dias.", "60 dias."],
  2, "Edital: 15 dias. (TJ-SP.)",
  "Art. 361. Se o réu não for encontrado, será citado por edital, com o prazo de 15 (quinze) dias.");

Q(P, "q9-ppe-16", A("art. 362"),
  "Verificando que o réu se oculta para não ser citado, o oficial de justiça",
  ["devolverá o mandado para citação por edital.", "certificará a ocorrência e procederá à citação com hora certa.", "o prenderá.", "o citará pelo telefone.", "deixará a contrafé com o vizinho sem formalidade."],
  1, "Citação com HORA CERTA, na forma do CPC; se não comparecer, nomeia-se defensor dativo.",
  "Art. 362. Verificando que o réu se oculta para não ser citado, o oficial de justiça certificará a ocorrência e procederá à citação com hora certa, na forma estabelecida nos arts. 227 a 229 do CPC. Parágrafo único. Completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado defensor dativo.");

Q(P, "q9-ppe-17", A("art. 366"),
  "Citado por edital, o acusado não comparece nem constitui advogado. Nesse caso,",
  ["o processo segue à revelia.", "ficam suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar provas urgentes e decretar prisão preventiva.", "o processo é extinto.", "apenas a prescrição fica suspensa.", "nomeia-se defensor e o processo segue."],
  1, "Art. 366: suspende PROCESSO e PRESCRIÇÃO. (Muito cobrado.)",
  "Art. 366. Se o acusado, citado por edital, não comparecer, nem constituir advogado, ficarão suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada das provas consideradas urgentes e, se for o caso, decretar prisão preventiva, nos termos do disposto no art. 312.");

Q(P, "q9-ppe-18", A("art. 367"),
  "O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente,",
  ["estiver preso.", "deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço.", "estiver doente.", "tiver advogado.", "morar em outra comarca."],
  1, "Revelia no processo penal. (TJ-SP.)",
  "Art. 367. O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.");

Q(P, "q9-ppe-19", A("art. 368"),
  "Estando o acusado no estrangeiro, em lugar sabido, será citado mediante",
  ["edital.", "carta rogatória, suspendendo-se o curso do prazo de prescrição até o seu cumprimento.", "carta precatória.", "e-mail.", "hora certa."],
  1, "Carta ROGATÓRIA + suspensão da prescrição.",
  "Art. 368. Estando o acusado no estrangeiro, em lugar sabido, será citado mediante carta rogatória, suspendendo-se o curso do prazo de prescrição até o seu cumprimento.", false);

Q(P, "q9-ppe-20", A("art. 370, § 1º"),
  "A intimação do defensor constituído, do advogado do querelante e do assistente far-se-á",
  ["sempre pessoalmente.", "por publicação no órgão incumbido da publicidade dos atos judiciais da comarca, incluindo o nome do acusado.", "por telefone.", "por carta.", "por edital de 30 dias."],
  1, "Defensor CONSTITUÍDO: publicação. MP e defensor NOMEADO: pessoal (§ 4º).",
  "§ 1º A intimação do defensor constituído, do advogado do querelante e do assistente far-se-á por publicação no órgão incumbido da publicidade dos atos judiciais da comarca, incluindo, sob pena de nulidade, o nome do acusado. (...) § 4º A intimação do Ministério Público e do defensor nomeado será pessoal.");

Q(P, "q9-ppe-21", A("art. 395"),
  "A denúncia será rejeitada quando",
  ["o réu negar a autoria.", "for manifestamente inepta, faltar pressuposto processual ou condição da ação, ou faltar justa causa.", "houver poucas testemunhas.", "o crime for de menor potencial ofensivo.", "o réu for primário."],
  1, "Três hipóteses de rejeição.",
  "Art. 395. A denúncia ou queixa será rejeitada quando: I - for manifestamente inepta; II - faltar pressuposto processual ou condição para o exercício da ação penal; ou III - faltar justa causa para o exercício da ação penal.");

Q(P, "q9-ppe-22", A("art. 396"),
  "No procedimento ordinário, recebida a denúncia, o juiz ordenará a citação do acusado para responder à acusação, por escrito, no prazo de",
  ["5 dias.", "8 dias.", "10 dias.", "15 dias.", "20 dias."],
  2, "Resposta à acusação: 10 DIAS. (Muito cobrado.)",
  "Art. 396. Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 (dez) dias.");

Q(P, "q9-ppe-23", A("art. 396-A, § 2º"),
  "Não apresentada a resposta à acusação no prazo legal, ou se o acusado, citado, não constituir defensor,",
  ["decreta-se a revelia e sentencia-se.", "o juiz nomeará defensor para oferecê-la, concedendo-lhe vista dos autos por 10 dias.", "o processo é suspenso.", "o MP apresenta a defesa.", "o juiz absolve sumariamente."],
  1, "Defensor nomeado, vista por 10 dias. (TJ-SP.)",
  "§ 2º Não apresentada a resposta no prazo legal, ou se o acusado, citado, não constituir defensor, o juiz nomeará defensor para oferecê-la, concedendo-lhe vista dos autos por 10 (dez) dias.");

Q(P, "q9-ppe-24", A("art. 397"),
  "NÃO é hipótese de absolvição sumária no CPP:",
  ["existência manifesta de causa excludente da ilicitude.", "existência manifesta de causa excludente da culpabilidade, salvo inimputabilidade.", "fato narrado evidentemente não constituir crime.", "extinção da punibilidade.", "insuficiência de provas da autoria."],
  4, "Dúvida sobre autoria não gera absolvição sumária: o processo segue para instrução. (TJ-SP.)",
  "Art. 397. (...) o juiz deverá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.");

Q(P, "q9-ppe-25", A("art. 400"),
  "No procedimento ordinário, a audiência de instrução e julgamento será realizada no prazo máximo de",
  ["30 dias.", "60 dias.", "90 dias.", "120 dias.", "180 dias."],
  1, "Ordinário: 60 dias. Sumário (art. 531): 30 dias. (TJ-SP.)",
  "Art. 400. Na audiência de instrução e julgamento, a ser realizada no prazo máximo de 60 (sessenta) dias, proceder-se-á à tomada de declarações do ofendido, à inquirição das testemunhas arroladas pela acusação e pela defesa, nesta ordem (...), bem como aos esclarecimentos dos peritos, às acareações e ao reconhecimento de pessoas e coisas, interrogando-se, em seguida, o acusado.");

Q(P, "q9-ppe-26", A("art. 400"),
  "Na audiência de instrução do procedimento ordinário, o acusado é interrogado",
  ["no início, antes das testemunhas.", "ao final, depois do ofendido, das testemunhas, dos peritos, das acareações e do reconhecimento.", "antes do ofendido.", "somente se requerer.", "entre as testemunhas de acusação e defesa."],
  1, "Interrogatório é o ÚLTIMO ato da instrução (autodefesa).",
  "Art. 400. (...) proceder-se-á à tomada de declarações do ofendido, à inquirição das testemunhas arroladas pela acusação e pela defesa, nesta ordem, (...) interrogando-se, em seguida, o acusado.");

Q(P, "q9-ppe-27", A("arts. 401 e 532"),
  "Podem ser ouvidas, no máximo, por parte, ______ testemunhas no procedimento ordinário e ______ no sumário.",
  ["5 — 3", "8 — 5", "8 — 3", "10 — 5", "5 — 5"],
  1, "Ordinário 8; sumário 5; Júri (1ª fase) 8; plenário 5. (Muito cobrado.)",
  "Art. 401. Na instrução poderão ser inquiridas até 8 (oito) testemunhas arroladas pela acusação e 8 (oito) pela defesa. (...) Art. 532. Na instrução, poderão ser inquiridas até 5 (cinco) testemunhas arroladas pela acusação e 5 (cinco) pela defesa.");

Q(P, "q9-ppe-28", A("art. 401, § 1º"),
  "No número máximo de testemunhas NÃO se compreendem",
  ["as testemunhas de defesa.", "as que não prestem compromisso e as referidas.", "as testemunhas de acusação.", "os policiais.", "os parentes do réu."],
  1, "Informantes (sem compromisso) e testemunhas referidas não entram na conta.",
  "§ 1º Nesse número não se compreendem as que não prestem compromisso e as referidas.");

Q(P, "q9-ppe-29", A("art. 403"),
  "Não havendo requerimento de diligências, as alegações finais orais no procedimento ordinário serão de",
  ["10 minutos para cada parte.", "20 minutos, prorrogáveis por mais 10, para a acusação e a defesa, sucessivamente.", "30 minutos improrrogáveis.", "1 hora para cada parte.", "15 minutos."],
  1, "20 + 10 minutos; assistente do MP: 10 minutos.",
  "Art. 403. Não havendo requerimento de diligências, ou sendo indeferido, serão oferecidas alegações finais orais por 20 (vinte) minutos, respectivamente, pela acusação e pela defesa, prorrogáveis por mais 10 (dez), proferindo o juiz, a seguir, sentença.", false);

Q(P, "q9-ppe-30", A("art. 403, § 3º"),
  "Considerada a complexidade do caso ou o número de acusados, o juiz poderá conceder às partes prazo para apresentação de memoriais de",
  ["3 dias sucessivamente.", "5 dias sucessivamente, com 10 dias para proferir a sentença.", "10 dias.", "15 dias.", "48 horas."],
  1, "Memoriais: 5 dias sucessivos; sentença em 10 dias.",
  "§ 3º O juiz poderá, considerada a complexidade do caso ou o número de acusados, conceder às partes o prazo de 5 (cinco) dias sucessivamente para a apresentação de memoriais. Nesse caso, terá o prazo de 10 (dez) dias para proferir a sentença.", false);

Q(P, "q9-ppe-31", A("art. 394, § 1º"),
  "O procedimento ordinário aplica-se ao crime cuja pena máxima cominada seja",
  ["igual ou superior a 4 anos de pena privativa de liberdade.", "inferior a 4 anos.", "de até 2 anos.", "superior a 8 anos.", "de reclusão, qualquer que seja."],
  0, "Ordinário: ≥ 4 anos. Sumário: < 4 anos. Sumaríssimo: infrações de menor potencial (até 2 anos).",
  "§ 1º O procedimento comum será ordinário, sumário ou sumaríssimo: I - ordinário, quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 (quatro) anos de pena privativa de liberdade; II - sumário, quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos de pena privativa de liberdade; III - sumaríssimo, para as infrações penais de menor potencial ofensivo, na forma da lei.");

Q(P, "q9-ppe-32", A("art. 531"),
  "No procedimento sumário, a audiência de instrução e julgamento será realizada no prazo máximo de",
  ["15 dias.", "30 dias.", "60 dias.", "90 dias.", "10 dias."],
  1, "Sumário: 30 dias. (TJ-SP.)",
  "Art. 531. Na audiência de instrução e julgamento, a ser realizada no prazo máximo de 30 (trinta) dias, proceder-se-á à tomada de declarações do ofendido, se possível, à inquirição das testemunhas arroladas pela acusação e pela defesa, nesta ordem (...).");

Q(P, "q9-ppe-33", A("art. 406"),
  "No procedimento do Júri, recebida a denúncia, o acusado será citado para responder à acusação, por escrito, no prazo de",
  ["5 dias.", "10 dias.", "15 dias.", "20 dias.", "30 dias."],
  1, "10 dias, podendo arrolar até 8 testemunhas.",
  "Art. 406. O juiz, ao receber a denúncia ou a queixa, ordenará a citação do acusado para responder a acusação, por escrito, no prazo de 10 (dez) dias. (...) § 2º A acusação deverá arrolar testemunhas, até o máximo de 8 (oito), na denúncia ou na queixa.");

Q(P, "q9-ppe-34", A("art. 412"),
  "O procedimento da primeira fase do Júri será concluído no prazo máximo de",
  ["30 dias.", "60 dias.", "90 dias.", "120 dias.", "180 dias."],
  2, "Primeira fase do Júri: 90 dias.",
  "Art. 412. O procedimento será concluído no prazo máximo de 90 (noventa) dias.");

Q(P, "q9-ppe-35", A("art. 413"),
  "Convencido da materialidade do fato e da existência de indícios suficientes de autoria, o juiz, fundamentadamente,",
  ["absolverá sumariamente o acusado.", "pronunciará o acusado.", "impronunciará o acusado.", "desclassificará a infração.", "condenará o acusado."],
  1, "PRONÚNCIA: materialidade + indícios suficientes de autoria. Sem isso: IMPRONÚNCIA (art. 414).",
  "Art. 413. O juiz, fundamentadamente, pronunciará o acusado, se convencido da materialidade do fato e da existência de indícios suficientes de autoria ou de participação.");

Q(P, "q9-ppe-36", A("art. 414, parágrafo único"),
  "Após a impronúncia, enquanto não ocorrer a extinção da punibilidade,",
  ["nada mais pode ser feito.", "poderá ser formulada nova denúncia ou queixa se houver prova nova.", "o MP deve recorrer em 2 dias.", "o réu é absolvido definitivamente.", "o processo vai ao Júri mesmo assim."],
  1, "Impronúncia não faz coisa julgada material: com prova nova, nova denúncia.",
  "Art. 414. Não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o juiz, fundamentadamente, impronunciará o acusado. Parágrafo único. Enquanto não ocorrer a extinção da punibilidade, poderá ser formulada nova denúncia ou queixa se houver prova nova.");

Q(P, "q9-ppe-37", A("art. 422"),
  "Ao receber os autos para o plenário do Júri, o presidente do Tribunal do Júri intimará as partes para, em 5 dias, apresentarem rol de testemunhas que irão depor em plenário, até o máximo de",
  ["3.", "5.", "8.", "10.", "12."],
  1, "Plenário: até 5 testemunhas por parte. (TJ-SP.)",
  "Art. 422. Ao receber os autos, o presidente do Tribunal do Júri determinará a intimação do órgão do Ministério Público ou do querelante, no caso de queixa, e do defensor, para, no prazo de 5 (cinco) dias, apresentarem rol de testemunhas que irão depor em plenário, até o máximo de 5 (cinco), oportunidade em que poderão juntar documentos e requerer diligência.");

Q(P, "q9-ppe-38", A("art. 433"),
  "Para a reunião periódica do Júri, serão sorteados",
  ["7 jurados.", "15 jurados.", "21 jurados.", "25 jurados.", "30 jurados."],
  3, "25 sorteados; 15 para instalar a sessão; 7 no Conselho de Sentença. (TJ-SP.)",
  "Art. 433. O sorteio, presidido pelo juiz, far-se-á a portas abertas, cabendo-lhe retirar as cédulas até completar o número de 25 (vinte e cinco) jurados, para a reunião periódica ou extraordinária.");

Q(P, "q9-ppe-39", A("art. 463"),
  "O juiz presidente declarará instalados os trabalhos do Júri se comparecerem, pelo menos,",
  ["7 jurados.", "10 jurados.", "15 jurados.", "20 jurados.", "25 jurados."],
  2, "Mínimo de 15 jurados para instalar.",
  "Art. 463. Comparecendo, pelo menos, 15 (quinze) jurados, o juiz presidente declarará instalados os trabalhos, anunciando o processo que será submetido a julgamento.");

Q(P, "q9-ppe-40", A("art. 467"),
  "O Conselho de Sentença do Tribunal do Júri é formado por",
  ["5 jurados.", "7 jurados.", "12 jurados.", "15 jurados.", "25 jurados."],
  1, "7 jurados sorteados dentre os presentes.",
  "Art. 467. Verificando que se encontram na urna as cédulas relativas aos jurados presentes, o juiz presidente sorteará 7 (sete) dentre eles para a formação do Conselho de Sentença.");

Q(P, "q9-ppe-41", A("art. 468"),
  "À medida que as cédulas forem sorteadas, a defesa e, depois dela, o MP poderão recusar os jurados sorteados, sem motivar a recusa, até",
  ["1 cada parte.", "2 cada parte.", "3 cada parte.", "5 cada parte.", "7 cada parte."],
  2, "Recusas imotivadas (peremptórias): até 3 por parte.",
  "Art. 468. À medida que as cédulas forem sendo retiradas da urna, o juiz presidente as lerá, e a defesa e, depois dela, o Ministério Público poderão recusar os jurados sorteados, até 3 (três) cada parte, sem motivar a recusa.");

Q(P, "q9-ppe-42", A("art. 477"),
  "No plenário do Júri, o tempo destinado à acusação e à defesa será de",
  ["1 hora para cada, e 30 minutos para réplica e tréplica.", "1 hora e meia para cada, e 1 hora para réplica e outro tanto para tréplica.", "2 horas para cada.", "30 minutos para cada.", "2 horas e meia para cada."],
  1, "1h30 para cada; réplica e tréplica de 1h. Com mais de um acusado: +1h e o dobro na réplica/tréplica.",
  "Art. 477. O tempo destinado à acusação e à defesa será de uma hora e meia para cada, e de uma hora para a réplica e outro tanto para a tréplica.", false);

Q(P, "q9-ppe-43", A("art. 593"),
  "Caberá apelação no prazo de",
  ["2 dias.", "5 dias.", "10 dias.", "15 dias.", "3 dias."],
  1, "Apelação criminal: 5 DIAS (razões em 8 dias). RESE também: 5 dias. Embargos de declaração: 2 dias.",
  "Art. 593. Caberá apelação no prazo de 5 (cinco) dias: I - das sentenças definitivas de condenação ou absolvição proferidas por juiz singular; (...)");

Q(P, "q9-ppe-44", A("art. 600"),
  "Assinado o termo de apelação, o apelante e, depois dele, o apelado terão o prazo de ______ para oferecer razões.",
  ["3 dias", "5 dias", "8 dias cada um", "10 dias", "15 dias"],
  2, "Razões: 8 dias (nas contravenções, 3 dias). (TJ-SP.)",
  "Art. 600. Assinado o termo de apelação, o apelante e, depois dele, o apelado terão o prazo de oito dias cada um para oferecer razões, salvo nos processos de contravenção, em que o prazo será de três dias.");

Q(P, "q9-ppe-45", A("art. 581"),
  "Caberá recurso em sentido estrito da decisão que",
  ["condenar o réu.", "não receber a denúncia ou a queixa.", "absolver o réu no Júri.", "receber a denúncia.", "julgar embargos infringentes."],
  1, "RESE: não receber a denúncia, pronunciar, conceder/negar fiança, decretar prescrição etc. Receber a denúncia é irrecorrível (cabe HC).",
  "Art. 581. Caberá recurso, no sentido estrito, da decisão, despacho ou sentença: I - que não receber a denúncia ou a queixa; II - que concluir pela incompetência do juízo; (...) IV – que pronunciar o réu; V - que conceder, negar, arbitrar, cassar ou julgar inidônea a fiança (...).", false);

Q(P, "q9-ppe-46", A("arts. 619 e 620"),
  "Os embargos de declaração no processo penal serão opostos no prazo de",
  ["2 dias, contado da publicação, em requerimento que aponte ambiguidade, obscuridade, contradição ou omissão.", "5 dias.", "10 dias.", "15 dias.", "24 horas."],
  0, "Embargos de declaração no CPP: 2 dias. (TJ-SP.)",
  "Art. 619. Aos acórdãos proferidos pelos Tribunais de Apelação, câmaras ou turmas, poderão ser opostos embargos de declaração, no prazo de dois dias contado da sua publicação, quando houver na sentença ambiguidade, obscuridade, contradição ou omissão.");

Q(P, "q9-ppe-47", A("art. 609, parágrafo único"),
  "Quando não for unânime a decisão de segunda instância desfavorável ao réu, admitem-se embargos infringentes e de nulidade, opostos dentro de",
  ["2 dias.", "5 dias.", "10 dias.", "15 dias.", "30 dias."],
  2, "10 dias da publicação do acórdão; só a favor do réu. (TJ-SP.)",
  "Parágrafo único. Quando não for unânime a decisão de segunda instância, desfavorável ao réu, admitem-se embargos infringentes e de nulidade, que poderão ser opostos dentro de 10 (dez) dias, a contar da publicação de acórdão, na forma do art. 613. Se o desacordo for parcial, os embargos serão restritos à matéria objeto de divergência.");

Q(P, "q9-ppe-48", A("art. 798"),
  "No processo penal, os prazos",
  ["são contados em dias úteis.", "são contínuos e peremptórios, não se interrompendo por férias, domingo ou feriado.", "se suspendem aos sábados.", "dobram para a defesa.", "começam no dia da intimação."],
  1, "Prazos penais: contínuos e peremptórios; exclui-se o dia do começo e inclui-se o do vencimento.",
  "Art. 798. Todos os prazos correrão em cartório e serão contínuos e peremptórios, não se interrompendo por férias, domingo ou dia feriado. § 1º Não se computará no prazo o dia do começo, incluindo-se, porém, o do vencimento.", false);

Q(P, "q9-ppe-49", A("art. 798, § 3º"),
  "O prazo penal que terminar em domingo ou feriado",
  ["vence no próprio dia.", "considera-se prorrogado até o dia útil imediato.", "é antecipado para a sexta.", "é devolvido.", "vence no sábado anterior."],
  1, "Prorroga para o dia útil seguinte.",
  "§ 3º O prazo que terminar em domingo ou dia feriado considerar-se-á prorrogado até o dia útil imediato.", false);

Q(P, "q9-ppe-50", A("art. 798, § 5º"),
  "Salvo os casos expressos, os prazos penais correrão",
  ["da juntada do mandado aos autos.", "da intimação; da audiência ou sessão em que for proferida a decisão, se presente a parte; ou do dia em que a parte manifestar ciência inequívoca.", "da publicação no DJE sempre.", "do despacho do juiz.", "da conclusão."],
  1, "No CPP, conta-se da INTIMAÇÃO (Súmula 710 do STF), não da juntada do mandado.",
  "§ 5º Salvo os casos expressos, os prazos correrão: a) da intimação; b) da audiência ou sessão em que for proferida a decisão, se a ela estiver presente a parte; c) do dia em que a parte manifestar nos autos ciência inequívoca da sentença ou despacho.", false);

Q(P, "q9-ppe-51", A("art. 798, § 1º"),
  "Uma parte é intimada na sexta-feira de um prazo de 5 dias. O prazo penal começa a contar",
  ["na própria sexta.", "no sábado, pois o prazo é contínuo.", "na segunda-feira imediata (ou no primeiro dia útil seguinte, se não houver expediente).", "na terça-feira.", "após a juntada do mandado."],
  2, "Exclui-se o dia do começo (art. 798, § 1º) e, pela Súmula 310 do STF, intimação na sexta faz o prazo começar na segunda-feira; depois ele corre de forma contínua.",
  "§ 1º Não se computará no prazo o dia do começo, incluindo-se, porém, o do vencimento. (Súmula 310/STF: quando a intimação tiver lugar na sexta-feira, o prazo judicial terá início na segunda-feira imediata, salvo se não houver expediente, caso em que começará no primeiro dia útil que se seguir.)", false);

Q(P, "q9-ppe-52", J("art. 61"),
  "Consideram-se infrações penais de menor potencial ofensivo",
  ["os crimes com pena mínima de até 1 ano.", "as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 anos, cumulada ou não com multa.", "os crimes culposos.", "os crimes com pena máxima de até 4 anos.", "apenas as contravenções."],
  1, "Menor potencial: contravenções + crimes com pena MÁXIMA até 2 anos. (Muito cobrado.)",
  "Art. 61. Consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 (dois) anos, cumulada ou não com multa.");

Q(P, "q9-ppe-53", J("art. 62"),
  "O processo perante o Juizado Especial Criminal orientar-se-á, entre outros, pelos critérios da",
  ["formalidade e publicidade restrita.", "oralidade, simplicidade, informalidade, economia processual e celeridade.", "escrita e solenidade.", "obrigatoriedade da prisão.", "indisponibilidade absoluta."],
  1, "Critérios + objetivos: reparação dos danos e aplicação de pena não privativa de liberdade.",
  "Art. 62. O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade.");

Q(P, "q9-ppe-54", J("art. 66"),
  "No Juizado Especial Criminal, não encontrado o acusado para citação pessoal,",
  ["cita-se por edital.", "o juiz encaminhará as peças ao Juízo comum.", "suspende-se o processo.", "cita-se por hora certa no Juizado.", "arquiva-se o termo."],
  1, "No JECrim NÃO há citação por edital: remessa ao juízo comum.",
  "Art. 66. A citação será pessoal e far-se-á no próprio Juizado, sempre que possível, ou por mandado. Parágrafo único. Não encontrado o acusado para ser citado, o Juiz encaminhará as peças existentes ao Juízo comum para adoção do procedimento previsto em lei.");

Q(P, "q9-ppe-55", J("art. 69, parágrafo único"),
  "Ao autor do fato que, após a lavratura do termo circunstanciado, assumir o compromisso de comparecer ao Juizado,",
  ["impor-se-á fiança.", "não se imporá prisão em flagrante, nem se exigirá fiança.", "será decretada prisão preventiva.", "aplicar-se-á multa.", "será lavrado auto de prisão."],
  1, "Compromisso de comparecer: sem flagrante e sem fiança. (TJ-SP.)",
  "Parágrafo único. Ao autor do fato que, após a lavratura do termo, for imediatamente encaminhado ao juizado ou assumir o compromisso de a ele comparecer, não se imporá prisão em flagrante, nem se exigirá fiança. (...)");

Q(P, "q9-ppe-56", J("art. 74, parágrafo único"),
  "Na ação penal privada ou pública condicionada à representação, o acordo homologado de composição dos danos civis",
  ["não tem efeito penal.", "acarreta a renúncia ao direito de queixa ou representação.", "suspende o processo.", "gera condenação.", "precisa de ratificação do MP."],
  1, "Composição civil homologada = renúncia (extingue a punibilidade).",
  "Art. 74. A composição dos danos civis será reduzida a escrito e, homologada pelo Juiz mediante sentença irrecorrível, terá eficácia de título a ser executado no juízo civil competente. Parágrafo único. Tratando-se de ação penal de iniciativa privada ou de ação penal pública condicionada à representação, o acordo homologado acarreta a renúncia ao direito de queixa ou representação.");

Q(P, "q9-ppe-57", J("art. 76, § 2º"),
  "NÃO se admitirá a transação penal se ficar comprovado ter sido o autor da infração beneficiado anteriormente com o mesmo benefício no prazo de",
  ["1 ano.", "2 anos.", "3 anos.", "5 anos.", "10 anos."],
  3, "Vedações: condenação definitiva à pena privativa de liberdade; transação nos últimos 5 anos; antecedentes/circunstâncias desfavoráveis.",
  "§ 2º Não se admitirá a proposta se ficar comprovado: I - ter sido o autor da infração condenado, pela prática de crime, à pena privativa de liberdade, por sentença definitiva; II - ter sido o agente beneficiado anteriormente, no prazo de cinco anos, pela aplicação de pena restritiva ou multa, nos termos deste artigo; III - não indicarem os antecedentes, a conduta social e a personalidade do agente, bem como os motivos e as circunstâncias, ser necessária e suficiente a adoção da medida.");

Q(P, "q9-ppe-58", J("art. 76, §§ 4º e 6º"),
  "A imposição da pena na transação penal",
  ["gera reincidência.", "não importa reincidência, sendo registrada apenas para impedir novo benefício em 5 anos, e não constará de certidão de antecedentes.", "consta de certidão de antecedentes.", "tem efeitos civis.", "gera maus antecedentes."],
  1, "Sem reincidência, sem antecedentes, sem efeitos civis.",
  "§ 4º (...) não importará em reincidência, sendo registrada apenas para impedir novamente o mesmo benefício no prazo de cinco anos. (...) § 6º A imposição da sanção de que trata o § 4º deste artigo não constará de certidão de antecedentes criminais, salvo para os fins previstos no mesmo dispositivo, e não terá efeitos civis (...).");

Q(P, "q9-ppe-59", J("art. 89"),
  "A suspensão condicional do processo pode ser proposta nos crimes em que a pena MÍNIMA cominada for",
  ["igual ou inferior a 1 ano, pelo período de 2 a 4 anos.", "igual ou inferior a 2 anos, por 1 a 2 anos.", "superior a 1 ano.", "igual ou inferior a 4 anos.", "de detenção apenas."],
  0, "Sursis processual: pena MÍNIMA ≤ 1 ano; período de prova de 2 a 4 anos; vale também fora do JECrim. (TJ-SP.)",
  "Art. 89. Nos crimes em que a pena mínima cominada for igual ou inferior a um ano, abrangidas ou não por esta Lei, o Ministério Público, ao oferecer a denúncia, poderá propor a suspensão do processo, por dois a quatro anos, desde que o acusado não esteja sendo processado ou não tenha sido condenado por outro crime (...).");

Q(P, "q9-ppe-60", J("art. 89, § 6º"),
  "Durante o prazo de suspensão condicional do processo,",
  ["corre a prescrição normalmente.", "não correrá a prescrição.", "o réu fica preso.", "o processo segue em paralelo.", "a pena é cumprida."],
  1, "Prescrição SUSPENSA durante o período de prova.",
  "§ 6º Não correrá a prescrição durante o prazo de suspensão do processo.");

Q(P, "q9-ppe-61", J("art. 82"),
  "Da decisão de rejeição da denúncia e da sentença no Juizado Especial Criminal caberá apelação, julgada por turma de três juízes, no prazo de",
  ["5 dias.", "8 dias.", "10 dias, com petição escrita contendo as razões e o pedido.", "15 dias.", "2 dias."],
  2, "Apelação no JECrim: 10 dias, já com as razões. Embargos de declaração: 5 dias.",
  "Art. 82. Da decisão de rejeição da denúncia ou queixa e da sentença caberá apelação, que poderá ser julgada por turma composta de três Juízes em exercício no primeiro grau de jurisdição, reunidos na sede do Juizado. § 1º A apelação será interposta no prazo de dez dias, contados da ciência da sentença pelo Ministério Público, pelo réu e seu defensor, por petição escrita, da qual constarão as razões e o pedido do recorrente.", false);

Q(P, "q9-ppe-62", J("art. 88"),
  "Dependerá de representação a ação penal relativa aos crimes de",
  ["lesões corporais graves.", "lesões corporais leves e lesões culposas.", "homicídio culposo.", "furto simples.", "ameaça qualificada."],
  1, "Art. 88 da Lei 9.099: lesão LEVE e lesão CULPOSA. (Exceção: violência doméstica contra a mulher — ação incondicionada.)",
  "Art. 88. Além das hipóteses do Código Penal e da legislação especial, dependerá de representação a ação penal relativa aos crimes de lesões corporais leves e lesões culposas.", false);

Q(P, "q9-ppe-63", A("art. 155"),
  "O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial,",
  ["podendo condenar apenas com base no inquérito.", "não podendo fundamentar a decisão exclusivamente nos elementos informativos da investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas.", "vinculando-se ao laudo pericial.", "apenas com prova documental.", "dispensada a fundamentação."],
  1, "Vedada condenação EXCLUSIVAMENTE com base no inquérito.",
  "Art. 155. O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas.", false);

Q(P, "q9-ppe-64", A("art. 158"),
  "Quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto,",
  ["salvo confissão do acusado.", "não podendo supri-lo a confissão do acusado.", "salvo se houver testemunhas.", "somente nos crimes dolosos.", "a critério do juiz."],
  1, "Confissão NÃO supre o exame de corpo de delito.",
  "Art. 158. Quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão do acusado.", false);

Q(P, "q9-ppe-65", A("art. 206"),
  "Podem recusar-se a depor como testemunha, salvo quando não for possível obter a prova de outro modo,",
  ["o vizinho e o amigo do acusado.", "o ascendente, o descendente, o afim em linha reta, o cônjuge, ainda que separado, o irmão, o pai, a mãe e o filho adotivo do acusado.", "o policial que fez a prisão.", "o empregador do réu.", "qualquer pessoa que não queira."],
  1, "Recusa permitida aos familiares próximos (art. 206); eles não prestam compromisso (art. 208).",
  "Art. 206. A testemunha não poderá eximir-se da obrigação de depor. Poderão, entretanto, recusar-se a fazê-lo o ascendente ou descendente, o afim em linha reta, o cônjuge, ainda que desquitado, o irmão e o pai, a mãe, ou o filho adotivo do acusado, salvo quando não for possível, por outro modo, obter-se ou integrar-se a prova do fato e de suas circunstâncias.", false);

Q(P, "q9-ppe-66", A("art. 207"),
  "São proibidas de depor as pessoas que, em razão de função, ministério, ofício ou profissão, devam guardar segredo,",
  ["em qualquer hipótese.", "salvo se, desobrigadas pela parte interessada, quiserem dar o seu testemunho.", "salvo ordem judicial.", "salvo se forem servidoras.", "salvo no Júri."],
  1, "Mesma lógica do Estatuto: desobrigada E querendo.",
  "Art. 207. São proibidas de depor as pessoas que, em razão de função, ministério, ofício ou profissão, devam guardar segredo, salvo se, desobrigadas pela parte interessada, quiserem dar o seu testemunho.", false);

Q(P, "q9-ppe-67", A("art. 185"),
  "O interrogatório do réu preso será realizado, em regra,",
  ["sempre por videoconferência.", "em sala própria, no estabelecimento em que estiver recolhido, desde que garantidas a segurança e a presença do defensor e a publicidade do ato.", "na delegacia.", "sem defensor.", "por escrito."],
  1, "Videoconferência é EXCEPCIONAL (§ 2º).",
  "§ 1º O interrogatório do réu preso será realizado, em sala própria, no estabelecimento em que estiver recolhido, desde que estejam garantidas a segurança do juiz, do membro do Ministério Público e dos auxiliares bem como a presença do defensor e a publicidade do ato.", false);

Q(P, "q9-ppe-68", A("art. 186, parágrafo único"),
  "O silêncio do acusado no interrogatório",
  ["importa confissão.", "não importará confissão e não poderá ser interpretado em prejuízo da defesa.", "agrava a pena.", "gera revelia.", "deve ser registrado como indício."],
  1, "Direito ao silêncio sem prejuízo.",
  "Parágrafo único. O silêncio, que não importará em confissão, não poderá ser interpretado em prejuízo da defesa.", false);

Q(P, "q9-ppe-69", A("art. 312"),
  "A prisão preventiva poderá ser decretada como garantia da ordem pública, da ordem econômica, por conveniência da instrução criminal ou para assegurar a aplicação da lei penal, quando houver",
  ["apenas clamor público.", "prova da existência do crime, indício suficiente de autoria e perigo gerado pelo estado de liberdade do imputado.", "confissão.", "reincidência apenas.", "pedido da vítima."],
  1, "Requisitos: materialidade + indícios de autoria + periculum libertatis.",
  "Art. 312. A prisão preventiva poderá ser decretada como garantia da ordem pública, da ordem econômica, por conveniência da instrução criminal ou para assegurar a aplicação da lei penal, quando houver prova da existência do crime e indício suficiente de autoria e de perigo gerado pelo estado de liberdade do imputado.", false);

Q(P, "q9-ppe-70", A("art. 311"),
  "Em qualquer fase da investigação policial ou do processo penal, a prisão preventiva poderá ser decretada pelo juiz",
  ["de ofício.", "a requerimento do MP, do querelante ou do assistente, ou por representação da autoridade policial.", "somente na fase processual.", "a pedido da vítima apenas.", "somente após a sentença."],
  1, "Após o Pacote Anticrime, NÃO há preventiva de ofício.",
  "Art. 311. Em qualquer fase da investigação policial ou do processo penal, caberá a prisão preventiva decretada pelo juiz, a requerimento do Ministério Público, do querelante ou do assistente, ou por representação da autoridade policial.", false);

Q(P, "q9-ppe-71", A("art. 10"),
  "O inquérito policial deverá terminar, estando o indiciado solto, no prazo de",
  ["10 dias.", "15 dias.", "30 dias.", "60 dias.", "90 dias."],
  2, "Preso: 10 dias. Solto: 30 dias (prorrogável pelo juiz).",
  "Art. 10. O inquérito deverá terminar no prazo de 10 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente (...), ou no prazo de 30 dias, quando estiver solto, mediante fiança ou sem ela.", false);

Q(P, "q9-ppe-72", A("art. 17"),
  "A autoridade policial poderá mandar arquivar autos de inquérito?",
  ["Sim, se não houver provas.", "Não.", "Sim, com anuência da vítima.", "Sim, após 30 dias.", "Sim, nos crimes culposos."],
  1, "Delegado NUNCA arquiva inquérito.",
  "Art. 17. A autoridade policial não poderá mandar arquivar autos de inquérito.", false);

Q(P, "q9-ppe-73", A("art. 46"),
  "Estando o réu preso, o prazo para oferecimento da denúncia será de",
  ["5 dias.", "10 dias.", "15 dias.", "30 dias.", "48 horas."],
  0, "Preso: 5 dias. Solto: 15 dias.",
  "Art. 46. O prazo para oferecimento da denúncia, estando o réu preso, será de 5 dias, contado da data em que o órgão do Ministério Público receber os autos do inquérito policial, e de 15 dias, se o réu estiver solto ou afiançado.", false);

Q(P, "q9-ppe-74", A("art. 38"),
  "Salvo disposição em contrário, o ofendido decairá do direito de queixa ou representação se não o exercer dentro de",
  ["3 meses.", "6 meses, contados do dia em que vier a saber quem é o autor do crime.", "1 ano.", "30 dias.", "2 anos."],
  1, "Decadência: 6 meses do conhecimento da autoria.",
  "Art. 38. Salvo disposição em contrário, o ofendido, ou seu representante legal, decairá no direito de queixa ou de representação, se não o exercer dentro do prazo de seis meses, contado do dia em que vier a saber quem é o autor do crime (...).", false);

Q(P, "q9-ppe-75", A("art. 25"),
  "A representação será irretratável",
  ["após o recebimento da denúncia.", "depois de oferecida a denúncia.", "após a sentença.", "nunca.", "após o inquérito."],
  1, "Retratável até o OFERECIMENTO da denúncia.",
  "Art. 25. A representação será irretratável, depois de oferecida a denúncia.", false);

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
