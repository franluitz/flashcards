// =============================================================
// QUESTÕES INÉDITAS – LOTE 11: Direito Constitucional (CF/88) e Direito Administrativo (Lei 8.429/92)
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const C = "Direito Constitucional", D = "Direito Administrativo";
const A = n => "CF/88, " + n, I = n => "Lei 8.429/92, " + n;

Q(C, "q11-con-1", A("art. 5º, II"),
  "Segundo a CF, ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de",
  ["decreto.", "lei.", "portaria.", "costume.", "decisão administrativa."],
  1, "Princípio da legalidade para o particular.",
  "II - ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei;", false);

Q(C, "q11-con-2", A("art. 5º, IV"),
  "É livre a manifestação do pensamento,",
  ["inclusive anônima.", "sendo vedado o anonimato.", "desde que autorizada.", "salvo críticas ao governo.", "mediante licença."],
  1, "Livre, VEDADO o anonimato.",
  "IV - é livre a manifestação do pensamento, sendo vedado o anonimato;", false);

Q(C, "q11-con-3", A("art. 5º, XI"),
  "A casa é asilo inviolável do indivíduo; nela se pode penetrar sem consentimento do morador, por determinação judicial,",
  ["a qualquer hora.", "somente durante o dia.", "somente à noite.", "nunca.", "em fins de semana."],
  1, "Ordem judicial: só DE DIA. Flagrante, desastre ou socorro: a qualquer hora. (TJ-SP.)",
  "XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial;");

Q(C, "q11-con-4", A("art. 5º, XII"),
  "A interceptação de comunicações telefônicas é admitida",
  ["por ordem do delegado.", "por ordem judicial, nas hipóteses e forma da lei, para investigação criminal ou instrução processual penal.", "por decisão do MP.", "em processo civil.", "em processo administrativo disciplinar."],
  1, "Ordem JUDICIAL + fins CRIMINAIS.",
  "XII - é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal;", false);

Q(C, "q11-con-5", A("art. 5º, XVI"),
  "Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público,",
  ["mediante autorização prévia.", "independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, exigido prévio aviso à autoridade.", "somente com licença municipal.", "apenas em dias úteis.", "sem qualquer aviso."],
  1, "Sem AUTORIZAÇÃO, mas com prévio AVISO.",
  "XVI - todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, independentemente de autorização, desde que não frustrem outra reunião anteriormente convocada para o mesmo local, sendo apenas exigido prévio aviso à autoridade competente;", false);

Q(C, "q11-con-6", A("art. 5º, XIX"),
  "As associações só poderão ser compulsoriamente dissolvidas",
  ["por decisão administrativa.", "por decisão judicial transitada em julgado; a suspensão das atividades exige decisão judicial.", "por lei.", "por decreto.", "por decisão de assembleia do Estado."],
  1, "Dissolução: trânsito em julgado. Suspensão: decisão judicial (não precisa do trânsito).",
  "XIX - as associações só poderão ser compulsoriamente dissolvidas ou ter suas atividades suspensas por decisão judicial, exigindo-se, no primeiro caso, o trânsito em julgado;", false);

Q(C, "q11-con-7", A("art. 5º, XXXV"),
  "A lei não excluirá da apreciação do Poder Judiciário",
  ["apenas lesão a direito.", "lesão ou ameaça a direito.", "apenas atos administrativos.", "somente direitos individuais.", "conflitos privados."],
  1, "Inafastabilidade da jurisdição.",
  "XXXV - a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito;", false);

Q(C, "q11-con-8", A("art. 5º, XLII"),
  "A prática do racismo constitui crime",
  ["afiançável e prescritível.", "inafiançável e imprescritível, sujeito à pena de reclusão.", "inafiançável e insuscetível de graça.", "de menor potencial ofensivo.", "hediondo."],
  1, "Racismo e ação de grupos armados: inafiançáveis e IMPRESCRITÍVEIS. (TJ-SP.)",
  "XLII - a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei;");

Q(C, "q11-con-9", A("art. 5º, XLIII"),
  "São crimes inafiançáveis e insuscetíveis de graça ou anistia",
  ["o racismo e a ação de grupos armados.", "a tortura, o tráfico de drogas, o terrorismo e os hediondos.", "todos os crimes contra a vida.", "os crimes contra a Administração.", "os crimes eleitorais."],
  1, "\"3TH\": tortura, tráfico, terrorismo e hediondos. (TJ-SP.)",
  "XLIII - a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos (...);");

Q(C, "q11-con-10", A("art. 5º, XLV"),
  "Nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano e a decretação do perdimento de bens",
  ["ser estendidas a qualquer parente.", "ser estendidas aos sucessores e contra eles executadas, até o limite do valor do patrimônio transferido.", "ser cobradas dos vizinhos.", "ser cobradas sem limite dos herdeiros.", "nunca alcançar sucessores."],
  1, "Pessoalidade da pena; reparação até o limite da herança.",
  "XLV - nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano e a decretação do perdimento de bens ser, nos termos da lei, estendidas aos sucessores e contra eles executadas, até o limite do valor do patrimônio transferido;", false);

