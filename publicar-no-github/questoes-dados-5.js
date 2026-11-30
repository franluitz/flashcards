// =============================================================
// QUESTÕES INÉDITAS – LOTE 5: Estatuto dos Funcionários Públicos de SP (Lei 10.261/68)
// Texto conferido no PDF. tj = artigo marcado no PDF como já cobrado no TJ-SP.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const S = "Estatuto dos Servidores SP";
const A = n => "Lei SP 10.261/68, " + n;

Q(S, "q5-est-1", A("art. 1º, parágrafo único"),
  "As disposições do Estatuto dos Funcionários Públicos Civis do Estado de São Paulo, exceto no que colidirem com a legislação especial, aplicam-se",
  ["somente aos servidores do Poder Executivo.", "aos funcionários dos 3 Poderes do Estado e aos do Tribunal de Contas do Estado.", "aos empregados das autarquias e paraestatais.", "aos servidores municipais.", "apenas aos servidores do Judiciário."],
  1, "Alcance: 3 Poderes + Tribunal de Contas. (TJ-SP 2023.)",
  "Parágrafo único - As suas disposições, exceto no que colidirem com a legislação especial, aplicam-se aos funcionários dos 3 Poderes do Estado e aos do Tribunal de Contas do Estado.");

Q(S, "q5-est-2", A("art. 2º"),
  "As disposições do Estatuto NÃO se aplicam",
  ["aos funcionários do Tribunal de Contas.", "aos empregados das autarquias, entidades paraestatais e serviços públicos de natureza industrial, ressalvados os que já tinham qualidade de funcionário por lei anterior.", "aos servidores do Judiciário.", "aos servidores da Assembleia Legislativa.", "aos ocupantes de cargo em comissão."],
  1, "Exclusão do art. 2º: empregados de autarquias, paraestatais e serviços industriais. Extensão de direitos a eles só por lei. (TJ-SP 2023.)",
  "Artigo 2° - As disposições desta lei não se aplicam aos empregados das autarquias, entidades paraestatais e serviços públicos de natureza industrial, ressalvada a situação daqueles que, por lei anterior, já tenham a qualidade de funcionário público.");

Q(S, "q5-est-3", A("arts. 3º e 4º"),
  "Para o Estatuto, funcionário público é a pessoa legalmente investida em cargo público, e cargo público é",
  ["o local onde o funcionário trabalha.", "o conjunto de atribuições e responsabilidades cometidas a um funcionário.", "o vencimento pago pelo Estado.", "a carreira do funcionário.", "o vínculo contratual com o Estado."],
  1, "Art. 3º: funcionário = pessoa legalmente investida em cargo. Art. 4º: cargo = conjunto de atribuições e responsabilidades. (TJ-SP 2024.)",
  "Artigo 3° - Funcionário público, para os fins deste Estatuto, é a pessoa legalmente investida em cargo público. Artigo 4° - Cargo público é o conjunto de atribuições e responsabilidades cometidas a um funcionário.");

Q(S, "q5-est-4", A("art. 13"),
  "Segundo o Estatuto, as nomeações serão feitas em caráter vitalício",
  ["para todos os cargos do Judiciário.", "nos casos expressamente previstos na Constituição do Brasil.", "após 3 anos de exercício.", "para cargos de chefia.", "a critério do Governador."],
  1, "Vitalício: casos da Constituição. Em comissão: quando a lei assim determinar. Efetivo: cargo de provimento efetivo. (TJ-SP 2023/24.)",
  "Artigo 13 - As nomeações serão feitas: I - em caráter vitalício, nos casos expressamente previstos na Constituição do Brasil; II - em comissão, quando se tratar de cargo que em virtude de lei assim deva ser provido; e III - em caráter efetivo, quando se tratar de cargo de provimento dessa natureza.");

Q(S, "q5-est-5", A("art. 14, parágrafo único"),
  "Nos concursos regidos pelo Estatuto, as provas serão avaliadas na escala de",
  ["0 a 10 pontos, e aos títulos até 5 pontos.", "0 a 100 pontos, e aos títulos serão atribuídos, no máximo, 50 pontos.", "0 a 100 pontos, e aos títulos até 100 pontos.", "0 a 50 pontos, e aos títulos até 50 pontos.", "0 a 1.000 pontos, sem títulos."],
  1, "Provas: 0 a 100. Títulos: no MÁXIMO 50. (TJ-SP 2024.)",
  "Parágrafo único - As provas serão avaliadas na escala de 0 (zero) a 100 (cem) pontos e aos títulos serão atribuídos, no máximo, 50 (cinquenta) pontos.");

Q(S, "q5-est-6", A("art. 46"),
  "O ato que investe o cidadão em cargo público denomina-se",
  ["nomeação.", "exercício.", "posse.", "lotação.", "provimento."],
  2, "POSSE investe no cargo; EXERCÍCIO é assumir as atribuições.",
  "Artigo 46 - Posse é o ato que investe o cidadão em cargo público.", false);

Q(S, "q5-est-7", A("art. 47"),
  "NÃO é requisito para a posse em cargo público previsto no art. 47 do Estatuto:",
  ["ser brasileiro.", "ter completado 18 anos.", "estar em dia com as obrigações militares.", "possuir diploma de nível superior.", "estar no gozo dos direitos políticos."],
  3, "Diploma superior não está na lista geral. Requisitos: brasileiro, 18 anos, obrigações militares, direitos políticos, boa conduta, boa saúde, aptidão e condições especiais do cargo. (TJ-SP 2023/24.)",
  "Artigo 47 - São requisitos para a posse em cargo público: I - ser brasileiro; II - ter completado 18 (dezoito) anos de idade; III - estar em dia com as obrigações militares; IV - estar no gozo dos direitos políticos; V - ter boa conduta; VI - gozar de boa saúde (...); VII - possuir aptidão para o exercício do cargo; e VIII - ter atendido às condições especiais prescritas para o cargo.");

Q(S, "q5-est-8", A("art. 47, parágrafo único"),
  "Candidato aprovado tem deficiência física comprovadamente estacionária que não impede o desempenho normal das funções. Quanto ao requisito de boa saúde para a posse,",
  ["a deficiência impede a posse.", "a deficiência não será considerada impedimento.", "a posse depende de autorização do Governador.", "deve tomar posse em cargo diverso.", "deve aguardar 2 anos."],
  1, "Deficiência estacionária que não impede as funções NÃO é impedimento. (TJ-SP 2023.)",
  "Parágrafo único - A deficiência da capacidade física, comprovadamente estacionária, não será considerada impedimento para a caracterização da capacidade psíquica e somática a que se refere o item VI deste artigo, desde que tal deficiência não impeça o desempenho normal das funções inerentes ao cargo (...).");

Q(S, "q5-est-9", A("art. 52"),
  "A posse deverá verificar-se no prazo de ______ dias, contados da publicação do ato de provimento, podendo ser prorrogado por mais ______ dias, a requerimento do interessado.",
  ["15 — 15", "30 — 30", "30 — 15", "60 — 30", "8 — 8"],
  1, "30 + 30 a requerimento. Se não houver posse no prazo, o ato de provimento fica sem efeito.",
  "Artigo 52 - A posse deverá verificar-se no prazo de 30 (trinta) dias, contados da data da publicação do ato de provimento do cargo, no órgão oficial. § 1° - O prazo fixado neste artigo poderá ser prorrogado por mais 30 (trinta) dias, a requerimento do interessado. (...) § 3° - Se a posse não se der dentro do prazo, será tornado sem efeito o ato de provimento.", false);

Q(S, "q5-est-10", A("arts. 52, § 3º, e 60, § 4º"),
  "Se o nomeado não toma posse no prazo, ______; se, empossado, não entra em exercício no prazo, ______.",
  ["é exonerado — torna-se sem efeito a nomeação", "torna-se sem efeito o ato de provimento — será exonerado", "é demitido — é exonerado", "perde o cargo — é demitido", "é advertido — é suspenso"],
  1, "Sem posse: provimento SEM EFEITO. Sem exercício: EXONERAÇÃO.",
  "Art. 52, § 3° - Se a posse não se der dentro do prazo, será tornado sem efeito o ato de provimento. Art. 60, § 4° - O funcionário que não entrar em exercício dentro do prazo será exonerado.", false);

Q(S, "q5-est-11", A("art. 57"),
  "O ato pelo qual o funcionário assume as atribuições e responsabilidades do cargo é o",
  ["provimento.", "exercício.", "termo de posse.", "assentamento.", "enquadramento."],
  1, "EXERCÍCIO. (TJ-SP 2023.)",
  "Artigo 57 - O exercício é o ato pelo qual o funcionário assume as atribuições e responsabilidades do cargo.");

