// =============================================================
// QUESTÕES INÉDITAS – LOTE 6: Regimento Interno do TJSP
// Texto conferido no PDF de legislação.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const R = "Regimento Interno TJSP";
const A = n => "RITJSP, " + n;

Q(R, "q6-ri-1", A("art. 1º"),
  "O Regimento Interno do TJSP trata do funcionamento do Tribunal, regulando",
  ["apenas a eleição dos cargos de direção.", "a competência de seus órgãos, a instrução e julgamento dos processos e a disciplina de seus serviços.", "o processo civil e penal em primeiro grau.", "o regime jurídico dos servidores.", "as custas judiciais."],
  1, "Três objetos: competência dos órgãos, instrução e julgamento dos processos e disciplina dos serviços.",
  "Art. 1º Este Regimento trata do funcionamento do Tribunal de Justiça, regulando a competência de seus órgãos, a instrução e julgamento dos processos e a disciplina de seus serviços.");

Q(R, "q6-ri-2", A("art. 2º"),
  "NÃO consta entre os órgãos que compõem o Tribunal, segundo o art. 2º do Regimento:",
  ["o Tribunal Pleno.", "o Órgão Especial.", "o Conselho Superior da Magistratura.", "a Ouvidoria.", "o Colégio de Procuradores."],
  4, "Colégio de Procuradores é órgão do MP. O art. 2º lista Pleno, Órgão Especial, CSM, Presidente, Vice, Corregedor, Ouvidoria, Seções, Turmas Especiais, Grupos, Câmaras, Comissões e Desembargadores.",
  "Art. 2º Compõem o Tribunal: I - o Tribunal Pleno; II - o Órgão Especial; III - o Conselho Superior da Magistratura; IV - o Presidente; V - o Vice-Presidente; VI - o Corregedor Geral da Justiça; VI-A - a Ouvidoria; VII – as Seções de Direito Criminal, de Direito Privado e de Direito Público; (...)");

Q(R, "q6-ri-3", A("art. 2º, § 2º"),
  "Segundo o Regimento, as Comissões do Tribunal funcionam por meio de",
  ["sessões ordinárias e extraordinárias.", "reuniões.", "audiências públicas.", "plenárias anuais.", "consultas eletrônicas."],
  1, "Órgãos colegiados: sessões ordinárias e extraordinárias. Comissões: REUNIÕES.",
  "§ 2º Os órgãos previstos nos incisos II, III, VIII, X, XI e XII funcionarão por meio de sessões ordinárias e extraordinárias, e as Comissões, por reuniões.");

Q(R, "q6-ri-4", A("art. 4º"),
  "Compete ao Tribunal Pleno, composto por todos os desembargadores,",
  ["julgar os incidentes de inconstitucionalidade.", "eleger o Presidente, o Vice-Presidente e o Corregedor Geral da Justiça.", "julgar mandados de segurança contra o CSM.", "aprovar a escala de plantão.", "julgar desembargadores por crime comum."],
  1, "O Pleno ELEGE: cúpula diretiva, 12 membros do Órgão Especial, direção da EPM e substitutos do TRE.",
  "Art. 4º O Tribunal Pleno é composto por todos os desembargadores, competindo-lhe: I - eleger o Presidente, o Vice-Presidente e o Corregedor Geral da Justiça; II - eleger doze desembargadores que integrarão o Órgão Especial e seus suplentes; III - eleger o Diretor, o Vice-Diretor (...) da Escola Paulista da Magistratura; (...)");

Q(R, "q6-ri-5", A("art. 4º, II"),
  "Quantos desembargadores do Órgão Especial são eleitos pelo Tribunal Pleno?",
  ["Doze.", "Treze.", "Vinte e cinco.", "Cinco.", "Quinze."],
  0, "O Órgão Especial tem 25 membros; 12 são eleitos pelo Pleno.",
  "II - eleger doze desembargadores que integrarão o Órgão Especial e seus suplentes;");

Q(R, "q6-ri-6", A("art. 5º"),
  "O Tribunal Pleno será convocado, previamente,",
  ["pelo Corregedor Geral, por ofício.", "pelo Presidente do Tribunal, que fará publicar edital no órgão oficial, ou, havendo omissão, pelo Vice-Presidente.", "por um terço dos desembargadores.", "pelo Decano.", "pelo Órgão Especial."],
  1, "Convocação pelo PRESIDENTE, com edital; na omissão, pelo VICE.",
  "Art. 5º O Tribunal Pleno será convocado, previamente, pelo Presidente do Tribunal, que fará publicar edital no órgão oficial, ou, havendo omissão, pelo Vice-Presidente.");