Q(C, "q11-con-11", A("art. 5º, XLVII"),
  "NÃO haverá penas",
  ["de multa.", "de morte, salvo em caso de guerra declarada, de caráter perpétuo, de trabalhos forçados, de banimento e cruéis.", "de perda de bens.", "de prestação social alternativa.", "de suspensão de direitos."],
  1, "Vedações do inciso XLVII.",
  "XLVII - não haverá penas: a) de morte, salvo em caso de guerra declarada, nos termos do art. 84, XIX; b) de caráter perpétuo; c) de trabalhos forçados; d) de banimento; e) cruéis;", false);

Q(C, "q11-con-12", A("art. 5º, LI"),
  "O brasileiro naturalizado poderá ser extraditado",
  ["nunca.", "em caso de crime comum praticado antes da naturalização, ou de comprovado envolvimento em tráfico de drogas.", "a qualquer tempo.", "por crime político.", "por opinião."],
  1, "Nato: nunca. Naturalizado: crime comum antes da naturalização ou tráfico. Estrangeiro: não por crime político/opinião.",
  "LI - nenhum brasileiro será extraditado, salvo o naturalizado, em caso de crime comum, praticado antes da naturalização, ou de comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins, na forma da lei;", false);

Q(C, "q11-con-13", A("art. 5º, LVII"),
  "Ninguém será considerado culpado até",
  ["a sentença de primeiro grau.", "o trânsito em julgado de sentença penal condenatória.", "o recebimento da denúncia.", "o acórdão de segundo grau.", "a prisão em flagrante."],
  1, "Presunção de inocência.",
  "LVII - ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória;", false);

Q(C, "q11-con-14", A("art. 5º, LVIII"),
  "O civilmente identificado",
  ["será sempre identificado criminalmente.", "não será submetido a identificação criminal, salvo nas hipóteses previstas em lei.", "nunca será identificado.", "depende de ordem judicial em qualquer caso.", "só será identificado com seu consentimento."],
  1, "Regra: não; exceção: hipóteses legais. (TJ-SP.)",
  "LVIII - o civilmente identificado não será submetido a identificação criminal, salvo nas hipóteses previstas em lei;");

Q(C, "q11-con-15", A("art. 5º, LXI"),
  "Ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo",
  ["nos crimes hediondos.", "nos casos de transgressão militar ou crime propriamente militar, definidos em lei.", "por ordem do delegado.", "por decisão do MP.", "em estado de sítio, sempre."],
  1, "Exceção: militar.",
  "LXI - ninguém será preso senão em flagrante delito ou por ordem escrita e fundamentada de autoridade judiciária competente, salvo nos casos de transgressão militar ou crime propriamente militar, definidos em lei;", false);

Q(C, "q11-con-16", A("art. 5º, LXIII"),
  "O preso será informado de seus direitos, entre os quais o de",
  ["escolher o juiz.", "permanecer calado, sendo-lhe assegurada a assistência da família e de advogado.", "ser solto em 24 horas.", "não ser algemado.", "receber visitas ilimitadas."],
  1, "Direito ao silêncio. (TJ-SP.)",
  "LXIII - o preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado;");

Q(C, "q11-con-17", A("art. 5º, LXVII"),
  "Segundo a CF e a Súmula Vinculante 25, é possível hoje a prisão civil por dívida",
  ["do depositário infiel.", "do responsável pelo inadimplemento voluntário e inescusável de obrigação alimentícia.", "de qualquer devedor.", "do fiador.", "do devedor de impostos."],
  1, "Só a do devedor de alimentos; a do depositário infiel é ilícita (SV 25). (TJ-SP.)",
  "LXVII - não haverá prisão civil por dívida, salvo a do responsável pelo inadimplemento voluntário e inescusável de obrigação alimentícia e a do depositário infiel;");

Q(C, "q11-con-18", A("art. 5º, LXVIII"),
  "Conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer",
  ["violação de direito líquido e certo.", "violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder.", "negativa de informação pessoal.", "lesão ao patrimônio público.", "falta de norma regulamentadora."],
  1, "HC: liberdade de LOCOMOÇÃO.",
  "LXVIII - conceder-se-á \"habeas-corpus\" sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder;");

Q(C, "q11-con-19", A("art. 5º, LXIX"),
  "Para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade for autoridade pública, cabe",
  ["ação popular.", "mandado de segurança.", "mandado de injunção.", "ação civil pública.", "habeas data."],
  1, "MS: direito líquido e certo, residual.",
  "LXIX - conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por \"habeas-corpus\" ou \"habeas-data\", quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público;");