Q(S, "q5-est-12", A("art. 60"),
  "O exercício do cargo terá início dentro do prazo de 30 dias, contados da data",
  ["da nomeação.", "da posse, ou, no caso de remoção, da publicação oficial do ato.", "da aprovação no concurso.", "da homologação do concurso.", "da inspeção médica."],
  1, "30 dias da POSSE (ou da publicação, na remoção), prorrogáveis por 30.",
  "Artigo 60 - O exercício do cargo terá início dentro do prazo de 30 (trinta) dias, contados: I - da data da posse; e II - da data da publicação oficial do ato, no caso de remoção. § 1° - Os prazos previstos neste artigo poderão ser prorrogados por 30 (trinta) dias, a requerimento do interessado e a juízo da autoridade competente.", false);

Q(S, "q5-est-13", A("art. 61"),
  "Em caso de mudança de sede, o funcionário terá um período de trânsito de até",
  ["3 dias.", "5 dias.", "8 dias, a contar do desligamento.", "15 dias.", "30 dias."],
  2, "Trânsito: até 8 dias.",
  "Artigo 61 - Em caso de mudança de sede, será concedido um período de trânsito, até 8 (oito) dias, a contar do desligamento do funcionário.", false);

Q(S, "q5-est-14", A("art. 70"),
  "O servidor preso preventivamente será considerado",
  ["em exercício normal.", "afastado do exercício do cargo, com prejuízo da remuneração, até a condenação ou absolvição transitada em julgado.", "afastado sem prejuízo da remuneração.", "demitido automaticamente.", "em licença para tratamento de saúde."],
  1, "Preso (flagrante, preventiva, temporária) ou pronunciado: afastado COM prejuízo da remuneração até o trânsito em julgado.",
  "Artigo 70 - O servidor preso em flagrante, preventiva ou temporariamente ou pronunciado será considerado afastado do exercício do cargo, com prejuízo da remuneração, até a condenação ou absolvição transitada em julgado.", false);

Q(S, "q5-est-15", A("art. 78, II a IV"),
  "São considerados de efetivo exercício os dias de afastamento por casamento, até ______ dias, e por falecimento dos avós ou sogros, até ______ dias.",
  ["8 — 2", "5 — 2", "8 — 8", "3 — 1", "10 — 5"],
  0, "Casamento: 8. Falecimento de cônjuge, filhos, pais e irmãos: 8. Avós, netos, sogros, padrasto ou madrasta: 2. (TJ-SP 2023.)",
  "II - casamento, até 8 (oito) dias; III - falecimento do cônjuge, filhos, pais e irmãos, até 8 (oito) dias; IV - falecimento dos avós, netos, sogros, do padrasto ou madrasta, até 2 (dois) dias;");

Q(S, "q5-est-16", A("art. 78, XIII"),
  "O afastamento por processo administrativo conta como efetivo exercício se o funcionário",
  ["for punido com demissão.", "for declarado inocente ou se a pena for de repreensão ou multa.", "for punido com suspensão de 90 dias.", "pedir exoneração.", "for revel."],
  1, "Inocente, repreensão ou multa: conta como efetivo exercício; e os dias que excederem a suspensão aplicada. (TJ-SP 2023.)",
  "XIII - afastamento por processo administrativo, se o funcionário for declarado inocente ou se a pena imposta for de repreensão ou multa; e, ainda, os dias que excederem o total da pena de suspensão efetivamente aplicada;");

Q(S, "q5-est-17", A("art. 239"),
  "O direito de petição contra ilegalidade ou abuso de poder, previsto no Estatuto, é assegurado",
  ["somente aos servidores estáveis.", "a qualquer pessoa, física ou jurídica, independentemente de pagamento.", "apenas a quem pagar a taxa devida.", "somente por advogado.", "apenas a pessoas físicas."],
  1, "QUALQUER pessoa, física ou jurídica, SEM pagamento. Um dos artigos mais cobrados no TJ-SP.",
  "Artigo 239 - É assegurado a qualquer pessoa, física ou jurídica, independentemente de pagamento, o direito de petição contra ilegalidade ou abuso de poder e para defesa de direitos.");

Q(S, "q5-est-18", A("art. 239, § 2º"),
  "Um cidadão apresenta, no protocolo, reclamação sobre conduta incompatível de um servidor. O servidor do protocolo",
  ["pode recusar, se a reclamação for infundada.", "em nenhuma hipótese pode recusar-se a protocolar, encaminhar ou apreciar a petição, sob pena de responsabilidade.", "só protocola se houver advogado.", "deve exigir o pagamento de taxa.", "deve encaminhar à polícia."],
  1, "EM NENHUMA HIPÓTESE a Administração pode se recusar a protocolar, encaminhar ou apreciar. (TJ-SP 2010/11/12/14.)",
  "§ 1º - Qualquer pessoa poderá reclamar sobre abuso, erro, omissão ou conduta incompatível no serviço público. § 2º - Em nenhuma hipótese, a Administração poderá recusar-se a protocolar, encaminhar ou apreciar a petição, sob pena de responsabilidade do agente.");

Q(S, "q5-est-19", A("art. 240"),
  "Ao servidor é assegurado o direito de requerer, representar, pedir reconsideração e recorrer de decisões no prazo de",
  ["10 dias.", "15 dias.", "30 dias, salvo previsão legal específica.", "60 dias.", "a qualquer tempo."],
  2, "30 dias, salvo previsão específica. (TJ-SP 2012/14.)",
  "Artigo 240 - Ao servidor é assegurado o direito de requerer ou representar, bem como, nos termos desta lei complementar, pedir reconsideração e recorrer de decisões, no prazo de 30 (trinta) dias, salvo previsão legal específica.");

Q(S, "q5-est-20", A("art. 241, II"),
  "Quanto às ordens superiores, é dever do funcionário",
  ["cumpri-las sempre, mesmo as manifestamente ilegais.", "cumpri-las, representando quando forem manifestamente ilegais.", "descumpri-las se discordar.", "consultar o sindicato antes.", "cumpri-las somente por escrito."],
  1, "Cumprir e REPRESENTAR quando manifestamente ilegais. (TJ-SP 2011/15/17.)",
  "II - cumprir as ordens superiores, representando quando forem manifestamente ilegais;");

Q(S, "q5-est-21", A("art. 241, V e parágrafo único"),
  "O dever de representar aos superiores sobre irregularidades considera-se cumprido também quando o funcionário",
  ["comenta o fato com colegas.", "apresenta denúncia diretamente à unidade de ouvidoria do órgão ou a outro órgão com competência para apurar.", "publica o fato em rede social.", "comunica à imprensa.", "anota no livro de ponto."],
  1, "Denúncia à OUVIDORIA ou a órgão competente cumpre o dever do inciso V. (TJ-SP 2015/17/23.)",
  "V - representar aos superiores sobre todas as irregularidades de que tiver conhecimento no exercício de suas funções; (...) Parágrafo único - Será considerado cumprido o dever a que se refere o inciso V deste artigo quando o funcionário apresentar denúncia sobre referida irregularidade diretamente à unidade de ouvidoria do órgão (...) ou a outro órgão da Administração com competência para apuração da irregularidade.");

Q(S, "q5-est-22", A("art. 241, XI"),
  "Requisições de documentos e informações feitas por autoridades judiciárias ou administrativas, para defesa do Estado em Juízo, devem ser atendidas",
  ["no prazo de 30 dias.", "prontamente, com preferência sobre qualquer outro serviço.", "após as demais tarefas do dia.", "somente com ordem do chefe.", "apenas por escrito."],
  1, "PRONTAMENTE e COM PREFERÊNCIA sobre qualquer outro serviço. (TJ-SP 2017.)",
  "XI - atender prontamente, com preferência sobre qualquer outro serviço, às requisições de papéis, documentos, informações ou providências que lhe forem feitas pelas autoridades judiciárias ou administrativas, para defesa do Estado, em Juízo;");

Q(S, "q5-est-23", A("art. 241"),
  "NÃO é dever do funcionário previsto no art. 241 do Estatuto:",
  ["guardar sigilo sobre os assuntos da repartição.", "tratar com urbanidade as pessoas.", "estar em dia com leis e regulamentos de suas funções.", "proceder na vida pública e privada de forma que dignifique a função.", "filiar-se à associação de servidores."],
  4, "Filiação associativa não é dever. Os demais são incisos IV, VI, XIII e XIV.",
  "Artigo 241 - São deveres do funcionário: (...) IV - guardar sigilo sobre os assuntos da repartição (...); VI - tratar com urbanidade as pessoas; (...) XIII - estar em dia com as leis, regulamentos (...); e XIV - proceder na vida pública e privada na forma que dignifique a função pública.");