Q(R, "q6-ri-7", A("art. 6º"),
  "A Mesa do Tribunal Pleno é composta pelo Presidente, pelo Vice-Presidente, pelo Corregedor Geral e",
  ["pelo Decano.", "por um ou dois desembargadores dentre os mais modernos presentes, que secretariarão a sessão.", "pelos Presidentes de Seção.", "pelo Ouvidor.", "por dois juízes assessores."],
  1, "Completam a Mesa 1 ou 2 desembargadores MAIS MODERNOS presentes, como secretários.",
  "Art. 6º A Mesa será composta pelo Presidente do Tribunal, pelo Vice-Presidente, pelo Corregedor Geral da Justiça e por um ou dois desembargadores dentre os mais modernos presentes, que ficarão encarregados de secretariar a sessão.");

Q(R, "q6-ri-8", A("art. 7º"),
  "As questões de ordem no Tribunal Pleno serão solucionadas",
  ["por votação do plenário.", "de imediato pelo Presidente, ouvidos o Vice-Presidente e o Corregedor Geral.", "pelo Órgão Especial.", "pelo desembargador mais antigo.", "na sessão seguinte."],
  1, "De imediato, pelo Presidente, ouvidos Vice e Corregedor. Qualquer desembargador pode pedir protesto em ata.",
  "Art. 7° As questões de ordem serão solucionadas de imediato pelo Presidente, ouvidos o Vice-Presidente e o Corregedor Geral da Justiça. Parágrafo único. Qualquer desembargador poderá requerer que se consigne em ata protesto contra ato da Mesa.");

Q(R, "q6-ri-9", A("art. 8º"),
  "O Órgão Especial é constituído por",
  ["13 desembargadores.", "25 desembargadores, sendo membros natos o Presidente, o Vice-Presidente e o Corregedor Geral.", "todos os desembargadores.", "12 desembargadores eleitos.", "25 desembargadores, todos eleitos."],
  1, "25 membros; natos: Presidente, Vice e Corregedor; os demais pelas classes de antiguidade e de eleitos.",
  "Art. 8° O Órgão Especial, constituído por vinte e cinco desembargadores, é composto pelo Presidente, Vice-Presidente e o Corregedor Geral da Justiça, na condição de membros natos, segundo as classes a que pertençam, e pelos desembargadores das classes de antiguidade e de eleitos (...).");

Q(R, "q6-ri-10", A("art. 8º, § 1º"),
  "No Órgão Especial, os desembargadores provenientes do Ministério Público e da Advocacia",
  ["ocupam duas cadeiras fixas cada.", "ocuparão, alternadamente, a quinta cadeira a eles destinada.", "não podem integrar o Órgão Especial.", "são sempre eleitos.", "ocupam a primeira cadeira."],
  1, "Quinto constitucional: MP e Advocacia se ALTERNAM na quinta cadeira.",
  "§ 1º Os desembargadores provenientes do Ministério Público e da Advocacia ocuparão, alternadamente, a quinta cadeira a eles destinada.");

Q(R, "q6-ri-11", A("art. 10, II"),
  "O suplente de desembargador eleito para o Órgão Especial que recusar a substituição, sem impedimento ou justificativa,",
  ["é advertido.", "perde a suplência.", "é multado.", "assume outra vaga.", "não sofre consequência."],
  1, "A recusa implica PERDA DA SUPLÊNCIA.",
  "II - salvo impedimento ou justificativa, o suplente de eleito será obrigado a substituí-lo, implicando a recusa a perda da suplência;");

Q(R, "q6-ri-12", A("art. 10, § 1º"),
  "Havendo vaga no Órgão Especial, o Presidente deverá convocar eleições no prazo de",
  ["10 dias, com edital de 15 dias de antecedência.", "15 dias, com edital publicado com antecedência de 20 dias.", "30 dias, com edital de 10 dias.", "5 dias, sem edital.", "60 dias."],
  1, "Convocar em 15 DIAS; edital com 20 DIAS de antecedência.",
  "§ 1º Havendo vaga no Órgão Especial, o Presidente do Tribunal deverá convocar eleições no prazo de quinze dias, fazendo publicar edital com antecedência de vinte dias.");