Q(C, "q11-con-20", A("art. 5º, LXXI"),
  "Sempre que a falta de norma regulamentadora torne inviável o exercício de direitos e liberdades constitucionais, cabe",
  ["mandado de segurança.", "mandado de injunção.", "habeas data.", "ação popular.", "ADPF."],
  1, "Mandado de INJUNÇÃO: omissão normativa.",
  "LXXI - conceder-se-á mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania;");

Q(C, "q11-con-21", A("art. 5º, LXXII"),
  "Para assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de bancos de dados de entidades governamentais, cabe",
  ["mandado de segurança.", "habeas data.", "habeas corpus.", "mandado de injunção.", "ação popular."],
  1, "Habeas DATA: conhecer ou retificar dados pessoais.",
  "LXXII - conceder-se-á \"habeas-data\": a) para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público; b) para a retificação de dados (...);");

Q(C, "q11-con-22", A("art. 5º, LXXIII"),
  "Qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público, ficando o autor, salvo comprovada má-fé,",
  ["sujeito a custas.", "isento de custas judiciais e do ônus da sucumbência.", "obrigado a caução.", "responsável por honorários.", "sujeito a multa."],
  1, "Ação popular: CIDADÃO; isento salvo má-fé. (TJ-SP.)",
  "LXXIII - qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência;");

Q(C, "q11-con-23", A("art. 5º, LXXVII"),
  "São gratuitas, na forma da lei,",
  ["todas as ações judiciais.", "as ações de habeas corpus e habeas data e, na forma da lei, os atos necessários ao exercício da cidadania.", "o mandado de segurança.", "a ação popular sempre.", "as ações trabalhistas."],
  1, "HC e HD gratuitos. (TJ-SP.)",
  "LXXVII - são gratuitas as ações de \"habeas-corpus\" e \"habeas-data\", e, na forma da lei, os atos necessários ao exercício da cidadania.");

Q(C, "q11-con-24", A("art. 5º, LXXVIII"),
  "A todos, no âmbito judicial e administrativo, são assegurados",
  ["a gratuidade total.", "a razoável duração do processo e os meios que garantam a celeridade de sua tramitação.", "o duplo grau obrigatório.", "a escolha do juiz.", "a dispensa de advogado."],
  1, "Razoável duração do processo (EC 45/2004).",
  "LXXVIII - a todos, no âmbito judicial e administrativo, são assegurados a razoável duração do processo e os meios que garantam a celeridade de sua tramitação.", false);

Q(C, "q11-con-25", A("art. 5º, § 3º"),
  "Os tratados internacionais sobre direitos humanos aprovados, em cada Casa do Congresso, em dois turnos, por três quintos dos votos dos membros, serão equivalentes",
  ["a leis ordinárias.", "às emendas constitucionais.", "a leis complementares.", "a decretos.", "a normas supralegais."],
  1, "Rito especial = emenda constitucional (ex.: Convenção da Pessoa com Deficiência).",
  "§ 3º Os tratados e convenções internacionais sobre direitos humanos que forem aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, serão equivalentes às emendas constitucionais.", false);

Q(C, "q11-con-26", A("art. 12, I, a"),
  "São brasileiros natos os nascidos na República Federativa do Brasil,",
  ["apenas de pais brasileiros.", "ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país.", "desde que registrados em consulado.", "somente se residirem no Brasil por 15 anos.", "desde que optem pela nacionalidade."],
  1, "Critério do solo, com exceção de pais estrangeiros a serviço de seu país. (TJ-SP.)",
  "Art. 12. São brasileiros: I - natos: a) os nascidos na República Federativa do Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país;");

Q(C, "q11-con-27", A("art. 12, § 3º"),
  "É privativo de brasileiro nato o cargo de",
  ["Senador.", "Ministro do Supremo Tribunal Federal.", "Deputado Federal.", "Governador.", "Ministro de Estado da Justiça."],
  1, "MP3.COM: Presidente e Vice, Presidentes da Câmara e do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas, Ministro da Defesa. (TJ-SP.)",
  "§ 3º São privativos de brasileiro nato os cargos: I - de Presidente e Vice-Presidente da República; II - de Presidente da Câmara dos Deputados; III - de Presidente do Senado Federal; IV - de Ministro do Supremo Tribunal Federal; V - da carreira diplomática; VI - de oficial das Forças Armadas. VII - de Ministro de Estado da Defesa.");

Q(C, "q11-con-28", A("art. 13"),
  "A língua portuguesa é o idioma oficial da República, e são símbolos da República Federativa do Brasil",
  ["a bandeira e o brasão apenas.", "a bandeira, o hino, as armas e o selo nacionais.", "a bandeira, o hino e a moeda.", "o hino e o selo apenas.", "a bandeira, o hino e o mapa."],
  1, "Quatro símbolos: bandeira, hino, armas e selo. (TJ-SP.)",
  "Art. 13. A língua portuguesa é o idioma oficial da República Federativa do Brasil. § 1º São símbolos da República Federativa do Brasil a bandeira, o hino, as armas e o selo nacionais.");