Q(S, "q5-est-24", A("art. 242, II e VIII"),
  "Um escrevente leva para casa, sem permissão, um processo e usa o papel da repartição para imprimir trabalhos da faculdade. Ele incorre nas proibições de",
  ["apenas a de faltar ao serviço.", "retirar documento sem prévia permissão e empregar material do serviço público em serviço particular.", "exercer comércio entre colegas.", "advocacia administrativa.", "nenhuma, pois agiu fora do expediente."],
  1, "Art. 242, II (retirar documento sem permissão) e VIII (material público em uso particular). (TJ-SP.)",
  "Artigo 242 - Ao funcionário é proibido: (...) II - retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição; (...) VIII - empregar material do serviço público em serviço particular.");

Q(S, "q5-est-25", A("art. 242, VII"),
  "É proibido ao funcionário, dentro da repartição,",
  ["participar de confraternizações.", "exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos.", "usar o celular no almoço.", "conversar sobre o serviço.", "receber visitas de familiares."],
  1, "Comércio entre colegas e listas de donativos são vedados. (TJ-SP 2024.)",
  "VII - exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos dentro da repartição;");

Q(S, "q5-est-26", A("art. 243, IX"),
  "É proibido ao funcionário constituir-se procurador de partes ou servir de intermediário perante repartição pública, EXCETO",
  ["quando não receber remuneração.", "quando se tratar de interesse de cônjuge ou parente até 2º grau.", "fora do horário de expediente.", "com autorização do chefe.", "quando for advogado."],
  1, "Exceção: cônjuge ou parente ATÉ 2º GRAU. (TJ-SP 2011/12/17.)",
  "IX - constituir-se procurador de partes ou servir de intermediário perante qualquer repartição pública, exceto quando se tratar de interesse de cônjuge ou parente até 2º grau;");

Q(S, "q5-est-27", A("art. 243, I a III"),
  "Também é proibido ao funcionário",
  ["participar da gerência de empresa que mantenha relações comerciais com o Governo do Estado.", "ser sócio cotista de qualquer empresa.", "requerer privilégio de invenção própria.", "dar aulas.", "ter conta em banco."],
  0, "Art. 243, II. Requerer privilégio de invenção PRÓPRIA é exceção permitida (inciso III). (TJ-SP 2011/12/14.)",
  "Artigo 243 - É proibido ainda, ao funcionário: I - fazer contratos de natureza comercial e industrial com o Governo (...); II - participar da gerência ou administração de empresas bancárias ou industriais, ou de sociedades comerciais, que mantenham relações comerciais ou administrativas com o Governo do Estado (...); III - requerer ou promover a concessão de privilégios (...), exceto privilégio de invenção própria;");

Q(S, "q5-est-28", A("art. 244"),
  "É vedado ao funcionário trabalhar sob as ordens imediatas de parentes até segundo grau, salvo",
  ["se aprovado em concurso.", "em função de confiança e livre escolha, não podendo exceder a 2 o número de auxiliares nessas condições.", "em cargos de chefia.", "com autorização do Governador.", "se houver concordância de ambos."],
  1, "Exceção: confiança e livre escolha, no máximo 2 auxiliares. (TJ-SP 2011.)",
  "Artigo 244 - É vedado ao funcionário trabalhar sob as ordens imediatas de parentes, até segundo grau, salvo quando se tratar de função de confiança e livre escolha, não podendo exceder a 02 (dois) o número de auxiliares nessas condições.");

Q(S, "q5-est-29", A("art. 245"),
  "O funcionário é responsável pelos prejuízos que, nessa qualidade, causar à Fazenda Estadual",
  ["somente por dolo.", "por dolo ou culpa, devidamente apurados.", "independentemente de culpa.", "apenas se condenado criminalmente.", "somente acima de certo valor."],
  1, "Dolo OU culpa, devidamente apurados. Inclui erro de cálculo contra a Fazenda (IV). (TJ-SP 2007/17.)",
  "Artigo 245 - O funcionário é responsável por todos os prejuízos que, nessa qualidade, causar à Fazenda Estadual, por dolo ou culpa, devidamente apurados.");

Q(S, "q5-est-30", A("arts. 247 e 248"),
  "Em caso de prejuízo por alcance ou desfalque, o funcionário repõe a importância ______; fora desses casos, a indenização pode ser descontada do vencimento, não excedendo ______ do valor deste.",
  ["em 10 parcelas — a metade", "de uma só vez — a 10ª parte", "de uma só vez — a 5ª parte", "em 12 parcelas — 30%", "ao final do processo — a 3ª parte"],
  1, "Alcance, desfalque, remissão ou omissão de recolhimento: DE UMA SÓ VEZ. Demais casos: desconto até 1/10. (TJ-SP 2007/10/17.)",
  "Artigo 247 - (...) o funcionário será obrigado a repor, de uma só vez, a importância do prejuízo causado em virtude de alcance, desfalque, remissão ou omissão em efetuar recolhimento (...). Artigo 248 - Fora dos casos incluídos no artigo anterior, a importância da indenização poderá ser descontada do vencimento ou remuneração não excedendo o desconto à 10ª (décima) parte do valor destes.");

Q(S, "q5-est-31", A("art. 248, parágrafo único"),
  "No caso de erro de cálculo contra a Fazenda Estadual, sem má-fé, aplica-se ao funcionário a pena de",
  ["demissão.", "repreensão e, na reincidência, a de suspensão.", "multa.", "suspensão de 90 dias.", "advertência verbal."],
  1, "Repreensão; na reincidência, suspensão. (TJ-SP 2007/17.)",
  "Parágrafo único - No caso do item IV do parágrafo único do art. 245, erro de cálculo a Fazenda Estadual, não tendo havido má-fé, será aplicada a pena de repreensão e, na reincidência, a de suspensão.");

Q(S, "q5-est-32", A("art. 250, § 1º"),
  "Segundo o Estatuto, a responsabilidade administrativa",
  ["depende da condenação criminal.", "é independente da civil e da criminal.", "é absorvida pela civil.", "só existe se houver dano.", "exclui a responsabilidade civil."],
  1, "Independência das instâncias. (TJ-SP 2010/18/24.)",
  "§ 1º - A responsabilidade administrativa é independente da civil e da criminal.");

Q(S, "q5-est-33", A("art. 250, § 2º"),
  "O servidor demitido que é absolvido pela Justiça por decisão que nega a existência do fato ou a sua autoria",
  ["não tem direito a retornar.", "será reintegrado no cargo que ocupava, com todos os direitos e vantagens, mediante simples comprovação do trânsito em julgado.", "precisa fazer novo concurso.", "depende de revisão administrativa.", "volta em cargo diverso, sem atrasados."],
  1, "Absolvição por INEXISTÊNCIA DO FATO ou NEGATIVA DE AUTORIA = reintegração. (TJ-SP 2015/18/21.)",
  "§ 2º - Será reintegrado ao serviço público, no cargo que ocupava e com todos os direitos e vantagens devidas, o servidor absolvido pela Justiça, mediante simples comprovação do trânsito em julgado de decisão que negue a existência de sua autoria ou do fato que deu origem à sua demissão.");

Q(S, "q5-est-34", A("art. 250, § 3º"),
  "O processo administrativo só poderá ser sobrestado para aguardar decisão judicial",
  ["a pedido do acusado.", "por despacho motivado da autoridade competente para aplicar a pena.", "automaticamente, se houver ação penal.", "por decisão do Ministério Público.", "nunca."],
  1, "Sobrestamento: despacho MOTIVADO da autoridade competente para punir. E a prescrição não corre nesse período. (TJ-SP 2024.)",
  "§ 3º - O processo administrativo só poderá ser sobrestado para aguardar decisão judicial por despacho motivado da autoridade competente para aplicar a pena.");

Q(S, "q5-est-35", A("art. 251"),
  "São penas disciplinares previstas no Estatuto, EXCETO:",
  ["repreensão.", "suspensão.", "multa.", "advertência verbal.", "cassação de aposentadoria ou disponibilidade."],
  3, "Não há \"advertência\" no Estatuto paulista. Penas: repreensão, suspensão, multa, demissão, demissão a bem do serviço público e cassação de aposentadoria/disponibilidade. (TJ-SP 2012.)",
  "Artigo 251 - São penas disciplinares: I - repreensão; II - suspensão; III - multa; IV - demissão; V - demissão a bem do serviço público; e VI - cassação de aposentadoria ou disponibilidade.");

