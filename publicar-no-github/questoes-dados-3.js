// =============================================================
// QUESTÕES INÉDITAS – LOTE 3: Res. 850/2021 (Teletrabalho) e Res. 963/2025 (eproc)
// Texto conferido nos PDFs de legislação mapeada.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const A = "Res. 850/2021 – Teletrabalho", B = "Res. 963/2025 – eproc";
const R = n => "Res. TJSP 850/2021, " + n, E = n => "Res. TJSP 963/2025, " + n;

// ===================== RES. 850/2021 =====================
Q(A, "q3-850-1", R("art. 1º"),
  "Segundo a Resolução nº 850/2021, entende-se por teletrabalho a realização das atividades funcionais de servidores e magistrados",
  ["exclusivamente no domicílio do servidor, com equipamentos fornecidos pelo Tribunal.", "fora das dependências físicas das unidades do Tribunal, por meio de ambiente virtual.", "em qualquer prédio do Tribunal diferente da unidade de lotação.", "em regime de plantão, aos finais de semana.", "fora do horário de expediente forense."],
  1, "O conceito do art. 1º tem dois elementos: FORA das dependências físicas e POR MEIO de ambiente virtual.",
  "Art. 1º. Entende-se por teletrabalho a realização das atividades funcionais de servidores(as) e magistrados(as) fora das dependências físicas das unidades do Tribunal de Justiça do Estado de São Paulo, por meio de ambiente virtual.");

Q(A, "q3-850-2", R("art. 2º"),
  "NÃO consta entre os objetivos do teletrabalho previstos no art. 2º da Resolução nº 850/2021:",
  ["reduzir tempo e custo de deslocamento até o local de trabalho.", "aumentar a produtividade e a qualidade de trabalho.", "ampliar as possibilidades de trabalho a pessoas com dificuldade de deslocamento.", "garantir o pagamento de horas extras ao servidor que superar a meta.", "promover a cultura orientada a resultados."],
  3, "Pagamento de horas extras não é objetivo; ao contrário, o art. 9º, X, diz que superar a meta NÃO gera horas extras nem banco de horas.",
  "Art. 2º. São objetivos do teletrabalho: I - reduzir tempo e custo de deslocamento até o local de trabalho; (...) III - aumentar a produtividade e a qualidade de trabalho; (...) V - ampliar as possibilidades de trabalho a pessoas com dificuldade de deslocamento; (...) VII - promover a cultura orientada a resultados (...).");

Q(A, "q3-850-3", R("art. 4º"),
  "De acordo com a Resolução nº 850/2021, o regime de teletrabalho",
  ["poderá implicar despesas ao Tribunal, desde que autorizadas pela Presidência.", "não será permitido se implicar qualquer despesa ao Tribunal de Justiça de São Paulo.", "terá os equipamentos custeados pelo Tribunal na primeira instalação.", "dará direito a auxílio-transporte proporcional.", "só implicará despesas com internet, ressarcidas mensalmente."],
  1, "O art. 4º é taxativo: se gerar QUALQUER despesa ao TJSP, o teletrabalho não é permitido.",
  "Art. 4º. O regime de teletrabalho não será permitido se implicar qualquer despesa ao Tribunal de Justiça de São Paulo.");

Q(A, "q3-850-4", R("art. 5º"),
  "Mesas, cadeiras, computadores, impressoras e provedor de internet necessários ao teletrabalho serão providenciados",
  ["pelo Tribunal, mediante requisição à STI.", "pelo servidor, às suas expensas e sob sua responsabilidade.", "pelo gestor da unidade, com verba de custeio.", "pelo Tribunal, apenas para servidores com deficiência.", "em regime de comodato com o Tribunal."],
  1, "Toda a estrutura é por conta do servidor (art. 5º e art. 12, XII); o TJ não arca com nenhum custo (art. 20).",
  "Art. 5º. Servidores(as) e magistrados(as) em regime de teletrabalho deverão, às suas expensas e sob sua responsabilidade, providenciar o quanto necessário para integral desempenho de suas atividades funcionais, à distância, incluindo-se, exemplificativamente, mesas, cadeiras, estantes, computadores, telas, acessórios, fonte de alimentação energética, hardware, software, impressoras, digitalizadoras e provedores de internet (...).");

Q(A, "q3-850-5", R("art. 6º"),
  "Eventuais dissensos acerca da aplicação da Resolução nº 850/2021 serão decididos",
  ["pelo Conselho Superior da Magistratura.", "pela Corregedoria Geral da Justiça, ouvida a Presidência.", "pela Presidência, ouvida previamente a Corregedoria nas matérias do capítulo dos magistrados.", "pelo Órgão Especial, por maioria absoluta.", "pelo gestor da unidade, em caráter definitivo."],
  2, "Quem decide é a PRESIDÊNCIA; a Corregedoria é ouvida antes nas matérias do Capítulo III (teletrabalho de magistrados).",
  "Art. 6º. Eventuais dissensos acerca da aplicação da presente Resolução serão decididos pela Presidência, observadas, em especial, as Resoluções CNJ nº 227/2016 e nº 343/2020 e ouvida previamente a Corregedoria Geral da Justiça nas matérias de que trata o Capítulo III da presente Resolução.");

Q(A, "q3-850-6", R("art. 8º, § 1º"),
  "Não se enquadram no conceito de teletrabalho, segundo a Resolução nº 850/2021, as atividades que",
  ["sejam relativas a processos digitais.", "possam ser medidas objetivamente.", "já sejam desempenhadas externamente às dependências do órgão, em razão da natureza do cargo.", "sejam executadas por escreventes técnicos judiciários.", "dependam de assinatura eletrônica."],
  2, "Atividades que já são externas por natureza (ou que devam ser feitas só nos prédios) não são teletrabalho.",
  "§ 1º. Não se enquadram no conceito de teletrabalho as atividades que, em virtude da natureza do cargo ou das atribuições da unidade de lotação, já sejam desempenhadas externamente às dependências do órgão ou que, pelas mesmas razões, devam ser executadas exclusivamente nos prédios da Corte.");

Q(A, "q3-850-7", R("art. 8º, §§ 2º e 3º"),
  "Sobre o dia de atividade em teletrabalho do servidor, é correto afirmar:",
  ["corresponde a meio dia de jornada para fins de contagem de tempo.", "corresponde a um dia normal de jornada, incluído o auxílio-alimentação e excluído o auxílio-transporte, e a jornada é cumprida no horário de expediente forense.", "pode ser cumprido em qualquer horário escolhido pelo servidor.", "dá direito a auxílio-transporte e auxílio-alimentação.", "não é contado para aposentadoria."],
  1, "Dia de teletrabalho = dia normal para todos os fins; mantém o auxílio-ALIMENTAÇÃO e perde o auxílio-TRANSPORTE; jornada dentro do expediente forense fixado pelo CSM.",
  "§ 2º. O dia de atividade em teletrabalho corresponderá a um dia normal da jornada de trabalho do(a) servidor(a) e será considerado para todos os fins de direito, incluído o auxílio-alimentação e excluído o auxílio-transporte. § 3º. A jornada diária de trabalho será cumprida no horário de expediente forense fixado pelo C. Conselho Superior da Magistratura.");

Q(A, "q3-850-8", R("art. 9º, I"),
  "Uma das regras do teletrabalho de servidores é a exigência de que as atividades sejam",
  ["preferencialmente relativas a processos físicos.", "exclusivamente relativas a processamentos digitais.", "de atendimento ao público externo.", "relativas apenas a processos criminais.", "realizadas somente em gabinetes."],
  1, "Art. 9º, I: atividades EXCLUSIVAMENTE relativas a processamentos digitais.",
  "Art. 9º. O teletrabalho de servidores(as) sujeita-se às seguintes regras: I - exigência de que as atividades sejam, exclusivamente, relativas a processamentos digitais;");