Q(C, "q11-con-29", A("art. 37, caput"),
  "São princípios expressos da Administração Pública no caput do art. 37 da CF:",
  ["legalidade, impessoalidade, moralidade, publicidade e eficiência.", "legalidade, razoabilidade, moralidade, publicidade e eficiência.", "supremacia do interesse público e indisponibilidade.", "legalidade, finalidade, motivação e eficiência.", "impessoalidade, proporcionalidade e publicidade."],
  0, "LIMPE.",
  "Art. 37. A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência (...).");

Q(C, "q11-con-30", A("art. 37, II"),
  "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público, ressalvadas",
  ["as funções de nível médio.", "as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.", "as contratações por 5 anos.", "as indicações políticas em geral.", "os cargos efetivos de chefia."],
  1, "Exceção: cargo em comissão de livre nomeação.",
  "II - a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração;");

Q(C, "q11-con-31", A("art. 37, III e IV"),
  "O prazo de validade do concurso público será de",
  ["até 1 ano, improrrogável.", "até 2 anos, prorrogável uma vez, por igual período.", "2 anos, prorrogável duas vezes.", "4 anos.", "até 5 anos."],
  1, "Até 2 anos + uma prorrogação igual; aprovado tem prioridade sobre novos concursados durante o prazo. (TJ-SP.)",
  "III - o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período; IV - durante o prazo improrrogável previsto no edital de convocação, aquele aprovado em concurso público de provas ou de provas e títulos será convocado com prioridade sobre novos concursados para assumir cargo ou emprego, na carreira;");

Q(C, "q11-con-32", A("art. 37, V"),
  "As funções de confiança, exercidas ______, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento.",
  ["por qualquer pessoa", "exclusivamente por servidores ocupantes de cargo efetivo", "por empregados terceirizados", "por estagiários", "por concursados de outro ente"],
  1, "Função de confiança: SÓ efetivos. Cargo em comissão: percentual mínimo de carreira. (TJ-SP.)",
  "V - as funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento;");

Q(C, "q11-con-33", A("art. 37, VI e VII"),
  "Ao servidor público civil é garantido o direito à livre associação sindical, e o direito de greve será exercido",
  ["livremente, sem limites.", "nos termos e nos limites definidos em lei específica.", "somente com autorização do chefe.", "proibido.", "por lei complementar federal."],
  1, "Greve: lei ESPECÍFICA (o STF manda aplicar a lei de greve privada enquanto não editada).",
  "VI - é garantido ao servidor público civil o direito à livre associação sindical; VII - o direito de greve será exercido nos termos e nos limites definidos em lei específica;", false);

Q(C, "q11-con-34", A("art. 37, XVI"),
  "É permitida a acumulação remunerada de cargos públicos, havendo compatibilidade de horários, no caso de",
  ["dois cargos técnicos.", "um cargo de professor com outro de qualquer natureza.", "dois cargos administrativos quaisquer.", "três cargos de professor.", "um cargo de escrevente e outro de oficial de justiça."],
  1, "Exceções: 2 de professor; professor + cargo de QUALQUER natureza (EC 138/2025; antes, só técnico ou científico); 2 de saúde com profissão regulamentada. (TJ-SP.)",
  "XVI - é vedada a acumulação remunerada de cargos públicos, exceto, quando houver compatibilidade de horários, observado em qualquer caso o disposto no inciso XI: a) a de dois cargos de professor; b) a de um cargo de professor com outro de qualquer natureza; c) a de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas;");

Q(C, "q11-con-35", A("art. 37, § 4º"),
  "Os atos de improbidade administrativa importarão, na forma e gradação previstas em lei,",
  ["apenas a perda da função.", "a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário, sem prejuízo da ação penal.", "a cassação dos direitos políticos.", "somente multa.", "a prisão do agente."],
  1, "Suspensão (não cassação) dos direitos políticos.",
  "§ 4º Os atos de improbidade administrativa importarão a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário, na forma e gradação previstas em lei, sem prejuízo da ação penal cabível.");

Q(C, "q11-con-36", A("art. 37, § 6º"),
  "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros,",
  ["somente com culpa comprovada.", "assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.", "sem direito de regresso.", "apenas se o agente for efetivo.", "somente em caso de dolo."],
  1, "Responsabilidade OBJETIVA do Estado; regresso SUBJETIVO contra o agente. (TJ-SP.)",
  "§ 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.");

Q(C, "q11-con-37", A("art. 41"),
  "São estáveis após ______ de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.",
  ["2 anos", "3 anos", "4 anos", "5 anos", "1 ano"],
  1, "3 anos + avaliação especial de desempenho por comissão. (TJ-SP.)",
  "Art. 41. São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público. (...) § 4º Como condição para a aquisição da estabilidade, é obrigatória a avaliação especial de desempenho por comissão instituída para essa finalidade.");