Q(S, "q5-est-36", A("art. 252"),
  "Na aplicação das penas disciplinares, serão consideradas",
  ["apenas a vida pregressa do servidor.", "a natureza e a gravidade da infração e os danos que dela provierem para o serviço público.", "somente a opinião do chefe.", "a situação financeira do servidor.", "o tempo de serviço."],
  1, "Natureza + gravidade + danos ao serviço. (TJ-SP 2024.)",
  "Artigo 252 - Na aplicação das penas disciplinares serão consideradas a natureza e a gravidade da infração e os danos que dela provierem para o serviço público.");

Q(S, "q5-est-37", A("art. 253"),
  "A pena de repreensão será aplicada",
  ["verbalmente, em caso de falta grave.", "por escrito, nos casos de indisciplina ou falta de cumprimento dos deveres.", "por escrito, apenas na reincidência.", "verbalmente, por indisciplina.", "somente pelo Governador."],
  1, "Repreensão: POR ESCRITO, indisciplina ou descumprimento de deveres. (Muito cobrado.)",
  "Artigo 253 - A pena de repreensão será aplicada por escrito, nos casos de indisciplina ou falta de cumprimento dos deveres.");

Q(S, "q5-est-38", A("art. 254"),
  "A pena de suspensão",
  ["não excederá 30 dias e cabe em indisciplina.", "não excederá 90 dias e será aplicada em caso de falta grave ou de reincidência.", "não excederá 180 dias.", "mantém as vantagens do cargo.", "não pode ser convertida em multa."],
  1, "Máximo 90 DIAS; falta grave ou reincidência; perde vantagens; pode virar multa de 50% por dia. (Muito cobrado.)",
  "Artigo 254 - A pena de suspensão, que não excederá de 90 (noventa) dias, será aplicada em caso de falta grave ou de reincidência. § 1º - O funcionário suspenso perderá todas as vantagens e direitos decorrentes do exercício do cargo.");

Q(S, "q5-est-39", A("art. 254, § 2º"),
  "A autoridade que aplicar suspensão poderá convertê-la em multa, na base de ______ por dia de vencimento, e o funcionário, nesse caso,",
  ["50% — ficará afastado do serviço.", "50% — será obrigado a permanecer em serviço.", "30% — permanecerá em serviço.", "100% — ficará afastado.", "10% — poderá escolher."],
  1, "Multa de 50% por dia + obrigação de PERMANECER EM SERVIÇO. (TJ-SP 07/10/12/14/15/24.)",
  "§ 2º - A autoridade que aplicar a pena de suspensão poderá converter essa penalidade em multa, na base de 50% por dia de vencimento ou remuneração, sendo o funcionário, nesse caso, obrigado a permanecer em serviço.");

Q(S, "q5-est-40", A("art. 255"),
  "A pena de multa será aplicada",
  ["em qualquer caso de falta leve.", "na forma e nos casos expressamente previstos em lei ou regulamento.", "a critério do chefe imediato.", "somente na reincidência.", "no lugar da demissão."],
  1, "Multa só nos casos EXPRESSAMENTE previstos. (TJ-SP 2006/23.)",
  "Artigo 255 - A pena de multa será aplicada na forma e nos casos expressamente previstos em lei ou regulamento.");

Q(S, "q5-est-41", A("art. 256, § 1º"),
  "Considera-se inassiduidade, para fins de demissão, a ausência ao serviço, sem causa justificável, por mais de",
  ["10 dias consecutivos ou 15 intercalados em 1 ano.", "15 dias consecutivos ou mais de 20 dias úteis intercalados, durante 1 ano.", "30 dias consecutivos ou 60 intercalados.", "20 dias consecutivos ou 30 intercalados.", "8 dias consecutivos."],
  1, "Mais de 15 consecutivos OU mais de 20 dias ÚTEIS intercalados em 1 ano.",
  "§ 1º - Considerar-se-á inassiduidade a ausência ao serviço, sem causa justificável, por mais de 15 (quinze) dias consecutivos, ou por mais de 20 (vinte) dias úteis intercalados, durante 1 (um) ano.");

Q(S, "q5-est-42", A("art. 256, § 2º"),
  "A pena de demissão por ineficiência no serviço só será aplicada quando",
  ["houver três avaliações negativas.", "verificada a impossibilidade de readaptação.", "o servidor for reincidente.", "houver prejuízo financeiro.", "o servidor for estável."],
  1, "Ineficiência: demissão só se IMPOSSÍVEL A READAPTAÇÃO. (TJ-SP 2013/14/15.)",
  "§ 2º - A pena de demissão por ineficiência no serviço, só será aplicada quando verificada a impossibilidade de readaptação.");

Q(S, "q5-est-43", A("art. 256"),
  "É hipótese de pena de DEMISSÃO (simples) prevista no art. 256:",
  ["praticar insubordinação grave.", "aplicação indevida de dinheiros públicos.", "exercer advocacia administrativa.", "receber propina.", "lesar os cofres públicos."],
  1, "Demissão simples: procedimento irregular grave, ineficiência, aplicação indevida de dinheiros públicos e inassiduidade. As demais alternativas são demissão A BEM DO SERVIÇO PÚBLICO (art. 257).",
  "Artigo 256 - Será aplicada a pena de demissão nos casos de: (...) II - procedimento irregular, de natureza grave; III - ineficiência no serviço; IV - aplicação indevida de dinheiros públicos, e V - inassiduidade.");

Q(S, "q5-est-44", A("art. 257"),
  "Será aplicada a pena de demissão a bem do serviço público ao funcionário que",
  ["faltar 16 dias consecutivos.", "pedir dinheiro emprestado a pessoa que trate de interesses na repartição.", "for ineficiente.", "praticar procedimento irregular grave.", "chegar atrasado reiteradamente."],
  1, "Art. 257, VIII: pedir empréstimo a quem tem interesse na repartição. Faltas e ineficiência são demissão simples. (Muito cobrado.)",
  "Artigo 257 - Será aplicada a pena de demissão a bem do serviço público ao funcionário que: (...) VIII - pedir, por empréstimo, dinheiro ou quaisquer valores a pessoas que tratem de interesses ou o tenham na repartição, ou estejam sujeitos à sua fiscalização;");

Q(S, "q5-est-45", A("art. 257, III e V"),
  "Ensejam demissão a bem do serviço público:",
  ["revelar, dolosamente e com prejuízo, segredos conhecidos em razão do cargo; e praticar ofensas físicas em serviço, salvo legítima defesa.", "atrasos reiterados.", "falta de urbanidade.", "deixar de usar uniforme.", "não atualizar a declaração de família."],
  0, "Incisos III e V do art. 257.",
  "III - revelar segredos de que tenha conhecimento em razão do cargo, desde que o faça dolosamente e com prejuízo para o Estado ou particulares; IV - praticar insubordinação grave; V - praticar, em serviço, ofensas físicas contra funcionários ou particulares, salvo se em legítima defesa;");

Q(S, "q5-est-46", A("art. 259"),
  "Será aplicada a pena de cassação de aposentadoria ou disponibilidade se ficar provado que o inativo",
  ["mudou de Estado.", "praticou a usura em qualquer de suas formas.", "abriu empresa.", "deixou de votar.", "atrasou a prova de vida."],
  1, "Hipóteses: falta grave punível com demissão praticada em atividade; aceitou ilegalmente cargo; representação de Estado estrangeiro sem autorização; USURA. (TJ-SP 07/13/21/23.)",
  "Artigo 259 - Será aplicada a pena de cassação de aposentadoria ou disponibilidade, se ficar provado que o inativo: I - praticou, quando em atividade, falta grave (...); II - aceitou ilegalmente cargo ou função pública; III - aceitou representação de Estado estrangeiro sem prévia autorização do Presidente da República; IV - praticou a usura em qualquer de suas formas.");

Q(S, "q5-est-47", A("art. 260"),
  "No Estatuto, os Coordenadores são competentes para aplicar penalidades até a de",
  ["repreensão.", "suspensão limitada a 30 dias.", "suspensão limitada a 60 dias.", "suspensão de 90 dias.", "demissão."],
  2, "Chefes de Gabinete: até suspensão. Coordenadores: suspensão até 60 dias. Diretores de Departamento e Divisão: até 30 dias. (TJ-SP 2011/12/23.)",
  "Artigo 260 - (...) III - os Chefes de Gabinete, até a de suspensão; IV - os Coordenadores, até a de suspensão limitada a 60 (sessenta) dias; e V - os Diretores de Departamento e Divisão, até a de suspensão limitada a 30 (trinta) dias.");