Q(A, "q3-850-9", R("art. 9º, II"),
  "Nas unidades vinculadas diretamente à Presidência, à Vice-Presidência, à Corregedoria e às Presidências de Seção, a quantidade de servidores em teletrabalho poderá ser de até",
  ["30% do quadro.", "50% do quadro.", "60% do quadro.", "70% do quadro, arredondadas as frações para o inteiro imediatamente superior.", "100% do quadro."],
  3, "Unidades ligadas à cúpula: até 70%. Primeiro grau (exceto gabinetes): até 50%. Gabinetes: o magistrado define.",
  "II - a quantidade de servidores(as) em teletrabalho, por unidade, poderá ser de até 70% (setenta por cento) do quadro nas unidades do Tribunal vinculadas diretamente à Presidência, à Vice-Presidência, à Corregedoria Geral da Justiça e às Presidências de Seção, arredondadas as frações para o primeiro número inteiro imediatamente superior (...).");

Q(A, "q3-850-10", R("art. 9º, IV"),
  "Nos gabinetes de Juízes e Desembargadores, o número de servidores em teletrabalho",
  ["é limitado a 50% do quadro.", "é limitado a 70% do quadro.", "será definido pelo Juiz ou Desembargador.", "será definido pela Secretaria de Gestão de Pessoas.", "não pode ultrapassar dois servidores."],
  2, "Nos gabinetes não há percentual fixo: quem define é o magistrado (art. 9º, IV).",
  "IV - nos gabinetes, o número de servidores (as) em teletrabalho será definido pelo(a) Juiz(a) ou Desembargador(a);");

Q(A, "q3-850-11", R("art. 9º, V"),
  "Se o número de servidores interessados no teletrabalho superar os limites percentuais da unidade, caberá ao gestor",
  ["realizar sorteio público entre os interessados.", "indicar os de perfil mais adequado, sendo-lhe facultado propor revezamento.", "escolher pelo critério de antiguidade, obrigatoriamente.", "encaminhar a escolha à Presidência.", "negar o teletrabalho a todos."],
  1, "O gestor indica os de perfil mais adequado e PODE propor revezamento, respeitando diariamente os percentuais.",
  "V - caso o número de servidores(as) interessados(as) em realizar o teletrabalho supere os limites previstos nos incisos II e III, caberá ao(à) gestor(a) da unidade a indicação daquele(s) com perfil(s) mais adequado(s) ao exercício da atividade nessa modalidade, sendo-lhe facultado propor um revezamento entre os(as) servidores(as), observadas diariamente as porcentagens definidas para o teletrabalho (...).");

Q(A, "q3-850-12", R("art. 9º, VI"),
  "As reuniões virtuais entre o gestor da unidade e o servidor em teletrabalho terão periodicidade mínima",
  ["semanal.", "quinzenal.", "mensal.", "bimestral.", "semestral."],
  2, "A periodicidade mínima das reuniões virtuais é MENSAL, segundo acordo prévio.",
  "VI - realização de reuniões virtuais entre o(a) gestor(a) da unidade ou chefia imediata e servidor(a) em teletrabalho, utilizando-se dos meios de tecnologia disponíveis, segundo acordo prévio, com periodicidade mínima mensal (...);");

Q(A, "q3-850-13", R("art. 9º, IX"),
  "A frequência do servidor em teletrabalho será registrada",
  ["por folha de ponto assinada semanalmente.", "pelo \"log in\" e \"log off\" realizados no sistema, equivalentes ao registro obrigatório do ponto.", "por relatório mensal enviado ao gestor.", "por biometria em qualquer fórum.", "pela produtividade mensal, dispensado qualquer registro."],
  1, "Log in e log off no sistema = registro obrigatório de ponto, observados os horários da jornada normal.",
  "IX - a frequência do(a) servidor(a) em teletrabalho será registrada com o \"log in\" e o \"log off\" realizados no sistema, que equivalerá ao registro obrigatório de seu ponto, observados os horários de entrada e de saída de sua jornada normal de trabalho;");

Q(A, "q3-850-14", R("art. 9º, VII"),
  "O contato entre o servidor em teletrabalho e o gestor deverá ocorrer",
  ["a qualquer hora, inclusive aos finais de semana, por ser regime flexível.", "em dias úteis, no horário de expediente forense, respeitados a jornada e o horário de almoço.", "somente por escrito, por e-mail.", "apenas nas reuniões mensais.", "somente no período da manhã."],
  1, "Contato em DIAS ÚTEIS e no EXPEDIENTE FORENSE, respeitando jornada e almoço.",
  "VII - o contato entre servidor(a) e gestor(a) deverá ocorrer em dias úteis, no horário de expediente forense, respeitada a jornada diária de trabalho de cada categoria e o horário reservado para o almoço;");

Q(A, "q3-850-15", R("art. 10, caput"),
  "O teletrabalho do servidor, conforme a Resolução nº 850/2021, tem caráter",
  ["obrigatório para escreventes de primeiro grau.", "facultativo, no interesse e a critério da Administração, e depende de requerimento em formulário próprio.", "de direito subjetivo do servidor estável.", "automático após o estágio probatório.", "temporário, por no máximo um ano."],
  1, "É FACULTATIVO, no interesse e a critério da Administração, e depende de requerimento com autorização prévia do magistrado ou gestor.",
  "Art. 10. O teletrabalho, de caráter facultativo e realizado no interesse e a critério da Administração, dependerá de apresentação de requerimento, em formulário próprio, do qual constará a autorização prévia do(a) Desembargador(a), Juiz(a) ou gestor(a) da unidade (...).");

Q(A, "q3-850-16", R("art. 10, § 1º"),
  "A participação do servidor no teletrabalho será informada à Secretaria de Gestão de Pessoas em até",
  ["5 dias úteis da autorização, e vigorará por 1 ano.", "10 dias úteis da autorização, e vigorará por tempo indeterminado.", "15 dias corridos da autorização, e vigorará por 2 anos.", "30 dias da autorização, e vigorará por 6 meses.", "48 horas da autorização, e vigorará por tempo indeterminado."],
  1, "Prazo: 10 DIAS ÚTEIS. Vigência: tempo INDETERMINADO, enquanto presentes as condições ou até um desligamento do art. 19.",
  "§ 1º. A participação do(a) servidor(a) no teletrabalho será informada à Secretaria de Gestão de Pessoas - SGP em até 10 dias úteis da autorização mencionada no caput deste artigo, e vigorará por tempo indeterminado (...).");

Q(A, "q3-850-17", R("art. 10, §§ 2º e 3º"),
  "As autorizações de teletrabalho dos servidores serão publicadas no ______, e os nomes dos autorizados ficarão disponíveis no Portal da Transparência, com atualização mínima ______.",
  ["Diário Oficial do Estado — anual", "Diário da Justiça Eletrônico — semestral", "Portal do Servidor — mensal", "Diário da Justiça Eletrônico — trimestral", "Intranet — semestral"],
  1, "Publicação no DJE; Portal da Transparência com atualização mínima SEMESTRAL.",
  "§ 2º. As autorizações para realização de teletrabalho dos servidores serão publicadas no Diário da Justiça Eletrônico - DJE. § 3º. Os nomes dos(as) servidores(as) autorizados(as) a realizar teletrabalho serão disponibilizados no Portal da Transparência, com atualização mínima semestral.");

Q(A, "q3-850-18", R("art. 10, § 4º"),
  "O servidor em teletrabalho que deseja morar em cidade diferente da de sua lotação",
  ["está proibido de fazê-lo.", "pode fazê-lo livremente, sem autorização.", "pode requerer autorização, desde que atendido o interesse e a critério da Administração.", "deve pedir remoção.", "só pode se tiver deficiência."],
  2, "Pode REQUERER autorização para residir em local diverso, a critério da Administração.",
  "§ 4º. O(A) servidor(a) em regime de teletrabalho poderá requerer, desde que atendido o interesse e a critério da Administração, autorização para residir em local diverso de sua lotação.");