Q(C, "q11-con-38", A("art. 41, § 1º"),
  "O servidor público estável só perderá o cargo",
  ["por decisão do chefe imediato.", "em virtude de sentença judicial transitada em julgado, mediante processo administrativo com ampla defesa ou mediante avaliação periódica de desempenho, na forma de lei complementar.", "por decreto do Governador.", "por corte de gastos sem lei.", "após 10 anos."],
  1, "Três hipóteses do § 1º (há ainda o excesso de despesa, art. 169).",
  "§ 1º O servidor público estável só perderá o cargo: I - em virtude de sentença judicial transitada em julgado; II - mediante processo administrativo em que lhe seja assegurada ampla defesa; III - mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.");

Q(C, "q11-con-39", A("art. 41, § 2º"),
  "Invalidada por sentença judicial a demissão do servidor estável, ele será",
  ["reconduzido.", "reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem sem indenização.", "aproveitado em outro cargo.", "readaptado.", "indenizado sem retorno."],
  1, "REINTEGRAÇÃO do demitido; ocupante reconduzido, aproveitado ou em disponibilidade.",
  "§ 2º Invalidada por sentença judicial a demissão do servidor estável, será ele reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço.");

Q(C, "q11-con-40", A("art. 41, § 3º"),
  "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará",
  ["exonerado.", "em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.", "demitido com indenização.", "em licença sem vencimentos.", "aposentado compulsoriamente."],
  1, "Disponibilidade com remuneração PROPORCIONAL. (TJ-SP.)",
  "§ 3º Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.");

Q(C, "q11-con-41", A("art. 92"),
  "São órgãos do Poder Judiciário, EXCETO:",
  ["o Conselho Nacional de Justiça.", "o Superior Tribunal de Justiça.", "os Tribunais de Justiça dos Estados.", "o Ministério Público.", "o Tribunal Superior do Trabalho."],
  3, "MP é função essencial à Justiça, não é órgão do Judiciário. (TJ-SP.)",
  "Art. 92. São órgãos do Poder Judiciário: I - o Supremo Tribunal Federal; I-A o Conselho Nacional de Justiça; II - o Superior Tribunal de Justiça; II-A - o Tribunal Superior do Trabalho; III - os Tribunais Regionais Federais e Juízes Federais; IV - os Tribunais e Juízes do Trabalho; V - os Tribunais e Juízes Eleitorais; VI - os Tribunais e Juízes Militares; VII - os Tribunais e Juízes dos Estados e do Distrito Federal e Territórios.");

Q(C, "q11-con-42", A("art. 93, IX"),
  "Todos os julgamentos dos órgãos do Poder Judiciário serão públicos, e fundamentadas todas as decisões,",
  ["sob pena de multa.", "sob pena de nulidade, podendo a lei limitar a presença às partes e advogados em casos de preservação da intimidade.", "salvo as interlocutórias.", "facultativamente.", "salvo no Júri."],
  1, "Publicidade + fundamentação, sob pena de NULIDADE.",
  "IX - todos os julgamentos dos órgãos do Poder Judiciário serão públicos, e fundamentadas todas as decisões, sob pena de nulidade, podendo a lei limitar a presença, em determinados atos, às próprias partes e a seus advogados, ou somente a estes (...);", false);

Q(C, "q11-con-43", A("art. 93, XII"),
  "A atividade jurisdicional será",
  ["suspensa em janeiro.", "ininterrupta, sendo vedado férias coletivas nos juízos e tribunais de segundo grau, funcionando plantão permanente nos dias sem expediente forense normal.", "interrompida no recesso.", "exercida só em dias úteis.", "facultativa nas férias."],
  1, "Atividade ininterrupta; sem férias coletivas no 2º grau.",
  "XII - a atividade jurisdicional será ininterrupta, sendo vedado férias coletivas nos juízos e tribunais de segundo grau, funcionando, nos dias em que não houver expediente forense normal, juízes em plantão permanente;", false);

Q(C, "q11-con-44", A("art. 93, XIV"),
  "Os servidores receberão delegação para a prática de",
  ["sentenças.", "atos de administração e atos de mero expediente sem caráter decisório.", "decisões interlocutórias.", "despachos decisórios.", "julgamentos administrativos."],
  1, "Delegação de atos sem caráter decisório (base dos atos ordinatórios).",
  "XIV - os servidores receberão delegação para a prática de atos de administração e atos de mero expediente sem caráter decisório;", false);

Q(C, "q11-con-45", A("art. 95"),
  "São garantias dos juízes:",
  ["estabilidade, inamovibilidade e foro privilegiado.", "vitaliciedade, inamovibilidade e irredutibilidade de subsídio.", "vitaliciedade, imunidade e irredutibilidade.", "estabilidade, imunidade e inamovibilidade.", "independência, estabilidade e vitaliciedade."],
  1, "Vitaliciedade (após 2 anos no 1º grau), inamovibilidade e irredutibilidade.",
  "Art. 95. Os juízes gozam das seguintes garantias: I - vitaliciedade, que, no primeiro grau, só será adquirida após dois anos de exercício (...); II - inamovibilidade, salvo por motivo de interesse público (...); III - irredutibilidade de subsídio (...).", false);