Q(S, "q5-est-48", A("art. 260, parágrafo único"),
  "Havendo mais de um infrator e diversidade de sanções, a competência para punir será",
  ["de cada autoridade, conforme a pena.", "da autoridade responsável pela imposição da penalidade mais grave.", "sempre do Governador.", "da autoridade que instaurou.", "do chefe imediato."],
  1, "Concentra-se na autoridade da pena MAIS GRAVE.",
  "Parágrafo único - Havendo mais de um infrator e diversidade de sanções, a competência será da autoridade responsável pela imposição da penalidade mais grave.");

Q(S, "q5-est-49", A("art. 261, I e II"),
  "Prescreve em ______ a falta sujeita a repreensão, suspensão ou multa, e em ______ a sujeita a demissão ou cassação de aposentadoria.",
  ["1 ano — 3 anos", "2 anos — 5 anos", "3 anos — 5 anos", "5 anos — 10 anos", "2 anos — 4 anos"],
  1, "2 anos (penas leves) e 5 anos (demissão e cassação). Se for crime, o prazo da pena em abstrato, se superior a 5 anos. (Muito cobrado.)",
  "Artigo 261 - Extingue-se a punibilidade pela prescrição: I - da falta sujeita à pena de repreensão, suspensão ou multa, em 02 (dois) anos; II - da falta sujeita à pena de demissão, de demissão a bem do serviço público e de cassação da aposentadoria ou disponibilidade, em 05 (cinco) anos; III - da falta prevista em lei como infração penal, no prazo de prescrição em abstrato da pena criminal, se for superior a 05 (cinco) anos.");

Q(S, "q5-est-50", A("art. 261, §§ 1º e 2º"),
  "Sobre a prescrição disciplinar no Estatuto, é correto afirmar:",
  ["começa a correr da data em que a autoridade toma conhecimento.", "começa do dia em que a falta for cometida, e é interrompida pela portaria que instaura sindicância ou processo administrativo.", "é interrompida pela apuração preliminar.", "não se interrompe.", "começa da publicação da pena."],
  1, "Início: dia da falta (ou da cessação, se continuada/permanente). Interrupção: portaria de sindicância ou de processo. (TJ-SP 2007/11/23.)",
  "§ 1º - A prescrição começa a correr: 1 - do dia em que a falta for cometida; 2 - do dia em que tenha cessado a continuação ou a permanência (...). § 2º - Interrompem a prescrição a portaria que instaura sindicância e a que instaura processo administrativo.");

Q(S, "q5-est-51", A("art. 261, § 4º"),
  "A prescrição disciplinar NÃO corre",
  ["durante as férias do servidor.", "enquanto sobrestado o processo para aguardar decisão judicial, no curso das práticas autocompositivas e durante o prazo do TAC.", "durante licença-prêmio.", "aos finais de semana.", "durante a apuração preliminar."],
  1, "Não corre: sobrestamento judicial, vínculo insubsistente, suspensão da sindicância, práticas autocompositivas e TAC. (TJ-SP 2007/11/23.)",
  "§ 4º - A prescrição não corre: 1 - enquanto sobrestado o processo administrativo para aguardar decisão judicial (...); 2 - enquanto insubsistente o vínculo funcional (...); 3 - durante a suspensão da sindicância (...); 4 - no curso das práticas autocompositivas; 5 - durante o prazo estabelecido para o cumprimento do Termo de Ajustamento de Conduta.");

Q(S, "q5-est-52", A("art. 261, § 5º"),
  "Extinta a punibilidade pela prescrição, a autoridade julgadora",
  ["arquiva sem qualquer registro.", "determinará o registro do fato nos assentamentos individuais do servidor.", "aplica a pena mesmo assim.", "envia ao Ministério Público.", "converte em advertência."],
  1, "Registro do fato nos assentamentos. (TJ-SP 2007/11/23.)",
  "§ 5º - Extinta a punibilidade pela prescrição, a autoridade julgadora determinará o registro do fato nos assentamentos individuais do servidor.");

Q(S, "q5-est-53", A("art. 262"),
  "O funcionário que, sem justa causa, deixar de atender exigência com prazo certo",
  ["será demitido.", "terá suspenso o pagamento do vencimento ou remuneração até que satisfaça a exigência, regra que se aplica também a aposentados.", "receberá multa de 50%.", "perderá as férias.", "será repreendido verbalmente."],
  1, "Suspensão do PAGAMENTO até cumprir; vale também para aposentados e em disponibilidade. (TJ-SP 2012/24.)",
  "Artigo 262 - O funcionário que, sem justa causa, deixar de atender a qualquer exigência para cujo cumprimento seja marcado prazo certo, terá suspenso o pagamento de seu vencimento ou remuneração até que satisfaça essa exigência. Parágrafo único - Aplica-se aos aposentados ou em disponibilidade o disposto neste artigo.");

Q(S, "q5-est-54", A("art. 265"),
  "A apuração preliminar, de natureza simplesmente investigativa, será realizada quando",
  ["a falta for punível com demissão.", "a infração não estiver suficientemente caracterizada ou não definida a autoria, devendo ser concluída em 30 dias.", "o servidor confessar.", "houver flagrante.", "o servidor pedir."],
  1, "Infração mal caracterizada ou autoria indefinida; prazo de 30 DIAS. (TJ-SP 2006/10.)",
  "Artigo 265 - A autoridade realizará apuração preliminar, de natureza simplesmente investigativa, quando a infração não estiver suficientemente caracterizada ou definida autoria. § 1º - A apuração preliminar deverá ser concluída no prazo de 30 (trinta) dias.");

Q(S, "q5-est-55", A("art. 266, I"),
  "O afastamento preventivo do servidor, determinado pelo Chefe de Gabinete, será",
  ["com prejuízo dos vencimentos, por até 90 dias.", "sem prejuízo de vencimentos ou vantagens, até 180 dias, prorrogáveis uma única vez por igual período.", "por prazo indeterminado.", "por até 60 dias improrrogáveis.", "com perda de metade dos vencimentos."],
  1, "SEM prejuízo, até 180 dias, prorrogável UMA vez por igual período. (TJ-SP 2017/24.)",
  "I - afastamento preventivo do servidor, quando o recomendar a moralidade administrativa ou a apuração do fato, sem prejuízo de vencimentos ou vantagens, até 180 (cento e oitenta) dias, prorrogáveis uma única vez por igual período;");

Q(S, "q5-est-56", A("art. 267"),
  "O período de afastamento preventivo",
  ["é descontado da pena de suspensão.", "computa-se como de efetivo exercício, não sendo descontado da pena de suspensão eventualmente aplicada.", "não conta para nenhum efeito.", "conta em dobro.", "é convertido em férias."],
  1, "Conta como efetivo exercício e NÃO é descontado da suspensão.",
  "Artigo 267 - O período de afastamento preventivo computa-se como de efetivo exercício, não sendo descontado da pena de suspensão eventualmente aplicada.", false);

Q(S, "q5-est-57", A("art. 267-B"),
  "NÃO é princípio expressamente orientador das práticas autocompositivas no Estatuto:",
  ["voluntariedade.", "confidencialidade.", "reparação do dano.", "publicidade das sessões.", "celeridade."],
  3, "As sessões são SIGILOSAS. Princípios: voluntariedade, corresponsabilidade, reparação do dano, confidencialidade, informalidade, consensualidade e celeridade. (TJ-SP 2023/24.)",
  "Artigo 267-B - As práticas autocompositivas (...) serão orientadas pelos princípios da voluntariedade, corresponsabilidade, reparação do dano, confidencialidade, informalidade, consensualidade e celeridade (...).");

Q(S, "q5-est-58", A("art. 267-B, §§ 2º e 3º"),
  "Para aplicar as práticas autocompositivas, é necessário que as partes reconheçam os fatos essenciais, o que",
  ["equivale à confissão no processo.", "não implica admissão de culpa, e o conteúdo das sessões é sigiloso, não podendo ser usado como prova.", "pode ser usado como prova judicial.", "gera demissão automática.", "é publicado no Diário Oficial."],
  1, "Reconhecer fatos ≠ admitir culpa; conteúdo sigiloso, não serve de prova. (TJ-SP 2023.)",
  "§ 2º - Para aplicação das práticas autocompositivas, é necessário que as partes reconheçam os fatos essenciais, sem que isso implique admissão de culpa (...). § 3º - O conteúdo das sessões restaurativas é sigiloso, não podendo ser utilizado como prova em processo administrativo ou judicial.");

