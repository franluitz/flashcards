// =============================================================
// LEITURA DA LEI SECA – RESOLUÇÃO TJSP nº 963/2025 (EPROC)
// Texto normativo: domínio público. Norma de 2025: ainda sem questões
// do TJ-SP marcadas no material de origem.
// ==trecho== = grifo do app. Dicas 💡 = comentários próprios do app.
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];
const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "eproc",
  titulo: "Eproc (Res. 963)",
  sub: "Resolução TJSP nº 963/2025 – governança e uso do eproc. Norma nova, sem questões do TJ-SP ainda: foque em prazos, horários e quem faz o quê",
  secoes: [

  { titulo: "Disposições gerais e governança",
    sub: "Arts. 1º a 8º",
    arts: [
    A("1º", "Objeto", [
      ["caput", "A presente Resolução dispõe sobre a ==governança e utilização do sistema eproc== nas unidades do Poder Judiciário do Estado de São Paulo e dá outras providências."]
    ]),
    A("2º", "Princípios do eproc", [
      ["caput", "São princípios para utilização, implementação, sustentação, desenvolvimento e evolução do sistema eproc no Tribunal de Justiça do Estado de São Paulo:\nI – ==aderência à versão nacional==: o sistema será mantido em conformidade com a versão nacional, preservando o módulo base e ==prevenindo fragmentações== que comprometam sua estabilidade, segurança e interoperabilidade;\nII – ==desenvolvimento colaborativo==: serão priorizadas soluções que atendam às necessidades comuns da ==Justiça Estadual e Federal==, favorecendo a sustentação e evolução do sistema de forma integrada e compartilhada;\nIII – ==automação e simplificação==: sempre que possível, as atividades serão automatizadas para aumentar a produtividade, precedidas pela revisão e ==eliminação de rotinas que não agreguem valor== ao fluxo processual;\nIV – ==pragmatismo e efetividade==: as definições de regras e evoluções seguirão a lógica do impacto amplo, priorizando soluções aplicáveis à maioria dos casos, ==sem foco em casos excepcionais ou preferências individuais==;\nV – ==instrumentalidade e autonomia==: a implementação e normatização devem favorecer a flexibilidade e autonomia, priorizando eficiência e alta produtividade, ==assegurada a rastreabilidade== das ações dos usuários."],
      ["Parágrafo único", "O fomento e o zelo pela manutenção das diretrizes definidas neste artigo são de responsabilidade de ==todos os usuários== do sistema eproc."]
    ], "5 princípios: Aderência nacional · Colaborativo · Automação · Pragmatismo · Instrumentalidade. Pegadinha comum: 'priorizar casos excepcionais' ou 'personalizar para cada unidade' — é o contrário."),
    A("3º e 4º", "Objetivos e órgãos da governança", [
      ["caput", "Art. 3º A governança do sistema eproc no âmbito do Tribunal de Justiça do Estado de São Paulo objetivará:\nI – manter o funcionamento do sistema eproc de acordo com suas características, diretrizes e princípios próprios;\nII – zelar pelo ==caráter colaborativo== de gestão e evolução do sistema; e\nIII – adotar as estratégias necessárias para a sustentação e o desenvolvimento do sistema.\nArt. 4º A governança será exercida pelos seguintes órgãos:\nI – ==Comitê Gestor do eproc – CGe==;\nII – ==Núcleo de Gestão Negocial – NGN==; e\nIII – ==Núcleo de Gestão Técnica – NGT==."]
    ]),
    A("5º", "CGe – Comitê Gestor", [
      ["caput", "O CGe será o ==órgão coordenador da governança== do sistema eproc e atuará como ==interlocutor das demandas locais a serem incorporadas à versão nacional==."],
      ["§ 1º", "O CGe será composto por, ==no mínimo, um Juiz assessor da Presidência, um Juiz assessor da Vice-Presidência e um Juiz assessor da Corregedoria Geral da Justiça==."],
      ["§ 2º", "A composição, as atribuições e o funcionamento do CGe serão regulados por ==Provimento do Conselho Superior da Magistratura==."]
    ]),
    A("6º", "NGN – Núcleo de Gestão Negocial", [
      ["caput", "Incumbirá ao NGN subsidiar o CGe com as informações necessárias sobre as demandas levadas à decisão daquele, pela ==ótica negocial== do sistema eproc."],
      ["§ 1º", "O NGN será integrado por, no mínimo, um representante da ==Secretaria de Governança de Sistemas, da Secretaria de Primeira Instância, da Secretaria Judiciária, da Secretaria de Gestão de Pessoas e da Corregedoria=="],
      ["§ 2º", "A composição, as atribuições e o funcionamento do NGN serão regulados ==pela Presidência em ato próprio==."]
    ]),
    A("7º", "NGT – Núcleo de Gestão Técnica", [
      ["caput", "Incumbirá ao NGT subsidiar o CGe com as informações necessárias sobre as demandas levadas à decisão daquele, pela ==ótica tecnológica== do sistema eproc."],
      ["§ 1º", "O NGT será integrado por, no mínimo, ==dois servidores da Secretaria de Tecnologia de Informações e um da Secretaria de Governança de Sistemas==."],
      ["§ 2º", "A composição, as atribuições e o funcionamento do NGT serão regulados ==pela Presidência== por meio de ato próprio."]
    ], "CGe = coordena (3 juízes assessores: Presidência, Vice e CGJ; regulado pelo CSM). NGN = visão NEGOCIAL (5 representantes). NGT = visão TÉCNICA (2 da STI + 1 da SGS). NGN e NGT são regulados pela PRESIDÊNCIA."),
    A("8º", "Comitê Interinstitucional", [
      ["caput", "A interlocução com as ==entidades externas== para as questões relacionadas ao sistema eproc será realizada por meio de ==Comitê Interinstitucional==, criado pela Presidência especificamente para tal fim, mediante ato próprio."],
      ["Parágrafo único", "Os usuários externos poderão apresentar demandas relacionadas ao sistema eproc ==exclusivamente por meio do Comitê Interinstitucional==, que exercerá o ==primeiro filtro de pertinência e relevância==."]
    ])
    ]
  },

  { titulo: "Implantação",
    sub: "Arts. 9º a 14",
    arts: [
    A("9º", "Implantação gradativa", [
      ["caput", "A implantação do sistema eproc e a migração de processos do sistema legado serão realizadas de ==forma gradativa, por competências==, em unidades judiciárias previamente definidas, conforme ==cronograma divulgado pela Presidência==."]
    ]),
    A("10", "Processos novos: só no eproc", [
      ["caput", "Implantado o sistema eproc em determinada competência de uma unidade judiciária, o ajuizamento de novos processos nessa competência será admitido ==exclusivamente por meio do eproc==."],
      ["§ 1º", "Os processos em tramitação no sistema eproc somente admitirão o protocolo de petições intermediárias, incidentes e recursos ==por meio do próprio sistema==."],
      ["§ 2º", "O ==cumprimento definitivo de sentença== no sistema eproc será iniciado por ==petição inicial autônoma==, observada a classe processual \"Cumprimento de Sentença\", que será ==vinculado ao principal, quando tramitar na mesma unidade==."]
    ]),
    A("11", "Processos antigos: ficam no legado", [
      ["caput", "Os processos ajuizados ==antes da implantação== do sistema eproc, bem como os recursos, incidentes e processos dependentes ou conexos, ==continuarão tramitando no sistema legado até o seu encerramento==, ressalvada a hipótese de migração."],
      ["§ 1º", "Os processos que tramitam no sistema legado somente admitirão o protocolo de petições intermediárias, incidentes e recursos pelo próprio sistema, salvo disposição em contrário regulamentada pela Presidência."],
      ["§ 2º", "O cumprimento definitivo de sentença oriundo de processo que tramitou no sistema legado deverá ser ==iniciado nesse mesmo sistema==, até que seja disponibilizada, no eproc, a funcionalidade específica para essa finalidade, conforme regulamentação própria."]
    ], "Regra de ouro: cada processo fica no sistema onde nasceu (novo → eproc; antigo → legado/SAJ), salvo migração."),
    A("12 a 14", "Migração, remessa e responsabilidade do peticionante", [
      ["caput", "Art. 12. A migração de processos do sistema legado para o sistema eproc observará os procedimentos e regramentos estabelecidos em ==ato conjunto da Presidência e da Corregedoria==.\nArt. 13. ==Ato próprio da Presidência== regulamentará a remessa de autos entre unidades judiciais, nos casos de incompetência, em que os autos devam ser remetidos a outro juízo ou instância que não disponha de sistema compatível.\nArt. 14. A ==identificação do sistema processual correto== e a prática do respectivo ato processual ==competem exclusivamente ao peticionante==, sob pena de ==não produção dos respectivos efeitos jurídicos==."]
    ], "Peticionou no sistema errado? O ato não produz efeitos — a culpa é do peticionante, não do cartório.")
    ]
  },

  { titulo: "Usuários",
    sub: "Arts. 15 a 18",
    arts: [
    A("15", "Usuários internos e externos", [
      ["caput", "São usuários do sistema eproc:\nI – ==Internos==: magistrados, servidores, ==estagiários==, servidores cedidos por outros órgãos, ==voluntários== e outros auxiliares autorizados pelo Tribunal de Justiça do Estado de São Paulo;\nII – ==Externos==: partes, advogados, procuradores, defensores públicos, ==membros do Ministério Público==, policiais, ==peritos==, tradutores, intérpretes, leiloeiros, administradores de recuperação judicial/falência e outros interessados ou intervenientes na relação jurídico-processual."],
      ["Parágrafo único", "Os usuários terão acesso às funcionalidades do sistema eproc ==de acordo com o perfil== que lhes for atribuído."]
    ], "Estagiário e voluntário = INTERNOS. MP, defensor, perito e policial = EXTERNOS."),
    A("16", "Credenciamento de usuários internos", [
      ["caput", "O credenciamento dos usuários internos do sistema eproc será efetuado:\nI – pela ==Secretaria de Governança de Sistemas – SGS==, quanto aos servidores ==com perfil de gestor== do sistema;\nII – ==pela chefia que possua perfil de gestor== do sistema, quanto aos demais usuários internos."],
      ["§ 1º", "É dever do usuário interno com perfil de gestor do sistema ou de seu substituto gerenciar o acesso dos magistrados e demais usuários internos que lhe estejam subordinados, bem como ==interrompê-lo após o encerramento do vínculo com a unidade em até 24 (vinte e quatro) horas==, sob pena de responsabilidade."],
      ["§ 2º", "O usuário interno com perfil de gestor do sistema que for substituído na função deverá promover o credenciamento e habilitação do seu substituto nas funcionalidades inerentes à gerência do sistema eproc."],
      ["§ 3º", "A atribuição de perfil no sistema tem a exclusiva finalidade de permitir o acesso ao conjunto de funcionalidades a ele inerentes e ==não equivale ao reconhecimento de cargo ou função== para qualquer outra finalidade de fato ou direito."]
    ], "Gestor é credenciado pela SGS; os demais, pelo gestor. Saiu da unidade → acesso cortado em até 24 HORAS."),
    A("17", "Usuários externos", [
      ["caput", "O credenciamento de usuários externos será oportunamente ==regulado pela Presidência== em ato próprio, sem prejuízo do que consta nesta Resolução."],
      ["Parágrafo único", "A desabilitação do acesso de usuário externo ao sistema será feita ==por solicitação deste, pelo gerente responsável pelo seu credenciamento ou por determinação de autoridade administrativa ou judicial== competente."]
    ]),
    A("18", "Deveres de uso adequado", [
      ["caput", "Os usuários do sistema eproc devem utilizá-lo de forma adequada, sem comprometer sua disponibilidade, desempenho ou segurança, observando as seguintes diretrizes gerais:\nI – resguardar o ==sigilo de suas credenciais== de acesso, bem como de processos e documentos classificados como sigilosos;\nII – garantir que os dispositivos utilizados atendam aos requisitos técnicos do sistema, incluindo conexão na rede mundial de computadores estável e funcional;\nIII – utilizar corretamente as funcionalidades do sistema, ==sem adulterar dados, manipular registros== processuais ou comprometer a integridade das informações;\nIV – responsabilizar-se pelo uso adequado de ==registros audiovisuais para fins exclusivamente processuais==, vedada a divulgação indevida de seu conteúdo;\nV – abster-se de práticas que causem sobrecarga ao sistema, incluindo o ==uso não autorizado, por usuários externos, de robôs de consulta==;\nVI – ==comunicar imediatamente eventuais falhas ou vulnerabilidades== identificadas, contribuindo para a segurança e continuidade do sistema."],
      ["Parágrafo único", "O descumprimento deste artigo sujeita o usuário às sanções ==administrativas, civis, criminais e processuais== aplicáveis, inclusive aquelas previstas no art. 37 e seguintes desta Resolução."]
    ])
    ]
  },

  { titulo: "Acesso e indisponibilidade",
    sub: "Arts. 19 a 21",
    arts: [
    A("19", "Acesso e assinatura", [
      ["caput", "O sistema eproc será acessado por meio da ==rede mundial de computadores==, no endereço eletrônico do Tribunal de Justiça do Estado de São Paulo."],
      ["Parágrafo único", "Os documentos e atos praticados pelos usuários serão assinados e certificados com a utilização de ==assinatura digital, baseada em certificado digital, ou de assinatura eletrônica, com uso de login e senha== fornecidos no credenciamento do usuário, nos termos das alíneas \"a\" e \"b\" do inciso III do § 2º do art. 1º da ==Lei n. 11.419==, de 19 de dezembro de 2006."]
    ], "Vale certificado digital OU login e senha — não precisa ser só certificado."),
    A("20", "Acesso ininterrupto e indisponibilidade", [
      ["caput", "O acesso ao sistema eproc para consulta ou movimentação processual será disponibilizado ==ininterruptamente==, ressalvadas as hipóteses de indisponibilidade."],
      ["Parágrafo único", "Considera-se indisponibilidade a interrupção de acesso ao sistema decorrente de ==falha ou manutenção nos equipamentos e programas do Tribunal== de Justiça do Estado de São Paulo, ==certificada pelo administrador== do sistema eproc."]
    ]),
    A("21", "Prorrogação de prazo por indisponibilidade", [
      ["caput", "Os prazos que se vencerem no dia de indisponibilidade do sistema serão ==prorrogados para o dia útil seguinte à retomada== do funcionamento, quando:\nI – a indisponibilidade for ==superior a 60 (sessenta) minutos, ininterruptos ou não==, e ocorrer ==entre 12h00min e 23h00min==;\nII – a indisponibilidade ocorrer ==por qualquer período entre 23h01min e 00h00min==."],
      ["§ 1º", "A indisponibilidade ocorrida ==entre 00h01min e 11h59min== dos dias de expediente forense e a ocorrida em ==feriados e finais de semana==, por qualquer período, ==não produzirão o efeito== do caput deste artigo."],
      ["§ 2º", "Quando tecnicamente possível, a ocorrência de indisponibilidade será certificada pelo administrador do sistema eproc, que providenciará o lançamento de evento em cada processo cujo prazo foi prorrogado."],
      ["§ 3º", "==Não se aplica== a regra prevista no caput deste artigo se a impossibilidade de acesso ao sistema decorrer de ==falha nos equipamentos ou programas dos usuários== ou em suas conexões à rede mundial de computadores, ressalvada decisão judicial em contrário."]
    ], "Tabela mental: madrugada/manhã (0h01–11h59) → NÃO prorroga · tarde/noite (12h–23h) → prorroga se passar de 60 min (somando quedas) · última hora (23h01–0h) → prorroga com QUALQUER queda · fim de semana/feriado → NÃO prorroga · internet do advogado caiu → NÃO prorroga.")
    ]
  },

  { titulo: "Integrações",
    sub: "Arts. 22 e 23",
    arts: [
    A("22", "Integração com outros sistemas", [
      ["caput", "Os órgãos e instituições públicas poderão submeter à análise do Tribunal pedido de integração do eproc com sistemas próprios de gestão de processos judiciais eletrônicos, por meio do ==MNI (Modelo Nacional de Interoperabilidade)== ou outro padrão técnico que venha a ser adotado."]
    ]),
    A("23", "Comunicação eletrônica e vedação de portais", [
      ["caput", "O sistema eproc também será utilizado como meio eletrônico de tramitação de comunicação de atos processuais e transmissão de peças processuais, sempre que possível."],
      ["§ 1º", "A pesquisa de informações e a inclusão ou exclusão de dados em cadastros, entre outras providências semelhantes, cujo cumprimento se realize via acesso a sistemas de terceiros, ocorrerão ==via integração destes ao sistema judicial==."],
      ["§ 2º", "É ==vedada==, para o cumprimento referido no § 1º, a disponibilização de ==portais que demandem das unidades a digitação de dados== ou outra atividade manual similar, salvo nos casos de ==absoluta impossibilidade técnica de integração, determinação do Conselho Nacional de Justiça e imposição legal ou regulamentar==."],
      ["§ 3º", "Sempre que o uso de portais for admitido nos termos do § 2º, sua manutenção será ==anualmente revisada== para, se houver viabilidade técnica, providenciar sua substituição por integração direta ao sistema judicial."],
      ["§ 4º", "Cabe à ==Presidência== a celebração de convênio, termo de cooperação ou outro instrumento similar, para o acesso, envio e obtenção de informações em sistemas de terceiros, quando necessário, observado o disposto neste artigo."]
    ])
    ]
  },

  { titulo: "Prática de atos processuais",
    sub: "Arts. 24 a 29",
    arts: [
    A("24", "Deveres do peticionante", [
      ["caput", "Caberá ao peticionante:\nI – preencher corretamente os ==campos obrigatórios== do formulário eletrônico;\nII – qualificar corretamente todas as partes e seus representantes indicadas na petição, com as informações que dispuser, especialmente ==CPF ou CNPJ==, nos termos do art. 15 da Lei nº 11.419/2006;\nIII – classificar corretamente a petição de acordo com a ==classe, o assunto e o tipo== processuais disponibilizados na tabela do sistema;\nIV – carregar, ==sob pena de rejeição==, as peças essenciais da respectiva classe e documentos complementares:\na) em conformidade com as especificações técnicas regulamentadas em Portaria da Presidência do Tribunal de Justiça do Estado de São Paulo;\nb) em formato legível e ajustado ao padrão de visualização, evitando zoom excessivo ou distorções;\nc) ==na ordem em que deverão aparecer== no processo;\nd) nomeados de acordo com a listagem disponibilizada;\ne) livres de vírus ou ameaças que possam comprometer a integridade do sistema;\nV – disponibilizar ==arquivos de áudio e vídeo testados previamente==, garantindo sua qualidade e acessibilidade;\nVI – ==revisar todas as informações antes do envio== da petição ou documentos anexos, assumindo a responsabilidade por eventuais erros."],
      ["§ 1º", "Nos casos em que a petição ou quaisquer outros documentos devam ser firmados por ==mais de um signatário==, o interessado anexará, junto à sua assinatura eletrônica, o arquivo com o texto do documento e ==um termo assinado por todos== os que necessitam intervir, esclarecendo o fato."],
      ["§ 2º", "O descumprimento do disposto neste artigo poderá ensejar a aplicação das sanções previstas no art. 18, parágrafo único, sem prejuízo de eventuais consequências processuais."]
    ]),
    A("25", "Distribuição automática", [
      ["caput", "As petições iniciais, incidentes, cartas, mandados, recursos e demais atos serão ==distribuídos automaticamente pelo sistema==."],
      ["§ 1º", "A análise dos casos normativos de prevenção e outros filtros que não sejam realizados automaticamente pelo sistema observará o disposto em atos próprios."],
      ["§ 2º", "Se necessário, a ==redistribuição em primeiro grau será feita diretamente no sistema pelo juízo que a determinar==."]
    ]),
    A("26", "Momento do ato e tempestividade", [
      ["caput", "Considera-se realizado o ato processual ==no dia e hora do seu envio== ao sistema eproc."],
      ["§ 1º", "Quando o ato for praticado para atender prazo processual, será considerado tempestivo aquele ==transmitido integralmente até as 24 (vinte e quatro) horas do seu último dia==."],
      ["§ 2º", "O eproc considerará o ==horário oficial de Brasília – DF==."],
      ["§ 3º", "==Não serão considerados== para efeito de tempestividade o horário inicial da conexão do usuário à rede mundial de computadores, o horário inicial do acesso do usuário ao eproc ou os horários registrados pelos equipamentos do remetente."],
      ["§ 4º", "Nas petições intermediárias, será considerada como comprovante a ==impressão da tela do processo em que conste a juntada== do documento."]
    ], "Vale o horário em que a transmissão TERMINOU no servidor (horário de Brasília) — não a hora em que o advogado logou nem o relógio do computador dele."),
    A("27", "Registro das movimentações", [
      ["caput", "Toda movimentação gerada no sistema eproc será registrada com a indicação da ==data e horário== de sua realização e a ==identificação do usuário== que lhe deu causa."],
      ["§ 1º", "É de ==exclusiva responsabilidade do usuário identificado== a movimentação processual registrada no sistema."],
      ["§ 2º", "As anulações e retificações de eventos realizados por usuários internos deverão ser ==registradas no histórico== do processo."],
      ["§ 3º", "Os documentos não pertinentes ao processo ou a ele indevidamente anexados poderão ser ==desentranhados por determinação judicial==."]
    ]),
    A("28", "Eventos valem como certidão", [
      ["caput", "Os eventos registrados na movimentação ou registros do processo no sistema eproc ==equivalem à certificação da prática do ato processual== para todos os fins de direito."],
      ["§ 1º", "Os eventos de abertura de conclusão, encaminhamento à publicação, publicação, disponibilização em diário eletrônico, distribuição de recurso, publicação de pauta e de trânsito em julgado, dentre outros realizados pelo sistema, ==não serão objeto de certificação manual== pelas unidades judiciais, salvo eventual interrupção na funcionalidade de geração automática dos respectivos eventos e apenas durante tal período."],
      ["§ 2º", "É ==dispensado o envio por meio de mensagens eletrônicas== de eventos realizados pelo sistema."]
    ], "Para o escrevente: o evento automático JÁ É a certidão — não se certifica à mão (salvo se a automação parar, e só durante a pane)."),
    A("29", "Custas", [
      ["caput", "O recolhimento da taxa judiciária e demais despesas observará as ==regras parametrizadas do sistema== e será disciplinado em atos próprios."]
    ])
    ]
  },

  { titulo: "Consulta e sigilo",
    sub: "Arts. 30 a 32",
    arts: [
    A("30 e 31", "Consulta e certidões", [
      ["caput", "Art. 30. A consulta aos dados e documentos dos processos judiciais por meio da rede mundial de computadores observará o disposto na ==Resolução nº 121, de 05 de outubro de 2010, do Conselho Nacional de Justiça== e regulamentação pertinente.\nArt. 31. A emissão de ==certidões de distribuição== será disciplinada por ==ato conjunto da Presidência e Corregedoria==.\nParágrafo único – Havendo necessidade das partes de documento comprobatório de qualquer evento do processo eletrônico, deverá fazer uso da funcionalidade ==\"certidão narratória\"==, que terá a ==mesma validade de certidão de objeto e pé== para todos os fins de direito."]
    ], "Certidão narratória do eproc = certidão de objeto e pé."),
    A("32", "Níveis de sigilo", [
      ["caput", "Os processos e os documentos no eproc que não sejam públicos poderão ser classificados segundo ==níveis de sigilo==, conforme padronização do sistema."],
      ["Parágrafo único", "A indicação de sigilo de processo ou documento poderá ser feita ==de ofício ou no momento do peticionamento==, conforme a funcionalidade liberada para o respectivo perfil, ==sujeito a posterior ratificação pelo juízo==."]
    ])
    ]
  },

  { titulo: "Processos em segundo grau",
    sub: "Arts. 33 a 36",
    arts: [
    A("33", "Apelação", [
      ["caput", "As apelações interpostas em processos eletrônicos que tramitam no sistema eproc serão ==processadas nos próprios autos==, devendo o ==juízo de origem proceder à remessa eletrônica== ao tribunal competente, depois do trâmite regular e providenciadas as necessárias alterações nos registros."]
    ]),
    A("34", "Agravo de instrumento", [
      ["caput", "Os agravos de instrumento tirados de processos que tramitam pelo sistema eproc serão ==interpostos no sistema de primeiro grau==, por intermédio do link apropriado, que os enviará automaticamente ao sistema de segundo grau do tribunal competente, onde serão processados ==em autos apartados com nova numeração==."],
      ["§ 1º", "A parte agravante juntará ==apenas a petição inicial do agravo== de instrumento com as suas razões, devendo indicar precisamente a decisão agravada, preferentemente por referência ao evento que a gerou, ==dispensada a juntada de quaisquer peças== existentes no processo de primeiro grau."],
      ["§ 2º", "A parte agravante deverá demonstrar nas razões de agravo a ==tempestividade== do recurso mediante a ==indicação do evento que gerou sua intimação==."],
      ["§ 3º", "O sistema lançará automaticamente registro no processo de primeiro grau, que servirá como ==comprovação da interposição do agravo==."],
      ["§ 4º", "Caso o agravante ==não seja parte do processo na origem==, o agravo deverá ser interposto ==diretamente no sistema do tribunal== competente, fazendo referência ao número do processo de primeiro grau."]
    ], "Apelação → mesmos autos. Agravo → interposto no 1º grau, mas vira autos APARTADOS com número novo no 2º grau; sem cópia de peças. Terceiro que não é parte → direto no tribunal."),
    A("35 e 36", "RESE e regulamentação", [
      ["caput", "Art. 35. Nos processos criminais, os ==recursos em sentido estrito== que são julgados em segundo grau de jurisdição deverão tramitar ==em autos próprios==, cabendo ao interessado providenciar sua ==distribuição por dependência== ao processo originário.\nArt. 36. Sem prejuízo do disposto neste Capítulo, a Presidência poderá, mediante ato próprio, regulamentar o processamento de feitos no Tribunal no sistema eproc, observadas as peculiaridades das diferentes matérias, notadamente da jurisdição criminal.\nParágrafo único – Aplica-se, no que couber, o disposto neste Capítulo aos recursos interpostos e ações autônomas no ==Colégio Recursal==."]
    ])
    ]
  },

  { titulo: "Uso inadequado e disposições finais",
    sub: "Arts. 37 a 43",
    arts: [
    A("37 e 38", "Uso inadequado e bloqueio", [
      ["caput", "Art. 37. Compreende uso inadequado do sistema toda atividade que evidencie ==ataque cibernético, violação de dados ou uso desproporcional dos ativos computacionais==, causando sobrecarga na sua infraestrutura ou redução significativa de sua disponibilidade, com prejuízo às partes e à atividade jurisdicional.\nParágrafo único – Identificada utilização inadequada do sistema por qualquer usuário, proceder-se-á ao ==bloqueio preventivo do usuário, temporário e total==.\nArt. 38. Na hipótese do parágrafo único do artigo 37, a ==Secretaria de Tecnologia da Informação – STI== deverá entrar em contato com o usuário bloqueado ==pelo e-mail fornecido no cadastro== para que este, se for o caso, possa solicitar sua eventual reativação no sistema.\nParágrafo único – Caso o usuário bloqueado seja ==advogado, procurador ou membro da Defensoria Pública ou do Ministério Público==, deverá ser dirigida comunicação à ==respectiva Seccional da OAB ou à correspondente corregedoria==, conforme o caso."]
    ], "Bloqueio preventivo é TEMPORÁRIO e TOTAL. Quem avisa o usuário é a STI, por e-mail."),
    A("39", "Robôs e acesso massificado", [
      ["caput", "A Presidência do Tribunal de Justiça, mediante ato próprio, definirá procedimentos pelos quais se evite o comprometimento do desempenho do sistema eproc em razão de ==ferramentas de consulta automatizadas==."],
      ["Parágrafo único", "A Presidência poderá avaliar, em ato próprio, a conveniência e oportunidade de ==cobrança pelo acesso massificado a dados== existentes no sistema eproc, ==por meio de API==, nos termos da Recomendação CNJ nº 74/2020, desde que não configure uso inadequado do sistema."]
    ]),
    A("40 a 43", "SAJ, peticionamento físico e vigência", [
      ["caput", "Art. 40. A tramitação dos processos eletrônicos no ==Sistema de Automação da Justiça – SAJ== permanece regulamentada pela ==Resolução nº 551, de 08 de setembro de 2011==, deste Órgão Especial.\nParágrafo único – Até a edição de normas específicas para o eproc, as unidades poderão utilizar os ==manuais e informativos do sistema== como referência para sua operacionalização.\nArt. 41. Em caso de ==indisponibilidade absoluta== do sistema eproc, devidamente certificada, e para o fim de ==evitar perecimento de direito ou ofensa à liberdade de locomoção==, a petição ==poderá ser protocolizada em meio físico== para distribuição manual, com posterior digitalização e inserção no sistema pelo juízo a que for distribuída.\nArt. 42. Esta Resolução entra em vigor ==na data de sua publicação==.\nArt. 43. Revogam-se as disposições em contrário."]
    ], "Papel só em indisponibilidade ABSOLUTA e certificada + risco de perecer direito ou à liberdade de locomoção (ex.: habeas corpus).")
    ]
  }

  ]
});
})();