Q(C, "q11-con-46", A("art. 95, parágrafo único"),
  "Aos juízes é vedado",
  ["exercer o magistério.", "dedicar-se à atividade político-partidária.", "ter filhos.", "votar.", "ter imóveis."],
  1, "Pode exercer UMA função de magistério; vedada atividade político-partidária.",
  "Parágrafo único. Aos juízes é vedado: I - exercer, ainda que em disponibilidade, outro cargo ou função, salvo uma de magistério; II - receber, a qualquer título ou pretexto, custas ou participação em processo; III - dedicar-se à atividade político-partidária; IV - receber, a qualquer título ou pretexto, auxílios ou contribuições (...); V - exercer a advocacia no juízo ou tribunal do qual se afastou, antes de decorridos três anos (...).", false);

Q(C, "q11-con-47", A("art. 94"),
  "Um quinto dos lugares dos Tribunais de Justiça será composto de membros do Ministério Público com mais de dez anos de carreira e de advogados com mais de",
  ["cinco anos de atividade.", "dez anos de efetiva atividade profissional.", "quinze anos.", "vinte anos.", "três anos."],
  1, "Quinto constitucional: 10 anos de carreira/atividade; lista sêxtupla → tríplice → nomeação pelo Executivo.",
  "Art. 94. Um quinto dos lugares dos Tribunais Regionais Federais, dos Tribunais dos Estados, e do Distrito Federal e Territórios será composto de membros, do Ministério Público, com mais de dez anos de carreira, e de advogados de notório saber jurídico e de reputação ilibada, com mais de dez anos de efetiva atividade profissional, indicados em lista sêxtupla pelos órgãos de representação das respectivas classes.", false);

Q(C, "q11-con-48", A("art. 1º"),
  "NÃO é fundamento da República Federativa do Brasil:",
  ["a soberania.", "a cidadania.", "a dignidade da pessoa humana.", "o pluralismo político.", "a erradicação da pobreza."],
  4, "Erradicar a pobreza é OBJETIVO (art. 3º). Fundamentos: SO-CI-DI-VA-PLU.",
  "Art. 1º (...) tem como fundamentos: I - a soberania; II - a cidadania; III - a dignidade da pessoa humana; IV - os valores sociais do trabalho e da livre iniciativa; V - o pluralismo político.", false);

Q(C, "q11-con-49", A("art. 14, § 3º"),
  "A idade mínima para ser eleito Governador é de",
  ["18 anos.", "21 anos.", "30 anos.", "35 anos.", "25 anos."],
  2, "35: Presidente/Senador. 30: Governador. 21: Deputados, Prefeito, juiz de paz. 18: Vereador.",
  "VI - a idade mínima de: a) trinta e cinco anos para Presidente e Vice-Presidente da República e Senador; b) trinta anos para Governador e Vice-Governador de Estado e do Distrito Federal; c) vinte e um anos para Deputado Federal, Deputado Estadual ou Distrital, Prefeito, Vice-Prefeito e juiz de paz; d) dezoito anos para Vereador.", false);

Q(C, "q11-con-50", A("art. 5º, XXXVI"),
  "A lei não prejudicará",
  ["a ordem pública.", "o direito adquirido, o ato jurídico perfeito e a coisa julgada.", "o interesse do Estado.", "o contrato social.", "as normas regulamentares."],
  1, "Segurança jurídica.",
  "XXXVI - a lei não prejudicará o direito adquirido, o ato jurídico perfeito e a coisa julgada;", false);

// ===================== DIREITO ADMINISTRATIVO (Lei 8.429/92) =====================
Q(D, "q11-adm-1", I("art. 1º, § 1º"),
  "Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 da Lei 8.429/92,",
  ["inclusive culposas.", "ressalvados tipos previstos em leis especiais.", "e qualquer irregularidade formal.", "somente se houver prejuízo.", "apenas por servidores efetivos."],
  1, "Após a Lei 14.230/21: só condutas DOLOSAS. (TJ-SP.)",
  "§ 1º Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei, ressalvados tipos previstos em leis especiais.");

Q(D, "q11-adm-2", I("art. 1º, § 2º"),
  "Considera-se dolo, para fins da Lei de Improbidade,",
  ["a mera voluntariedade do agente.", "a vontade livre e consciente de alcançar o resultado ilícito tipificado, não bastando a voluntariedade.", "a culpa grave.", "o erro grosseiro.", "o exercício da função."],
  1, "Dolo ESPECÍFICO; não basta voluntariedade.",
  "§ 2º Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 desta Lei, não bastando a voluntariedade do agente.", false);

Q(D, "q11-adm-3", I("art. 1º, § 8º"),
  "Não configura improbidade a ação ou omissão decorrente de",
  ["enriquecimento ilícito.", "divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada.", "dano ao erário.", "fraude a licitação.", "nepotismo."],
  1, "Divergência interpretativa razoável afasta improbidade.",
  "§ 8º Não configura improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada, mesmo que não venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.", false);