Q(S, "q5-est-59", A("art. 267-E, parágrafo único"),
  "O Termo de Ajustamento de Conduta poderá ser adotado nos casos de extravio ou dano a bem público",
  ["decorrentes de conduta dolosa.", "que não tenham decorrido de conduta dolosa, tendo como requisito obrigatório o integral ressarcimento do prejuízo.", "de qualquer valor, sem ressarcimento.", "somente acima de 10 salários.", "apenas com autorização judicial."],
  1, "Sem dolo + ressarcimento INTEGRAL obrigatório. (TJ-SP 2023/24.)",
  "Parágrafo único - O Termo de Ajustamento de Conduta poderá ser adotado nos casos de extravio ou dano a bem público que não tenham decorrido de conduta dolosa praticada pelo funcionário, e terá como requisito obrigatório o integral ressarcimento do prejuízo.");

Q(S, "q5-est-60", A("art. 267-F"),
  "NÃO é requisito para a proposta de Termo de Ajustamento de Conduta:",
  ["não ter agido com dolo ou má-fé.", "ter mais de 5 anos de efetivo exercício no cargo ou função.", "não ter sofrido punição disciplinar nos últimos 5 anos.", "não ter celebrado TAC nos últimos 3 anos.", "ter curso superior."],
  4, "Escolaridade não é requisito. Os outros: sem dolo, +5 anos de exercício, sem punição em 5 anos, sem procedimento em curso, sem TAC em 3 anos.",
  "Artigo 267-F - (...) I - não ter agido com dolo ou má-fé; II - ter mais de 5 (cinco) anos de efetivo exercício no cargo ou função; III - não ter sofrido punição de natureza disciplinar nos últimos 5 (cinco) anos; IV - não ter sindicância ou processo disciplinar em curso; V - não ter celebrado Termo de Ajustamento de Conduta nos últimos 3 (três) anos.", false);

Q(S, "q5-est-61", A("arts. 267-G e 267-H"),
  "A proposta de TAC pode ser feita ______, e o termo será homologado pela autoridade competente para determinar a instauração da sindicância ou do processo.",
  ["somente de ofício", "de ofício ou a pedido do funcionário interessado", "somente a pedido do funcionário", "pelo Ministério Público", "pelo sindicato"],
  1, "De ofício OU a pedido. (TJ-SP 2024.)",
  "Artigo 267-G - O Termo de Ajustamento de Conduta será homologado pela autoridade administrativa competente para determinar a instauração da sindicância ou do processo administrativo. Artigo 267-H - A proposta de celebração do termo de ajustamento de conduta poderá ser feita de ofício ou a pedido do funcionário interessado.");

Q(S, "q5-est-62", A("art. 267-I, parágrafo único"),
  "O prazo de cumprimento do Termo de Ajustamento de Conduta",
  ["não poderá ser inferior a 6 meses nem superior a 1 ano.", "não poderá ser inferior a 1 nem superior a 2 anos.", "é de 5 anos.", "é livre.", "é de 90 dias."],
  1, "Entre 1 e 2 ANOS.",
  "Parágrafo único - O prazo de cumprimento do Termo de Ajustamento de Conduta não poderá ser inferior a 1 (um), nem superior a 2 (dois) anos.", false);

Q(S, "q5-est-63", A("art. 267-N"),
  "A suspensão condicional da sindicância pode ser proposta pelo prazo de",
  ["6 meses a 1 ano.", "1 a 2 anos, se o servidor tiver mais de 5 anos de exercício e nenhuma punição nos últimos 5 anos.", "2 a 4 anos.", "até 180 dias.", "3 anos fixos."],
  1, "1 a 2 anos; requisitos: +5 anos de exercício e sem punição em 5 anos; vedado cargo em comissão durante a suspensão.",
  "Artigo 267-N - Após a edição da portaria de instauração da sindicância, o responsável que a presidir poderá propor sua suspensão pelo prazo de 1 (um) a 2 (dois) anos, desde que o servidor tenha mais de 5 (cinco) anos de exercício no cargo ou função e não registre punição de natureza disciplinar nos últimos 5 (cinco) anos.", false);

Q(S, "q5-est-64", A("arts. 268 a 270"),
  "Será obrigatório o processo administrativo quando a falta puder determinar a pena de",
  ["repreensão.", "suspensão.", "multa.", "demissão, demissão a bem do serviço público ou cassação de aposentadoria.", "qualquer pena."],
  3, "Sindicância: repreensão, suspensão ou multa. Processo administrativo: demissão e cassação. (TJ-SP 2006/11/18.)",
  "Artigo 269 - Será instaurada sindicância quando a falta disciplinar, por sua natureza, possa determinar as penas de repreensão, suspensão ou multa. (...) Artigo 270 - Será obrigatório o processo administrativo quando a falta disciplinar, por sua natureza, possa determinar as penas de demissão, de demissão a bem do serviço público e de cassação de aposentadoria ou disponibilidade.");

Q(S, "q5-est-65", A("art. 269, parágrafo único"),
  "Não será instaurada sindicância em face de funcionário",
  ["em férias.", "já exonerado, aposentado, anteriormente demitido ou sem vínculo com a Administração.", "em estágio probatório.", "em teletrabalho.", "em licença-saúde."],
  1, "Sem vínculo, não há sindicância.",
  "Parágrafo único - Não será instaurada sindicância em face de funcionário já exonerado, aposentado, anteriormente demitido ou que, por qualquer razão, tenha deixado de manter vínculo com a Administração Pública.");

Q(S, "q5-est-66", A("art. 271"),
  "Os procedimentos disciplinares punitivos serão presididos por",
  ["qualquer servidor designado.", "servidores ocupantes de cargos efetivos e confirmados na respectiva carreira.", "ocupantes de cargo em comissão.", "advogados contratados.", "membros do Ministério Público."],
  1, "Efetivos e CONFIRMADOS na carreira (passaram pelo estágio). (TJ-SP 2010/11.)",
  "Artigo 271 - Os procedimentos disciplinares punitivos serão presididos por servidores ocupantes de cargos efetivos e confirmados na respectiva carreira.");

Q(S, "q5-est-67", A("art. 273"),
  "Na sindicância, a autoridade sindicante e cada acusado podem arrolar até ______ testemunhas, e o prazo de conclusão é de ______ dias.",
  ["3 — 60", "5 — 90", "3 — 30", "5 — 60", "8 — 90"],
  0, "Sindicância: 3 testemunhas, 60 dias. Processo administrativo: 5 testemunhas, 90 dias da citação. (TJ-SP 2006/10.)",
  "Artigo 273 - (...) I - a autoridade sindicante e cada acusado poderão arrolar até 03 (três) testemunhas; II - a sindicância deverá estar concluída no prazo de 60 (sessenta) dias;");

Q(S, "q5-est-68", A("art. 275"),
  "Não poderá ser encarregado da apuração no processo administrativo",
  ["servidor de outra repartição.", "parente do acusado até o terceiro grau, inclusive, ou subordinado deste.", "servidor mais antigo que o acusado.", "servidor com curso de Direito.", "servidor de outra cidade."],
  1, "Impedidos: amigo íntimo, inimigo, parente até 3º grau, cônjuge, companheiro, núcleo familiar do denunciante ou acusado e subordinado do acusado. (TJ-SP 2021.)",
  "Artigo 275 - Não poderá ser encarregado da apuração, nem atuar como secretário, amigo íntimo ou inimigo, parente consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau inclusive, cônjuge, companheiro ou qualquer integrante do núcleo familiar do denunciante ou do acusado, bem assim o subordinado deste.");

Q(S, "q5-est-69", A("art. 277, § 1º"),
  "Da portaria que instaura o processo administrativo deverão constar, entre outros, o nome do acusado, a infração atribuída e",
  ["a pena mínima cabível.", "a penalidade mais elevada em tese cabível.", "o nome das testemunhas.", "a decisão final.", "o valor da multa."],
  1, "Portaria: identificação, infração com descrição sucinta, normas infringidas e a pena MAIS ELEVADA em tese. (TJ-SP 2011.)",
  "§ 1º - Da portaria deverão constar o nome e a identificação do acusado, a infração que lhe é atribuída, com descrição sucinta dos fatos, a indicação das normas infringidas e a penalidade mais elevada em tese cabível.");

Q(S, "q5-est-70", A("art. 278, § 2º"),
  "No processo administrativo, a citação pessoal do acusado deve ser feita, no mínimo,",
  ["24 horas antes do interrogatório.", "2 dias antes do interrogatório.", "5 dias antes.", "10 dias antes.", "15 dias antes."],
  1, "Pessoal: 2 dias antes. Por edital: publicado 1 vez no DOE, 10 dias antes. (TJ-SP 2006/12/13.)",
  "§ 2º - A citação do acusado será feita pessoalmente, no mínimo 02 (dois) dias antes do interrogatório, por intermédio do respectivo superior hierárquico, ou diretamente, onde possa ser encontrado.");