Q(R, "q6-ri-13", A("art. 10, §§ 3º e 5º"),
  "Sobre os eleitos para o Órgão Especial, é correto afirmar:",
  ["exercem o mandato a partir de 1º de janeiro seguinte.", "passam a exercer o mandato no dia imediato ao da eleição, e a suplência não conta como exercício efetivo de mandato para elegibilidade.", "a suplência conta como mandato.", "tomam posse 30 dias após a eleição.", "não podem ser reeleitos."],
  1, "Mandato desde o dia IMEDIATO à eleição; suplência NÃO conta como mandato.",
  "§ 3º Os eleitos passarão a exercer o mandato no dia imediato ao da eleição (...). § 5º A suplência não será considerada como exercício efetivo de mandato para efeito de elegibilidade.");

Q(R, "q6-ri-14", A("art. 10, § 4º"),
  "Havendo empate entre eleitos para mais de uma vaga do Órgão Especial, a precedência será definida",
  ["por sorteio.", "pela antiguidade no cargo de desembargador e, depois, pela idade.", "pela idade e, depois, pela antiguidade.", "pelo Presidente.", "por nova votação."],
  1, "Desempate: ANTIGUIDADE no cargo, depois IDADE.",
  "§ 4º (...) Se houver empate, a precedência será definida pela antiguidade no cargo de desembargador e, depois, pela idade.");

Q(R, "q6-ri-15", A("art. 12"),
  "O Órgão Especial poderá examinar proposta administrativa arquivada pelo Presidente se, por maioria simples, acolher representação de qualquer de seus integrantes, ou se o Presidente não incluir em pauta a proposta em",
  ["5 dias.", "10 dias.", "15 dias.", "30 dias.", "60 dias."],
  2, "15 dias sem inclusão em pauta autorizam o procedimento.",
  "Art. 12. (...) Parágrafo único. Também terá cabimento esse procedimento: I - se o Presidente não incluir em pauta, em quinze dias, as propostas administrativas em condições de apreciação;");

Q(R, "q6-ri-16", A("art. 13, I, g"),
  "Compete ao Órgão Especial processar e julgar originariamente",
  ["as apelações cíveis.", "as arguições de impedimento ou suspeição de desembargador.", "os habeas corpus contra juízes de primeiro grau.", "os recursos dos Juizados Especiais.", "as execuções fiscais."],
  1, "Alínea g: impedimento/suspeição de DESEMBARGADOR. (Suspeição por foro íntimo de juiz de 1º grau vai ao CSM.)",
  "I - processar e julgar, originariamente: (...) d) os incidentes de inconstitucionalidade; e) os conflitos de competência entre órgãos do Tribunal pertencentes a Seções diversas; (...) g) as arguições de impedimento ou suspeição de desembargador;");

Q(R, "q6-ri-17", A("art. 13, I, e"),
  "O conflito de competência entre Câmaras de Seções diversas do Tribunal é julgado pelo(a)",
  ["Turma Especial.", "Órgão Especial.", "Presidente do Tribunal.", "Conselho Superior da Magistratura.", "Câmara Especial."],
  1, "Seções DIVERSAS: Órgão Especial. Entre Câmaras da MESMA Seção: Turma Especial (art. 32, IV).",
  "e) os conflitos de competência entre órgãos do Tribunal pertencentes a Seções diversas;");

Q(R, "q6-ri-18", A("art. 13, II, g"),
  "Em matéria administrativa, compete ao Órgão Especial",
  ["instaurar e decidir os processos disciplinares contra magistrado e o afastamento preventivo da jurisdição.", "julgar dúvidas de registradores.", "apreciar suspeição por foro íntimo de juiz.", "organizar correições gerais.", "atestar a frequência dos secretários."],
  0, "Disciplina de magistrados = Órgão Especial. Dúvidas registrais e foro íntimo = CSM; correições = Corregedor; frequência dos secretários = Presidente.",
  "II - em matéria administrativa: (...) g) instaurar e decidir os processos disciplinares contra magistrado e o afastamento preventivo da jurisdição;");

Q(R, "q6-ri-19", A("art. 13, II, t"),
  "A denominação de fóruns e prédios e a colocação de estátuas ou bustos são autorizadas pelo Órgão Especial, ouvidos a Comissão de Honraria e Mérito e o CSM,",
  ["sem qualquer restrição.", "vedada referência a pessoa viva.", "desde que o homenageado seja magistrado.", "mediante lei estadual.", "por voto unânime."],
  1, "VEDADA referência a pessoa VIVA.",
  "t) autorizar a denominação dos fóruns e prédios e a colocação de estátuas ou bustos, ouvidos a Comissão de Honraria e Mérito e o Conselho Superior da Magistratura, vedada referência a pessoa viva;");