Q(D, "q11-adm-4", I("art. 2º"),
  "Para a Lei de Improbidade, considera-se agente público",
  ["apenas o servidor efetivo.", "o agente político, o servidor público e todo aquele que exerce, ainda que transitoriamente ou sem remuneração, mandato, cargo, emprego ou função nas entidades da lei.", "somente quem recebe remuneração.", "apenas detentores de mandato eletivo.", "apenas ocupantes de cargo em comissão."],
  1, "Conceito amplo.",
  "Art. 2º Para os efeitos desta Lei, consideram-se agente público o agente político, o servidor público e todo aquele que exerce, ainda que transitoriamente ou sem remuneração, por eleição, nomeação, designação, contratação ou qualquer outra forma de investidura ou vínculo, mandato, cargo, emprego ou função nas entidades referidas no art. 1º desta Lei.", false);

Q(D, "q11-adm-5", I("art. 3º"),
  "As disposições da Lei de Improbidade aplicam-se, no que couber, àquele que,",
  ["mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade.", "apenas presencie o ato.", "seja parente do agente, automaticamente.", "seja sócio de qualquer empresa.", "não tenha relação com o fato."],
  0, "Terceiro que induz ou concorre DOLOSAMENTE.",
  "Art. 3º As disposições desta Lei são aplicáveis, no que couber, àquele que, mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade.", false);

Q(D, "q11-adm-6", I("art. 9º"),
  "Receber vantagem econômica para tolerar a exploração de jogo de azar configura ato de improbidade que",
  ["causa prejuízo ao erário.", "importa enriquecimento ilícito.", "atenta contra os princípios.", "não é improbidade.", "decorre de concessão de benefício tributário."],
  1, "Art. 9º: enriquecimento ilícito. (TJ-SP.)",
  "Art. 9º Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo (...), e notadamente: (...) V - receber vantagem econômica de qualquer natureza, direta ou indireta, para tolerar a exploração ou a prática de jogos de azar (...);");

Q(D, "q11-adm-7", I("art. 10"),
  "Permitir ou facilitar a alienação de bem público por preço inferior ao de mercado configura ato de improbidade que",
  ["importa enriquecimento ilícito.", "causa lesão ao erário.", "atenta contra os princípios.", "é mera irregularidade.", "é crime apenas."],
  1, "Art. 10: lesão ao erário (exige perda patrimonial efetiva e dolo).",
  "Art. 10. Constitui ato de improbidade administrativa que causa lesão ao erário qualquer ação ou omissão dolosa, que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no art. 1º desta Lei, e notadamente: (...) IV - permitir ou facilitar a alienação, permuta ou locação de bem integrante do patrimônio de qualquer das entidades (...) por preço inferior ao de mercado;", false);

Q(D, "q11-adm-8", I("art. 11"),
  "Revelar fato de que tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada, configura ato de improbidade que",
  ["causa lesão ao erário.", "atenta contra os princípios da Administração Pública.", "importa enriquecimento ilícito.", "não é improbidade.", "é apenas falta disciplinar."],
  1, "Art. 11: rol TAXATIVO após 2021.",
  "Art. 11. Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade, caracterizada por uma das seguintes condutas: (...) III - revelar fato ou circunstância de que tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada ou colocando em risco a segurança da sociedade e do Estado;", false);

Q(D, "q11-adm-9", I("art. 11, XI"),
  "A nomeação de cônjuge da autoridade nomeante para cargo em comissão configura ato de improbidade",
  ["que causa lesão ao erário.", "que atenta contra os princípios (nepotismo).", "que importa enriquecimento ilícito.", "permitido se houver qualificação.", "atípico."],
  1, "Nepotismo está no art. 11, XI.",
  "XI - nomear cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante ou de servidor da mesma pessoa jurídica investido em cargo de direção, chefia ou assessoramento, para o exercício de cargo em comissão ou de confiança ou, ainda, de função gratificada na administração pública direta e indireta (...);", false);

Q(D, "q11-adm-10", I("art. 12, I"),
  "Nos atos que importam enriquecimento ilícito, a suspensão dos direitos políticos é de até",
  ["4 anos.", "8 anos.", "12 anos.", "14 anos.", "10 anos."],
  3, "Art. 9º: até 14 anos; art. 10: até 12 anos; art. 11: não há suspensão de direitos políticos.",
  "I - na hipótese do art. 9º desta Lei, perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos até 14 (catorze) anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios (...), pelo prazo não superior a 14 (catorze) anos;");