Q(S, "q5-est-71", A("art. 278, § 3º"),
  "Ignorado o paradeiro do acusado, a citação far-se-á por edital, publicado",
  ["3 vezes no Diário Oficial, 5 dias antes.", "uma vez no Diário Oficial do Estado, no mínimo 10 dias antes do interrogatório.", "em jornal de grande circulação.", "no mural da repartição por 30 dias.", "uma vez, 2 dias antes."],
  1, "Edital: UMA vez no DOE, mínimo 10 DIAS antes. (TJ-SP 2006/07.)",
  "§ 3º - (...) a citação far-se-á por edital, publicado uma vez no Diário Oficial do Estado, no mínimo 10 (dez) dias antes do interrogatório.");

Q(S, "q5-est-72", A("art. 278, § 1º, 5"),
  "O mandado de citação informará que o acusado poderá arrolar testemunhas e requerer provas no prazo de ______ após a data designada para seu interrogatório.",
  ["24 horas", "3 dias", "5 dias", "8 dias", "10 dias"],
  1, "3 dias (art. 278, § 1º, 5, e art. 283). (TJ-SP 2006/21.)",
  "5 - informação de que o acusado poderá arrolar testemunhas e requerer provas, no prazo de 3 (três) dias após a data designada para seu interrogatório;");

Q(S, "q5-est-73", A("arts. 280 e 281"),
  "Não comparecendo o acusado ao processo administrativo,",
  ["o processo é arquivado.", "será decretada sua revelia por despacho, prosseguindo-se o processo, e ser-lhe-á nomeado advogado dativo.", "será preso.", "presume-se a culpa e aplica-se a demissão.", "o processo fica suspenso até ele aparecer."],
  1, "Revelia por despacho + advogado DATIVO. (TJ-SP 2006/13/21.)",
  "Artigo 280 - Não comparecendo o acusado, será, por despacho, decretada sua revelia, prosseguindo-se nos demais atos e termos do processo. Artigo 281 - Ao acusado revel será nomeado advogado dativo.");

Q(S, "q5-est-74", A("art. 282, § 1º"),
  "Quanto aos atos do processo administrativo, é correto afirmar que",
  ["o acusado deve ser notificado de todos os atos.", "é faculdade do acusado tomar ciência ou assistir aos atos, não sendo obrigatória qualquer notificação.", "o acusado é obrigado a comparecer a todos os atos.", "o advogado é intimado por telefone.", "o acusado não pode constituir advogado."],
  1, "Ciência é FACULDADE; notificação não obrigatória. (TJ-SP 2007.)",
  "§ 1º - É faculdade do acusado tomar ciência ou assistir aos atos e termos do processo, não sendo obrigatória qualquer notificação.");

Q(S, "q5-est-75", A("art. 283, §§ 1º e 2º"),
  "No processo administrativo, o presidente e cada acusado podem arrolar até ______ testemunhas, e a prova de antecedentes do acusado será feita",
  ["3 — por testemunhas.", "5 — exclusivamente por documentos, até as alegações finais.", "8 — por qualquer meio.", "5 — por testemunhas e documentos.", "10 — por documentos."],
  1, "5 testemunhas; antecedentes SÓ por documentos, até as alegações finais. (TJ-SP 11/18/21/23.)",
  "§ 1º - O presidente e cada acusado poderão arrolar até 05 (cinco) testemunhas. § 2º - A prova de antecedentes do acusado será feita exclusivamente por documentos, até as alegações finais.");

Q(S, "q5-est-76", A("art. 285, § 4º"),
  "Um médico que atendeu o acusado e deve guardar segredo profissional é arrolado como testemunha. Ele",
  ["é obrigado a depor.", "é proibido de depor, salvo se, desobrigado pela parte interessada, quiser dar seu testemunho.", "pode ser conduzido coercitivamente.", "deve depor por escrito.", "só depõe com ordem judicial."],
  1, "Proibido de depor, salvo se desobrigado E quiser depor. (TJ-SP 2021.)",
  "§ 4º - São proibidas de depor as pessoas que, em razão de função, ministério, ofício ou profissão, devam guardar segredo, salvo se, desobrigadas pela parte interessada, quiserem dar o seu testemunho.");

Q(S, "q5-est-77", A("art. 287"),
  "As testemunhas arroladas pelo acusado no processo administrativo",
  ["serão sempre notificadas.", "comparecerão independentemente de notificação; não localizada, a defesa pode substituí-la levando outra na mesma data.", "devem ser servidoras.", "não podem ser substituídas.", "são ouvidas por carta."],
  1, "Comparecem sem notificação (salvo depoimento relevante de quem não veio); substituição na mesma data. (TJ-SP 2007/12/18.)",
  "Artigo 287 - As testemunhas arroladas pelo acusado comparecerão à audiência designada independente de notificação. (...) § 2º - Se a testemunha não for localizada, a defesa poderá substituí-la, se quiser, levando na mesma data designada para a audiência outra testemunha, independente de notificação.");

Q(S, "q5-est-78", A("art. 292"),
  "Encerrada a fase probatória, a defesa poderá apresentar alegações finais no prazo de",
  ["3 dias.", "5 dias.", "7 dias; não apresentadas, o presidente designará advogado dativo com novo prazo.", "10 dias.", "15 dias."],
  2, "7 DIAS; sem alegações, dativo e novo prazo. (TJ-SP 2024.)",
  "Artigo 292 - Encerrada a fase probatória, dar-se-á vista dos autos à defesa, que poderá apresentar alegações finais, no prazo de 7 (sete) dias. Parágrafo único - Não apresentadas no prazo as alegações finais, o presidente designará advogado dativo, assinando-lhe novo prazo.");

Q(S, "q5-est-79", A("arts. 293 e 295"),
  "No processo administrativo, o relatório deve ser apresentado em ______ das alegações finais, e a autoridade que instaurou deve julgar em ______.",
  ["5 dias — 10 dias", "10 dias — 20 dias", "15 dias — 30 dias", "10 dias — 30 dias", "20 dias — 20 dias"],
  1, "Relatório: 10 dias. Julgamento: 20 dias. Diligência: 15 dias, com vista à defesa por 5.",
  "Artigo 293 - O relatório deverá ser apresentado no prazo de 10 (dez) dias, contados da apresentação das alegações finais. (...) Artigo 295 - (...) deverá, no prazo de 20 (vinte) dias, proferir o julgamento ou determinar a realização de diligência (...).", false);

Q(S, "q5-est-80", A("art. 302"),
  "Quando ao funcionário se imputar crime praticado na esfera administrativa, a autoridade que determinou o processo administrativo",
  ["deve aguardar a ação penal.", "providenciará que se instaure, simultaneamente, o inquérito policial.", "arquiva o processo.", "remete tudo ao Judiciário.", "converte em sindicância."],
  1, "Inquérito policial SIMULTÂNEO. (TJ-SP 2012.)",
  "Artigo 302 - Quando ao funcionário se imputar crime, praticado na esfera administrativa, a autoridade que determinou a instauração do processo administrativo providenciará para que se instaure, simultaneamente, o inquérito policial.");

Q(S, "q5-est-81", A("art. 306"),
  "Fornecer à imprensa notas sobre os atos processuais do procedimento disciplinar é",
  ["livre, pelo princípio da publicidade.", "defeso, salvo no interesse da Administração, a juízo do Secretário de Estado, do Controlador Geral ou do Procurador Geral do Estado.", "permitido ao presidente da comissão.", "permitido ao acusado.", "obrigatório."],
  1, "É DEFESO (proibido), salvo interesse da Administração, a juízo dessas autoridades. (TJ-SP 2013.)",
  "Artigo 306 - É defeso fornecer à imprensa ou a outros meios de divulgação notas sobre os atos processuais, salvo no interesse da Administração Pública, a juízo do Secretário de Estado, do Controlador Geral do Estado ou do Procurador Geral do Estado.");

Q(S, "q5-est-82", A("art. 307, parágrafo único"),
  "A demissão e a demissão a bem do serviço público acarretam incompatibilidade para nova investidura em cargo público pelo prazo de, respectivamente,",
  ["2 e 5 anos.", "5 e 10 anos.", "5 e 8 anos.", "10 e 20 anos.", "3 e 5 anos."],
  1, "Demissão: 5 anos. A bem do serviço público: 10 anos. (TJ-SP 2007/18.)",
  "Parágrafo único - A demissão e a demissão a bem do serviço público acarretam a incompatibilidade para nova investidura em cargo, função ou emprego público, pelo prazo de 5 (cinco) e 10 (dez) anos, respectivamente.");