Q(A, "q3-850-19", R("art. 10, § 7º"),
  "Estão dispensados da comunicação de teletrabalho à SGP, entre outros,",
  ["todos os escreventes de cartório de primeiro grau.", "os assistentes jurídicos e os escreventes lotados em gabinete de Desembargador.", "os servidores em estágio probatório.", "os oficiais de justiça.", "os servidores que residam na comarca."],
  1, "Dispensa: assistente jurídico, assistente judiciário, escrevente em gabinete de Desembargador e de Juiz Substituto em 2º Grau, e servidores de gabinetes atendidos por UPJs.",
  "§7º. Ficam dispensados(as) da comunicação de teletrabalho à Secretaria de Gestão de Pessoas- SGP (...) os(as) servidores(as) ocupantes dos cargos de assistente jurídico, assistente judiciário, escrevente técnico judiciário lotado(a) em gabinete de Desembargador(a) e Juiz(a) de Direito Substituto(a) em Segundo Grau, bem como servidores(as) lotados(as) nos gabinetes dos Juízes(as) atendidos pelas Unidades de Processamento Judicial (UPJs).");

Q(A, "q3-850-20", R("art. 11, II e VI"),
  "É vedada a participação em teletrabalho do servidor que",
  ["tenha sofrido penalidade disciplinar nos 5 anos anteriores à solicitação.", "esteja no segundo ano do estágio probatório.", "tenha sofrido penalidade disciplinar nos 2 anos anteriores ou esteja no primeiro ano do estágio probatório.", "tenha filhos menores de 12 anos.", "resida em outra comarca."],
  2, "Vedações: penalidade nos 2 ANOS anteriores; PRIMEIRO ano do estágio probatório; entre outras.",
  "Art. 11. É vedada a participação em teletrabalho aos(às) servidores(as) que: (...) II - tenham sofrido penalidade disciplinar nos 2 (dois) anos anteriores à solicitação; (...) VI - estejam no primeiro ano do estágio probatório.");

Q(A, "q3-850-21", R("art. 11, III e IV"),
  "Um servidor removido há 4 meses e outro desligado do teletrabalho por não cumprir metas há 3 meses querem entrar no teletrabalho. Pela Resolução nº 850/2021,",
  ["ambos podem participar.", "só o removido pode participar.", "só o desligado pode participar.", "nenhum pode, pois ambos estão dentro do prazo de 6 meses de vedação.", "nenhum pode, pois o prazo de vedação é de 1 ano."],
  3, "Removido nos últimos 6 meses e desligado (art. 19, IV) nos últimos 6 meses: ambos vedados.",
  "III - tenham sido desligados(as) do teletrabalho nos últimos 6 (seis) meses, nos termos indicados no artigo 19, inciso IV, desta resolução; IV - tenham sido relotados(as) pelo processo de remoção, nos últimos 6 (seis) meses;");

Q(A, "q3-850-22", R("art. 11, I e V"),
  "Também é vedado o teletrabalho ao servidor que",
  ["não tenha alcançado conceito positivo na avaliação de desempenho mais recente.", "tenha mais de 60 anos.", "tenha deficiência.", "seja ocupante de cargo em comissão.", "tenha filhos com deficiência."],
  0, "Vedação do inciso V: sem conceito positivo na avaliação de desempenho mais recente. O inciso I trata de contraindicação médica por laudo.",
  "I - apresentem contraindicações por motivo de saúde, devidamente comprovadas por laudo médico; (...) V - não tenham alcançado conceito positivo na avaliação de desempenho mais recente;");

Q(A, "q3-850-23", R("art. 12, II e III"),
  "São deveres do servidor em teletrabalho, EXCETO:",
  ["atender às solicitações de comparecimento às dependências do Tribunal, salvo impossibilidade justificada.", "manter telefones de contato atualizados e ativos nos dias úteis, no expediente forense.", "consultar diariamente o e-mail institucional.", "contratar auxiliar de sua confiança para ajudar a cumprir as metas.", "participar de reuniões periódicas com o gestor."],
  3, "É VEDADO usar terceiros, servidores ou não, para cumprir as metas (art. 12, VII).",
  "Art. 12. São deveres do(a) servidor(a) em teletrabalho: (...) II - atender às solicitações de superiores hierárquicos para comparecimento às dependências do Tribunal de Justiça, salvo impossibilidade justificada; III - manter telefones de contato permanentemente atualizados e ativos (...); VII - cumprir diretamente as atividades atribuídas em regime de teletrabalho, sendo vedada a utilização de terceiros (...).");

Q(A, "q3-850-24", R("art. 12, XI"),
  "Quanto ao contato com partes e advogados, o servidor em teletrabalho",
  ["pode manter contato livremente.", "não deve manter contato sem ciência prévia do gestor, se possível, ou, na impossibilidade, posterior.", "está proibido de qualquer contato.", "só pode contatá-los por ofício.", "precisa de autorização do juiz em cada caso."],
  1, "Ciência PRÉVIA do gestor, se possível; se não, POSTERIOR.",
  "XI - não manter contato com partes ou advogados(as) sem ciência prévia do(a) gestor(a), se possível, ou, na impossibilidade, posterior;");

Q(A, "q3-850-25", R("art. 14, II"),
  "O plano de trabalho do servidor em teletrabalho é elaborado pela chefia imediata, em conjunto com o gestor e com o servidor, e deve contemplar, entre outros itens,",
  ["o valor do ressarcimento de despesas.", "as metas a serem alcançadas e a periodicidade de comparecimento ao local de trabalho.", "a escala de férias do ano seguinte.", "o horário livre escolhido pelo servidor.", "a lista de advogados atendidos."],
  1, "Conteúdo do plano: atividades, metas, periodicidade de comparecimento e cronograma de reuniões. Pode ser alterado a qualquer tempo.",
  "II - elaborar, juntamente com o(a) servidor(a), o plano de trabalho, que deverá contemplar: a) descrição das atividades a serem desempenhadas pelo(a) servidor(a); b) as metas a serem alcançadas; c) a periodicidade em que o(a) servidor(a) em regime de teletrabalho deverá comparecer ao local de trabalho; d) o cronograma de reuniões (...).");

Q(A, "q3-850-26", R("art. 15"),
  "Compete ao gestor da unidade enviar à SGP, pelo sistema Hólos, relatório com nome e produtividade dos servidores em teletrabalho, com periodicidade",
  ["mensal.", "trimestral.", "semestral.", "anual.", "bienal."],
  2, "Relatório SEMESTRAL, pelo sistema Hólos.",
  "Art. 15. (...) compete ao(à) gestor(a) da unidade enviar relatório semestral, com nome e produtividade dos(as) servidores(as) em teletrabalho, além de comunicar eventuais desligamentos de servidores(as) à Secretaria de Gestão de Pessoas - SGP, pelo sistema Hólos.");

Q(A, "q3-850-27", R("arts. 17 e 18"),
  "Sobre a produtividade no teletrabalho, a Resolução nº 850/2021 estabelece que",
  ["deve ser igual à da atividade presencial.", "deve ser superior à produtividade aferida na atividade presencial da unidade, e o teletrabalho fica restrito a tarefas de mensuração objetiva.", "pode ser inferior, em razão das dificuldades técnicas.", "não é aferida, pois o controle é feito por ponto.", "é definida pelo próprio servidor."],
  1, "Art. 17: tarefas com mensuração objetiva. Art. 18: produtividade SUPERIOR à presencial (salvo Capítulo IV, dispensado do acréscimo).",
  "Art. 17. O teletrabalho ficará restrito a tarefas que possibilitem mensuração objetiva do desempenho (...). Art. 18. A produtividade do(a) servidor(a) em teletrabalho deverá ser superior à produtividade aferida na atividade presencial da unidade de trabalho.");