Q(D, "q11-adm-11", I("art. 12, III"),
  "Nos atos de improbidade que atentam contra os princípios (art. 11), a lei prevê",
  ["perda da função e suspensão dos direitos políticos.", "pagamento de multa civil de até 24 vezes a remuneração e proibição de contratar com o poder público por até 4 anos.", "suspensão dos direitos políticos por 8 anos.", "perda dos bens.", "prisão."],
  1, "Art. 11: multa de até 24× a remuneração + proibição de contratar por até 4 anos. (TJ-SP.)",
  "III - na hipótese do art. 11 desta Lei, pagamento de multa civil de até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios (...), pelo prazo não superior a 4 (quatro) anos;");

Q(D, "q11-adm-12", I("art. 12, § 9º"),
  "As sanções da Lei de Improbidade somente poderão ser executadas",
  ["após a sentença de primeiro grau.", "após o trânsito em julgado da sentença condenatória.", "desde o recebimento da inicial.", "após o acórdão de segundo grau.", "imediatamente."],
  1, "Execução das sanções só após TRÂNSITO EM JULGADO. (TJ-SP.)",
  "§ 9º As sanções previstas neste artigo somente poderão ser executadas após o trânsito em julgado da sentença condenatória.");

Q(D, "q11-adm-13", I("art. 13"),
  "A posse e o exercício de agente público ficam condicionados",
  ["à aprovação em exame psicotécnico.", "à apresentação de declaração de imposto de renda e proventos de qualquer natureza, que será anualmente atualizada.", "à filiação partidária.", "ao depósito de caução.", "à declaração de bens apenas na posse."],
  1, "Declaração do IR na posse e atualização ANUAL; recusa ou falsidade = demissão. (TJ-SP.)",
  "Art. 13. A posse e o exercício de agente público ficam condicionados à apresentação de declaração de imposto de renda e proventos de qualquer natureza, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal competente. § 2º A declaração de bens a que se refere o caput deste artigo será anualmente atualizada e na data em que o agente público deixar o exercício do mandato, do cargo, do emprego ou da função.");

Q(D, "q11-adm-14", I("art. 17"),
  "A ação de improbidade administrativa será proposta",
  ["por qualquer cidadão.", "pelo Ministério Público.", "pela vítima.", "pela OAB.", "pelo Tribunal de Contas."],
  1, "Pelo texto da Lei 14.230/21, legitimidade do MP (o STF restabeleceu também a da pessoa jurídica lesada — ADIs 7042/7043).",
  "Art. 17. A ação para a aplicação das sanções de que trata esta Lei será proposta pelo Ministério Público e seguirá o procedimento comum previsto na Lei nº 13.105, de 16 de março de 2015 (Código de Processo Civil), salvo o disposto nesta Lei.", false);

Q(D, "q11-adm-15", I("art. 23"),
  "A ação para aplicação das sanções da Lei de Improbidade prescreve em",
  ["5 anos, contados do término do mandato.", "8 anos, contados da ocorrência do fato ou, nas infrações permanentes, do dia em que cessou a permanência.", "10 anos.", "4 anos.", "nunca prescreve."],
  1, "8 anos do fato. Prescrição intercorrente: metade (4 anos). (TJ-SP.)",
  "Art. 23. A ação para a aplicação das sanções previstas nesta Lei prescreve em 8 (oito) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.");

Q(D, "q11-adm-16", I("art. 23, § 5º"),
  "Interrompida a prescrição na ação de improbidade, o prazo recomeça a correr do dia da interrupção",
  ["pelo prazo integral de 8 anos.", "pela metade do prazo previsto no caput.", "pelo dobro.", "por 2 anos.", "não recomeça."],
  1, "Prescrição intercorrente: metade (4 anos).",
  "§ 5º Interrompida a prescrição, o prazo recomeça a correr do dia da interrupção, pela metade do prazo previsto no caput deste artigo.", false);

Q(D, "q11-adm-17", I("art. 21"),
  "A aplicação das sanções da Lei de Improbidade independe",
  ["de dolo.", "da aprovação ou rejeição das contas pelo órgão de controle interno ou pelo Tribunal de Contas.", "de processo judicial.", "de prova.", "de contraditório."],
  1, "Independe da apreciação das contas (e, salvo ressarcimento no art. 10, de dano efetivo).",
  "Art. 21. A aplicação das sanções previstas nesta Lei independe: I - da efetiva ocorrência de dano ao patrimônio público, salvo quanto à pena de ressarcimento e às condutas previstas no art. 10 desta Lei; II - da aprovação ou rejeição das contas pelo órgão de controle interno ou pelo Tribunal ou Conselho de Contas.", false);

Q(D, "q11-adm-18", I("art. 8º"),
  "O sucessor ou herdeiro daquele que causar dano ao erário ou se enriquecer ilicitamente",
  ["não responde por nada.", "está sujeito apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.", "responde ilimitadamente.", "sofre suspensão dos direitos políticos.", "perde a função pública."],
  1, "Responsabilidade patrimonial até o limite da herança.",
  "Art. 8º O sucessor ou o herdeiro daquele que causar dano ao erário ou que se enriquecer ilicitamente estão sujeitos apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.", false);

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