Q(S, "q5-est-83", A("arts. 309 a 311"),
  "No processo por inassiduidade, é correto afirmar:",
  ["a defesa pode versar sobre qualquer matéria.", "extingue-se o processo se o indiciado pedir exoneração até a data do interrogatório, ou por ocasião deste, e a defesa só pode versar sobre força maior, coação ilegal ou motivo legalmente justificável.", "o pedido de exoneração não tem efeito.", "o processo é obrigatório mesmo após a exoneração.", "a defesa é dispensada."],
  1, "Exoneração antes ou no interrogatório extingue; defesa limitada a força maior, coação ilegal ou motivo justificável. (TJ-SP 2006/13/24.)",
  "Artigo 309 - Não será instaurado processo para apurar inassiduidade do funcionário que tiver pedido exoneração. Artigo 310 - Extingue-se o processo instaurado exclusivamente para apurar inassiduidade se o indiciado pedir exoneração até a data designada para o interrogatório, ou por ocasião deste. Artigo 311 - A defesa somente poderá versar sobre força maior, coação ilegal ou motivo legalmente justificável (...).");

Q(S, "q5-est-84", A("art. 312"),
  "Da decisão que aplicar penalidade, caberá recurso",
  ["quantas vezes forem necessárias.", "por uma única vez, no prazo de 30 dias da publicação no DOE ou da intimação pessoal.", "em 10 dias.", "somente ao Governador.", "com efeito suspensivo automático."],
  1, "UMA única vez, 30 dias. (Muito cobrado.)",
  "Artigo 312 - Caberá recurso, por uma única vez, da decisão que aplicar penalidade. § 1º - O prazo para recorrer é de 30 (trinta) dias, contados da publicação da decisão impugnada no Diário Oficial do Estado ou da intimação pessoal do servidor, quando for o caso.");

Q(S, "q5-est-85", A("art. 312, §§ 3º e 5º"),
  "O recurso contra penalidade será apresentado à autoridade que aplicou a pena, que terá ______ para manter ou reformar a decisão; e, se endereçado incorretamente,",
  ["5 dias — não será conhecido.", "10 dias — será apreciado pela autoridade competente ainda assim.", "30 dias — será arquivado.", "10 dias — será devolvido ao recorrente.", "15 dias — perde o prazo."],
  1, "10 dias para retratação; recurso mal denominado ou endereçado é apreciado mesmo assim. (TJ-SP 13/18/21/23.)",
  "§ 3º - O recurso será apresentado à autoridade que aplicou a pena, que terá o prazo de 10 (dez) dias para, motivadamente, manter sua decisão ou reformá-la. (...) § 5º - O recurso será apreciado pela autoridade competente ainda que incorretamente denominado ou endereçado.");

Q(S, "q5-est-86", A("art. 314"),
  "Os recursos previstos no Estatuto",
  ["têm efeito suspensivo.", "não têm efeito suspensivo; se providos, os efeitos retroagem à data do ato punitivo.", "só têm efeito devolutivo após 30 dias.", "suspendem a pena de demissão.", "não retroagem."],
  1, "SEM efeito suspensivo; provido, RETROAGE à data do ato punitivo. (TJ-SP 13/14/18/23.)",
  "Artigo 314 - Os recursos de que trata esta lei complementar não têm efeito suspensivo; os que forem providos darão lugar às retificações necessárias, retroagindo seus efeitos à data do ato punitivo.");

Q(S, "q5-est-87", A("art. 315"),
  "A revisão de punição disciplinar de que não caiba mais recurso será admitida",
  ["no prazo de 5 anos.", "a qualquer tempo, se surgirem fatos ou circunstâncias não apreciados, ou vícios insanáveis de procedimento.", "pela simples alegação de injustiça.", "somente uma vez por ano.", "apenas pelo Governador."],
  1, "A QUALQUER TEMPO, com fatos novos ou vícios insanáveis; alegar injustiça não basta; ônus da prova do requerente. (TJ-SP 11/12/17/23/24.)",
  "Artigo 315 - Admitir-se-á, a qualquer tempo, a revisão de punição disciplinar de que não caiba mais recurso, se surgirem fatos ou circunstâncias ainda não apreciados, ou vícios insanáveis de procedimento, que possam justificar redução ou anulação da pena aplicada. § 1º - A simples alegação da injustiça da decisão não constitui fundamento do pedido. (...) § 4º - O ônus da prova cabe ao requerente.");

Q(S, "q5-est-88", A("art. 317"),
  "Se o servidor punido falecer, a instauração de processo revisional poderá ser requerida",
  ["somente pelo Ministério Público.", "pelo curador, cônjuge, companheiro, ascendente, descendente ou irmão, sempre por intermédio de advogado.", "por qualquer pessoa, sem advogado.", "apenas pelo cônjuge.", "não pode mais ser requerida."],
  1, "Familiares listados, SEMPRE por advogado. (TJ-SP 2023/24.)",
  "Artigo 317 - A instauração de processo revisional poderá ser requerida fundamentadamente pelo interessado ou, se falecido ou incapaz, por seu curador, cônjuge, companheiro, ascendente, descendente ou irmão, sempre por intermédio de advogado.");

Q(S, "q5-est-89", A("arts. 318 e 319"),
  "A revisão disciplinar será processada por servidor",
  ["que atuou no processo original.", "efetivo, confirmado na carreira, que não tenha funcionado no procedimento que resultou a punição.", "em comissão.", "indicado pelo requerente.", "de outro Poder."],
  1, "Efetivo, confirmado e SEM atuação no processo original. Competente para admitir e decidir: autoridade que aplicou ou confirmou a pena. (TJ-SP 2011/12/21/24.)",
  "Artigo 318 - A autoridade que aplicou a penalidade, ou que a tiver confirmado em grau de recurso, será competente para o exame da admissibilidade do pedido de revisão (...). Artigo 319 - Deferido o processamento da revisão, será este realizado por servidor ocupante de cargo efetivo e confirmado na respectiva carreira, e que não tenha funcionado no procedimento disciplinar de que resultou a punição do requerente.");

Q(S, "q5-est-90", A("art. 321"),
  "A decisão que julgar procedente a revisão NÃO poderá",
  ["alterar a classificação da infração.", "absolver o punido.", "modificar a pena.", "anular o processo.", "agravar a pena imposta."],
  4, "Revisão nunca agrava (art. 316). Pode alterar classificação, absolver, modificar a pena ou anular. (TJ-SP 2012/21.)",
  "Artigo 316 - A pena imposta não poderá ser agravada pela revisão. (...) Artigo 321 - A decisão que julgar procedente a revisão poderá alterar a classificação da infração, absolver o punido, modificar a pena ou anular o processo, restabelecendo os direitos atingidos pela decisão reformada.");

Q(S, "q5-est-91", A("art. 323"),
  "Um prazo do Estatuto de 10 dias começa numa quarta-feira e o último dia cai num sábado. O vencimento",
  ["ocorre no sábado.", "é antecipado para sexta-feira.", "é prorrogado para o primeiro dia útil seguinte, pois os prazos são em dias corridos, sem computar o dia inicial.", "é contado em dias úteis, terminando na terça.", "é suspenso por 10 dias."],
  2, "Dias CORRIDOS; exclui o dia inicial; vencimento em sábado, domingo, feriado ou facultativo prorroga para o 1º dia útil. (TJ-SP 2015.)",
  "Artigo 323 - Os prazos previstos neste Estatuto serão todos contados por dias corridos. Parágrafo único - Não se computará no prazo o dia inicial, prorrogando-se o vencimento, que incidir em sábado, domingo, feriado ou facultativo, para o primeiro dia útil seguinte.");

Q(S, "q5-est-92", A("art. 279"),
  "Havendo denunciante no processo administrativo, ele prestará declarações",
  ["depois do interrogatório do acusado.", "entre a citação e a data do interrogatório; o acusado não assiste à inquirição, mas pode ter ciência das declarações antes de ser interrogado.", "na presença obrigatória do acusado.", "somente por escrito.", "apenas se o acusado concordar."],
  1, "Ouve-se o denunciante ANTES do interrogatório, com o advogado do acusado presente; o acusado não assiste. (TJ-SP 2013/18/21/24.)",
  "Artigo 279 - Havendo denunciante, este deverá prestar declarações, no interregno entre a data da citação e a fixada para o interrogatório do acusado (...). § 1º - A oitiva do denunciante deverá ser acompanhada pelo advogado do acusado, próprio ou dativo. § 2º - O acusado não assistirá à inquirição do denunciante; antes porém de ser interrogado, poderá ter ciência das declarações que aquele houver prestado.");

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