Q(A, "q3-850-28", R("art. 18, § 3º"),
  "O servidor com deficiência em teletrabalho, nos termos do Capítulo IV da Resolução nº 850/2021,",
  ["tem meta 50% maior que os demais.", "fica dispensado do acréscimo de produtividade exigido dos demais servidores em teletrabalho.", "não pode participar do teletrabalho.", "deve comparecer 4 dias por semana.", "não tem metas."],
  1, "O § 3º do art. 18 dispensa os servidores do Capítulo IV do acréscimo de produtividade.",
  "§ 3º - Os(As) servidores(as) em teletrabalho nos termos do Capítulo IV ficam dispensados(as) do acréscimo de produtividade de que trata o caput deste artigo (...).");

Q(A, "q3-850-29", R("art. 19"),
  "NÃO é hipótese de desligamento do servidor do teletrabalho prevista no art. 19:",
  ["pedido pessoal, a qualquer tempo.", "não atingimento das metas.", "interesse da Administração por necessidade de serviço presencial.", "critério do gestor ou deliberação da Presidência, a qualquer tempo.", "gozo de férias por mais de 30 dias."],
  4, "Férias não desligam o servidor do teletrabalho. As demais alternativas estão no art. 19.",
  "Art. 19. O(A) servidor(a) será desligado(a) do teletrabalho: I - a qualquer tempo, por pedido pessoal; (...) III - no interesse da Administração (...); IV - pelo não atingimento das metas (...); V - a critério do(a) gestor(a) da unidade ou por deliberação da Presidência, a qualquer tempo.");

Q(A, "q3-850-30", R("art. 20, parágrafo único"),
  "O servidor em teletrabalho poderá utilizar o serviço de suporte da STI",
  ["presencialmente, em sua residência.", "no horário de expediente forense, exclusivamente de forma remota, para configuração e instalação de softwares inerentes às atividades.", "24 horas por dia, para qualquer equipamento.", "para conserto do computador pessoal.", "somente mediante pagamento de taxa."],
  1, "Suporte apenas REMOTO, no expediente forense, para configurar/instalar softwares do trabalho.",
  "Parágrafo único. Será permitida ao(à) servidor(a) a utilização do serviço de suporte ao(à) usuário(a), oferecido pela Secretaria de Tecnologia da Informação - STI, no horário de expediente forense, para atendimento exclusivo de forma remota dos serviços de configuração e instalação de softwares e aplicativos (...).");

Q(A, "q3-850-31", R("art. 21"),
  "Sobre o Grupo de Acompanhamento do Teletrabalho (GA-Tel), é correto afirmar:",
  ["seus membros recebem gratificação.", "é composto por ato do Presidente do Tribunal, sem benefício aos membros, e apresenta relatórios anuais à Presidência.", "é eleito pelos servidores.", "apresenta relatórios mensais ao CNJ.", "é presidido pelo Corregedor."],
  1, "Composição por ato do Presidente, SEM benefício; avaliações no máximo semestrais; relatórios ANUAIS à Presidência.",
  "Art. 21. A composição do Grupo de Acompanhamento do Teletrabalho - GA-Tel dar-se-á por ato do Presidente do Tribunal de Justiça e não implicará nenhum benefício aos seus membros. Parágrafo único. (...) I - analisar os resultados (...) em avaliações com periodicidade máxima semestral (...); II - apresentar relatórios anuais à Presidência (...).");

Q(A, "q3-850-32", R("art. 24"),
  "O magistrado titular de comarca de entrância final que opta pelo teletrabalho deve comparecer ao fórum pelo menos",
  ["1 dia útil por semana.", "2 dias úteis por semana.", "3 dias úteis por semana.", "4 dias úteis por semana.", "5 dias úteis por semana."],
  2, "Entrância final (ou intermediária com mais de 3 varas): 3 dias. Intermediária com até 3 varas, inicial e substitutos: 4 dias.",
  "Art. 24. Os(as) magistrados(as) titulares de comarcas de entrância final e os titulares de Comarcas de entrância intermediária com mais de 3 (três) varas, que optarem pelo regime de teletrabalho, deverão comparecer ao fórum pelo menos 3 (três) dias úteis por semana.");

Q(A, "q3-850-33", R("art. 25, §§ 1º e 5º"),
  "Na escala de comparecimento presencial dos magistrados de um fórum, deve ser garantida em cada dia útil a presença de pelo menos",
  ["metade dos magistrados em exercício.", "1/3 do número total de magistrados em exercício no fórum, regra que não se aplica às comarcas de vara única.", "1/4 dos magistrados.", "dois magistrados, em qualquer comarca.", "um magistrado por vara."],
  1, "Piso de 1/3; não vale para vara única. Em correição designada, o comparecimento presencial é obrigatório.",
  "§ 1º. (...) deverá zelar para que seja garantida, em cada dia útil da escala, a presença de pelo menos 1/3 (um terço) do número total de magistrados(as) em exercício no fórum. § 2º. O piso de 1/3 (...) não se aplica às comarcas de vara única (...).");

Q(A, "q3-850-34", R("art. 26"),
  "A Corregedoria pode determinar a cessação do teletrabalho de magistrado, por exemplo, em caso de aumento de processos conclusos há mais de",
  ["30 dias.", "60 dias.", "90 dias.", "100 dias.", "180 dias."],
  3, "O exemplo legal é processos conclusos há mais de CEM dias.",
  "Art. 26. A Corregedoria Geral da Justiça poderá determinar, a qualquer tempo (...) a cessação do regime de teletrabalho de qualquer magistrado(a), em casos, exemplificativamente, de produtividade insuficiente, aumento de processos conclusos há mais de cem dias, recusa a atendimento remoto de advogados(as) (...).");

Q(A, "q3-850-35", R("art. 27, § 1º"),
  "O magistrado deve acessar diariamente seu e-mail funcional, presumindo-se recebidas e lidas as mensagens",
  ["no momento do envio.", "no primeiro dia útil subsequente ao do envio.", "após 48 horas.", "após 5 dias úteis.", "somente após confirmação de leitura."],
  1, "Presunção de leitura no 1º dia útil seguinte ao envio, esteja ou não em teletrabalho.",
  "§ 1º. É dever do(a) magistrado(a), quer esteja ou não em regime de teletrabalho, acessar diariamente seu e-mail funcional, presumindo-se como recebidas e lidas as mensagens no primeiro dia útil subsequente ao do envio.");

Q(A, "q3-850-36", R("art. 28, § 3º"),
  "O teletrabalho exercido por servidores com deficiência ou doença grave, nos termos do Capítulo IV,",
  ["não é computado para os limites percentuais da unidade.", "é computado para o cálculo dos limites fixados nos capítulos anteriores.", "só é admitido em gabinetes.", "depende de autorização do CNJ.", "exige comparecimento semanal."],
  1, "O § 3º manda COMPUTAR esse teletrabalho nos limites (70%/50%).",
  "§ 3º. O teletrabalho exercido nas hipóteses previstas neste artigo será computado para o cálculo dos limites fixados nos capítulos anteriores desta Resolução.");

Q(A, "q3-850-37", R("arts. 29 e 32"),
  "Além do teletrabalho, é modalidade de condição especial de trabalho prevista no Capítulo IV:",
  ["redução de vencimentos proporcional à jornada.", "concessão de jornada especial, nos termos da lei.", "licença sem remuneração automática.", "dispensa de todas as metas.", "aposentadoria antecipada."],
  1, "Modalidades: designação provisória fora da comarca, apoio à unidade e jornada especial. O pedido vai direto à Presidência, sem compensação posterior e sem prejuízo da remuneração.",
  "Art. 29. (...) I - designação provisória para atividade fora da Comarca de lotação (...); II - apoio à unidade judicial (...); III - concessão de jornada especial, nos termos da lei.");