Q(R, "q6-ri-20", A("art. 13, II, x"),
  "O plano plurianual de gestão do Tribunal, aprovado pelo Órgão Especial, tem prazo de",
  ["2 anos.", "3 anos.", "4 anos.", "5 anos.", "10 anos."],
  3, "Plano plurianual de gestão: CINCO anos, com relatórios semestrais.",
  "x) aprovar o plano plurianual de gestão, com o prazo de cinco anos, suas alterações e os relatórios semestrais de execução, ouvida a Comissão de Assuntos Administrativos;");

Q(R, "q6-ri-21", A("art. 15"),
  "O Conselho Superior da Magistratura é composto pelo Presidente do Tribunal, que o preside,",
  ["e por doze desembargadores eleitos.", "pelo Vice-Presidente, pelo Corregedor Geral da Justiça, pelo Decano e pelos Presidentes das Seções.", "e pelos membros do Órgão Especial.", "pelo Vice-Presidente e pelo Ouvidor.", "e por três juízes assessores."],
  1, "CSM: Presidente + Vice + Corregedor + Decano + Presidentes das 3 Seções. Empate: prevalece o voto do Presidente.",
  "Art. 15. O Conselho Superior da Magistratura é composto pelo Presidente do Tribunal, que o preside, pelo Vice-Presidente, pelo Corregedor Geral da Justiça, pelo Decano e pelos Presidentes das Seções. (...) § 2º Havendo empate na votação, prevalecerá o voto do presidente do Conselho.");

Q(R, "q6-ri-22", A("art. 16, III e IV"),
  "Compete ao Conselho Superior da Magistratura",
  ["apreciar as suspeições por motivo de foro íntimo de juiz de primeiro grau e julgar dúvidas de serventuários dos Registros Públicos.", "julgar mandados de injunção contra o Governador.", "eleger o Presidente.", "julgar ações rescisórias.", "processar desembargadores."],
  0, "CSM: foro íntimo de juiz de 1º grau, dúvidas registrais, listas de promoção, concursos de servidores etc.",
  "Art. 16. Compete ao Conselho Superior da Magistratura: (...) III - apreciar as suspeições por motivo de foro íntimo de juiz de primeiro grau; IV - julgar os processos de dúvidas de serventuários dos Registros Públicos;");

Q(R, "q6-ri-23", A("art. 16, XIII"),
  "Candidato a concurso para cargo do quadro de servidores da Justiça quer recorrer. O recurso será julgado pelo(a)",
  ["Órgão Especial.", "Conselho Superior da Magistratura.", "Presidente do Tribunal.", "Corregedor Geral.", "Secretaria de Gestão de Pessoas."],
  1, "Recursos de candidatos a concurso de SERVIDORES: CSM (inciso XIII). Reclamação contra classificação no concurso da MAGISTRATURA: Órgão Especial.",
  "XIII - julgar os recursos de candidatos aos concursos para provimento de cargos no quadro de servidores da Justiça;");

Q(R, "q6-ri-24", A("art. 16, X, a e b"),
  "A convocação de juízes assessores dos órgãos de direção, de cúpula e do decanato terá prazo de",
  ["1 ano, vedada prorrogação.", "2 anos, podendo ser prorrogada mediante fundamentação, vedada a convocação de parente até o terceiro grau dos ocupantes dos cargos.", "4 anos.", "prazo indeterminado.", "6 meses."],
  1, "2 anos, prorrogável com fundamentação; vedado parente até 3º grau.",
  "a) o prazo de convocação será de 2 (dois) anos. Mediante adequada fundamentação, a convocação poderá ser prorrogada (...); b) a vedação de convocação de parente até o terceiro grau, consanguíneo ou afim, de qualquer dos ocupantes dos cargos indicados neste inciso;");

Q(R, "q6-ri-25", A("art. 16, XV"),
  "A suspensão do expediente forense nos feriados municipais das comarcas do interior é aprovada pelo(a)",
  ["Presidente do Tribunal.", "Conselho Superior da Magistratura.", "Juiz Diretor do Fórum.", "Corregedor Geral.", "Prefeito."],
  1, "Inciso XV do art. 16: CSM.",
  "XV - aprovar a suspensão do expediente forense nos feriados municipais das comarcas do interior, nos termos da resolução pertinente;");

