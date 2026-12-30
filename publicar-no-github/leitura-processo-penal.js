// =============================================================
// LEITURA DA LEI SECA – PROCESSO PENAL (CPP + Lei 9.099/95, parte criminal)
// Texto legal: domínio público. Anos = provas do TJ-SP já cobradas.
// Traz todos os dispositivos já cobrados e os principais não cobrados.
// ==trecho== = grifo do app. Dicas 💡 = comentários próprios do app.
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];
const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "processo-penal",
  titulo: "Processo Penal",
  sub: "CPP (juiz, MP, defensor, citações, procedimentos, júri, recursos, HC) e Lei 9.099/95 – Juizados Criminais",
  secoes: [

  { titulo: "CPP – Do juiz, do MP, do acusado e defensor e dos funcionários da justiça",
    arts: [
    A("251", "Poderes do juiz", [
      ["caput", "Ao juiz incumbirá prover à regularidade do processo e manter a ordem no curso dos respectivos atos, podendo, para tal fim, ==requisitar a força pública==."]
    ], ""),
    A("252", "Impedimento do juiz", [
      ["caput", "==O juiz não poderá exercer jurisdição no processo em que==:\nI – tiver funcionado seu ==cônjuge ou parente, consanguíneo ou afim, em linha reta ou colateral até o terceiro grau==, inclusive, como defensor ou advogado, órgão do Ministério Público, autoridade policial, auxiliar da justiça ou perito;\nII – ele próprio houver desempenhado qualquer dessas funções ou ==servido como testemunha==;\nIII – tiver funcionado como ==juiz de outra instância==, pronunciando-se, de fato ou de direito, sobre a questão;\nIV – ele próprio ou seu cônjuge ou parente, consanguíneo ou afim em linha reta ou colateral até o terceiro grau, inclusive, ==for parte ou diretamente interessado no feito==.", "07/13/14/18/21/23/24"]
    ], "IMPEDIMENTO = fatos objetivos DENTRO do processo (alguém da família atuou nele, o juiz foi testemunha, julgou em outra instância, é parte). Suspeição (art. 254) = relações FORA do processo (amizade, inimizade, credor...). Parentesco até o 3º grau."),
    A("253", "Juízos coletivos", [
      ["caput", "Nos ==juízos coletivos==, não poderão servir no mesmo processo os juízes que forem ==entre si parentes==, consanguíneos ou afins, em linha reta ou colateral ==até o terceiro grau==, inclusive.", "2011/17/18/23/24"]
    ], ""),
    A("254", "Suspeição do juiz", [
      ["caput", "O juiz ==dar-se-á por suspeito==, e, se não o fizer, ==poderá ser recusado por qualquer das partes==:\nI – se for ==amigo íntimo ou inimigo capital== de qualquer deles;\nII – se ele, seu cônjuge, ascendente ou descendente, estiver respondendo a processo por ==fato análogo==, sobre cujo caráter criminoso haja controvérsia;\nIII – se ele, seu cônjuge, ou parente, consanguíneo, ou afim, até o terceiro grau, inclusive, sustentar demanda ou responder a processo que tenha de ser julgado por qualquer das partes;\nIV – se tiver ==aconselhado== qualquer das partes;\nV – se for ==credor ou devedor, tutor ou curador==, de qualquer das partes;\nVI – se for ==sócio, acionista ou administrador== de sociedade interessada no processo.", "07/10/11/13/14/18/21/23/24"]
    ], "Um dos campeões da prova. Lista da suspeição: amigo íntimo/inimigo capital, fato análogo, demanda julgada pela parte, aconselhou, credor/devedor/tutor/curador, sócio/acionista/administrador."),
    A("255", "Fim do parentesco por afinidade", [
      ["caput", "O impedimento ou suspeição decorrente de parentesco por afinidade ==cessará pela dissolução do casamento== que lhe tiver dado causa, ==salvo sobrevindo descendentes==; mas, ainda que dissolvido o casamento sem descendentes, ==não funcionará como juiz o sogro, o padrasto, o cunhado, o genro ou enteado== de quem for parte no processo.", "2018/21/23/24"]
    ], "Regra: divórcio acaba com a afinidade. Exceções: se houve filhos, e — mesmo sem filhos — sogro, padrasto, cunhado, genro e enteado continuam impedidos."),
    A("256", "Suspeição provocada", [
      ["caput", "A suspeição ==não poderá ser declarada nem reconhecida, quando a parte injuriar o juiz ou de propósito der motivo para criá-la==.", "2011/18"]
    ], "Ninguém se beneficia da própria malícia: a parte não pode ofender o juiz para torná-lo suspeito."),
    A("257", "Funções do Ministério Público", [
      ["caput", "Ao Ministério Público cabe:\nI – promover, ==privativamente==, a ação penal pública, na forma estabelecida neste Código;\nII – ==fiscalizar a execução da lei==.", "2012/15"]
    ], ""),
    A("258", "Impedimento do MP", [
      ["caput", "Os órgãos do Ministério Público ==não funcionarão nos processos em que o juiz ou qualquer das partes for seu cônjuge, ou parente==, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, e a eles ==se estendem==, no que lhes for aplicável, as prescrições relativas à suspeição e aos impedimentos dos juízes.", "2023/24"]
    ], ""),
    A("261", "Defesa obrigatória", [
      ["caput", "==Nenhum acusado, ainda que ausente ou foragido, será processado ou julgado sem defensor==.", "2012/14/17/18/23/24"],
      ["Parágrafo único", "A defesa técnica, quando realizada por ==defensor público ou dativo==, será sempre exercida através de ==manifestação fundamentada==.", "2023"]
    ], "Mesmo foragido, o réu tem direito a defensor. Muito cobrado."),
    A("262", "Acusado menor", [
      ["caput", "Ao acusado menor ==dar-se-á curador==.", "2023"]
    ], ""),
    A("263", "Defensor nomeado pelo juiz", [
      ["caput", "Se o acusado não o tiver, ==ser-lhe-á nomeado defensor pelo juiz==, ressalvado o seu direito de, ==a todo tempo, nomear outro de sua confiança==, ou a si mesmo defender-se, ==caso tenha habilitação==.", "2015/18/23"],
      ["Parágrafo único", "O acusado, ==que não for pobre==, será obrigado a ==pagar os honorários do defensor dativo==, arbitrados pelo juiz."]
    ], "O réu pode se defender sozinho só se for advogado (tiver habilitação)."),
    A("265", "Abandono do processo pelo defensor", [
      ["caput", "O defensor ==não poderá abandonar o processo sem justo motivo, previamente comunicado ao juiz==, sob pena de responder por ==infração disciplinar== perante o órgão correicional competente.", "2024"],
      ["§ 1º", "A audiência ==poderá ser adiada== se, por motivo justificado, o defensor não puder comparecer.", "2018/23"],
      ["§ 2º", "Incumbe ao defensor ==provar o impedimento até a abertura da audiência==. Não o fazendo, o juiz não determinará o adiamento de ato algum do processo, devendo nomear defensor substituto, ainda que provisoriamente ou só para o efeito do ato."],
      ["§ 3º", "Em caso de abandono do processo pelo defensor, o acusado será ==intimado para constituir novo defensor==, se assim o quiser, e, na hipótese de não ser localizado, deverá ser nomeado ==defensor público ou advogado dativo== para a sua defesa.", "2024"]
    ], "A sanção pelo abandono é INFRAÇÃO DISCIPLINAR (não multa)."),
    A("266", "Constituição de defensor sem procuração", [
      ["caput", "A constituição de defensor ==independerá de instrumento de mandato==, se o acusado o ==indicar por ocasião do interrogatório==.", "2011/18"]
    ], "Indicou o advogado no interrogatório = dispensa procuração."),
    A("267", "Parentes do juiz como defensores", [
      ["caput", "Nos termos do art. 252, ==não funcionarão como defensores os parentes do juiz==.", "2024"]
    ], ""),
    A("274", "Funcionários da justiça", [
      ["caput", "As prescrições sobre ==suspeição dos juízes estendem-se aos serventuários e funcionários da justiça==, no que lhes for aplicável.", "2007/10/13/21/24"]
    ], "Importante para o escrevente: a suspeição também vale para os funcionários da justiça.")
  ]},

  { titulo: "CPP – Das citações e intimações",
    arts: [
    A("351", "Citação por mandado", [
      ["caput", "A citação inicial far-se-á ==por mandado==, quando o réu estiver ==no território sujeito à jurisdição do juiz== que a houver ordenado.", "2013/14/18"]
    ], ""),
    A("352", "Requisitos do mandado de citação", [
      ["caput", "O mandado de citação indicará:\nI – o nome do juiz;\nII – o nome do querelante nas ações iniciadas por queixa;\nIII – o nome do réu, ou, se for desconhecido, os seus ==sinais característicos==;\nIV – a residência do réu, se for conhecida;\nV – o fim para que é feita a citação;\nVI – o juízo e o lugar, o dia e a hora em que o réu deverá comparecer;\nVII – a ==subscrição do escrivão e a rubrica do juiz==.", "2007"]
    ], ""),
    A("353", "Citação por precatória", [
      ["caput", "Quando o réu estiver ==fora do território da jurisdição do juiz processante==, será citado mediante ==precatória==.", "2012/13/17"]
    ], ""),
    A("355", "Devolução da precatória", [
      ["caput", "A precatória será devolvida ao juiz deprecante, independentemente de traslado, depois de lançado o \"cumpra-se\" e de feita a citação por mandado do juiz deprecado."],
      ["§ 1º", "Verificado que o réu se encontra em território sujeito à jurisdição de outro juiz, a este remeterá o juiz deprecado os autos para efetivação da diligência, desde que haja tempo para fazer-se a citação (precatória itinerante)."],
      ["§ 2º", "Certificado pelo oficial de justiça que o ==réu se oculta== para não ser citado, a precatória será imediatamente devolvida, para o fim previsto no art. 362."]
    ], ""),
    A("357", "Requisitos da citação por mandado", [
      ["caput", "São requisitos da citação por mandado:\nI – ==leitura do mandado== ao citando pelo oficial e ==entrega da contrafé==, na qual se mencionarão dia e hora da citação;\nII – declaração do oficial, na certidão, da entrega da contrafé, e sua aceitação ou recusa.", "2007"]
    ], ""),
    A("358", "Citação do militar", [
      ["caput", "A citação do ==militar== far-se-á ==por intermédio do chefe do respectivo serviço==.", "2010/21/24"]
    ], "Militar: pelo chefe do serviço. Funcionário público (art. 359): é citado pessoalmente, e o chefe da repartição é apenas NOTIFICADO."),
    A("359", "Funcionário público acusado", [
      ["caput", "O dia designado para funcionário público comparecer em juízo, como acusado, será ==notificado assim a ele como ao chefe de sua repartição==."]
    ], ""),
    A("360", "Réu preso", [
      ["caput", "Se o réu estiver preso, será ==pessoalmente citado==.", "2013/18/21"]
    ], ""),
    A("361", "Citação por edital", [
      ["caput", "Se o réu ==não for encontrado==, será citado ==por edital, com o prazo de 15 (quinze) dias==.", "2010/13/23/24"]
    ], "Edital no CPP = 15 dias."),
    A("362", "Citação com hora certa", [
      ["caput", "Verificando que o ==réu se oculta para não ser citado==, o oficial de justiça certificará a ocorrência e procederá à ==citação com hora certa==, na forma estabelecida na lei processual civil.", "2007/10/21/23/24"],
      ["Parágrafo único", "Completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado ==defensor dativo==.", "2018/24"]
    ], "Não encontrado → edital (361). Se OCULTA → hora certa (362). Na hora certa o processo NÃO se suspende: nomeia-se defensor dativo."),
    A("363", "Formação do processo", [
      ["caput", "O processo terá ==completada a sua formação quando realizada a citação== do acusado.", "2015"],
      ["§ 1º", "Não sendo encontrado o acusado, será procedida a citação por edital."],
      ["§ 4º", "Comparecendo o acusado citado por edital, em qualquer tempo, o processo observará o disposto nos arts. 394 e seguintes deste Código."]
    ], ""),
    A("366", "Citado por edital que não comparece", [
      ["caput", "Se o acusado, ==citado por edital, não comparecer, nem constituir advogado==, ficarão ==suspensos o processo e o curso do prazo prescricional==, podendo o juiz determinar a ==produção antecipada das provas consideradas urgentes== e, se for o caso, decretar ==prisão preventiva==, nos termos do disposto no art. 312.", "2006/11/14/18/21/24"]
    ], "Clássico: edital + não compareceu + sem advogado = SUSPENDE processo E prescrição."),
    A("367", "Revelia", [
      ["caput", "O processo ==seguirá sem a presença do acusado== que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de ==mudança de residência, não comunicar o novo endereço== ao juízo.", "2013/21/23/24"]
    ], "Citado PESSOALMENTE e faltou = revelia, o processo segue. (Edital = suspende, art. 366.)"),
    A("368", "Acusado no estrangeiro", [
      ["caput", "Estando o acusado no ==estrangeiro, em lugar sabido==, será citado mediante ==carta rogatória==, ==suspendendo-se o curso do prazo de prescrição até o seu cumprimento==.", "2018/21/23"]
    ], ""),
    A("369", "Legações estrangeiras", [
      ["caput", "As citações que houverem de ser feitas em ==legações estrangeiras== serão efetuadas mediante ==carta rogatória==.", "2021/24"]
    ], ""),
    A("370", "Intimações", [
      ["caput", "Nas intimações dos acusados, das testemunhas e demais pessoas que devam tomar conhecimento de qualquer ato, será observado, no que for aplicável, o disposto no Capítulo anterior."],
      ["§ 1º", "A intimação do ==defensor constituído, do advogado do querelante e do assistente== far-se-á por ==publicação no órgão incumbido da publicidade dos atos judiciais== da comarca, incluindo, sob pena de nulidade, o nome do acusado."],
      ["§ 4º", "A intimação do ==Ministério Público e do defensor nomeado será pessoal==."]
    ], "Constituído = pela imprensa oficial. MP e defensor NOMEADO (dativo/público) = pessoal.")
  ]},

  { titulo: "CPP – Procedimento comum (instrução criminal)",
    arts: [
    A("394", "Espécies de procedimento", [
      ["caput", "O procedimento será comum ou especial."],
      ["§ 1º", "O procedimento comum será ordinário, sumário ou sumaríssimo:\nI – ==ordinário==, quando tiver por objeto crime cuja sanção máxima cominada for ==igual ou superior a 4 (quatro) anos== de pena privativa de liberdade;\nII – ==sumário==, quando tiver por objeto crime cuja sanção máxima cominada seja ==inferior a 4 (quatro) anos==;\nIII – ==sumaríssimo==, para as ==infrações penais de menor potencial ofensivo==, na forma da lei.", "2010/11/13/18/23"],
      ["§ 2º", "Aplica-se a todos os processos o procedimento comum, salvo disposições em contrário deste Código ou de lei especial.", "2013"],
      ["§ 4º", "As disposições dos ==arts. 395 a 398== deste Código aplicam-se a ==todos os procedimentos penais de primeiro grau==, ainda que não regulados neste Código.", "2021"],
      ["§ 5º", "Aplicam-se subsidiariamente aos procedimentos especial, sumário e sumaríssimo as disposições do procedimento ordinário."]
    ], "Pena MÁXIMA ≥ 4 anos = ordinário; < 4 anos = sumário; menor potencial ofensivo (máx. até 2 anos) = sumaríssimo."),
    A("394-A", "Prioridade de tramitação", [
      ["caput", "Os processos que apurem a prática de ==crime hediondo ou violência contra a mulher== terão ==prioridade de tramitação em todas as instâncias==.", "2023"],
      ["§ 1º", "Os processos que apurem violência contra a mulher independerão do pagamento de custas, taxas ou despesas processuais, salvo em caso de má-fé."]
    ], ""),
    A("395", "Rejeição da denúncia ou queixa", [
      ["caput", "A denúncia ou queixa será ==rejeitada== quando:\nI – for ==manifestamente inepta==;\nII – faltar ==pressuposto processual ou condição== para o exercício da ação penal; ou\nIII – faltar ==justa causa== para o exercício da ação penal.", "2010/17/18/21"]
    ], "Três hipóteses de rejeição: inépcia, falta de pressuposto/condição, falta de justa causa. Não confunda com absolvição sumária (art. 397)."),
    A("396", "Resposta à acusação", [
      ["caput", "Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para ==responder à acusação, por escrito, no prazo de 10 (dez) dias==.", "2015/24"],
      ["Parágrafo único", "No caso de ==citação por edital==, o prazo para a defesa começará a fluir a partir do ==comparecimento pessoal do acusado ou do defensor constituído==.", "2013"]
    ], "Resposta à acusação: 10 dias."),
    A("396-A", "Conteúdo da resposta", [
      ["caput", "Na resposta, o acusado poderá arguir preliminares e alegar tudo o que interesse à sua defesa, oferecer documentos e justificações, especificar as provas pretendidas e ==arrolar testemunhas==, qualificando-as e requerendo sua intimação, quando necessário.", "2013"],
      ["§ 2º", "Não apresentada a resposta no prazo legal, ou se o acusado, citado, não constituir defensor, o juiz ==nomeará defensor para oferecê-la==, concedendo-lhe vista dos autos por ==10 (dez) dias==."]
    ], ""),
    A("397", "Absolvição sumária", [
      ["caput", "Após o cumprimento do disposto no art. 396-A, e parágrafos, deste Código, o juiz deverá ==absolver sumariamente== o acusado quando verificar:\nI – a existência manifesta de causa ==excludente da ilicitude== do fato;\nII – a existência manifesta de causa ==excludente da culpabilidade== do agente, ==salvo inimputabilidade==;\nIII – que o fato narrado ==evidentemente não constitui crime==;\nIV – ==extinta a punibilidade== do agente.", "2014/17/18/21/24"]
    ], "Pegadinha: inimputabilidade NÃO gera absolvição sumária no procedimento comum (o inimputável pode receber medida de segurança)."),
    A("399", "Recebimento e audiência", [
      ["caput", "Recebida a denúncia ou queixa, o juiz designará dia e hora para a audiência, ordenando a intimação do acusado, de seu defensor, do Ministério Público e, se for o caso, do querelante e do assistente."],
      ["§ 2º", "==O juiz que presidiu a instrução deverá proferir a sentença== (identidade física do juiz)."]
    ], ""),
    A("400", "Audiência de instrução e julgamento", [
      ["caput", "Na audiência de instrução e julgamento, a ser realizada no prazo máximo de ==60 (sessenta) dias==, proceder-se-á à tomada de declarações do ==ofendido==, à inquirição das testemunhas arroladas pela ==acusação e pela defesa, nesta ordem==, ressalvado o disposto no art. 222 deste Código, bem como aos esclarecimentos dos peritos, às acareações e ao reconhecimento de pessoas e coisas, ==interrogando-se, em seguida, o acusado==."],
      ["§ 1º", "As provas serão produzidas ==numa só audiência==, podendo o juiz indeferir as consideradas irrelevantes, impertinentes ou protelatórias."]
    ], "Ordem: ofendido → testemunhas de acusação → de defesa → peritos/acareações/reconhecimento → INTERROGATÓRIO por último. Ordinário: 60 dias; sumário: 30 dias (art. 531)."),
    A("401", "Número de testemunhas (ordinário)", [
      ["caput", "Na instrução poderão ser inquiridas até ==8 (oito) testemunhas arroladas pela acusação e 8 (oito) pela defesa==.", "2007/10"],
      ["§ 1º", "Nesse número ==não se compreendem as que não prestem compromisso e as referidas==.", "2007/18"],
      ["§ 2º", "A parte ==poderá desistir== da inquirição de qualquer das testemunhas arroladas, ressalvado o disposto no art. 209 deste Código.", "2018"]
    ], "Ordinário: 8 + 8. Sumário: 5 + 5 (art. 532). Júri 1ª fase: 8; plenário: 5 (art. 422)."),
    A("403", "Alegações finais orais", [
      ["caput", "Não havendo requerimento de diligências, ou sendo indeferido, serão oferecidas ==alegações finais orais por 20 (vinte) minutos==, respectivamente, pela acusação e pela defesa, ==prorrogáveis por mais 10 (dez)==, proferindo o juiz, a seguir, sentença.", "2021/24"],
      ["§ 1º", "Havendo mais de um acusado, o tempo previsto para a defesa de cada um será individual."],
      ["§ 2º", "Ao assistente do Ministério Público, após a manifestação desse, serão concedidos 10 (dez) minutos, prorrogando-se por igual período o tempo de manifestação da defesa."],
      ["§ 3º", "O juiz poderá, considerada a complexidade do caso ou o número de acusados, conceder às partes o prazo de ==5 (cinco) dias sucessivamente para a apresentação de memoriais==. Nesse caso, terá o prazo de ==10 (dez) dias para proferir a sentença==.", "2021/24"]
    ], "20 + 10 minutos. Memoriais: 5 dias sucessivos; sentença em 10 dias."),
    A("405", "Registro da audiência", [
      ["caput", "Do ocorrido em audiência será lavrado termo em livro próprio, assinado pelo juiz e pelas partes, contendo breve resumo dos fatos relevantes nela ocorridos."],
      ["§ 1º", "Sempre que possível, o registro dos depoimentos do investigado, indiciado, ofendido e testemunhas será feito pelos meios ou recursos de ==gravação magnética, estenotipia, digital ou técnica similar, inclusive audiovisual==, destinada a obter maior fidelidade das informações.", "2011"],
      ["§ 2º", "No caso de registro por meio audiovisual, será encaminhado às partes cópia do registro original, ==sem necessidade de transcrição=="]
    ], "")
  ]},

  { titulo: "CPP – Tribunal do Júri",
    arts: [
    A("406", "Resposta no júri", [
      ["caput", "O juiz, ao receber a denúncia ou a queixa, ordenará a citação do acusado para responder a acusação, por escrito, no prazo de ==10 (dez) dias=="],
      ["§ 2º", "A acusação deverá arrolar testemunhas, ==até o máximo de 8 (oito)==, na denúncia ou na queixa."],
      ["§ 3º", "Na resposta, o acusado poderá arguir preliminares e alegar tudo que interesse a sua defesa, oferecer documentos e justificações, especificar as provas pretendidas e arrolar testemunhas, ==até o máximo de 8 (oito)==, qualificando-as e requerendo sua intimação, quando necessário.", "2012"]
    ], ""),
    A("408", "Defensor para a resposta", [
      ["caput", "Não apresentada a resposta no prazo legal, o juiz ==nomeará defensor para oferecê-la em até 10 (dez) dias==, concedendo-lhe vista dos autos.", "2021"]
    ], ""),
    A("412", "Prazo da primeira fase", [
      ["caput", "O procedimento relativo aos processos da competência do tribunal do júri será concluído no prazo máximo de ==90 dias=="]
    ], ""),
    A("413", "Pronúncia", [
      ["caput", "O juiz, fundamentadamente, ==pronunciará== o acusado, se convencido da ==materialidade do fato e da existência de indícios suficientes de autoria ou de participação==."],
      ["§ 1º", "A fundamentação da pronúncia limitar-se-á à indicação da materialidade do fato e da existência de indícios suficientes de autoria ou de participação, devendo o juiz declarar o dispositivo legal em que julgar incurso o acusado e especificar as circunstâncias qualificadoras e as causas de aumento de pena."]
    ], "Pronúncia = manda a júri. Impronúncia = falta prova. Absolvição sumária = prova da inocência. Desclassificação = não é crime do júri."),
    A("414", "Impronúncia", [
      ["caput", "Não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o juiz, fundamentadamente, ==impronunciará== o acusado.", "2023"],
      ["Parágrafo único", "Enquanto não ocorrer a extinção da punibilidade, ==poderá ser formulada nova denúncia ou queixa se houver prova nova=="]
    ], ""),
    A("415", "Absolvição sumária no júri", [
      ["caput", "O juiz, fundamentadamente, ==absolverá desde logo== o acusado, quando:\nI – provada a ==inexistência do fato==;\nII – provado ==não ser ele autor ou partícipe== do fato;\nIII – o fato ==não constituir infração penal==;\nIV – demonstrada ==causa de isenção de pena ou de exclusão do crime==.", "2018"],
      ["Parágrafo único", "Não se aplica o disposto no inciso IV ao caso de inimputabilidade prevista no caput do art. 26 do Código Penal, ==salvo quando esta for a única tese defensiva=="]
    ], ""),
    A("416", "Recurso contra impronúncia e absolvição sumária", [
      ["caput", "Contra a sentença de ==impronúncia ou de absolvição sumária caberá apelação==.", "2018/23/24"]
    ], "Impronúncia e absolvição sumária → APELAÇÃO. Pronúncia → RESE (art. 581, IV). Cai muito!"),
    A("419", "Desclassificação", [
      ["caput", "Quando o juiz se convencer, em discordância com a acusação, da existência de crime diverso dos referidos no § 1º do art. 74 deste Código e não for competente para o julgamento, ==remeterá os autos ao juiz que o seja==.", "2023"],
      ["Parágrafo único", "Remetidos os autos do processo a outro juiz, à disposição deste ficará o acusado preso."]
    ], ""),
    A("420", "Intimação da pronúncia", [
      ["caput", "A intimação da decisão de pronúncia será feita:\nI – ==pessoalmente ao acusado, ao defensor nomeado e ao Ministério Público==;\nII – ao defensor constituído, ao querelante e ao assistente do Ministério Público, na forma do disposto no § 1º do art. 370 deste Código.", "2023/24"],
      ["Parágrafo único", "Será ==intimado por edital o acusado solto que não for encontrado==.", "2024"]
    ], ""),
    A("421", "Preclusão da pronúncia", [
      ["caput", "Preclusa a decisão de pronúncia, os autos serão encaminhados ao ==juiz presidente do Tribunal do Júri==.", "2024"],
      ["§ 1º", "Ainda que preclusa a decisão de pronúncia, havendo ==circunstância superveniente que altere a classificação do crime==, o juiz ordenará a remessa dos autos ao Ministério Público.", "2024"]
    ], ""),
    A("422", "Preparação do plenário", [
      ["caput", "Ao receber os autos, o presidente do Tribunal do Júri determinará a intimação do órgão do Ministério Público ou do querelante, no caso de queixa, e do defensor, para, no prazo de ==5 (cinco) dias==, apresentarem rol de testemunhas que irão depor em plenário, ==até o máximo de 5 (cinco)==, oportunidade em que poderão juntar documentos e requerer diligência.", "2018"]
    ], "Plenário: 5 testemunhas, rol em 5 dias."),
    A("425", "Alistamento dos jurados", [
      ["caput", "Anualmente, serão alistados pelo presidente do Tribunal do Júri de ==800 a 1.500 jurados== nas comarcas de mais de 1.000.000 de habitantes, de ==300 a 700== nas comarcas de mais de 100.000 habitantes e de ==80 a 400== nas comarcas de menor população."]
    ], ""),
    A("426", "Lista geral dos jurados", [
      ["caput", "A lista geral dos jurados, com indicação das respectivas profissões, será publicada pela imprensa até o dia ==10 de outubro== de cada ano e divulgada em editais afixados à porta do Tribunal do Júri."],
      ["§ 1º", "A lista poderá ser alterada, de ofício ou mediante reclamação de qualquer do povo ao juiz presidente até o dia ==10 de novembro==, data de sua publicação definitiva."],
      ["§ 4º", "O jurado que tiver integrado o Conselho de Sentença nos ==12 (doze) meses== que antecederem à publicação da lista geral fica dela excluído."]
    ], ""),
    A("427", "Desaforamento", [
      ["caput", "Se o ==interesse da ordem pública== o reclamar ou houver ==dúvida sobre a imparcialidade do júri ou a segurança pessoal do acusado==, o ==Tribunal==, a requerimento do Ministério Público, do assistente, do querelante ou do acusado ou mediante representação do juiz competente, poderá determinar o desaforamento do julgamento para outra comarca ==da mesma região==, onde não existam aqueles motivos, ==preferindo-se as mais próximas==.", "2018/21"],
      ["§ 4º", "Na pendência de recurso contra a decisão de pronúncia ou quando efetivado o julgamento, não se admitirá o pedido de desaforamento, salvo, nesta última hipótese, quanto a fato ocorrido durante ou após a realização de julgamento anulado."]
    ], "Quem decide o desaforamento é o TRIBUNAL. Motivos: ordem pública, imparcialidade, segurança do réu e (art. 428) excesso de serviço por mais de 6 meses."),
    A("428", "Desaforamento por excesso de serviço", [
      ["caput", "O desaforamento também poderá ser determinado, em razão do comprovado ==excesso de serviço==, ouvidos o juiz presidente e a parte contrária, se o julgamento não puder ser realizado no prazo de ==6 (seis) meses==, contado do trânsito em julgado da decisão de pronúncia."]
    ], ""),
    A("429", "Preferência na pauta", [
      ["caput", "Salvo motivo relevante que autorize alteração na ordem dos julgamentos, terão preferência:\nI – os ==acusados presos==;\nII – dentre os acusados presos, aqueles que estiverem ==há mais tempo na prisão==;\nIII – em igualdade de condições, os ==precedentemente pronunciados==."]
    ], ""),
    A("433", "Sorteio dos jurados", [
      ["caput", "O sorteio, presidido pelo juiz, far-se-á ==a portas abertas==, cabendo-lhe retirar as cédulas até completar o número de ==25 (vinte e cinco) jurados==, para a reunião periódica ou extraordinária."],
      ["§ 2º", "A audiência de sorteio ==não será adiada pelo não comparecimento das partes=="]
    ], ""),
    A("436", "Serviço do júri", [
      ["caput", "O serviço do júri é ==obrigatório==. O alistamento compreenderá os cidadãos ==maiores de 18 (dezoito) anos de notória idoneidade==."],
      ["§ 2º", "A recusa injustificada ao serviço do júri acarretará ==multa no valor de 1 (um) a 10 (dez) salários mínimos==, a critério do juiz, de acordo com a condição econômica do jurado."]
    ], ""),
    A("437", "Isentos do serviço do júri", [
      ["caput", "Estão isentos do serviço do júri:\nI – o Presidente da República e os Ministros de Estado;\nII – os Governadores e seus respectivos Secretários;\nIII – os membros do Congresso Nacional, das Assembleias Legislativas e das Câmaras Distrital e Municipais;\nIV – os Prefeitos Municipais;\nV – os Magistrados e membros do Ministério Público e da Defensoria Pública;\nVI – os ==servidores do Poder Judiciário==, do Ministério Público e da Defensoria Pública;\nVII – as autoridades e os servidores da polícia e da segurança pública;\nVIII – os militares em serviço ativo;\nIX – os cidadãos ==maiores de 70 (setenta) anos que requeiram== sua dispensa;\nX – aqueles que o requererem, demonstrando justo impedimento."]
    ], "Como escrevente, você será isenta(o) do júri (inciso VI)."),
    A("438", "Escusa de consciência", [
      ["caput", "A recusa ao serviço do júri fundada em ==convicção religiosa, filosófica ou política== importará no dever de prestar ==serviço alternativo==, sob pena de ==suspensão dos direitos políticos==, enquanto não prestar o serviço imposto."]
    ], ""),
    A("447", "Composição do Tribunal do Júri", [
      ["caput", "O Tribunal do Júri é composto por ==1 (um) juiz togado==, seu presidente e por ==25 (vinte e cinco) jurados== que serão sorteados dentre os alistados, ==7 (sete) dos quais constituirão o Conselho de Sentença== em cada sessão de julgamento.", "2018"]
    ], "1 juiz + 25 jurados sorteados; 7 formam o Conselho de Sentença; mínimo de 15 presentes para instalar (art. 463)."),
    A("448", "Impedidos no mesmo Conselho", [
      ["caput", "São impedidos de servir no mesmo Conselho:\nI – marido e mulher;\nII – ascendente e descendente;\nIII – sogro e genro ou nora;\nIV – irmãos e cunhados, durante o cunhadio;\nV – tio e sobrinho;\nVI – padrasto, madrasta ou enteado.", "2024"],
      ["§ 1º", "O mesmo impedimento ocorrerá em relação às pessoas que mantenham ==união estável== reconhecida como entidade familiar."],
      ["§ 2º", "==Aplicar-se-á aos jurados o disposto sobre os impedimentos, a suspeição e as incompatibilidades dos juízes togados==.", "2018/24"]
    ], ""),
    A("449", "Jurado que não pode servir", [
      ["caput", "Não poderá servir o jurado que:\nI – tiver funcionado em ==julgamento anterior do mesmo processo==, independentemente da causa determinante do julgamento posterior;\nII – no caso do concurso de pessoas, houver integrado o Conselho de Sentença que ==julgou o outro acusado==;\nIII – tiver ==manifestado prévia disposição para condenar ou absolver== o acusado.", "2024"]
    ], ""),
    A("451", "Excluídos contam para o quórum", [
      ["caput", "Os jurados excluídos por impedimento, suspeição ou incompatibilidade ==serão considerados para a constituição do número legal== exigível para a realização da sessão.", "2024"]
    ], ""),
    A("452", "Mesmo Conselho para mais de um processo", [
      ["caput", "O mesmo Conselho de Sentença poderá conhecer de ==mais de um processo, no mesmo dia, se as partes o aceitarem==, hipótese em que seus integrantes deverão ==prestar novo compromisso==.", "2024"]
    ], ""),
    A("463", "Instalação da sessão", [
      ["caput", "Comparecendo, ==pelo menos, 15 (quinze) jurados==, o juiz presidente declarará instalados os trabalhos, anunciando o processo que será submetido a julgamento."]
    ], ""),
    A("468", "Recusas imotivadas", [
      ["caput", "À medida que as cédulas forem sendo retiradas da urna, o juiz presidente as lerá, e ==a defesa e, depois dela, o Ministério Público== poderão recusar os jurados sorteados, ==até 3 (três) cada parte, sem motivar a recusa=="]
    ], ""),
    A("477", "Tempo dos debates no plenário", [
      ["caput", "O tempo destinado à acusação e à defesa será de ==uma hora e meia para cada==, e de ==uma hora para a réplica== e outro tanto para a tréplica."],
      ["§ 2º", "Havendo mais de 1 (um) acusado, o tempo para a acusação e a defesa será ==acrescido de 1 (uma) hora== e elevado ao dobro o da réplica e da tréplica."]
    ], ""),
    A("479", "Documentos novos no plenário", [
      ["caput", "Durante o julgamento não será permitida a leitura de documento ou a exibição de objeto que não tiver sido juntado aos autos com a antecedência mínima de ==3 (três) dias úteis==, dando-se ciência à outra parte."]
    ], ""),
    A("483", "Ordem dos quesitos", [
      ["caput", "Os quesitos serão formulados na seguinte ordem, indagando sobre:\nI – a ==materialidade== do fato;\nII – a ==autoria ou participação==;\nIII – ==se o acusado deve ser absolvido==;\nIV – se existe causa de diminuição de pena alegada pela defesa;\nV – se existe circunstância qualificadora ou causa de aumento de pena reconhecidas na pronúncia ou em decisões posteriores que julgaram admissível a acusação."],
      ["§ 1º", "A resposta negativa, de ==mais de 3 (três) jurados==, a qualquer dos quesitos referidos nos incisos I e II encerra a votação e implica a absolvição do acusado."]
    ], ""),
    A("489", "Decisão por maioria", [
      ["caput", "As decisões do Tribunal do Júri serão tomadas ==por maioria de votos=="]
    ], ""),
    A("497", "Atribuições do juiz presidente", [
      ["caput", "São atribuições do juiz presidente do Tribunal do Júri, além de outras expressamente referidas neste Código:\nI – regular a polícia das sessões e prender os desobedientes;\nII – requisitar o auxílio da força pública, que ficará sob sua exclusiva autoridade;\nIII – dirigir os debates, intervindo em caso de abuso, excesso de linguagem ou mediante requerimento de uma das partes;\nV – nomear defensor ao acusado, quando considerá-lo indefeso, podendo, neste caso, dissolver o Conselho e designar novo dia para o julgamento;\nXII – regulamentar, durante os debates, a intervenção de uma das partes, quando a outra estiver com a palavra, podendo conceder até ==3 (três) minutos para cada aparte== requerido, que serão acrescidos ao tempo desta última."]
    ], "")
  ]},

  { titulo: "CPP – Processo sumário e restauração de autos",
    arts: [
    A("531", "Audiência no sumário", [
      ["caput", "Na audiência de instrução e julgamento, a ser realizada no prazo máximo de ==30 (trinta) dias==, proceder-se-á à tomada de declarações do ofendido, se possível, à inquirição das testemunhas arroladas pela acusação e pela defesa, nesta ordem, bem como aos esclarecimentos dos peritos, às acareações e ao reconhecimento de pessoas e coisas, interrogando-se, em seguida, o acusado e procedendo-se, finalmente, ao debate."]
    ], ""),
    A("532", "Testemunhas no sumário", [
      ["caput", "Na instrução, poderão ser inquiridas até ==5 (cinco) testemunhas arroladas pela acusação e 5 (cinco) pela defesa==.", "2010"]
    ], ""),
    A("534", "Alegações finais no sumário", [
      ["caput", "As alegações finais serão ==orais==, concedendo-se a palavra, respectivamente, à acusação e à defesa, pelo prazo de ==20 (vinte) minutos, prorrogáveis por mais 10 (dez)==, proferindo o juiz, a seguir, sentença.", "2021/23"],
      ["§ 1º", "Havendo mais de um acusado, o tempo previsto para a defesa de cada um ==será individual==.", "2023"]
    ], ""),
    A("538", "Remessa do Juizado ao juízo comum", [
      ["caput", "Nas infrações penais de menor potencial ofensivo, quando o juizado especial criminal encaminhar ao juízo comum as peças existentes para a adoção de outro procedimento, observar-se-á o ==procedimento sumário== previsto neste Capítulo.", "2015/23"]
    ], "Saiu do JECrim para o juízo comum (ex.: réu não encontrado) → segue o rito SUMÁRIO."),
    A("541", "Restauração de autos", [
      ["caput", "Os autos originais de processo penal ==extraviados ou destruídos==, em primeira ou segunda instância, ==serão restaurados==.", "2023"],
      ["§ 1º", "Se existir e for exibida ==cópia autêntica ou certidão== do processo, será uma ou outra ==considerada como original=="],
      ["§ 3º", "Proceder-se-á à restauração ==na primeira instância, ainda que os autos se tenham extraviado na segunda=="]
    ], ""),
    A("543", "Diligências da restauração", [
      ["caput", "O juiz determinará as diligências necessárias para a restauração, observando-se o seguinte:\nI – caso ainda não tenha sido proferida a sentença, ==reinquirir-se-ão as testemunhas== podendo ser substituídas as que tiverem falecido ou se encontrarem em lugar não sabido;\nII – os exames periciais, quando possível, serão repetidos, e ==de preferência pelos mesmos peritos==;\nIII – a prova documental será reproduzida por meio de cópia autêntica ou, quando impossível, por meio de testemunhas;\nIV – poderão também ser inquiridas sobre os atos do processo as autoridades, os serventuários, os peritos e mais pessoas que tenham nele funcionado;\nV – o Ministério Público e as partes poderão oferecer testemunhas e produzir documentos, para provar o teor do processo extraviado ou destruído.", "2023"]
    ], ""),
    A("546", "Responsáveis pelo extravio", [
      ["caput", "Os causadores de extravio de autos responderão pelas ==custas, em dobro==, sem prejuízo da responsabilidade criminal."]
    ], ""),
    A("547", "Valor dos autos restaurados", [
      ["caput", "Julgada a restauração, os autos respectivos ==valerão pelos originais==."],
      ["Parágrafo único", "Se no curso da restauração aparecerem os autos originais, ==nestes continuará o processo==, apensos a eles os autos da restauração."]
    ], ""),
    A("548", "Sentença em execução", [
      ["caput", "Até à decisão que julgue restaurados os autos, a ==sentença condenatória em execução continuará a produzir efeito==, desde que conste da respectiva guia arquivada na cadeia ou na penitenciária, onde o réu estiver cumprindo a pena, ou de registro que torne a sua existência inequívoca.", "2023"]
    ], "")
  ]},

  { titulo: "CPP – Recursos",
    arts: [
    A("574", "Recurso de ofício", [
      ["caput", "Os recursos serão ==voluntários==, excetuando-se os seguintes casos, em que deverão ser interpostos, ==de ofício, pelo juiz==:\nI – da sentença que ==conceder habeas corpus==;\nII – da que absolver desde logo o réu com fundamento na existência de circunstância que exclua o crime ou isente o réu de pena.", "2007/21"]
    ], ""),
    A("576", "MP não desiste", [
      ["caput", "==O Ministério Público não poderá desistir de recurso que haja interposto==.", "2011/13"]
    ], ""),
    A("577", "Legitimidade e interesse", [
      ["caput", "O recurso poderá ser interposto pelo Ministério Público, ou pelo querelante, ou pelo réu, seu procurador ou seu defensor."],
      ["Parágrafo único", "Não se admitirá, entretanto, recurso da parte que ==não tiver interesse== na reforma ou modificação da decisão.", "2011"]
    ], ""),
    A("578", "Forma de interposição", [
      ["caput", "O recurso será interposto ==por petição ou por termo nos autos==, assinado pelo recorrente ou por seu representante.", "2013"],
      ["§ 1º", "Não sabendo ou não podendo o réu assinar o nome, o termo será assinado por alguém, a seu rogo, na presença de ==duas testemunhas=="]
    ], ""),
    A("579", "Fungibilidade", [
      ["caput", "==Salvo a hipótese de má-fé==, a parte ==não será prejudicada pela interposição de um recurso por outro==.", "2006/11"],
      ["Parágrafo único", "Se o juiz, desde logo, reconhecer a impropriedade do recurso interposto pela parte, mandará processá-lo de acordo com o rito do recurso cabível."]
    ], ""),
    A("580", "Efeito extensivo", [
      ["caput", "No caso de concurso de agentes, a decisão do recurso interposto por um dos réus, se fundado em motivos que ==não sejam de caráter exclusivamente pessoal, aproveitará aos outros==.", "2018"]
    ], ""),
    A("581", "Recurso em sentido estrito (RESE)", [
      ["caput", "Caberá recurso, no sentido estrito, da decisão, despacho ou sentença:\nI – que ==não receber a denúncia ou a queixa==;\nII – que concluir pela ==incompetência do juízo==;\nIII – que julgar procedentes as exceções, ==salvo a de suspeição==;\nIV – que ==pronunciar== o réu;\nV – que conceder, negar, arbitrar, cassar ou julgar inidônea a ==fiança==, indeferir requerimento de prisão preventiva ou revogá-la, conceder liberdade provisória ou relaxar a prisão em flagrante;\nVII – que julgar quebrada a fiança ou perdido o seu valor;\nVIII – que ==decretar a prescrição== ou julgar, por outro modo, extinta a punibilidade;\nIX – que indeferir o pedido de reconhecimento da prescrição ou de outra causa extintiva da punibilidade;\nX – que ==conceder ou negar a ordem de habeas corpus==;\nXIII – que anular o processo da instrução criminal, no todo ou em parte;\nXIV – que ==incluir jurado na lista geral ou desta o excluir==;\nXV – que ==denegar a apelação ou a julgar deserta==;\nXVI – que ordenar a suspensão do processo, em virtude de questão prejudicial;\nXVIII – que decidir o incidente de falsidade;\nXXV – que recusar homologação à proposta de ==acordo de não persecução penal==.", "2006/13/21/23/24"]
    ], "Decore os mais cobrados: NÃO receber denúncia (receber não cabe RESE), incompetência, PRONÚNCIA, fiança/prisão, prescrição, HC, jurado na lista, denegar apelação, recusar ANPP."),
    A("586", "Prazo do RESE", [
      ["caput", "O recurso voluntário poderá ser interposto no prazo de ==5 dias==."],
      ["Parágrafo único", "No caso do art. 581, XIV, o prazo será de ==vinte dias==, contado da data da publicação definitiva da lista de jurados."]
    ], ""),
    A("588", "Razões do RESE", [
      ["caput", "Dentro de ==2 dias==, contados da interposição do recurso, ou do dia em que o escrivão, extraído o traslado, o fizer com vista ao recorrente, este oferecerá as razões e, em seguida, será aberta vista ao recorrido por igual prazo.", "2013"]
    ], ""),
    A("589", "Juízo de retratação", [
      ["caput", "Com a resposta do recorrido ou sem ela, será o recurso concluso ao juiz, que, ==dentro de dois dias, reformará ou sustentará o seu despacho==, mandando instruir o recurso com os traslados que lhe parecerem necessários.", "2018"],
      ["Parágrafo único", "Se o juiz reformar o despacho recorrido, a parte contrária, por simples petição, poderá recorrer da nova decisão, se couber recurso, ==não sendo mais lícito ao juiz modificá-la=="]
    ], "RESE: interposição 5 dias, razões 2 dias, retratação do juiz em 2 dias."),
    A("593", "Apelação", [
      ["caput", "Caberá apelação no prazo de ==5 (cinco) dias==:\nI – das ==sentenças definitivas de condenação ou absolvição== proferidas por juiz singular;\nII – das decisões definitivas, ou com força de definitivas, proferidas por juiz singular ==nos casos não previstos no Capítulo anterior==;", "2013/23/24"],
      ["III", "das decisões do ==Tribunal do Júri==, quando:\na) ocorrer ==nulidade posterior à pronúncia==;\nb) for a sentença do juiz-presidente contrária à lei expressa ou à decisão dos jurados;\nc) houver erro ou injustiça no tocante à aplicação da pena ou da medida de segurança;\nd) for a decisão dos jurados ==manifestamente contrária à prova dos autos==.", "2007"],
      ["§ 3º", "Se a apelação se fundar no nº III, d, deste artigo, e o tribunal ad quem se convencer de que a decisão dos jurados é manifestamente contrária à prova dos autos, dar-lhe-á provimento para sujeitar o réu a ==novo julgamento==; não se admite, porém, pelo mesmo motivo, ==segunda apelação=="],
      ["§ 4º", "Quando cabível a apelação, ==não poderá ser usado o recurso em sentido estrito==, ainda que somente de parte da decisão se recorra."]
    ], "Apelação: 5 dias para interpor; razões em 8 dias (art. 600)."),
    A("598", "Apelação do ofendido", [
      ["caput", "Nos crimes de competência do Tribunal do Júri, ou do juiz singular, se da sentença não for interposta apelação pelo Ministério Público no prazo legal, o ofendido ou qualquer das pessoas enumeradas no art. 31, ainda que não se tenha habilitado como assistente, poderá interpor apelação, que ==não terá, porém, efeito suspensivo==."],
      ["Parágrafo único", "O prazo para interposição desse recurso será de ==quinze dias== e correrá do dia em que terminar o do Ministério Público."]
    ], ""),
    A("599", "Apelação total ou parcial", [
      ["caput", "As apelações poderão ser interpostas ==quer em relação a todo o julgado, quer em relação a parte dele==.", "2007"]
    ], ""),
    A("600", "Razões da apelação", [
      ["caput", "Assinado o termo de apelação, o apelante e, depois dele, o apelado terão o prazo de ==oito dias cada um para oferecer razões==, salvo nos processos de ==contravenção==, em que o prazo será de ==três dias==.", "2018"],
      ["§ 1º", "Se houver assistente, este arrazoará, no prazo de ==três dias==, após o Ministério Público."],
      ["§ 4º", "Se o apelante declarar, na petição ou no termo, ao interpor a apelação, que deseja ==arrazoar na superior instância== serão os autos remetidos ao tribunal ad quem onde será aberta vista às partes."]
    ], ""),
    A("609", "Embargos infringentes e de nulidade", [
      ["caput", "Os recursos, apelações e embargos serão julgados pelos Tribunais de Justiça, câmaras ou turmas criminais, de acordo com a competência estabelecida nas leis de organização judiciária."],
      ["Parágrafo único", "Quando ==não for unânime a decisão de segunda instância, desfavorável ao réu==, admitem-se ==embargos infringentes e de nulidade==, que poderão ser opostos dentro de ==10 (dez) dias==, a contar da publicação de acórdão. Se o desacordo for parcial, os embargos serão restritos à matéria objeto de divergência.", "2012/21"]
    ], "Só para a DEFESA (decisão desfavorável ao réu), não unânime, 10 dias."),
    A("615", "Empate no colegiado", [
      ["caput", "O tribunal decidirá por maioria de votos."],
      ["§ 1º", "Em todos os julgamentos em matéria penal ou processual penal em órgãos colegiados, havendo ==empate, prevalecerá a decisão mais favorável ao indivíduo imputado==."]
    ], ""),
    A("616", "Diligências na apelação", [
      ["caput", "No julgamento das apelações poderá o tribunal, câmara ou turma proceder a ==novo interrogatório do acusado, reinquirir testemunhas ou determinar outras diligências==.", "2017/18"]
    ], ""),
    A("617", "Proibição da reformatio in pejus", [
      ["caput", "O tribunal, câmara ou turma atenderá nas suas decisões ao disposto nos arts. 383, 386 e 387, no que for aplicável, ==não podendo, porém, ser agravada a pena, quando somente o réu houver apelado== da sentença.", "2017"]
    ], "Recurso só do réu nunca piora a situação dele."),
    A("619", "Embargos de declaração", [
      ["caput", "Aos acórdãos proferidos pelos Tribunais de Apelação, câmaras ou turmas, poderão ser opostos embargos de declaração, no prazo de ==02 dias== contados da sua publicação, quando houver na sentença ==ambiguidade, obscuridade, contradição ou omissão==.", "2024"]
    ], "CPP: embargos de declaração em 2 dias. Na Lei 9.099: 5 dias (art. 83)."),
    A("621", "Revisão criminal – cabimento", [
      ["caput", "A revisão dos processos findos será admitida:\nI – quando a sentença condenatória for ==contrária ao texto expresso da lei penal ou à evidência dos autos==;\nII – quando a sentença condenatória se fundar em depoimentos, exames ou documentos ==comprovadamente falsos==;\nIII – quando, após a sentença, se descobrirem ==novas provas de inocência== do condenado ou de circunstância que determine ou autorize diminuição especial da pena.", "2021/23/24"]
    ], "Revisão é só a favor do condenado (pro reo)."),
    A("622", "Revisão a qualquer tempo", [
      ["caput", "A revisão poderá ser requerida ==em qualquer tempo, antes da extinção da pena ou após==.", "2017/18/23"],
      ["Parágrafo único", "==Não será admissível a reiteração do pedido, salvo se fundado em novas provas=="]
    ], ""),
    A("623", "Quem pede a revisão", [
      ["caput", "A revisão poderá ser pedida ==pelo próprio réu ou por procurador legalmente habilitado== ou, no caso de morte do réu, pelo ==cônjuge, ascendente, descendente ou irmão==.", "2017/18/23"]
    ], "O próprio réu pode pedir, mesmo sem advogado (STF admite). Morte: CADI (cônjuge, ascendente, descendente, irmão)."),
    A("625", "Processamento da revisão", [
      ["caput", "O requerimento será distribuído a um relator e a um revisor, devendo funcionar como relator um desembargador que ==não tenha pronunciado decisão em qualquer fase do processo=="],
      ["§ 3º", "Se o relator julgar insuficientemente instruído o pedido e inconveniente ao interesse da justiça que se apensem os autos originais, ==indeferi-lo-á in limine==, dando recurso para as câmaras reunidas ou para o tribunal, conforme o caso.", "2023"],
      ["§ 5º", "Se o requerimento não for indeferido in limine, abrir-se-á vista dos autos ao ==procurador-geral, que dará parecer no prazo de dez dias==. Em seguida, examinados os autos, sucessivamente, em igual prazo, pelo relator e revisor, julgar-se-á o pedido na sessão que o presidente designar.", "2023"]
    ], ""),
    A("626", "Resultado da revisão", [
      ["caput", "Julgando procedente a revisão, o tribunal poderá ==alterar a classificação da infração, absolver o réu, modificar a pena ou anular o processo==."],
      ["Parágrafo único", "De qualquer maneira, ==não poderá ser agravada a pena== imposta pela decisão revista.", "2017"]
    ], ""),
    A("630", "Indenização na revisão", [
      ["caput", "O tribunal, ==se o interessado o requerer==, poderá reconhecer o direito a uma ==justa indenização pelos prejuízos sofridos==.", "2017/23"],
      ["§ 2º", "A indenização ==não será devida==:\na) se o erro ou a injustiça da condenação proceder de ato ou falta imputável ao ==próprio impetrante==, como a confissão ou a ocultação de prova em seu poder;\nb) se a acusação houver sido ==meramente privada=="]
    ], ""),
    A("639", "Carta testemunhável", [
      ["caput", "Dar-se-á carta testemunhável:\nI – da decisão que ==denegar o recurso==;\nII – da que, admitindo embora o recurso, ==obstar à sua expedição e seguimento== para o juízo ad quem."]
    ], "Requerida ao escrivão em 48 horas (art. 640). Não tem efeito suspensivo (art. 646).")
  ]},

  { titulo: "CPP – Habeas corpus",
    arts: [
    A("647", "Cabimento do HC", [
      ["caput", "Dar-se-á habeas corpus sempre que alguém sofrer ou se achar na ==iminência de sofrer violência ou coação ilegal na sua liberdade de ir e vir==, ==salvo nos casos de punição disciplinar=="]
    ], ""),
    A("647-A", "HC de ofício", [
      ["caput", "No âmbito de sua competência jurisdicional, qualquer autoridade judicial poderá ==expedir de ofício ordem de habeas corpus, individual ou coletivo==, quando, no curso de qualquer processo judicial, verificar que, por violação ao ordenamento jurídico, alguém sofre ou se acha ameaçado de sofrer violência ou coação em sua liberdade de locomoção."],
      ["Parágrafo único", "A ordem de habeas corpus poderá ser concedida de ofício pelo juiz ou pelo tribunal em processo de competência originária ou recursal, ==ainda que não conhecidos a ação ou o recurso== em que veiculado o pedido de cessação de coação ilegal.", "2024"]
    ], ""),
    A("648", "Coação ilegal", [
      ["caput", "A coação considerar-se-á ilegal:\nI – quando não houver justa causa;\nII – quando alguém estiver preso por mais tempo do que determina a lei;\nIII – quando quem ordenar a coação não tiver competência para fazê-lo;\nIV – quando houver cessado o motivo que autorizou a coação;\nV – quando não for alguém admitido a prestar fiança, nos casos em que a lei a autoriza;\nVI – quando o processo for manifestamente nulo;\nVII – quando extinta a punibilidade."]
    ], ""),
    A("649", "Ordem imediata", [
      ["caput", "O juiz ou o tribunal, dentro dos limites da sua jurisdição, fará passar ==imediatamente== a ordem impetrada, nos casos em que tenha cabimento, ==seja qual for a autoridade coatora==.", "2024"]
    ], ""),
    A("654", "Quem impetra o HC", [
      ["caput", "O habeas corpus poderá ser impetrado ==por qualquer pessoa, em seu favor ou de outrem, bem como pelo Ministério Público==.", "2021/24"],
      ["§ 2º", "Os juízes e os tribunais têm competência para ==expedir de ofício== ordem de habeas corpus, quando no curso de processo verificarem que alguém sofre ou está na iminência de sofrer coação ilegal."]
    ], "Qualquer pessoa, mesmo sem advogado, inclusive o próprio preso."),
    A("660", "Decisão do HC", [
      ["caput", "Efetuadas as diligências, e interrogado o paciente, o juiz decidirá, fundamentadamente, dentro de ==24 (vinte e quatro) horas=="],
      ["§ 4º", "Se a ordem de habeas corpus for concedida para evitar ameaça de violência ou coação ilegal, dar-se-á ao paciente ==salvo-conduto== assinado pelo juiz."]
    ], ""),
    A("664", "Julgamento do HC no tribunal", [
      ["caput", "Recebidas as informações, ou dispensadas, o habeas corpus será julgado ==na primeira sessão==, podendo, entretanto, adiar-se o julgamento para a sessão seguinte."],
      ["Atualização", "O antigo parágrafo único foi substituído pelos §§ 1º a 3º (Lei nº 15.605/2026). Em resumo: o impetrante que pedir na petição será avisado da data do julgamento e poderá fazer ==sustentação oral==."]
    ], "Empate: vale a regra do art. 615, § 1º: prevalece a decisão mais favorável ao paciente.")
  ]},

  { titulo: "Lei 9.099/95 – Juizados Especiais Criminais",
    arts: [
    A("60", "Competência do JECrim", [
      ["caput", "O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a ==conciliação, o julgamento e a execução== das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência."],
      ["Parágrafo único", "Na reunião de processos, perante o juízo comum ou o tribunal do júri, decorrentes da aplicação das regras de conexão e continência, ==observar-se-ão os institutos da transação penal e da composição dos danos civis==.", "2018/21"]
    ], ""),
    A("61", "Menor potencial ofensivo", [
      ["caput", "Consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, ==as contravenções penais e os crimes a que a lei comine pena máxima não superior a 02 (dois) anos==, cumulada ou não com multa.", "2010/11/13/18/21/23"]
    ], "Todas as contravenções + crimes com pena MÁXIMA até 2 anos."),
    A("62", "Critérios do Juizado", [
      ["caput", "O processo perante o Juizado Especial orientar-se-á pelos critérios da ==oralidade, simplicidade, informalidade, economia processual e celeridade==, objetivando, sempre que possível, a ==reparação dos danos== sofridos pela vítima e a aplicação de ==pena não privativa de liberdade==.", "2015/17"]
    ], "Os mesmos 5 critérios do Juizado Cível (art. 2º): OSIEC – Oralidade, Simplicidade, Informalidade, Economia processual e Celeridade. No criminal, somam-se os objetivos: reparar o dano e evitar a prisão."),
    A("63", "Competência territorial", [
      ["caput", "A competência do Juizado será determinada pelo ==lugar em que foi praticada a infração penal==.", "2013"]
    ], ""),
    A("64", "Atos em horário noturno", [
      ["caput", "Os atos processuais serão públicos e poderão realizar-se em ==horário noturno e em qualquer dia da semana==, conforme dispuserem as normas de organização judiciária.", "2006/23"]
    ], ""),
    A("65", "Validade dos atos", [
      ["caput", "Os atos processuais serão válidos sempre que preencherem as finalidades para as quais foram realizados, atendidos os critérios indicados no art. 62 desta Lei.", "2006"],
      ["§ 1º", "==Não se pronunciará qualquer nulidade sem que tenha havido prejuízo==.", "2006"],
      ["§ 2º", "A prática de atos processuais em outras comarcas poderá ser solicitada por ==qualquer meio hábil de comunicação==.", "2006"],
      ["§ 3º", "Serão objeto de registro escrito ==exclusivamente os atos havidos por essenciais==. Os atos realizados em audiência de instrução e julgamento poderão ser gravados em fita magnética ou equivalente.", "2006"]
    ], ""),
    A("66", "Citação no JECrim", [
      ["caput", "A citação será ==pessoal== e far-se-á no próprio Juizado, sempre que possível, ou por mandado.", "2013/23"],
      ["Parágrafo único", "==Não encontrado o acusado para ser citado, o Juiz encaminhará as peças existentes ao Juízo comum== para adoção do procedimento previsto em lei.", "2018/23"]
    ], "No JECrim NÃO existe citação por edital: réu não encontrado → vai para o juízo comum (rito sumário, art. 538 do CPP)."),
    A("69", "Termo circunstanciado", [
      ["caput", "A autoridade policial que tomar conhecimento da ocorrência lavrará ==termo circunstanciado== e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários."],
      ["Parágrafo único", "Ao autor do fato que, após a lavratura do termo, for imediatamente encaminhado ao juizado ou assumir o compromisso de a ele comparecer, ==não se imporá prisão em flagrante, nem se exigirá fiança==. Em caso de violência doméstica, o juiz poderá determinar, como medida de cautela, seu afastamento do lar, domicílio ou local de convivência com a vítima.", "2021"]
    ], ""),
    A("72", "Audiência preliminar", [
      ["caput", "Na audiência preliminar, presente o representante do Ministério Público, o autor do fato e a vítima e, se possível, o responsável civil, acompanhados por seus advogados, o Juiz esclarecerá sobre a possibilidade da ==composição dos danos e da aceitação da proposta de aplicação imediata de pena não privativa de liberdade==.", "2007/23"]
    ], ""),
    A("73", "Conciliadores", [
      ["caput", "A conciliação será conduzida pelo Juiz ou por conciliador sob sua orientação."],
      ["Parágrafo único", "Os conciliadores são auxiliares da Justiça, recrutados, na forma da lei local, preferentemente entre bacharéis em Direito, ==excluídos os que exerçam funções na administração da Justiça Criminal=="]
    ], ""),
    A("74", "Composição dos danos civis", [
      ["caput", "A composição dos danos civis será reduzida a escrito e, homologada pelo Juiz mediante ==sentença irrecorrível==, terá eficácia de ==título a ser executado no juízo civil== competente.", "2014/24"],
      ["Parágrafo único", "Tratando-se de ação penal de ==iniciativa privada ou de ação penal pública condicionada à representação==, o acordo homologado ==acarreta a renúncia ao direito de queixa ou representação==.", "2018/24"]
    ], "Na ação pública INCONDICIONADA, a composição não impede a ação penal."),
    A("75", "Representação verbal", [
      ["caput", "Não obtida a composição dos danos civis, será dada imediatamente ao ofendido a oportunidade de exercer o direito de ==representação verbal==, que será reduzida a termo.", "2024"],
      ["Parágrafo único", "O não oferecimento da representação na audiência preliminar ==não implica decadência do direito==, que poderá ser exercido no prazo previsto em lei."]
    ], ""),
    A("76", "Transação penal", [
      ["caput", "Havendo representação ou tratando-se de crime de ação penal pública incondicionada, não sendo caso de arquivamento, o ==Ministério Público poderá propor a aplicação imediata de pena restritiva de direitos ou multas==, a ser especificada na proposta.", "2024"],
      ["§ 1º", "Nas hipóteses de ser a pena de multa a única aplicável, o Juiz poderá ==reduzi-la até a metade=="],
      ["§ 2º", "Não se admitirá a proposta se ficar comprovado:\nI – ter sido o autor da infração ==condenado, pela prática de crime, à pena privativa de liberdade, por sentença definitiva==;\nII – ter sido o agente ==beneficiado anteriormente, no prazo de 5 anos==, pela aplicação de pena restritiva ou multa, nos termos deste artigo;\nIII – não indicarem os antecedentes, a conduta social e a personalidade do agente, bem como os motivos e as circunstâncias, ser necessária e suficiente a adoção da medida."],
      ["§ 4º", "Acolhendo a proposta do Ministério Público aceita pelo autor da infração, o Juiz aplicará a pena restritiva de direitos ou multa, que ==não importará em reincidência==, sendo registrada apenas para impedir novamente o mesmo benefício ==no prazo de 5 anos==.", "2021/24"],
      ["§ 5º", "Da sentença prevista no parágrafo anterior caberá a ==apelação== referida no art. 82 desta Lei."],
      ["§ 6º", "A imposição da sanção de que trata o § 4º ==não constará de certidão de antecedentes criminais==, salvo para os fins previstos no mesmo dispositivo, e ==não terá efeitos civis=="]
    ], "Transação: não gera reincidência nem antecedentes; impede novo benefício por 5 anos."),
    A("77", "Denúncia oral", [
      ["caput", "Na ação penal de iniciativa pública, quando não houver aplicação de pena, pela ausência do autor do fato, ou pela não ocorrência da hipótese prevista no art. 76 desta Lei, o Ministério Público oferecerá ao Juiz, de imediato, ==denúncia oral==, se não houver necessidade de diligências imprescindíveis."],
      ["§ 1º", "Para o oferecimento da denúncia, que será elaborada com base no termo de ocorrência referido no art. 69 desta Lei, com ==dispensa do inquérito policial==, prescindir-se-á do exame do corpo de delito quando a materialidade do crime estiver aferida por ==boletim médico ou prova equivalente=="]
    ], ""),
    A("81", "Audiência de instrução no sumaríssimo", [
      ["caput", "Aberta a audiência, será dada a palavra ao ==defensor para responder à acusação==, após o que o Juiz ==receberá, ou não, a denúncia ou queixa==; havendo recebimento, serão ouvidas a vítima e as testemunhas de acusação e defesa, interrogando-se a seguir o acusado, se presente, passando-se imediatamente aos debates orais e à prolação da sentença."],
      ["§ 3º", "A sentença, ==dispensado o relatório==, mencionará os elementos de convicção do Juiz."]
    ], ""),
    A("82", "Apelação no JECrim", [
      ["caput", "Da decisão de ==rejeição da denúncia ou queixa e da sentença caberá apelação==, que poderá ser julgada por ==turma composta de três Juízes em exercício no primeiro grau== de jurisdição, reunidos na sede do Juizado.", "2024"],
      ["§ 1º", "A apelação será interposta no prazo de ==10 dias==, contados da ciência da sentença pelo Ministério Público, pelo réu e seu defensor, ==por petição escrita, da qual constarão as razões== e o pedido do recorrente."],
      ["§ 2º", "O recorrido será intimado para oferecer resposta escrita no prazo de ==dez dias=="],
      ["§ 5º", "Se a sentença for confirmada pelos próprios fundamentos, a ==súmula do julgamento servirá de acórdão=="]
    ], "JECrim: apelação em 10 dias, já com as razões. Rejeição da denúncia aqui → APELAÇÃO (no CPP seria RESE)."),
    A("83", "Embargos de declaração no JECrim", [
      ["caput", "Cabem embargos de declaração quando, em sentença ou acórdão, houver ==obscuridade, contradição ou omissão==."],
      ["§ 1º", "Os embargos de declaração serão opostos ==por escrito ou oralmente, no prazo de cinco dias==, contados da ciência da decisão."],
      ["§ 2º", "Os embargos de declaração ==interrompem== o prazo para a interposição de recurso."]
    ], ""),
    A("88", "Representação nas lesões leves e culposas", [
      ["caput", "Além das hipóteses do Código Penal e da legislação especial, ==dependerá de representação== a ação penal relativa aos crimes de ==lesões corporais leves e lesões culposas==.", "2013"]
    ], ""),
    A("89", "Suspensão condicional do processo", [
      ["caput", "Nos crimes em que a ==pena mínima cominada for igual ou inferior a 01 ano==, abrangidas ou não por esta Lei, o Ministério Público, ao oferecer a denúncia, poderá propor a ==suspensão do processo, por 02 a 04 anos==, desde que o acusado ==não esteja sendo processado ou não tenha sido condenado por outro crime==, presentes os demais requisitos que autorizariam a suspensão condicional da pena (art. 77 do Código Penal).", "2012/13/18/21"],
      ["§ 1º", "Aceita a proposta pelo acusado e seu defensor, na presença do Juiz, este, recebendo a denúncia, poderá suspender o processo, submetendo o acusado a período de prova, sob as seguintes condições:\nI – ==reparação do dano==, salvo impossibilidade de fazê-lo;\nII – ==proibição de frequentar determinados lugares==;\nIII – ==proibição de ausentar-se da comarca== onde reside, sem autorização do Juiz;\nIV – ==comparecimento pessoal e obrigatório a juízo, mensalmente==, para informar e justificar suas atividades.", "2024"],
      ["§ 2º", "O Juiz ==poderá especificar outras condições== a que fica subordinada a suspensão, desde que adequadas ao fato e à situação pessoal do acusado.", "2024"],
      ["§ 3º", "A suspensão ==será revogada== se, no curso do prazo, o beneficiário vier a ser ==processado por outro crime== ou não efetuar, sem motivo justificado, a reparação do dano."],
      ["§ 4º", "A suspensão ==poderá ser revogada== se o acusado vier a ser processado, no curso do prazo, por ==contravenção==, ou descumprir qualquer outra condição imposta."],
      ["§ 5º", "Expirado o prazo sem revogação, o Juiz declarará ==extinta a punibilidade=="],
      ["§ 6º", "==Não correrá a prescrição== durante o prazo de suspensão do processo."]
    ], "Sursis processual: pena MÍNIMA ≤ 1 ano (vale fora do Juizado também); período de 2 a 4 anos. Novo CRIME = revogação obrigatória; contravenção = facultativa.")
  ]}

  ]
});
})();