Q(A, "q3-850-38", R("art. 32, § 5º"),
  "Para manter a condição especial de trabalho, o servidor deverá apresentar laudo médico que ateste a permanência da situação",
  ["mensalmente.", "semestralmente.", "anualmente.", "a cada dois anos.", "apenas uma vez."],
  2, "Laudo ANUAL. E qualquer alteração que faça cessar a necessidade deve ser comunicada em 5 dias (art. 33, § 1º).",
  "§ 5º. Para fins da manutenção das condições especiais de trabalho deverá ser apresentado, anualmente, laudo médico que ateste a permanência da situação que deu ensejo à concessão.");

Q(A, "q3-850-39", R("art. 33, § 1º"),
  "O servidor em condição especial deverá comunicar à Presidência qualquer alteração em seu quadro de saúde que implique cessação da necessidade no prazo de",
  ["24 horas.", "cinco dias.", "dez dias.", "quinze dias.", "trinta dias."],
  1, "Prazo de CINCO dias.",
  "§ 1º. O(A) magistrado(a) e o(a) servidor(a) deverão comunicar à Presidência do Tribunal de Justiça, no prazo de cinco dias, qualquer alteração no seu quadro de saúde (...) que implique cessação da necessidade de trabalho no regime de condição especial.");

Q(A, "q3-850-40", R("art. 40"),
  "Estagiários, funcionários cedidos pelas municipalidades e voluntários",
  ["não podem atuar em teletrabalho.", "poderão atuar em teletrabalho, sob controle do magistrado ou gestor, dispensada a comunicação à SGP.", "dependem de autorização da Presidência.", "só podem trabalhar remotamente 1 dia por semana.", "devem comunicar o teletrabalho à SGP em 10 dias úteis."],
  1, "Podem atuar em teletrabalho, considerando o interesse do serviço, DISPENSADA a comunicação à SGP.",
  "Art. 40. Os(As) estagiários(as) em geral, funcionários(as) cedidos(as) pelas municipalidades e voluntários(as), poderão atuar em teletrabalho, considerando o interesse do serviço e sob o controle do(a) Magistrado(a) ou gestor(a), dispensada a comunicação à Secretaria de Gestão de Pessoas - SGP.");

// ===================== RES. 963/2025 – EPROC =====================
Q(B, "q3-963-1", E("art. 2º, I"),
  "O princípio da \"aderência à versão nacional\" do eproc significa que o sistema",
  ["será customizado livremente por cada comarca.", "será mantido em conformidade com a versão nacional, preservando o módulo base e prevenindo fragmentações.", "será substituído pelo SAJ.", "só será usado na Justiça Federal.", "terá versões diferentes por instância."],
  1, "Aderência à versão nacional: conformidade com a versão nacional, preservando o módulo base.",
  "I - aderência à versão nacional: o sistema será mantido em conformidade com a versão nacional, preservando o módulo base e prevenindo fragmentações que comprometam sua estabilidade, segurança e interoperabilidade;");

Q(B, "q3-963-2", E("art. 2º, IV"),
  "Segundo o princípio do pragmatismo e efetividade (Res. 963/2025), as definições de regras e evoluções do eproc",
  ["devem atender a preferências individuais dos magistrados.", "seguirão a lógica do impacto amplo, sem foco em casos excepcionais.", "serão definidas por votação dos advogados.", "priorizarão os casos excepcionais.", "dependem de lei estadual."],
  1, "Impacto amplo: soluções aplicáveis à maioria dos casos, sem foco em exceções ou preferências individuais.",
  "IV - pragmatismo e efetividade: as definições de regras e evoluções seguirão a lógica do impacto amplo, priorizando soluções aplicáveis à maioria dos casos, sem foco em casos excepcionais ou preferências individuais;");

Q(B, "q3-963-3", E("art. 2º, parágrafo único"),
  "O fomento e o zelo pela manutenção dos princípios do eproc são de responsabilidade",
  ["exclusiva do Comitê Gestor.", "da Secretaria de Tecnologia da Informação.", "de todos os usuários do sistema eproc.", "da Presidência do Tribunal.", "dos usuários internos apenas."],
  2, "Responsabilidade de TODOS os usuários.",
  "Parágrafo único. O fomento e o zelo pela manutenção das diretrizes definidas neste artigo são de responsabilidade de todos os usuários do sistema eproc.");

Q(B, "q3-963-4", E("art. 4º"),
  "A governança do sistema eproc será exercida pelos seguintes órgãos:",
  ["Presidência, Vice-Presidência e Corregedoria.", "Comitê Gestor do eproc (CGe), Núcleo de Gestão Negocial (NGN) e Núcleo de Gestão Técnica (NGT).", "STI, SGP e SPI.", "Órgão Especial e Conselho Superior da Magistratura.", "Comitê Interinstitucional e OAB."],
  1, "Três órgãos: CGe, NGN e NGT.",
  "Art. 4º - A governança será exercida pelos seguintes órgãos: I - Comitê Gestor do eproc - Cge; II - Núcleo de Gestão Negocial - NGN; e III - Núcleo de Gestão Técnica - NGT.");

Q(B, "q3-963-5", E("art. 5º, § 2º"),
  "A composição, as atribuições e o funcionamento do Comitê Gestor do eproc (CGe) serão regulados por",
  ["ato da Presidência.", "Provimento do Conselho Superior da Magistratura.", "lei complementar estadual.", "Resolução do CNJ.", "Portaria da STI."],
  1, "CGe: Provimento do CSM. NGN e NGT: ato próprio da Presidência.",
  "§2º - A composição, as atribuições e o funcionamento do CGe serão regulados por Provimento do Conselho Superior da Magistratura.");

Q(B, "q3-963-6", E("art. 6º"),
  "Incumbe ao Núcleo de Gestão Negocial (NGN) subsidiar o CGe com informações sobre as demandas",
  ["pela ótica tecnológica do sistema.", "pela ótica negocial do sistema.", "dos usuários externos.", "orçamentárias.", "disciplinares."],
  1, "NGN = ótica NEGOCIAL; NGT = ótica TECNOLÓGICA.",
  "Art. 6º - Incumbirá ao NGN subsidiar o CGe com as informações necessárias sobre as demandas levadas à decisão daquele, pela ótica negocial do sistema eproc.");

Q(B, "q3-963-7", E("art. 7º, § 1º"),
  "O Núcleo de Gestão Técnica (NGT) será integrado por, no mínimo,",
  ["um juiz assessor de cada órgão de cúpula.", "dois servidores da Secretaria de Tecnologia de Informações e um da Secretaria de Governança de Sistemas.", "um representante de cada Secretaria do Tribunal.", "três advogados indicados pela OAB.", "cinco servidores da STI."],
  1, "NGT: no mínimo 2 servidores da STI + 1 da SGS.",
  "§1º - O NGT será integrado por, no mínimo, dois servidores da Secretaria de Tecnologia de Informações e um da Secretaria de Governança de Sistemas.");

Q(B, "q3-963-8", E("art. 8º"),
  "Usuários externos que queiram apresentar demandas relacionadas ao eproc deverão fazê-lo",
  ["diretamente ao CGe.", "exclusivamente por meio do Comitê Interinstitucional.", "por petição ao juiz da causa.", "à Ouvidoria do Tribunal.", "ao NGT."],
  1, "Exclusivamente pelo Comitê Interinstitucional, que faz o primeiro filtro de pertinência e relevância.",
  "Parágrafo único - Os usuários externos poderão apresentar demandas relacionadas ao sistema eproc exclusivamente por meio do Comitê Interinstitucional, que exercerá o primeiro filtro de pertinência e relevância.");