Q(R, "q6-ri-26", A("art. 17"),
  "A eleição do Presidente, do Vice-Presidente e do Corregedor Geral da Justiça ocorre",
  ["na primeira segunda-feira de dezembro.", "na segunda quarta-feira de novembro do ano em que findarem os mandatos.", "no último dia útil de novembro.", "em 1º de janeiro.", "em fevereiro."],
  1, "SEGUNDA QUARTA-FEIRA DE NOVEMBRO.",
  "Art. 17. Para a eleição do Presidente, Vice-Presidente e Corregedor Geral da Justiça, cujos cargos são considerados de direção, o Tribunal, em sua composição plenária e mediante prévia convocação, reunir-se-á na segunda quarta-feira de novembro do ano em que findarem os mandatos (...).");

Q(R, "q6-ri-27", A("art. 18"),
  "Vinte e cinco dias antes da eleição para os cargos de direção, será aberto prazo de ______ para renúncia expressa dos candidatos elegíveis.",
  ["cinco dias", "dez dias", "quinze dias", "vinte dias", "trinta dias"],
  1, "Prazo de DEZ dias para renúncia, aberto 25 dias antes.",
  "Art. 18. Vinte e cinco dias antes da data prevista para a eleição, será aberto o prazo de dez dias, para renúncia expressa dos candidatos elegíveis.");

Q(R, "q6-ri-28", A("art. 19"),
  "Na eleição para cargo de direção, haverá segundo escrutínio se nenhum candidato alcançar",
  ["maioria simples dos presentes.", "maioria absoluta dos votos dos integrantes efetivos do Tribunal; no segundo escrutínio concorrem os dois mais votados.", "dois terços dos votos.", "unanimidade.", "um terço dos votos."],
  1, "1º turno: maioria ABSOLUTA dos integrantes efetivos. 2º: dois mais votados, maioria dos votantes (brancos e nulos computados). Empate: o mais antigo.",
  "Art. 19. Haverá segundo escrutínio, se nenhum dos candidatos alcançar a maioria absoluta dos votos dos integrantes efetivos do Tribunal. No segundo escrutínio, concorrerão os dois candidatos mais votados, elegendo-se o que obtiver a maioria dos votantes, computados os votos brancos e nulos. (...) § 3º Havendo empate, será considerado vencedor o mais antigo (...).");

Q(R, "q6-ri-29", A("art. 20"),
  "Os cargos de Presidente das Seções são considerados",
  ["de direção.", "de cúpula, e seus ocupantes são eleitos pelas Seções no mesmo dia da eleição para os cargos de direção.", "de confiança do Presidente.", "vitalícios.", "eleitos pelo Órgão Especial."],
  1, "Direção: Presidente, Vice e Corregedor. CÚPULA: Presidentes de Seção.",
  "Art. 20. No mesmo dia da eleição para os cargos de direção, as Seções elegerão seus Presidentes, cujos cargos são considerados de cúpula.");

Q(R, "q6-ri-30", A("art. 21"),
  "Vagando cargo de direção no curso do mandato,",
  ["assume o Decano até o fim.", "convoca-se eleição para o período restante, salvo se restar menos de seis meses, caso em que ocorre substituição regimental.", "o cargo fica vago.", "o Governador nomeia substituto.", "convoca-se eleição para novo mandato completo."],
  1, "Eleição para o restante; se faltar MENOS DE 6 MESES, não há eleição.",
  "Art. 21. Vagando, no curso do mandato, cargo de direção ou de cúpula, será convocada eleição para o período restante (...). Parágrafo único. Não haverá eleição se restar menos de seis meses de mandato, ocorrendo, então, substituição conforme a ordem regimental.");

Q(R, "q6-ri-31", A("art. 22"),
  "A votação nas eleições do Tribunal será",
  ["aberta e nominal.", "secreta e, preferencialmente, por meio eletrônico.", "por aclamação.", "secreta e obrigatoriamente em papel.", "aberta e eletrônica."],
  1, "SECRETA e preferencialmente ELETRÔNICA.",
  "Art. 22. A votação será secreta e, preferencialmente, por meio eletrônico.");