Q(B, "q3-963-9", E("art. 9º"),
  "A implantação do eproc e a migração de processos do sistema legado serão realizadas",
  ["de uma só vez em todo o Estado.", "de forma gradativa, por competências, em unidades previamente definidas, conforme cronograma da Presidência.", "a critério de cada juiz.", "somente nos processos novos da Capital.", "por sorteio entre as comarcas."],
  1, "Implantação GRADATIVA, por COMPETÊNCIAS, conforme cronograma divulgado pela Presidência.",
  "Art. 9º - A implantação do sistema eproc e a migração de processos do sistema legado serão realizadas de forma gradativa, por competências, em unidades judiciárias previamente definidas, conforme cronograma divulgado pela Presidência.");

Q(B, "q3-963-10", E("art. 10, § 2º"),
  "No eproc, o cumprimento definitivo de sentença será iniciado",
  ["por simples petição intermediária nos autos principais.", "por petição inicial autônoma, na classe \"Cumprimento de Sentença\", vinculada ao principal quando na mesma unidade.", "de ofício pelo cartório.", "no sistema legado.", "por carta de sentença física."],
  1, "Petição inicial AUTÔNOMA, classe \"Cumprimento de Sentença\". Se o processo tramitou no legado, o cumprimento começa no legado (art. 11, § 2º).",
  "§2º - O cumprimento definitivo de sentença no sistema eproc será iniciado por petição inicial autônoma, observada a classe processual \"Cumprimento de Sentença\", que será vinculado ao principal, quando tramitar na mesma unidade.");

Q(B, "q3-963-11", E("art. 11"),
  "Os processos ajuizados antes da implantação do eproc, com seus recursos e incidentes,",
  ["migram automaticamente para o eproc.", "continuarão tramitando no sistema legado até o encerramento, ressalvada a migração.", "devem ser redistribuídos.", "serão arquivados.", "passam a tramitar em papel."],
  1, "Continuam no LEGADO até o fim, salvo migração.",
  "Art. 11 - Os processos ajuizados antes da implantação do sistema eproc, bem como os recursos, incidentes e processos dependentes ou conexos, continuarão tramitando no sistema legado até o seu encerramento, ressalvada a hipótese de migração.");

Q(B, "q3-963-12", E("art. 12"),
  "A migração de processos do sistema legado para o eproc observará procedimentos estabelecidos em",
  ["ato conjunto da Presidência e da Corregedoria.", "lei federal.", "ato do CGe.", "provimento do Órgão Especial.", "portaria da STI."],
  0, "Migração: ATO CONJUNTO da Presidência e da Corregedoria.",
  "Art. 12 - A migração de processos do sistema legado para o sistema eproc observará os procedimentos e regramentos estabelecidos em ato conjunto da Presidência e da Corregedoria.");

Q(B, "q3-963-13", E("art. 14"),
  "Um advogado protocola petição no sistema errado. Segundo a Resolução nº 963/2025,",
  ["o cartório deve transferi-la de ofício ao sistema correto.", "a identificação do sistema correto e a prática do ato competem exclusivamente ao peticionante, sob pena de não produção dos efeitos jurídicos.", "o juiz deve intimá-lo para corrigir em 5 dias.", "a petição produz efeitos normalmente.", "o prazo é automaticamente devolvido."],
  1, "Responsabilidade EXCLUSIVA do peticionante; o ato não produz efeitos.",
  "Art. 14 - A identificação do sistema processual correto e a prática do respectivo ato processual competem exclusivamente ao peticionante, sob pena de não produção dos respectivos efeitos jurídicos.");

Q(B, "q3-963-14", E("art. 15, II"),
  "São usuários EXTERNOS do eproc, entre outros:",
  ["estagiários e voluntários.", "servidores cedidos por outros órgãos.", "peritos, leiloeiros, policiais e membros do Ministério Público.", "magistrados e servidores.", "auxiliares autorizados pelo Tribunal."],
  2, "Externos: partes, advogados, procuradores, defensores, MP, policiais, peritos, tradutores, intérpretes, leiloeiros, administradores judiciais etc. Estagiários e cedidos são INTERNOS.",
  "II - Externos: partes, advogados, procuradores, defensores públicos, membros do Ministério Público, policiais, peritos, tradutores, intérpretes, leiloeiros, administradores de recuperação judicial/falência e outros interessados (...).");

Q(B, "q3-963-15", E("art. 16"),
  "O credenciamento dos servidores com perfil de gestor do sistema eproc será efetuado",
  ["pela chefia imediata.", "pela Secretaria de Governança de Sistemas (SGS).", "pela Corregedoria.", "pelo próprio servidor.", "pela STI."],
  1, "Gestores do sistema: SGS. Demais usuários internos: a chefia que tenha perfil de gestor.",
  "Art. 16 - O credenciamento dos usuários internos do sistema eproc será efetuado: I - Pela Secretaria de Governança de Sistemas - SGS, quanto aos servidores com perfil de gestor do sistema; II - Pela chefia que possua perfil de gestor do sistema, quanto aos demais usuários internos.");

Q(B, "q3-963-16", E("art. 16, § 1º"),
  "Encerrado o vínculo de um usuário interno com a unidade, o gestor do sistema deve interromper o acesso dele em até",
  ["24 horas, sob pena de responsabilidade.", "48 horas.", "5 dias úteis.", "10 dias.", "30 dias."],
  0, "Prazo de 24 HORAS, sob pena de responsabilidade.",
  "§1º - É dever do usuário interno com perfil de gestor do sistema ou de seu substituto gerenciar o acesso dos magistrados e demais usuários internos que lhe estejam subordinados, bem como interrompê-lo após o encerramento do vínculo com a unidade em até 24 (vinte e quatro) horas, sob pena de responsabilidade.");

Q(B, "q3-963-17", E("art. 16, § 3º"),
  "A atribuição de perfil a um servidor no eproc",
  ["equivale à designação para função de confiança.", "tem a exclusiva finalidade de permitir acesso às funcionalidades e não equivale ao reconhecimento de cargo ou função.", "gera direito a gratificação.", "depende de concurso interno.", "equivale à promoção na carreira."],
  1, "Perfil serve SÓ para acesso às funcionalidades; não reconhece cargo ou função para nenhum outro fim.",
  "§3º - A atribuição de perfil no sistema tem a exclusiva finalidade de permitir o acesso ao conjunto de funcionalidades a ele inerentes e não equivale ao reconhecimento de cargo ou função para qualquer outra finalidade de fato ou direito.");

Q(B, "q3-963-18", E("art. 17, parágrafo único"),
  "A desabilitação do acesso de usuário externo ao eproc será feita",
  ["somente por decisão judicial.", "por solicitação do próprio usuário, pelo gerente responsável pelo credenciamento ou por determinação de autoridade competente.", "automaticamente após 1 ano sem uso.", "somente pela OAB.", "pela STI, de ofício, a qualquer tempo."],
  1, "Três caminhos: pedido do usuário, gerente do credenciamento ou autoridade administrativa/judicial competente.",
  "Parágrafo único - A desabilitação do acesso de usuário externo ao sistema será feita por solicitação deste, pelo gerente responsável pelo seu credenciamento ou por determinação de autoridade administrativa ou judicial competente.");

Q(B, "q3-963-19", E("art. 18, V"),
  "Entre as diretrizes de uso do eproc está a de abster-se de práticas que causem sobrecarga ao sistema, incluindo",
  ["o peticionamento após as 18 horas.", "o uso não autorizado, por usuários externos, de robôs de consulta.", "o envio de arquivos em PDF.", "a consulta pública aos processos.", "o uso de assinatura eletrônica."],
  1, "O inciso V cita expressamente robôs de consulta não autorizados de usuários externos.",
  "V - abster-se de práticas que causem sobrecarga ao sistema, incluindo o uso não autorizado, por usuários externos, de robôs de consulta;");

Q(B, "q3-963-20", E("art. 19, parágrafo único"),
  "Os documentos e atos praticados no eproc serão assinados com",
  ["firma reconhecida em cartório.", "assinatura digital baseada em certificado digital, ou assinatura eletrônica com login e senha fornecidos no credenciamento.", "apenas certificado digital ICP-Brasil.", "apenas login e senha.", "assinatura manuscrita digitalizada."],
  1, "Duas formas: certificado digital OU login e senha (Lei 11.419/2006, art. 1º, § 2º, III, a e b).",
  "Parágrafo único - Os documentos e atos praticados pelos usuários serão assinados e certificados com a utilização de assinatura digital, baseada em certificado digital, ou de assinatura eletrônica, com uso de login e senha fornecidos no credenciamento do usuário (...).");

Q(B, "q3-963-21", E("art. 20"),
  "Considera-se indisponibilidade do eproc a interrupção de acesso decorrente de",
  ["falha na internet do advogado.", "falha ou manutenção nos equipamentos e programas do Tribunal, certificada pelo administrador do sistema.", "queda de energia na residência do usuário.", "lentidão do computador do usuário.", "qualquer dificuldade relatada pela parte."],
  1, "Só conta falha/manutenção do TRIBUNAL, certificada pelo administrador. Falha do usuário não prorroga prazo (art. 21, § 3º).",
  "Parágrafo único - Considera-se indisponibilidade a interrupção de acesso ao sistema decorrente de falha ou manutenção nos equipamentos e programas do Tribunal de Justiça do Estado de São Paulo, certificada pelo administrador do sistema eproc.");

Q(B, "q3-963-22", E("art. 21, II"),
  "O eproc ficou indisponível por 10 minutos, às 23h30, no último dia de um prazo. Pela Resolução nº 963/2025, o prazo",
  ["não é prorrogado, pois a falha foi inferior a 60 minutos.", "é prorrogado para o dia útil seguinte à retomada, pois a indisponibilidade entre 23h01 e 00h00 por qualquer período prorroga.", "é prorrogado por 24 horas apenas.", "é devolvido integralmente.", "só é prorrogado por decisão judicial."],
  1, "Entre 23h01 e 00h00, QUALQUER período de indisponibilidade prorroga o prazo.",
  "Art. 21 - Os prazos que se vencerem no dia de indisponibilidade do sistema serão prorrogados para o dia útil seguinte à retomada do funcionamento, quando: (...) II - a indisponibilidade ocorrer por qualquer período entre 23h01min e 00h00min.");

Q(B, "q3-963-23", E("art. 21, § 1º"),
  "Uma indisponibilidade do eproc de 3 horas, entre 8h e 11h de um dia útil, no último dia do prazo,",
  ["prorroga o prazo para o dia seguinte.", "não produz o efeito de prorrogar o prazo.", "prorroga o prazo por 3 horas.", "suspende o prazo por 1 dia.", "prorroga somente se certificada pelo juiz."],
  1, "Indisponibilidade entre 00h01 e 11h59 (e em feriados e fins de semana) NÃO prorroga, por qualquer período.",
  "§1º - A indisponibilidade ocorrida entre 00h01min e 11h59min dos dias de expediente forense e a ocorrida em feriados e finais de semana, por qualquer período, não produzirão o efeito do caput deste artigo.");

Q(B, "q3-963-24", E("art. 23, § 2º"),
  "Para inclusão de dados em cadastros de terceiros, a Resolução nº 963/2025",
  ["incentiva portais que exijam digitação manual pelas unidades.", "veda portais que demandem das unidades digitação manual, salvo absoluta impossibilidade técnica, determinação do CNJ ou imposição legal.", "exige ofício em papel.", "transfere a tarefa ao advogado.", "permite qualquer portal sem restrição."],
  1, "Regra: integração ao sistema judicial; portais com digitação manual são vedados, com 3 exceções.",
  "§2º - É vedada, para o cumprimento referido no §1º, a disponibilização de portais que demandem das unidades a digitação de dados ou outra atividade manual similar, salvo nos casos de absoluta impossibilidade técnica de integração, determinação do Conselho Nacional de Justiça e imposição legal ou regulamentar.");

Q(B, "q3-963-25", E("art. 24, IV"),
  "Cabe ao peticionante, sob pena de rejeição, carregar as peças essenciais",
  ["em qualquer ordem, pois o sistema organiza.", "na ordem em que deverão aparecer no processo, nomeadas conforme a listagem e livres de vírus.", "em arquivo único compactado.", "impressas e digitalizadas com zoom ampliado.", "somente após despacho do juiz."],
  1, "Peças: conforme especificações técnicas, legíveis, NA ORDEM em que devem aparecer, nomeadas pela listagem e sem vírus.",
  "IV - carregar, sob pena de rejeição, as peças essenciais da respectiva classe e documentos complementares: a) em conformidade com as especificações técnicas (...); b) em formato legível (...); c) na ordem em que deverão aparecer no processo; d) nomeados de acordo com a listagem disponibilizada; e) livres de vírus (...).");

Q(B, "q3-963-26", E("art. 25"),
  "No eproc, petições iniciais, incidentes, cartas, mandados e recursos serão distribuídos",
  ["manualmente pelo distribuidor.", "automaticamente pelo sistema.", "pelo juiz corregedor.", "por sorteio presencial.", "pelo próprio advogado."],
  1, "Distribuição AUTOMÁTICA. A redistribuição em 1º grau, se necessária, é feita no sistema pelo juízo que a determinar.",
  "Art. 25 - As petições iniciais, incidentes, cartas, mandados, recursos e demais atos serão distribuídos automaticamente pelo sistema. (...) §2º - Se necessário, a redistribuição em primeiro grau será feita diretamente no sistema pelo juízo que a determinar.");

Q(B, "q3-963-27", E("art. 26, §§ 2º e 3º"),
  "Para aferir a tempestividade de um ato no eproc, considera-se",
  ["o horário do computador do advogado.", "o horário inicial da conexão à internet.", "o horário oficial de Brasília, desconsiderados os horários registrados pelos equipamentos do remetente.", "o horário local da comarca.", "o horário em que o servidor visualiza a petição."],
  2, "Vale o horário oficial de BRASÍLIA; não contam o início da conexão, o início do acesso nem o relógio do remetente.",
  "§2º - O eproc considerará o horário oficial de Brasília - DF. §3º - Não serão considerados para efeito de tempestividade o horário inicial da conexão do usuário à rede mundial de computadores, o horário inicial do acesso do usuário ao eproc ou os horários registrados pelos equipamentos do remetente.");

Q(B, "q3-963-28", E("art. 26, § 4º"),
  "Nas petições intermediárias do eproc, será considerada como comprovante",
  ["o recibo enviado por e-mail.", "a impressão da tela do processo em que conste a juntada do documento.", "a certidão do escrevente.", "o protocolo em papel.", "a mensagem de confirmação no celular."],
  1, "Comprovante = print da tela do processo mostrando a juntada.",
  "§4º - Nas petições intermediárias, será considerada como comprovante a impressão da tela do processo em que conste a juntada do documento.");

Q(B, "q3-963-29", E("art. 27"),
  "Sobre a movimentação gerada no eproc, é correto afirmar:",
  ["não identifica o usuário, para preservar o servidor.", "é registrada com data, horário e identificação do usuário, que tem exclusiva responsabilidade por ela.", "pode ser apagada sem registro.", "só é registrada quando feita por magistrado.", "é de responsabilidade do gestor da unidade."],
  1, "Toda movimentação tem data, hora e usuário; responsabilidade EXCLUSIVA do usuário identificado; anulações e retificações ficam no histórico.",
  "Art. 27 - Toda movimentação gerada no sistema eproc será registrada com a indicação da data e horário de sua realização e a identificação do usuário que lhe deu causa. §1º - É de exclusiva responsabilidade do usuário identificado a movimentação processual registrada no sistema.");