Q(R, "q6-ri-32", A("art. 24, § 1º"),
  "Nos afastamentos, o Vice-Presidente e o Corregedor Geral da Justiça serão substituídos",
  ["pelo Presidente.", "pelo Decano, e este pelo desembargador seguinte na antiguidade, admitida recusa.", "pelos Presidentes de Seção.", "pelo membro eleito mais votado.", "pelo juiz assessor."],
  1, "Presidente → Vice → Decano. Vice e Corregedor → Decano → seguinte na antiguidade (pode recusar).",
  "Art. 24. Nos afastamentos, ausências e impedimentos, o Presidente é substituído pelo Vice-Presidente e, na falta, pelo Decano. § 1º Nas mesmas situações, o Vice-Presidente e o Corregedor Geral da Justiça serão substituídos pelo Decano e este pelo desembargador seguinte na antiguidade, admitida recusa.");

Q(R, "q6-ri-33", A("art. 24, § 6º"),
  "O desembargador eleito para exercer função no Tribunal Regional Eleitoral",
  ["substitui preferencialmente o Presidente.", "está impedido de substituir em cargo de direção ou de cúpula.", "integra automaticamente o CSM.", "deixa o Tribunal de Justiça.", "assume a Ouvidoria."],
  1, "Impedido de substituir em direção ou cúpula.",
  "§ 6º O desembargador eleito para exercer função no Tribunal Regional Eleitoral, em caráter efetivo ou quando convocado, está impedido de substituir em cargo de direção ou de cúpula.");

Q(R, "q6-ri-34", A("art. 26, II, r"),
  "O Presidente do Tribunal deve apresentar ao Órgão Especial relatório circunstanciado dos trabalhos do ano anterior até",
  ["31 de janeiro.", "a última sessão ordinária de fevereiro, ainda que tenha deixado a Presidência.", "30 de junho.", "a primeira sessão de março.", "o fim do mandato."],
  1, "Até a última sessão ordinária de FEVEREIRO, mesmo que já tenha saído.",
  "r) apresentar ao Órgão Especial, até a última sessão ordinária de cada mês de fevereiro, relatório circunstanciado dos trabalhos e administração do Tribunal no ano anterior, ainda que tenha deixado a Presidência;");

Q(R, "q6-ri-35", A("art. 26, II, u"),
  "Atos de provimento, exoneração, férias, licença e aposentadoria de servidores do Poder Judiciário, não atribuídos a outros órgãos, competem ao",
  ["Corregedor Geral.", "Presidente do Tribunal.", "Vice-Presidente.", "Órgão Especial.", "Juiz Diretor do Fórum."],
  1, "Alínea u: PRESIDENTE.",
  "u) exercer todos os atos inerentes ao provimento, designação, alteração de posto de trabalho, exoneração, férias, afastamento, licença, concessão de vantagens remuneratórias legais, aposentadoria, afastamento do país de servidores do Poder Judiciário, não atribuídos, por este Regimento, a outros órgãos;");

Q(R, "q6-ri-36", A("art. 26, II, d"),
  "Os juízes diretores dos foros da Capital e do interior são designados pelo",
  ["Corregedor Geral.", "Presidente do Tribunal.", "Conselho Superior da Magistratura.", "Órgão Especial.", "juiz mais antigo da comarca."],
  1, "O Presidente administra os prédios e designa os juízes diretores de foro.",
  "d) administrar e dirigir os prédios do Poder Judiciário, pessoalmente ou por delegação (...), designando os juízes diretores dos foros da Capital e do interior;");

Q(R, "q6-ri-37", A("art. 27, II"),
  "Compete ao Vice-Presidente do Tribunal, em matéria administrativa,",
  ["secretariar os trabalhos do Conselho Superior da Magistratura e presidir a distribuição de processos do Órgão Especial.", "organizar as correições gerais.", "nomear secretários.", "julgar dúvidas registrais.", "elaborar a proposta orçamentária."],
  0, "Vice: preside a distribuição do Órgão Especial, substitui o Presidente e SECRETARIA o CSM.",
  "II - Em matéria administrativa: a) presidir a distribuição de processos do Órgão Especial e resolver previamente os incidentes e questões urgentes; b) substituir o Presidente do Tribunal, nos impedimentos e afastamentos; c) secretariar os trabalhos do Conselho Superior da Magistratura;");

Q(R, "q6-ri-38", A("art. 28, I e VI"),
  "Compete ao Corregedor Geral da Justiça",
  ["superintender, em primeira instância, a distribuição dos feitos e fiscalizar, em caráter geral e permanente, os serviços judiciários de primeira instância e estabelecimentos prisionais.", "eleger o Ouvidor.", "julgar mandados de segurança contra o Governador.", "presidir o Órgão Especial.", "aprovar o orçamento."],
  0, "Corregedor: distribuição de 1ª instância, fiscalização, correições, normas de serviço das serventias.",
  "Art. 28. Compete ao Corregedor Geral da Justiça: I - superintender, em primeira instância, a distribuição dos feitos de qualquer natureza (...); VI - fiscalizar, em caráter geral e permanente, a atividade dos órgãos e serviços judiciários de primeira instância e estabelecimentos prisionais;");