Q(B, "q3-963-30", E("art. 27, § 3º"),
  "Documentos não pertinentes ao processo ou indevidamente anexados no eproc",
  ["devem ser apagados pelo escrevente de ofício.", "poderão ser desentranhados por determinação judicial.", "permanecem obrigatoriamente nos autos.", "são excluídos automaticamente após 30 dias.", "só podem ser retirados pelo advogado."],
  1, "Desentranhamento por DETERMINAÇÃO JUDICIAL.",
  "§3º - Os documentos não pertinentes ao processo ou a ele indevidamente anexados poderão ser desentranhados por determinação judicial.");

Q(B, "q3-963-31", E("art. 28, § 2º"),
  "Quanto aos eventos realizados automaticamente pelo eproc, a Resolução nº 963/2025 estabelece que",
  ["devem ser comunicados às partes por e-mail.", "é dispensado o envio, por mensagens eletrônicas, de eventos realizados pelo sistema.", "devem ser certificados manualmente em 24 horas.", "dependem de confirmação do juiz.", "devem ser publicados no DJE."],
  1, "Envio por mensagem eletrônica é DISPENSADO; e a certificação manual também não é feita, salvo falha na geração automática.",
  "§2º - É dispensado o envio por meio de mensagens eletrônicas de eventos realizados pelo sistema.");

Q(B, "q3-963-32", E("art. 32"),
  "A indicação de sigilo de processo ou documento no eproc",
  ["só pode ser feita pelo juiz.", "poderá ser feita de ofício ou no momento do peticionamento, sujeita a posterior ratificação pelo juízo.", "é vedada nos processos cíveis.", "depende de autorização da Corregedoria.", "é automática em todos os processos."],
  1, "De ofício ou no peticionamento, conforme o perfil, sujeita a RATIFICAÇÃO posterior pelo juízo.",
  "Parágrafo único - A indicação sigilo de processo ou documento poderá ser feita de ofício ou no momento do peticionamento, conforme a funcionalidade liberada para o respectivo perfil, sujeito a posterior ratificação pelo juízo.");

Q(B, "q3-963-33", E("art. 33"),
  "As apelações interpostas em processos que tramitam no eproc serão processadas",
  ["em autos apartados, com nova numeração.", "nos próprios autos, com remessa eletrônica ao tribunal pelo juízo de origem.", "diretamente no tribunal, sem passar pela origem.", "em papel.", "no sistema legado."],
  1, "Apelação: NOS PRÓPRIOS AUTOS. Agravo de instrumento: autos APARTADOS com nova numeração (art. 34).",
  "Art. 33 - As apelações interpostas em processos eletrônicos que tramitam no sistema eproc serão processadas nos próprios autos, devendo o juízo de origem proceder à remessa eletrônica ao tribunal competente (...).");

Q(B, "q3-963-34", E("art. 34, §§ 1º e 2º"),
  "No agravo de instrumento interposto no eproc, a parte agravante",
  ["deve juntar cópia integral do processo de origem.", "juntará apenas a petição do agravo com as razões, indicando a decisão agravada e demonstrando a tempestividade pelo evento da intimação.", "fica dispensada de demonstrar tempestividade.", "deve protocolar o agravo em papel.", "deve juntar certidão de intimação emitida pelo cartório."],
  1, "Só a petição com razões; indica a decisão (de preferência pelo evento) e demonstra a tempestividade pelo evento da intimação.",
  "§1º - A parte agravante juntará apenas a petição inicial do agravo de instrumento com as suas razões, devendo indicar precisamente a decisão agravada (...), dispensada a juntada de quaisquer peças existentes no processo de primeiro grau. §2º - A parte agravante deverá demonstrar nas razões de agravo a tempestividade do recurso mediante a indicação do evento que gerou sua intimação.");

Q(B, "q3-963-35", E("art. 34, § 4º"),
  "Se o agravante não for parte no processo de origem, o agravo de instrumento deverá ser interposto",
  ["no sistema de primeiro grau, pelo link apropriado.", "diretamente no sistema do tribunal competente, com referência ao número do processo de primeiro grau.", "por e-mail ao cartório.", "em papel, no protocolo do fórum.", "no Colégio Recursal."],
  1, "Quem NÃO é parte interpõe direto no sistema do tribunal.",
  "§4º - Caso o agravante não seja parte do processo na origem, o agravo deverá ser interposto diretamente no sistema do tribunal competente, fazendo referência ao número do processo de primeiro grau.");

Q(B, "q3-963-36", E("art. 35"),
  "Nos processos criminais em trâmite no eproc, os recursos em sentido estrito julgados em segundo grau",
  ["sobem nos próprios autos.", "tramitam em autos próprios, cabendo ao interessado providenciar a distribuição por dependência ao processo originário.", "são processados no SAJ.", "dispensam distribuição.", "são remetidos pelo cartório de ofício."],
  1, "RESE: autos PRÓPRIOS, distribuídos por dependência pelo interessado.",
  "Art. 35 - Nos processos criminais, os recursos em sentido estrito que são julgados em segundo grau de jurisdição deverão tramitar em autos próprios, cabendo ao interessado providenciar sua distribuição por dependência ao processo originário.");

Q(B, "q3-963-37", E("arts. 37 e 38"),
  "Identificado uso inadequado do eproc (por exemplo, ataque cibernético), proceder-se-á",
  ["à multa imediata do usuário.", "ao bloqueio preventivo do usuário, temporário e total, e a STI contatará o usuário pelo e-mail do cadastro.", "à exclusão definitiva do cadastro.", "à abertura automática de inquérito policial.", "à advertência verbal."],
  1, "Bloqueio preventivo TEMPORÁRIO e TOTAL; a STI contata pelo e-mail cadastrado para eventual reativação; se for advogado, comunica-se a OAB.",
  "Parágrafo único - Identificada utilização inadequada do sistema por qualquer usuário, proceder-se-á ao bloqueio preventivo do usuário, temporário e total. Art. 38 - (...) a Secretaria de Tecnologia da Informação - STI deverá entrar em contato com o usuário bloqueado pelo e-mail fornecido no cadastro (...).");

Q(B, "q3-963-38", E("art. 40"),
  "A tramitação dos processos eletrônicos no Sistema de Automação da Justiça (SAJ)",
  ["fica revogada pela Resolução nº 963/2025.", "permanece regulamentada pela Resolução nº 551/2011 do Órgão Especial.", "passa a seguir integralmente a Resolução nº 963/2025.", "foi extinta em 2025.", "é regulada pelo CNJ."],
  1, "O SAJ continua regido pela Resolução nº 551/2011.",
  "Art. 40 - A tramitação dos processos eletrônicos no Sistema de Automação da Justiça – SAJ permanece regulamentada pela Resolução nº 551, de 08 de setembro de 2011, deste Órgão Especial.");

Q(B, "q3-963-39", E("art. 41"),
  "Em caso de indisponibilidade absoluta do eproc, devidamente certificada, para evitar perecimento de direito ou ofensa à liberdade de locomoção, a petição",
  ["deverá aguardar o restabelecimento do sistema.", "poderá ser protocolizada em meio físico, com posterior digitalização e inserção no sistema pelo juízo.", "poderá ser enviada por WhatsApp.", "deverá ser enviada ao CNJ.", "será considerada intempestiva."],
  1, "Protocolo FÍSICO excepcional, com digitalização posterior pelo juízo.",
  "Art. 41 - Em caso de indisponibilidade absoluta do sistema eproc, devidamente certificada, e para o fim de evitar perecimento de direito ou ofensa à liberdade de locomoção, a petição poderá ser protocolizada em meio físico para distribuição manual, com posterior digitalização e inserção no sistema pelo juízo a que for distribuída.");

Q(B, "q3-963-40", E("art. 42"),
  "A Resolução nº 963/2025 entra em vigor",
  ["90 dias após a publicação.", "na data de sua publicação.", "30 dias após a cessação do trabalho remoto.", "em 1º de janeiro do ano seguinte.", "após aprovação do CNJ."],
  1, "Vigência imediata: na data da publicação.",
  "Art. 42 - Esta Resolução entra em vigor na data de sua publicação.");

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