Q(R, "q6-ri-39", A("art. 28, XIV"),
  "Quanto à disciplina dos servidores das serventias judiciais, o Corregedor Geral pode",
  ["aplicar diretamente a pena de demissão.", "propor à autoridade competente a pena de demissão e aplicar, originariamente, as demais penas.", "apenas advertir verbalmente.", "somente julgar recursos.", "aplicar só a repreensão."],
  1, "DEMISSÃO: ele PROPÕE. Demais penas: aplica originariamente, sem prejuízo dos corregedores permanentes.",
  "XIV - propor à autoridade competente, quando for o caso, a pena de demissão de servidor e aplicar, originariamente, sem prejuízo da competência dos corregedores permanentes, as demais penas, e, enquanto não prescrita a infração, reexaminar, de ofício ou mediante provocação, decisões da corregedoria permanente;");

Q(R, "q6-ri-40", A("art. 28, XIII"),
  "Os recursos contra decisões dos juízes corregedores permanentes em matéria disciplinar do pessoal das serventias judiciais são julgados pelo(a)",
  ["Órgão Especial.", "Corregedor Geral da Justiça.", "Presidente do Tribunal.", "Câmara Especial.", "Conselho Superior da Magistratura."],
  1, "Inciso XIII do art. 28: Corregedor Geral.",
  "XIII - julgar os recursos interpostos contra decisões dos juízes corregedores permanentes em matéria disciplinar do pessoal das serventias judiciais;");

Q(R, "q6-ri-41", A("art. 28, X"),
  "Nas correições extraordinárias, o Corregedor Geral pode",
  ["dispensar a publicação de editais e notificar, no próprio ato, autoridade ou funcionário para comparecer à sua presença.", "afastar juízes sem processo.", "anular sentenças.", "demitir servidores.", "suspender prazos processuais por 30 dias."],
  0, "Correição extraordinária: dispensa de editais e notificação no ato.",
  "X - dispensar, nas correições extraordinárias, a publicação de editais, podendo determinar, no próprio ato da visita correcional, a notificação de autoridade ou funcionário para comparecer à sua presença;");

Q(R, "q6-ri-42", A("art. 28, § 1º"),
  "Independentemente das correições, o Corregedor Geral da Justiça poderá",
  ["realizar audiências públicas, franqueando a palavra a quem se inscrever.", "editar leis.", "julgar apelações.", "nomear desembargadores.", "fixar custas."],
  0, "Pode realizar AUDIÊNCIAS PÚBLICAS.",
  "§ 1º Independentemente das correições, o Corregedor Geral da Justiça poderá realizar audiências públicas, franqueando a palavra a quem se inscrever.");

Q(R, "q6-ri-43", A("art. 29-A"),
  "O Ouvidor do Tribunal de Justiça e seu Substituto são eleitos",
  ["pelo Tribunal Pleno, para 4 anos.", "pelo Órgão Especial, para 2 anos, coincidentes com o mandato do Presidente, permitida uma reeleição.", "pelo CSM, para 1 ano.", "pelo Presidente, livremente.", "pelos servidores."],
  1, "Órgão Especial; 2 anos; uma reeleição; máximo de 4 anos consecutivos; vedada acumulação com cargos diretivos.",
  "Art. 29 - A. O Ouvidor do Tribunal de Justiça do Estado de São Paulo e seu Substituto serão eleitos pelo Órgão Especial, para o período de 2 (dois) anos, cujos mandatos deverão coincidir com o do Presidente do Tribunal de Justiça, permitida uma reeleição (...).");

Q(R, "q6-ri-44", A("art. 29-A, §§ 3º e 4º"),
  "Não havendo interessados na disputa da Ouvidoria,",
  ["o cargo fica vago.", "o Ouvidor e seu Substituto poderão ser indicados, excepcionalmente, pelo Presidente do Tribunal.", "o Decano assume.", "o Corregedor acumula a função.", "repete-se o edital indefinidamente."],
  1, "Indicação EXCEPCIONAL pelo Presidente. Eleito é o mais votado; o 2º vira Substituto; empate: antiguidade.",
  "§ 3°. Excepcionalmente, poderão o Ouvidor e seu Substituto ser indicados pelo Presidente do Tribunal na hipótese de não haver interessados na disputa. § 4°. Será eleito Ouvidor o desembargador que obtiver o maior número de votos e Ouvidor Substituto, o segundo mais votado (...).");

Q(R, "q6-ri-45", A("art. 29-E"),
  "Quando a Ouvidoria solicita informações a um cartório, magistrados e servidores devem prestá-las",
  ["no prazo de 30 dias.", "em caráter prioritário e emergencial.", "somente com autorização do juiz.", "apenas por ofício do Presidente.", "se considerarem relevante."],
  1, "Prioritário e emergencial; a Ouvidoria tem acesso a todas as áreas.",
  "Art. 29 - E. A Ouvidoria terá acesso a todas as áreas do Tribunal de Justiça e das Comarcas, tendo os magistrados e servidores o dever de apoiá-la e de prestar, em caráter prioritário e emergencial, as informações e os documentos que sejam solicitados (...).");

Q(R, "q6-ri-46", A("art. 30"),
  "O Tribunal de Justiça é composto por Seções de Direito",
  ["Civil, Penal e Administrativo.", "Criminal, Privado e Público.", "Privado, Público, Criminal e Família.", "Público e Privado apenas.", "Criminal, Civil, Tributário e Público."],
  1, "TRÊS Seções: Criminal, Privado e Público. Câmara Especial e Câmara Especial de Presidentes são desvinculadas.",
  "Art. 30. O Tribunal é composto por uma Seção de Direito Criminal, uma de Direito Privado e uma de Direito Público (...). Haverá também uma Câmara Especial e uma Câmara Especial de Presidentes, com competências previstas neste Regimento, desvinculadas das Seções.");

Q(R, "q6-ri-47", A("art. 31"),
  "As Turmas Especiais são compostas",
  ["por todos os desembargadores da Seção.", "pelos dois desembargadores mais antigos de cada Câmara ordinária da mesma Seção ou Subseção.", "pelos presidentes das Câmaras.", "por 25 desembargadores.", "pelos membros do Órgão Especial."],
  1, "Dois mais antigos de cada Câmara ordinária; pode reduzir para um por Câmara.",
  "Art. 31. Turmas Especiais são compostas pelos dois desembargadores mais antigos de cada Câmara ordinária da mesma Seção ou Subseção; havendo recusa, pelos seguintes na ordem de antiguidade, sucessivamente. É vedada a recusa que comprometer a representação da Câmara.");

Q(R, "q6-ri-48", A("art. 32"),
  "Compete às Turmas Especiais",
  ["a uniformização da jurisprudência e as dúvidas e conflitos entre suas Câmaras e Grupos de Câmaras.", "eleger o Presidente da Seção.", "julgar incidentes de inconstitucionalidade.", "julgar desembargadores.", "aprovar o orçamento."],
  0, "Turmas Especiais: uniformização, IRDR e IAC da Seção, reclamações de seus acórdãos e conflitos internos da Seção.",
  "Art. 32. Compete às Turmas Especiais: I - a uniformização da jurisprudência (...); II - a assunção de competência (...); III - as reclamações relativas a seus acórdãos; IV - as dúvidas e conflitos entre suas Câmaras e Grupos de Câmaras.");

Q(R, "q6-ri-49", A("art. 11"),
  "Para instalar-se, o Órgão Especial exige a presença de, no mínimo,",
  ["sete desembargadores.", "doze desembargadores.", "treze desembargadores.", "dezessete desembargadores.", "vinte e cinco desembargadores."],
  2, "Quórum de instalação: TREZE (maioria absoluta de 25).",
  "Art. 11. O Órgão Especial instalar-se-á com a presença de, no mínimo, treze desembargadores.");

Q(R, "q6-ri-50", A("art. 25"),
  "Os ocupantes dos cargos de direção e de cúpula e o Decano",
  ["acumulam integralmente a jurisdição nas Câmaras.", "somente exercerão a jurisdição própria do cargo, ressalvados os votos no Órgão Especial e vinculação precedente.", "não votam no Órgão Especial.", "ficam afastados de toda atividade jurisdicional.", "julgam apenas habeas corpus."],
  1, "Só a jurisdição do cargo; ressalvas: votos no Órgão Especial e processos vinculados.",
  "Art. 25. Os ocupantes dos cargos de direção e de cúpula e o Decano somente exercerão a jurisdição própria do cargo, ressalvados os votos que devam lançar no Órgão Especial e vinculação precedente.");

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
