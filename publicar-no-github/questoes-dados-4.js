// =============================================================
// QUESTÕES INÉDITAS – LOTE 4: LC SP 1.111/2010 e Lei 13.146/2015 (LBI)
// Texto conferido nos PDFs. tj = artigo marcado no PDF como já cobrado no TJ-SP.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const L = "LC 1.111/2010 – Carreiras TJSP", P = "Estatuto da Pessoa com Deficiência";
const C = n => "LC SP 1.111/2010, " + n, D = n => "Lei 13.146/2015, " + n;

// ===================== LC 1.111/2010 =====================
Q(L, "q4-lc-1", C("art. 2º"),
  "O Quadro de Pessoal do Tribunal de Justiça do Estado de São Paulo compreende, segundo a LC nº 1.111/2010,",
  ["somente cargos efetivos.", "cargos efetivos (Anexo I) e cargos em comissão (Anexo II).", "cargos efetivos, empregos públicos e funções temporárias.", "apenas cargos em comissão de livre nomeação.", "cargos vitalícios e cargos efetivos."],
  1, "Dois grupos: cargos EFETIVOS (Anexo I) e cargos EM COMISSÃO (Anexo II).",
  "Artigo 2° - O Quadro de Pessoal do Tribunal de Justiça do Estado de São Paulo compreende: I - cargos efetivos constantes do Anexo I; II - cargos em comissão constantes do Anexo II.");

Q(L, "q4-lc-2", C("art. 3º, I"),
  "A Escala de Vencimentos – Cargos Efetivos é constituída de",
  ["8 referências (1 a 8) e 18 graus (A a R).", "3 referências (11 a 13) e 18 graus.", "14 referências (I a XIV) em 2 níveis.", "10 referências e 10 graus.", "8 referências e 14 graus (A a N)."],
  0, "Efetivos: 8 referências (1 a 8) × 18 graus (A a R). Área Saúde: 3 referências (11 a 13). Comissão: 2 níveis de 14 referências (I a XIV).",
  "I - Escala de Vencimentos - Cargos Efetivos, constituída de 8 (oito) referências, identificadas por algarismos arábicos de 1 (um) a 8 (oito) e por 18 (dezoito) graus, representados pelas letras de \"A\" a \"R\" (...).");

Q(L, "q4-lc-3", C("art. 3º, III"),
  "A Escala de Vencimentos – Cargos em Comissão, prevista na LC nº 1.111/2010, é constituída de",
  ["8 referências e 18 graus.", "2 níveis de 14 referências, em algarismos romanos de I a XIV.", "3 referências, de 11 a 13.", "14 graus de A a N.", "um único padrão fixo."],
  1, "Comissão: 2 níveis de 14 referências (I a XIV), Anexo IV.",
  "III - Escala de Vencimentos - Cargos em Comissão, constituída de 2 (dois) níveis de 14 (quatorze) referências, representadas por algarismos romanos de \"I\" a \"XIV\", na conformidade do Anexo IV desta lei complementar.");

Q(L, "q4-lc-4", C("art. 4º"),
  "Os valores mensais de vencimento do Anexo III da LC nº 1.111/2010 correspondem às jornadas semanais de",
  ["20 e 30 horas.", "30 e 36 horas.", "40 e 30 horas.", "44 e 40 horas.", "40 horas apenas."],
  2, "Anexo III: jornadas de 40 e 30 horas semanais. Cargos em comissão (Anexo IV): 40 horas.",
  "Artigo 4° - Os valores mensais do vencimento previstos no Anexo III correspondem às jornadas de 40 (quarenta) e 30 (trinta) horas semanais de trabalho (...).");

Q(L, "q4-lc-5", C("art. 4º, §§ 1º, 3º e 4º"),
  "De acordo com a LC nº 1.111/2010, têm jornada de 20 horas semanais os cargos de",
  ["Psicólogo Judiciário e Assistente Social Judiciário.", "Médico Judiciário e Cirurgião Dentista Judiciário.", "Enfermeiro Judiciário e Auxiliar de Saúde Judiciário.", "Escrevente Técnico Judiciário.", "Oficial de Justiça."],
  1, "20 h: Médico e Cirurgião Dentista (ref. 13). 30 h: Auxiliar de Saúde, Enfermeiro, Assistente Social e Psicólogo.",
  "§ 1° - Os cargos de Auxiliar de Saúde Judiciário, referência \"11\" e Enfermeiro Judiciário, referência \"12\", terão jornada de trabalho de 30 (trinta) horas semanais, e os cargos de Médico Judiciário e Cirurgião Dentista Judiciário, referência \"13\", terão jornada de trabalho de 20 (vinte) horas semanais (...).");

Q(L, "q4-lc-6", C("arts. 5º e 6º"),
  "O servidor titular de cargo efetivo nomeado para cargo em comissão",
  ["perde automaticamente o cargo efetivo.", "poderá optar pela percepção do vencimento do seu cargo efetivo.", "recebe obrigatoriamente os dois vencimentos somados.", "recebe metade de cada vencimento.", "não pode substituir titulares."],
  1, "O art. 6º permite OPTAR pelo vencimento do cargo efetivo, também na substituição do art. 5º.",
  "Artigo 6° - O servidor titular de cargo efetivo, quando nomeado para o provimento de cargos em comissão, ou no exercício da substituição a que se refere o artigo 5°, poderá optar pela percepção do vencimento do seu cargo de provimento efetivo.");

Q(L, "q4-lc-7", C("art. 7º"),
  "NÃO figura entre as vantagens pecuniárias enumeradas no art. 7º da LC nº 1.111/2010:",
  ["adicional por tempo de serviço.", "sexta-parte.", "décimo terceiro salário.", "salário-família e salário-esposa.", "participação nos lucros do Tribunal."],
  4, "Não existe participação nos lucros. As demais estão no art. 7º.",
  "Artigo 7° - A remuneração (...) compreende (...) I - adicional por tempo de serviço (...); II - sexta-parte; III - décimo terceiro salário; IV - salário-família, salário-esposa; V - outras vantagens pecuniárias previstas nesta ou em outras leis, inclusive gratificações.");

Q(L, "q4-lc-8", C("art. 8º"),
  "O ingresso dos servidores na carreira do TJSP, conforme a LC nº 1.111/2010, dar-se-á por",
  ["concurso público de provas ou de provas e títulos.", "concurso público apenas de títulos.", "processo seletivo simplificado.", "indicação do Presidente do Tribunal.", "concurso interno."],
  0, "Concurso público de PROVAS ou de PROVAS E TÍTULOS (nunca só títulos).",
  "Artigo 8° - O ingresso dos servidores na carreira dar-se-á por concurso público de provas ou de provas e títulos.");

Q(L, "q4-lc-9", C("art. 9º"),
  "Quando do ingresso, o servidor será enquadrado",
  ["no padrão final da classe.", "no padrão inicial previsto para a classe respectiva, ressalvado o art. 39.", "no grau correspondente à sua idade.", "no padrão definido pelo chefe imediato.", "no grau \"R\" da referência 1."],
  1, "Regra: padrão INICIAL da classe. Exceção (art. 39): servidor do TJ aprovado em outro concurso.",
  "Artigo 9° - Quando do ingresso, o servidor será enquadrado no padrão inicial previsto para a classe respectiva, ressalvado o disposto no artigo 39 desta lei complementar.");

Q(L, "q4-lc-10", C("art. 11"),
  "No estágio probatório da LC nº 1.111/2010, NÃO é aspecto expressamente avaliado:",
  ["assiduidade.", "pontualidade.", "aptidão e capacidade.", "eficiência.", "titulação acadêmica."],
  4, "São avaliadas: assiduidade, pontualidade, aptidão, capacidade e eficiência, por 36 meses.",
  "Artigo 11 - O servidor nomeado para cargo de provimento efetivo ficará sujeito, durante o período de 36 (trinta e seis) meses, a Estágio Probatório, ao longo do qual a assiduidade, pontualidade, aptidão, capacidade e eficiência que demonstrar serão objeto de avaliação (...).");

Q(L, "q4-lc-11", C("art. 12"),
  "A evolução profissional dos servidores na carreira do TJSP dar-se-á por meio dos institutos da",
  ["Promoção, Remoção e Readaptação.", "Progressão, Promoção e Acesso.", "Progressão, Transferência e Acesso.", "Promoção, Reversão e Aproveitamento.", "Progressão e Reintegração."],
  1, "Três institutos: PROGRESSÃO, PROMOÇÃO e ACESSO.",
  "Artigo 12 - A evolução profissional dos servidores públicos na Carreira do Tribunal de Justiça do Estado de São Paulo dar-se-á por meio dos institutos da Progressão, Promoção e do Acesso (...).");

Q(L, "q4-lc-12", C("art. 13"),
  "A passagem do servidor de um grau para o imediatamente superior, dentro da mesma referência e nível, denomina-se",
  ["Promoção.", "Acesso.", "Progressão.", "Readaptação.", "Enquadramento."],
  2, "Progressão = muda o GRAU (mesma referência e nível). Promoção = muda NÍVEL e grau. Acesso = cargo em comissão de chefia.",
  "Artigo 13 - A Progressão é a passagem do servidor de cargo de provimento efetivo de um grau para o imediatamente superior, dentro da mesma referência e nível.");

Q(L, "q4-lc-13", C("art. 14"),
  "Para participar da Progressão, o servidor deve ter cumprido, no mesmo cargo efetivo e grau, interstício mínimo de",
  ["6 meses de efetivo exercício.", "1 ano de efetivo exercício, com desempenho avaliado anualmente.", "2 anos de efetivo exercício.", "3 anos de efetivo exercício.", "5 anos de efetivo exercício."],
  1, "Interstício de 1 ANO + avaliação anual de desempenho com critérios do Comitê de RH.",
  "Artigo 14 - Poderá participar do processo da Progressão o servidor que: I - tenha cumprido, no mesmo cargo efetivo e grau, o interstício mínimo de 1 (um) ano de efetivo exercício; II - tenha o desempenho avaliado anualmente (...).");

Q(L, "q4-lc-14", C("art. 16"),
  "A Progressão somente poderá ocorrer se o servidor",
  ["tiver curso superior.", "tiver obtido resultado final positivo no processo anual de Avaliação de Desempenho.", "não tiver faltas no ano.", "for aprovado em prova interna.", "tiver 5 anos de serviço."],
  1, "Requisito: resultado final POSITIVO na avaliação anual.",
  "Artigo 16 - A Progressão somente poderá ocorrer se o servidor tiver obtido resultado final positivo no processo anual de Avaliação de Desempenho.");

Q(L, "q4-lc-15", C("art. 17"),
  "Interrompe-se o interstício da Progressão quando o servidor se afasta para exercer cargo ou função de natureza diversa, EXCETO quando",
  ["cedido a órgão federal.", "nomeado para cargo em comissão.", "em licença para tratar de interesses particulares.", "em mandato eletivo municipal.", "afastado para curso no exterior por 1 ano."],
  1, "Não interrompem: gratificação pro labore no TJ, cargo em comissão, substituto/responde por cargo vago de comando, cursos do cargo ou requisitos do Acesso, e congressos da área por até 90 dias.",
  "Artigo 17 - Interromper-se-á o interstício (...) exceto quando: I - designado para função retribuída mediante gratificação \"pro labore\" (...); II - nomeado para cargo em comissão; III - designado como substituto ou para responder por cargo vago de comando; (...)");

Q(L, "q4-lc-16", C("art. 17, V"),
  "O afastamento sem prejuízo dos vencimentos para participação em congressos afetos à área de atuação NÃO interrompe o interstício, desde que pelo prazo máximo de",
  ["30 dias.", "60 dias.", "90 dias.", "120 dias.", "180 dias."],
  2, "Até 90 DIAS.",
  "V - afastado, sem prejuízo dos vencimentos, para participação em cursos, congressos ou demais certames afetos à respectiva área de atuação, pelo prazo máximo de 90 (noventa) dias.");

Q(L, "q4-lc-17", C("arts. 18 e 26"),
  "Da publicação do resultado da Progressão ou da Promoção, o servidor poderá recorrer ao Comitê de Recursos Humanos no prazo máximo de",
  ["10 dias úteis.", "15 dias corridos.", "30 dias corridos.", "30 dias úteis.", "60 dias corridos."],
  2, "30 DIAS CORRIDOS, nos dois casos.",
  "Artigo 18 - O servidor poderá interpor recurso ao Comitê de Recursos Humanos no prazo máximo de 30 (trinta) dias corridos, a contar da publicação do resultado do processo da Progressão.");

Q(L, "q4-lc-18", C("arts. 19 e 27"),
  "O servidor que, por novo concurso público, passa a ocupar outro cargo efetivo do Anexo I",
  ["aproveita o interstício já cumprido.", "deverá cumprir novo interstício para fins de Progressão e de Promoção.", "é promovido automaticamente.", "perde o direito à Progressão.", "deve repetir o estágio probatório em qualquer caso."],
  1, "Novo cargo = NOVO interstício. (Mas o estágio probatório já cumprido dispensa novo estágio — art. 40.)",
  "Artigo 19 - O servidor ocupante de cargo de provimento efetivo previsto no Anexo I (...) que, em decorrência de concurso público, passar a ocupar outro cargo de provimento efetivo deverá cumprir novo interstício para os fins da Progressão.");

Q(L, "q4-lc-19", C("art. 21"),
  "A passagem do servidor de cargo efetivo para o de nível e grau imediatamente superior, dentro da mesma referência, é a",
  ["Progressão.", "Promoção.", "Acesso.", "Reclassificação.", "Remoção."],
  1, "Promoção muda o NÍVEL (e o grau), mantida a referência.",
  "Artigo 21 - A Promoção é a passagem do servidor de cargo de provimento efetivo para o de nível e grau imediatamente superior, dentro da mesma referência.");

Q(L, "q4-lc-20", C("art. 22"),
  "Poderá participar da Promoção o servidor que tenha cumprido, no último grau do nível em que se encontrar, o interstício mínimo de",
  ["6 meses.", "1 ano de efetivo exercício.", "2 anos.", "3 anos.", "4 anos."],
  1, "1 ANO no ÚLTIMO grau do nível. (Cobrado no TJ-SP 2019.)",
  "Artigo 22 - Poderá participar da Promoção o servidor que tenha cumprido, no último grau do nível em que se encontrar, o interstício mínimo de 1 (um) ano de efetivo exercício.", true);

Q(L, "q4-lc-21", C("arts. 23 e 24"),
  "A Promoção dar-se-á por meio do reconhecimento da experiência profissional, com participação em cursos de aperfeiçoamento",
  ["escolhidos livremente pelo servidor.", "especialmente selecionados pelo Tribunal para essa finalidade, combinada com a Avaliação de Desempenho.", "de pós-graduação stricto sensu.", "oferecidos pela OAB.", "dispensada a avaliação de desempenho."],
  1, "Cursos SELECIONADOS PELO TRIBUNAL + Avaliação de Desempenho.",
  "Artigo 23 - A Promoção dar-se-á por meio do reconhecimento da experiência profissional adquirida pelo servidor, com a participação em cursos de aperfeiçoamento específicos, combinada com a aplicação dos procedimentos da Avaliação de Desempenho (...). Artigo 24 - Os cursos a que se refere o artigo 23 serão aqueles especialmente selecionados pelo Tribunal (...).");

Q(L, "q4-lc-22", C("art. 29"),
  "O Acesso, na LC nº 1.111/2010, é",
  ["a passagem de um grau para outro.", "a forma de provimento vertical de cargo em comissão de direção, coordenação, supervisão ou chefia do servidor ocupante de cargo efetivo.", "o ingresso por concurso.", "a mudança de local de trabalho a pedido.", "a passagem de nível."],
  1, "Acesso = provimento VERTICAL em cargo em comissão de chefia para quem é efetivo.",
  "Artigo 29 - O Acesso é a forma de provimento vertical de cargo em comissão de direção, coordenação, supervisão ou chefia do servidor ocupante de cargo efetivo.");

Q(L, "q4-lc-23", C("art. 30, I"),
  "São reservados, em sua TOTALIDADE, a servidores titulares de cargos efetivos de mesma natureza e profissão os cargos em comissão de",
  ["Diretor.", "Coordenador.", "Supervisor de Serviço.", "Chefe de Seção Judiciário e Chefe de Seção Técnica Judiciário.", "Secretário."],
  3, "100%: Chefe de Seção e Chefe de Seção Técnica. Supervisor: no mínimo 90%. Coordenador: 90%. Diretor: 70%.",
  "I - em sua totalidade, os de Chefe de Seção Judiciário e Chefe de Seção Técnica Judiciário; II - no mínimo 90% (noventa por cento), para os de Supervisor de Serviço; III - 90% (noventa por cento), para os de Coordenador; IV - 70% (setenta por cento), para os de Diretor.");

Q(L, "q4-lc-24", C("art. 30, IV"),
  "Os cargos em comissão de Diretor ficam reservados a servidores efetivos de mesma natureza e profissão na proporção de",
  ["100%.", "90%.", "80%.", "70%.", "50%."],
  3, "Diretor: 70%.",
  "IV - 70% (setenta por cento), para os de Diretor.");

Q(L, "q4-lc-25", C("art. 31"),
  "Os candidatos a cargos em comissão de direção, coordenação, supervisão ou chefia deverão",
  ["ter pós-graduação.", "ter exercido anteriormente cargos dessa natureza, ainda que em substituição, ou comprovar experiência adequada.", "ter 10 anos de serviço.", "ser aprovados em concurso específico.", "ser indicados pela OAB."],
  1, "Exercício anterior (mesmo em substituição) OU experiência adequada, por critérios do Comitê de RH.",
  "Artigo 31 - Os candidatos a cargos em comissão de direção, coordenação, supervisão, ou chefia, deverão ter exercido anteriormente cargos dessa natureza, ainda que em substituição, ou comprovar experiência adequada, de acordo com critérios estabelecidos pelo Comitê de Recursos Humanos.");

Q(L, "q4-lc-26", C("art. 32, III"),
  "Para a qualificação ao provimento de cargos em comissão de chefia, exige-se do servidor resultados finais positivos nos últimos",
  ["2 processos anuais de Avaliação de Desempenho.", "3 processos anuais de Avaliação de Desempenho.", "4 processos anuais.", "5 processos anuais.", "10 processos anuais."],
  1, "ÚLTIMOS 3 processos anuais, além de declaração de interesse, habilitação legal e cursos selecionados.",
  "Artigo 32 - (...) será exigido do servidor: I - declaração de interesse em participar do processo; II - habilitação legal correspondente; III - resultados finais positivos nos últimos 3 (três) processos anuais de Avaliação de Desempenho; IV - participação em cursos selecionados pelo Tribunal de Justiça para esse fim.");

Q(L, "q4-lc-27", C("art. 34"),
  "Compete ao Comitê de Recursos Humanos, entre outras atribuições,",
  ["nomear os servidores aprovados.", "decidir sobre recursos referentes à Progressão e à Promoção.", "aplicar penas disciplinares.", "processar o Acesso.", "fixar os vencimentos."],
  1, "O Comitê normatiza avaliação e estágio, acompanha resultados e DECIDE RECURSOS de Progressão e Promoção. O processamento cabe à Secretaria de RH.",
  "Artigo 34 - Fica criado Comitê de Recursos Humanos, ao qual, entre outras atribuições, caberá: I - efetuar a normatização do processamento do Sistema de Avaliação de Desempenho e do Estágio Probatório; II - acompanhar os resultados (...); III - decidir sobre recursos referentes à Progressão e à Promoção.");

Q(L, "q4-lc-28", C("art. 34, parágrafo único"),
  "O Comitê de Recursos Humanos será regulamentado por portaria do Presidente do Tribunal no prazo máximo de",
  ["30 dias.", "60 dias.", "90 dias.", "120 dias.", "180 dias após a vigência da lei."],
  4, "180 dias.",
  "Parágrafo único - O Comitê de Recursos Humanos de que trata este artigo será regulamentado por portaria do Presidente do Tribunal de Justiça, no prazo máximo de 180 (cento e oitenta) dias após a vigência desta lei complementar.");

Q(L, "q4-lc-29", C("art. 36"),
  "Os servidores designados para atividades de Pesquisador ou de Estenotipista fazem jus a gratificação calculada sobre o Padrão 1-A, nos percentuais de, respectivamente,",
  ["50% e 100%.", "75% e 158%.", "158% e 75%.", "31,74% e 75%.", "100% e 150%."],
  1, "Pesquisador 75%; Estenotipista 158%. Incidem adicional por tempo de serviço e sexta-parte.",
  "I - Gratificação de Pesquisador - 75% (setenta e cinco por cento); II - Gratificação de Estenotipista - 158% (cento e cinquenta e oito por cento).");

Q(L, "q4-lc-30", C("art. 37"),
  "A gratificação do Regime Especial de Trabalho Externo Judicial (RETEJ), concedida aos Oficiais de Justiça, é calculada com base em",
  ["10% do padrão.", "25% do padrão.", "31,74% sobre o valor do padrão do cargo, na jornada de 40 horas.", "50% do padrão.", "75% do padrão 1-A."],
  2, "RETEJ: 31,74%; incorpora-se aos vencimentos e incidem ATS e sexta-parte.",
  "Artigo 37 - (...) uma gratificação referente ao Regime Especial de Trabalho Externo Judicial - RETEJ, a ser calculada com base em 31,74% (trinta e um inteiros e setenta e quatro centésimos por cento) sobre o valor do padrão do cargo em que estiver enquadrado, na jornada de trabalho de 40 (quarenta) horas semanais.");

Q(L, "q4-lc-31", C("art. 37, § 1º"),
  "O Regime Especial de Trabalho Externo Judicial se caracteriza pela prestação de serviços",
  ["exclusivamente em gabinetes.", "em horário irregular, sujeito a expediente noturno e sob condições precárias de segurança.", "em teletrabalho.", "aos finais de semana.", "em plantões judiciários."],
  1, "Horário irregular + expediente noturno + condições precárias de segurança.",
  "§ 1° - O Regime Especial de Trabalho Externo Judicial se caracteriza pela prestação de serviços em horário irregular, sujeito a expediente noturno e sob condições precárias de segurança.");

Q(L, "q4-lc-32", C("art. 37-A, § 1º"),
  "O Adicional de Qualificação (AQ) NÃO será concedido quando o curso",
  ["for de pós-graduação lato sensu com 400 horas.", "constituir requisito ou estiver no mesmo nível de escolaridade para ingresso no cargo.", "for reconhecido pelo MEC.", "for de mestrado.", "tiver sido concluído antes do ingresso."],
  1, "Curso exigido para o cargo (ou do mesmo nível) não gera AQ.",
  "§ 1° - O adicional de que trata este artigo não será concedido quando o curso constituir requisito ou estiver no mesmo nível de escolaridade para ingresso no cargo efetivo ou em comissão.");

Q(L, "q4-lc-33", C("art. 37-A, §§ 3º e 4º"),
  "Sobre o Adicional de Qualificação, é correto afirmar:",
  ["admite pós-graduação lato sensu de qualquer duração.", "admite pós-graduação lato sensu com duração mínima de 360 horas e não se incorpora para nenhum efeito.", "incorpora-se aos vencimentos após 5 anos.", "sobre ele incide a sexta-parte.", "é pago a todos os aposentados."],
  1, "Lato sensu mínimo 360 h; NÃO incorpora; nenhuma vantagem incide sobre ele; aposentado só se o título for anterior à inativação.",
  "§ 3° - Serão admitidos cursos de pós-graduação \"lato sensu\" somente com duração mínima de 360 (trezentas e sessenta) horas. § 4° - O adicional de que trata este artigo não se incorporará para nenhum efeito e sobre ele não incidirá vantagem de qualquer natureza.");

Q(L, "q4-lc-34", C("art. 37-B"),
  "Um escrevente (cargo de nível médio) tem diploma de graduação e título de mestre. Seu Adicional de Qualificação será de",
  ["15% (5% + 10%).", "10%, vedada a cumulação de percentuais.", "12,5%.", "7,5%.", "5%."],
  1, "Doutor 12,5%; Mestre 10%; Especialização 7,5%; Graduação 5%. NÃO se acumulam: recebe só o de mestre.",
  "I - 12,5% (...) título de Doutor; II - 10% (...) título de Mestre; III - 7,5% (...) certificado de Especialização; IV - 5% (...) diploma de graduação em curso superior. § 1° - Em nenhuma hipótese o servidor perceberá cumulativamente qualquer percentual dentre os previstos nos incisos I a IV (...).");

Q(L, "q4-lc-35", C("art. 37-B, § 2º"),
  "O Adicional de Qualificação será devido a partir",
  ["da conclusão do curso.", "do protocolo no Tribunal do diploma, certificado ou título, devidamente registrado.", "do mês seguinte à defesa.", "da publicação no DJE.", "do próximo processo de Progressão."],
  1, "Devido a partir do PROTOCOLO no Tribunal do documento registrado.",
  "§ 2° - O Adicional de Qualificação será devido a partir do protocolo no Tribunal do diploma, certificado ou título, devidamente registrado.");

Q(L, "q4-lc-36", C("art. 37-B, § 3º"),
  "O servidor do TJSP cedido a outro órgão, em regra, durante o afastamento,",
  ["continua recebendo o AQ.", "não perceberá o AQ, salvo cessão sem prejuízo de vencimentos e vantagens, mandato classista, mandato eletivo ou campanha eleitoral.", "recebe o AQ em dobro.", "recebe metade do AQ.", "perde o AQ definitivamente."],
  1, "Regra: cedido não recebe AQ; exceções: cessão sem prejuízo, mandato classista, mandato eletivo e campanha.",
  "§ 3° - O servidor do Quadro de Pessoal do Tribunal de Justiça cedido a outros órgãos da Administração Pública não perceberá, durante o afastamento, o adicional de que trata este artigo, salvo na hipótese de cessão sem prejuízo de vencimentos e demais vantagens ou afastamento para exercício de mandato classista (...), mandato eletivo ou para campanha eleitoral.");

Q(L, "q4-lc-37", C("art. 39"),
  "O servidor efetivo do TJSP aprovado em concurso para outro cargo efetivo terá o novo cargo enquadrado",
  ["no grau inicial \"A\" da nova referência.", "na referência da nova classe, em grau cujo vencimento seja igual ou imediatamente superior ao padrão do cargo anterior.", "no mesmo grau do cargo anterior.", "no último grau da nova referência.", "conforme escolha do servidor."],
  1, "Art. 39: grau de valor IGUAL ou IMEDIATAMENTE SUPERIOR ao do padrão anterior (exceção ao art. 9º).",
  "Artigo 39 - O servidor titular de cargo efetivo (...) que for aprovado em concurso público para outro cargo de provimento efetivo terá este novo cargo enquadrado na referência fixada para a nova classe, em grau cujo valor de vencimento seja igual ou imediatamente superior ao valor do padrão do cargo anteriormente ocupado.");

Q(L, "q4-lc-38", C("art. 40"),
  "Fica dispensado do estágio probatório o servidor que, por concurso, passar a ocupar outro cargo efetivo do Anexo I,",
  ["em qualquer hipótese.", "desde que já o tenha cumprido no cargo efetivo anteriormente ocupado.", "se tiver mais de 10 anos de serviço.", "se for estável há 5 anos.", "se o novo cargo for de nível superior."],
  1, "Dispensa só se JÁ CUMPRIU o estágio no cargo anterior do Anexo I.",
  "Artigo 40 - Fica dispensado do estágio probatório de que trata o artigo 11 desta lei complementar o servidor que, em decorrência de concurso público, passar a ocupar outro cargo de provimento efetivo previsto no Anexo I desta lei complementar, desde que já o tenha cumprido no cargo de provimento efetivo anteriormente ocupado.");

Q(L, "q4-lc-39", C("art. 41, § 1º"),
  "O provimento em cargos de Diretor, Coordenador e Supervisor de Serviço exigirá",
  ["mestrado.", "diploma de nível superior ou habilitação legal correspondente, podendo a Presidência dispensar a exigência em casos excepcionais.", "apenas ensino médio.", "10 anos de experiência.", "aprovação do Órgão Especial."],
  1, "Nível superior ou habilitação legal; a Presidência pode dispensar em casos excepcionais (§ 2º).",
  "§ 1° - O provimento em cargos de Diretor, Coordenador e Supervisor de Serviço exigirá diploma de nível superior ou habilitação legal correspondente (...). § 2° - A Presidência do Tribunal de Justiça em casos excepcionais, poderá dispensar a exigência do parágrafo anterior.");

Q(L, "q4-lc-40", C("art. 51"),
  "O instituto da Remoção, criado pela LC nº 1.111/2010, destina-se a",
  ["punir o servidor faltoso.", "propiciar a alteração de posto de trabalho, a pedido, dentro do Quadro do Tribunal, segundo critérios da Presidência.", "transferir o servidor para outro Poder.", "promover o servidor.", "reintegrar o servidor demitido."],
  1, "Remoção = mudança de posto de trabalho A PEDIDO; critérios fixados pela Presidência.",
  "Artigo 51 - Fica criado o instituto de Remoção, destinado a propiciar a alteração de posto de trabalho, a pedido, dos servidores dentro do Quadro do Tribunal de Justiça. Parágrafo único - O instituto de Remoção será aplicado segundo critérios que serão estabelecidos pela Presidência do Tribunal de Justiça.");

Q(L, "q4-lc-41", C("art. 7º, I"),
  "O adicional por tempo de serviço previsto na LC nº 1.111/2010 é calculado na base de",
  ["1% ao ano.", "5% por quinquênio de serviço sobre o valor dos vencimentos.", "10% por quinquênio.", "sexta parte após 20 anos.", "3% por triênio."],
  1, "5% por QUINQUÊNIO (art. 129 da Constituição do Estado).",
  "I - adicional por tempo de serviço, referente ao artigo 129 da Constituição do Estado e que será calculado na base de 5% (cinco por cento) por quinquênio de serviço sobre o valor dos vencimentos;");

Q(L, "q4-lc-42", C("art. 50"),
  "A LC nº 1.111/2010 entrou em vigor na data de sua publicação, produzindo efeitos a partir de",
  ["25 de maio de 2010.", "1º de junho de 2010.", "1º de julho de 2010.", "1º de janeiro de 2011.", "27 de agosto de 2010."],
  2, "Efeitos a partir de 1º de JULHO de 2010.",
  "Artigo 50 - Esta lei complementar e suas disposições transitórias entram em vigor na data de sua publicação, produzindo seus efeitos a partir de 1° de julho de 2010 (...).");

// ===================== LEI 13.146/2015 – LBI =====================
Q(P, "q4-lbi-1", D("art. 1º"),
  "A Lei Brasileira de Inclusão destina-se a assegurar e a promover, em condições de igualdade, o exercício dos direitos e liberdades fundamentais da pessoa com deficiência, visando à sua",
  ["interdição e proteção.", "inclusão social e cidadania.", "tutela pelo Estado.", "institucionalização.", "aposentadoria especial."],
  1, "Finalidade: INCLUSÃO SOCIAL e CIDADANIA.",
  "Art. 1o É instituída a Lei Brasileira de Inclusão da Pessoa com Deficiência (...), destinada a assegurar e a promover, em condições de igualdade, o exercício dos direitos e das liberdades fundamentais por pessoa com deficiência, visando à sua inclusão social e cidadania.");

Q(P, "q4-lbi-2", D("art. 1º, parágrafo único"),
  "A LBI tem como base a Convenção sobre os Direitos das Pessoas com Deficiência, aprovada conforme o § 3º do art. 5º da CF, ou seja, com status de",
  ["lei ordinária.", "emenda constitucional.", "lei complementar.", "decreto regulamentar.", "norma supralegal apenas."],
  1, "Tratado de direitos humanos aprovado pelo rito do § 3º do art. 5º equivale a EMENDA CONSTITUCIONAL.",
  "Parágrafo único. Esta Lei tem como base a Convenção sobre os Direitos das Pessoas com Deficiência e seu Protocolo Facultativo, ratificados pelo Congresso Nacional por meio do Decreto Legislativo no 186 (...), em conformidade com o procedimento previsto no § 3o do art. 5o da Constituição (...).");

Q(P, "q4-lbi-3", D("art. 2º"),
  "Segundo a LBI, considera-se pessoa com deficiência aquela que tem impedimento",
  ["temporário de natureza física.", "de longo prazo de natureza física, mental, intelectual ou sensorial, que, em interação com barreiras, pode obstruir sua participação plena e efetiva.", "de qualquer duração, desde que atestado por médico.", "exclusivamente intelectual.", "de natureza econômica ou social."],
  1, "Elementos: impedimento de LONGO PRAZO + natureza física, mental, intelectual ou sensorial + interação com BARREIRAS.",
  "Art. 2o Considera-se pessoa com deficiência aquela que tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas.", true);

Q(P, "q4-lbi-4", D("art. 2º, § 1º"),
  "A avaliação da deficiência, quando necessária, será",
  ["exclusivamente médica, por perito do INSS.", "biopsicossocial, realizada por equipe multiprofissional e interdisciplinar.", "feita por autodeclaração.", "judicial, em processo de interdição.", "psicológica apenas."],
  1, "BIOPSICOSSOCIAL, por equipe MULTIPROFISSIONAL e INTERDISCIPLINAR. (TJ-SP 2021 e 2024.)",
  "§ 1o A avaliação da deficiência, quando necessária, será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar e considerará: I - os impedimentos nas funções e nas estruturas do corpo; II - os fatores socioambientais, psicológicos e pessoais; III - a limitação no desempenho de atividades; IV - a restrição de participação.", true);

Q(P, "q4-lbi-5", D("art. 2º, § 1º"),
  "NÃO é critério a ser considerado na avaliação biopsicossocial da deficiência:",
  ["os impedimentos nas funções e estruturas do corpo.", "os fatores socioambientais, psicológicos e pessoais.", "a limitação no desempenho de atividades.", "a restrição de participação.", "a renda familiar per capita."],
  4, "Renda não é critério da avaliação. Os quatro critérios são os dos incisos I a IV.",
  "§ 1o (...) considerará: I - os impedimentos nas funções e nas estruturas do corpo; II - os fatores socioambientais, psicológicos e pessoais; III - a limitação no desempenho de atividades; IV - a restrição de participação.", true);

Q(P, "q4-lbi-6", D("art. 2º, § 3º"),
  "O exame médico-pericial que compõe a avaliação biopsicossocial",
  ["deve ser sempre presencial.", "poderá ser realizado com uso de telemedicina ou por análise documental, conforme regulamento.", "é dispensado em todos os casos.", "só pode ser feito pelo SUS.", "deve ser repetido anualmente."],
  1, "O § 3º admite TELEMEDICINA ou ANÁLISE DOCUMENTAL.",
  "§ 3o O exame médico-pericial componente da avaliação biopsicossocial da deficiência de que trata o § 1º deste artigo poderá ser realizado com o uso de tecnologia de telemedicina ou por análise documental conforme situações e requisitos definidos em regulamento.");

Q(P, "q4-lbi-7", D("art. 2º-A"),
  "Uma pessoa com deficiência oculta usa o cordão de girassóis numa fila do fórum. O atendente pede documento comprobatório. Segundo a LBI,",
  ["o pedido é ilegal, pois o cordão substitui o documento.", "o uso do cordão não dispensa a apresentação de documento comprobatório, se solicitado.", "o cordão é obrigatório para ter prioridade.", "sem o cordão ela perde a prioridade.", "o atendente deve chamar a polícia."],
  1, "O cordão é OPCIONAL (sua ausência não prejudica direitos) e NÃO dispensa documento, se pedido. (TJ-SP 2024.)",
  "Art. 2º-A. É instituído o cordão de fita com desenhos de girassóis como símbolo nacional de identificação de pessoas com deficiências ocultas. § 1º O uso do símbolo (...) é opcional, e sua ausência não prejudica o exercício de direitos (...). § 2º A utilização do símbolo (...) não dispensa a apresentação de documento comprobatório da deficiência, caso seja solicitado (...).", true);

Q(P, "q4-lbi-8", D("art. 3º, II"),
  "A concepção de produtos, ambientes, programas e serviços a serem usados por todas as pessoas, sem necessidade de adaptação ou projeto específico, denomina-se",
  ["adaptação razoável.", "tecnologia assistiva.", "desenho universal.", "acessibilidade.", "mobiliário urbano."],
  2, "DESENHO UNIVERSAL: feito para todos desde a concepção, sem adaptar.",
  "II - desenho universal: concepção de produtos, ambientes, programas e serviços a serem usados por todas as pessoas, sem necessidade de adaptação ou de projeto específico, incluindo os recursos de tecnologia assistiva;");

Q(P, "q4-lbi-9", D("art. 3º, III"),
  "Produtos, equipamentos, metodologias e serviços que promovem a funcionalidade da pessoa com deficiência, visando à sua autonomia e independência, são chamados de",
  ["desenho universal.", "tecnologia assistiva ou ajuda técnica.", "elemento de urbanização.", "residência inclusiva.", "barreira tecnológica."],
  1, "Tecnologia assistiva = ajuda técnica.",
  "III - tecnologia assistiva ou ajuda técnica: produtos, equipamentos, dispositivos, recursos, metodologias, estratégias, práticas e serviços que objetivem promover a funcionalidade (...) visando à sua autonomia, independência, qualidade de vida e inclusão social;");

Q(P, "q4-lbi-10", D("art. 3º, IV, e"),
  "Um servidor se recusa a atender uma pessoa com deficiência intelectual por achar que \"ela não vai entender\". Trata-se de barreira",
  ["urbanística.", "arquitetônica.", "nos transportes.", "atitudinal.", "tecnológica."],
  3, "Atitudes ou comportamentos que prejudicam a participação = barreira ATITUDINAL.",
  "e) barreiras atitudinais: atitudes ou comportamentos que impeçam ou prejudiquem a participação social da pessoa com deficiência em igualdade de condições e oportunidades com as demais pessoas;");

Q(P, "q4-lbi-11", D("art. 3º, IV, a e b"),
  "Segundo a LBI, as barreiras existentes nos edifícios públicos e privados são",
  ["urbanísticas.", "arquitetônicas.", "atitudinais.", "nas comunicações.", "nos transportes."],
  1, "Edifícios = ARQUITETÔNICAS. Vias e espaços públicos ou abertos ao público = URBANÍSTICAS.",
  "a) barreiras urbanísticas: as existentes nas vias e nos espaços públicos e privados abertos ao público ou de uso coletivo; b) barreiras arquitetônicas: as existentes nos edifícios públicos e privados;");

Q(P, "q4-lbi-12", D("art. 3º, VI"),
  "Adaptações, modificações e ajustes necessários que não acarretem ônus desproporcional e indevido, quando requeridos em cada caso, são",
  ["adaptações razoáveis.", "desenho universal.", "tecnologias assistivas.", "ações afirmativas.", "mobiliário urbano."],
  0, "ADAPTAÇÕES RAZOÁVEIS. E a recusa delas é discriminação (art. 4º, § 1º).",
  "VI - adaptações razoáveis: adaptações, modificações e ajustes necessários e adequados que não acarretem ônus desproporcional e indevido, quando requeridos em cada caso, a fim de assegurar que a pessoa com deficiência possa gozar ou exercer, em igualdade de condições (...), todos os direitos e liberdades fundamentais;");

Q(P, "q4-lbi-13", D("art. 3º, IX"),
  "Segundo a LBI, NÃO se inclui expressamente no conceito de pessoa com mobilidade reduzida:",
  ["idoso.", "gestante.", "lactante.", "pessoa com criança de colo.", "estudante universitário."],
  4, "A lista inclui idoso, gestante, lactante, pessoa com criança de colo e obeso.",
  "IX - pessoa com mobilidade reduzida: aquela que tenha, por qualquer motivo, dificuldade de movimentação, permanente ou temporária (...), incluindo idoso, gestante, lactante, pessoa com criança de colo e obeso;");

Q(P, "q4-lbi-14", D("art. 3º, VIII"),
  "Semáforos, postes de sinalização, lixeiras, bancos e quiosques são exemplos de",
  ["elemento de urbanização.", "mobiliário urbano.", "barreira arquitetônica.", "desenho universal.", "tecnologia assistiva."],
  1, "MOBILIÁRIO URBANO. Pavimentação, saneamento e iluminação são ELEMENTOS DE URBANIZAÇÃO.",
  "VIII - mobiliário urbano: conjunto de objetos existentes nas vias e nos espaços públicos (...) tais como semáforos, postes de sinalização e similares, terminais e pontos de acesso coletivo às telecomunicações, fontes de água, lixeiras, toldos, marquises, bancos, quiosques (...);");

Q(P, "q4-lbi-15", D("art. 3º, XII e XIV"),
  "A pessoa, membro ou não da família, que, com ou sem remuneração, presta cuidados básicos e essenciais à pessoa com deficiência nas atividades diárias é o",
  ["acompanhante.", "atendente pessoal.", "profissional de apoio escolar.", "curador.", "tutor."],
  1, "ATENDENTE PESSOAL (excluídas técnicas de profissões regulamentadas). O ACOMPANHANTE pode ou não exercer essas funções.",
  "XII - atendente pessoal: pessoa, membro ou não da família, que, com ou sem remuneração, assiste ou presta cuidados básicos e essenciais à pessoa com deficiência no exercício de suas atividades diárias (...); XIV - acompanhante: aquele que acompanha a pessoa com deficiência, podendo ou não desempenhar as funções de atendente pessoal.");

Q(P, "q4-lbi-16", D("art. 3º, V"),
  "Segundo a LBI, o conceito de comunicação abrange, entre outras opções,",
  ["apenas a língua portuguesa escrita.", "a Libras, o Braille, os caracteres ampliados e a linguagem simples.", "somente a Libras.", "apenas meios digitais.", "somente a comunicação oral."],
  1, "Conceito amplo: línguas (inclusive Libras), Braille, comunicação tátil, caracteres ampliados, linguagem simples etc.",
  "V - comunicação: forma de interação dos cidadãos que abrange, entre outras opções, as línguas, inclusive a Língua Brasileira de Sinais (Libras), a visualização de textos, o Braille, o sistema de sinalização ou de comunicação tátil, os caracteres ampliados, os dispositivos multimídia, assim como a linguagem simples (...);");

Q(P, "q4-lbi-17", D("art. 4º, § 1º"),
  "Considera-se discriminação em razão da deficiência, inclusive,",
  ["a concessão de atendimento prioritário.", "a recusa de adaptações razoáveis e de fornecimento de tecnologias assistivas.", "a reserva de vagas em concurso.", "a avaliação biopsicossocial.", "o pedido de documento comprobatório."],
  1, "A RECUSA de adaptações razoáveis e de tecnologias assistivas é expressamente discriminação. (TJ-SP.)",
  "§ 1o Considera-se discriminação em razão da deficiência toda forma de distinção, restrição ou exclusão, por ação ou omissão, que tenha o propósito ou o efeito de prejudicar, impedir ou anular o reconhecimento ou o exercício dos direitos (...), incluindo a recusa de adaptações razoáveis e de fornecimento de tecnologias assistivas.", true);

Q(P, "q4-lbi-18", D("art. 4º, § 2º"),
  "Candidata com deficiência prefere concorrer apenas na ampla concorrência de um concurso. À luz da LBI,",
  ["é obrigada a usar a reserva de vagas.", "não está obrigada à fruição de benefícios decorrentes de ação afirmativa.", "perde a condição de pessoa com deficiência.", "precisa de autorização judicial.", "deve renunciar por escritura pública."],
  1, "A pessoa com deficiência NÃO é obrigada a usufruir de ação afirmativa. (TJ-SP 2017 e 2021.)",
  "§ 2o A pessoa com deficiência não está obrigada à fruição de benefícios decorrentes de ação afirmativa.", true);

Q(P, "q4-lbi-19", D("art. 5º, parágrafo único"),
  "Para fins de proteção contra negligência, violência e tratamento degradante, a LBI considera especialmente vulneráveis, quando com deficiência,",
  ["somente as crianças.", "a criança, o adolescente, a mulher e o idoso.", "apenas idosos e mulheres.", "os presos.", "os estrangeiros."],
  1, "Quatro grupos: criança, adolescente, mulher e idoso, com deficiência.",
  "Parágrafo único. Para os fins da proteção mencionada no caput deste artigo, são considerados especialmente vulneráveis a criança, o adolescente, a mulher e o idoso, com deficiência.");

Q(P, "q4-lbi-20", D("art. 6º"),
  "A deficiência não afeta a plena capacidade civil da pessoa, inclusive para",
  ["casar-se e constituir união estável.", "ser submetida à esterilização compulsória.", "ser privada da guarda de filhos.", "ter a curatela imposta em qualquer caso.", "ser impedida de adotar."],
  0, "Plena capacidade: casar, união estável, direitos reprodutivos, conservar a fertilidade (vedada esterilização compulsória), família, guarda, tutela, curatela e adoção. (TJ-SP 2021/23/24.)",
  "Art. 6o A deficiência não afeta a plena capacidade civil da pessoa, inclusive para: I - casar-se e constituir união estável; (...) IV - conservar sua fertilidade, sendo vedada a esterilização compulsória; (...) VI - exercer o direito à guarda, à tutela, à curatela e à adoção, como adotante ou adotando (...).", true);

Q(P, "q4-lbi-21", D("art. 6º, VI"),
  "Uma pessoa com deficiência intelectual quer adotar uma criança. Pela LBI,",
  ["está impedida, por ser relativamente incapaz.", "pode exercer o direito à adoção, como adotante ou adotando, em igualdade de oportunidades.", "só pode adotar com autorização do curador.", "só pode ser adotada, nunca adotar.", "depende de laudo do Ministério Público."],
  1, "Art. 6º, VI: guarda, tutela, curatela e adoção, como ADOTANTE ou ADOTANDO.",
  "VI - exercer o direito à guarda, à tutela, à curatela e à adoção, como adotante ou adotando, em igualdade de oportunidades com as demais pessoas.", true);

Q(P, "q4-lbi-22", D("art. 7º"),
  "Comunicar à autoridade competente qualquer forma de ameaça ou violação aos direitos da pessoa com deficiência é dever",
  ["apenas dos servidores públicos.", "apenas da família.", "de todos.", "exclusivo do Ministério Público.", "apenas dos médicos."],
  2, "É dever de TODOS. (TJ-SP 2021.)",
  "Art. 7o É dever de todos comunicar à autoridade competente qualquer forma de ameaça ou de violação aos direitos da pessoa com deficiência.", true);

Q(P, "q4-lbi-23", D("art. 7º, parágrafo único"),
  "Se, no exercício de suas funções, um juiz tiver conhecimento de fatos que caracterizem violação aos direitos da pessoa com deficiência, deverá",
  ["instaurar inquérito de ofício.", "remeter peças ao Ministério Público para as providências cabíveis.", "comunicar a Defensoria Pública.", "arquivar, se não houver pedido.", "comunicar o fato à OAB."],
  1, "Juízes e tribunais REMETEM PEÇAS AO MINISTÉRIO PÚBLICO. (TJ-SP 2024.)",
  "Parágrafo único. Se, no exercício de suas funções, os juízes e os tribunais tiverem conhecimento de fatos que caracterizem as violações previstas nesta Lei, devem remeter peças ao Ministério Público para as providências cabíveis.", true);

Q(P, "q4-lbi-24", D("art. 9º, VII"),
  "A pessoa com deficiência tem direito a atendimento prioritário, inclusive na",
  ["tramitação processual e procedimentos judiciais e administrativos em que for parte ou interessada, em todos os atos e diligências.", "escolha do juiz da causa.", "dispensa de custas processuais.", "isenção de todos os impostos.", "nomeação para cargos em comissão."],
  0, "Inciso VII: prioridade na tramitação processual, em todos os atos e diligências. (TJ-SP várias vezes.)",
  "Art. 9o A pessoa com deficiência tem direito a receber atendimento prioritário, sobretudo com a finalidade de: (...) VI - recebimento de restituição de imposto de renda; VII - tramitação processual e procedimentos judiciais e administrativos em que for parte ou interessada, em todos os atos e diligências.", true);

Q(P, "q4-lbi-25", D("art. 9º, § 1º"),
  "Os direitos de atendimento prioritário da pessoa com deficiência são extensivos ao seu acompanhante ou atendente pessoal, EXCETO quanto",
  ["à proteção e socorro em quaisquer circunstâncias.", "ao atendimento nas instituições abertas ao público.", "à restituição de imposto de renda e à tramitação processual.", "ao acesso a informações acessíveis.", "à segurança no embarque e desembarque."],
  2, "Não se estendem: incisos VI (restituição do IR) e VII (tramitação processual). (TJ-SP 2023 e 2024.)",
  "§ 1o Os direitos previstos neste artigo são extensivos ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal, exceto quanto ao disposto nos incisos VI e VII deste artigo.", true);

Q(P, "q4-lbi-26", D("art. 9º, § 2º"),
  "Nos serviços de emergência públicos e privados, a prioridade conferida pela LBI",
  ["é absoluta, prevalecendo sobre qualquer outro paciente.", "é condicionada aos protocolos de atendimento médico.", "não se aplica.", "depende de ordem judicial.", "aplica-se só ao SUS."],
  1, "Na emergência, prioridade CONDICIONADA aos protocolos médicos.",
  "§ 2o Nos serviços de emergência públicos e privados, a prioridade conferida por esta Lei é condicionada aos protocolos de atendimento médico.", true);

Q(P, "q4-lbi-27", D("art. 10, parágrafo único"),
  "Em situações de risco, emergência ou estado de calamidade pública, a pessoa com deficiência",
  ["perde temporariamente a prioridade.", "será considerada vulnerável, devendo o poder público adotar medidas para sua proteção e segurança.", "deve ser institucionalizada.", "fica sob tutela do Estado.", "tem os direitos suspensos."],
  1, "Será considerada VULNERÁVEL e o poder público deve protegê-la.",
  "Parágrafo único. Em situações de risco, emergência ou estado de calamidade pública, a pessoa com deficiência será considerada vulnerável, devendo o poder público adotar medidas para sua proteção e segurança.");

Q(P, "q4-lbi-28", D("art. 11"),
  "A pessoa com deficiência pode ser obrigada a se submeter a intervenção clínica, tratamento ou institucionalização forçada?",
  ["Sim, se a família autorizar.", "Não; e, em situação de curatela, seu consentimento poderá ser suprido na forma da lei.", "Sim, sempre que houver laudo médico.", "Sim, por decisão administrativa.", "Não, nem mesmo se estiver sob curatela, sendo vedado suprir o consentimento."],
  1, "Ninguém é obrigado; mas o consentimento do CURATELADO pode ser SUPRIDO na forma da lei. (TJ-SP 2017 e 2024.)",
  "Art. 11. A pessoa com deficiência não poderá ser obrigada a se submeter a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada. Parágrafo único. O consentimento da pessoa com deficiência em situação de curatela poderá ser suprido, na forma da lei.", true);

Q(P, "q4-lbi-29", D("art. 12"),
  "Para realizar tratamento, procedimento, hospitalização e pesquisa científica em pessoa com deficiência, é indispensável o consentimento",
  ["do curador apenas.", "prévio, livre e esclarecido da pessoa com deficiência.", "do Ministério Público.", "do médico responsável.", "verbal da família."],
  1, "Consentimento PRÉVIO, LIVRE e ESCLARECIDO. Curatelado participa no maior grau possível. (TJ-SP 2024.)",
  "Art. 12. O consentimento prévio, livre e esclarecido da pessoa com deficiência é indispensável para a realização de tratamento, procedimento, hospitalização e pesquisa científica. § 1o Em caso de pessoa com deficiência em situação de curatela, deve ser assegurada sua participação, no maior grau possível, para a obtenção de consentimento.", true);

Q(P, "q4-lbi-30", D("art. 12, § 2º"),
  "A pesquisa científica envolvendo pessoa com deficiência sob tutela ou curatela",
  ["é proibida em qualquer hipótese.", "é livre, se autorizada pelo curador.", "deve ser excepcional, apenas com indícios de benefício direto à saúde dela ou de outras pessoas com deficiência e sem outra opção de eficácia comparável.", "depende só de aprovação do comitê de ética.", "é permitida se remunerada."],
  2, "Caráter EXCEPCIONAL + benefício direto + ausência de alternativa com não tutelados/curatelados. (TJ-SP 2017 e 2024.)",
  "§ 2o A pesquisa científica envolvendo pessoa com deficiência em situação de tutela ou de curatela deve ser realizada, em caráter excepcional, apenas quando houver indícios de benefício direto para sua saúde ou para a saúde de outras pessoas com deficiência e desde que não haja outra opção de pesquisa de eficácia comparável com participantes não tutelados ou curatelados.", true);

Q(P, "q4-lbi-31", D("art. 13"),
  "A pessoa com deficiência somente será atendida sem seu consentimento prévio, livre e esclarecido em casos de",
  ["determinação da família.", "risco de morte e de emergência em saúde, resguardado seu superior interesse.", "pedido do curador.", "pesquisa científica.", "internação programada."],
  1, "Só em RISCO DE MORTE e EMERGÊNCIA EM SAÚDE. (TJ-SP 2017.)",
  "Art. 13. A pessoa com deficiência somente será atendida sem seu consentimento prévio, livre e esclarecido em casos de risco de morte e de emergência em saúde, resguardado seu superior interesse e adotadas as salvaguardas legais cabíveis.", true);

Q(P, "q4-lbi-32", D("art. 34"),
  "A pessoa com deficiência tem direito ao trabalho",
  ["indicado pelo órgão de assistência social.", "de sua livre escolha e aceitação, em ambiente acessível e inclusivo, em igualdade de oportunidades.", "apenas em oficinas protegidas.", "somente no serviço público.", "desde que tenha aptidão plena."],
  1, "Livre ESCOLHA e ACEITAÇÃO, ambiente ACESSÍVEL e INCLUSIVO. (TJ-SP 2024.)",
  "Art. 34. A pessoa com deficiência tem direito ao trabalho de sua livre escolha e aceitação, em ambiente acessível e inclusivo, em igualdade de oportunidades com as demais pessoas.", true);

Q(P, "q4-lbi-33", D("art. 34, § 1º"),
  "Estão obrigadas a garantir ambientes de trabalho acessíveis e inclusivos",
  ["apenas as empresas com mais de 100 empregados.", "as pessoas jurídicas de direito público, privado ou de qualquer natureza.", "somente os órgãos públicos.", "apenas as empresas que contratem pessoas com deficiência.", "as entidades sem fins lucrativos."],
  1, "TODAS as pessoas jurídicas, de direito público, privado ou de qualquer natureza. (TJ-SP 2023.)",
  "§ 1o As pessoas jurídicas de direito público, privado ou de qualquer natureza são obrigadas a garantir ambientes de trabalho acessíveis e inclusivos.", true);

Q(P, "q4-lbi-34", D("art. 34, § 2º"),
  "A pessoa com deficiência tem direito a condições justas e favoráveis de trabalho, incluindo",
  ["remuneração superior à dos demais.", "igual remuneração por trabalho de igual valor.", "jornada reduzida obrigatória.", "estabilidade absoluta.", "dispensa de metas."],
  1, "IGUAL remuneração por trabalho de IGUAL valor. (TJ-SP 2021.)",
  "§ 2o A pessoa com deficiência tem direito, em igualdade de oportunidades com as demais pessoas, a condições justas e favoráveis de trabalho, incluindo igual remuneração por trabalho de igual valor.", true);

Q(P, "q4-lbi-35", D("art. 34, § 3º"),
  "Um edital de concurso exige que o candidato com deficiência comprove \"aptidão plena\" para o cargo. À luz da LBI, essa exigência é",
  ["válida, por se tratar de concurso público.", "vedada, pois é proibida a exigência de aptidão plena e qualquer discriminação, inclusive no recrutamento e seleção.", "válida se prevista em lei estadual.", "válida apenas para cargos de nível superior.", "obrigatória no exame admissional."],
  1, "O § 3º veda restrição, discriminação em todas as etapas e EXIGÊNCIA DE APTIDÃO PLENA. (TJ-SP 2021 e 2024.)",
  "§ 3o É vedada restrição ao trabalho da pessoa com deficiência e qualquer discriminação em razão de sua condição, inclusive nas etapas de recrutamento, seleção, contratação, admissão, exames admissional e periódico, permanência no emprego, ascensão profissional e reabilitação profissional, bem como exigência de aptidão plena.", true);

Q(P, "q4-lbi-36", D("art. 34, § 4º"),
  "A pessoa com deficiência tem direito à participação e ao acesso a cursos, treinamentos, planos de carreira, promoções e bonificações oferecidos pelo empregador",
  ["apenas após 2 anos de empresa.", "em igualdade de oportunidades com os demais empregados.", "com prioridade absoluta sobre os demais.", "somente se houver vaga reservada.", "apenas no setor público."],
  1, "Em IGUALDADE de oportunidades. (TJ-SP 2021 e 2024.)",
  "§ 4o A pessoa com deficiência tem direito à participação e ao acesso a cursos, treinamentos, educação continuada, planos de carreira, promoções, bonificações e incentivos profissionais oferecidos pelo empregador, em igualdade de oportunidades com os demais empregados.", true);

Q(P, "q4-lbi-37", D("art. 35, parágrafo único"),
  "Os programas de estímulo ao empreendedorismo e ao trabalho autônomo, incluídos o cooperativismo e o associativismo, devem prever",
  ["exclusão da pessoa com deficiência, para sua proteção.", "a participação da pessoa com deficiência e a disponibilização de linhas de crédito, quando necessárias.", "subsídio integral do Estado.", "isenção total de tributos.", "autorização do curador."],
  1, "Participação + LINHAS DE CRÉDITO, quando necessárias. (TJ-SP 2021.)",
  "Parágrafo único. Os programas de estímulo ao empreendedorismo e ao trabalho autônomo, incluídos o cooperativismo e o associativismo, devem prever a participação da pessoa com deficiência e a disponibilização de linhas de crédito, quando necessárias.", true);

Q(P, "q4-lbi-38", D("art. 36, § 2º"),
  "O processo destinado a propiciar à pessoa com deficiência aquisição de conhecimentos, habilidades e aptidões para exercício de profissão, permitindo ingresso no campo de trabalho, é a",
  ["reabilitação profissional.", "habilitação profissional.", "colocação competitiva.", "adaptação razoável.", "readaptação funcional."],
  1, "HABILITAÇÃO = adquirir capacidades para INGRESSAR. Reabilitação = restaurar capacidade.",
  "§ 2o A habilitação profissional corresponde ao processo destinado a propiciar à pessoa com deficiência aquisição de conhecimentos, habilidades e aptidões para exercício de profissão ou de ocupação, permitindo nível suficiente de desenvolvimento profissional para ingresso no campo de trabalho.");

Q(P, "q4-lbi-39", D("art. 36, § 4º"),
  "Os serviços de habilitação profissional, reabilitação profissional e educação profissional deverão ser oferecidos",
  ["em instituições segregadas.", "em ambientes acessíveis e inclusivos.", "somente pelo INSS.", "apenas a distância.", "exclusivamente por ONGs."],
  1, "AMBIENTES ACESSÍVEIS E INCLUSIVOS. (TJ-SP 2024.)",
  "§ 4o Os serviços de habilitação profissional, de reabilitação profissional e de educação profissional deverão ser oferecidos em ambientes acessíveis e inclusivos.", true);

Q(P, "q4-lbi-40", D("art. 36, § 6º"),
  "A habilitação profissional realizada em empresa, por meio de prévia formalização do contrato de emprego da pessoa com deficiência,",
  ["não conta para a reserva de vagas.", "será considerada para o cumprimento da reserva de vagas, desde que por tempo determinado e concomitante com a inclusão profissional.", "dispensa o registro em carteira.", "é vedada pela LBI.", "conta em dobro para a reserva de vagas."],
  1, "Conta para a cota, se por tempo DETERMINADO e CONCOMITANTE com a inclusão.",
  "§ 6o A habilitação profissional pode ocorrer em empresas por meio de prévia formalização do contrato de emprego da pessoa com deficiência, que será considerada para o cumprimento da reserva de vagas prevista em lei, desde que por tempo determinado e concomitante com a inclusão profissional na empresa (...).");

Q(P, "q4-lbi-41", D("art. 37, parágrafo único"),
  "A colocação competitiva da pessoa com deficiência pode ocorrer por meio de trabalho com apoio, observada, entre outras, a diretriz de",
  ["prioridade no atendimento à pessoa com deficiência com maior dificuldade de inserção no trabalho.", "prioridade para quem tem deficiência mais leve.", "vedação de participação de organizações da sociedade civil.", "dispensa de avaliações periódicas.", "salário inferior durante o apoio."],
  0, "Diretrizes: prioridade a quem tem MAIOR dificuldade de inserção, suportes individualizados, perfil vocacional, apoio a empregadores, avaliações periódicas, articulação intersetorial e participação da sociedade civil. (TJ-SP 2023.)",
  "Parágrafo único. A colocação competitiva da pessoa com deficiência pode ocorrer por meio de trabalho com apoio, observadas as seguintes diretrizes: I - prioridade no atendimento à pessoa com deficiência com maior dificuldade de inserção no campo de trabalho; (...) V - realização de avaliações periódicas; (...) VII - possibilidade de participação de organizações da sociedade civil.", true);

Q(P, "q4-lbi-42", D("art. 38"),
  "A entidade contratada para realizar processo seletivo público ou privado para cargo, função ou emprego",
  ["fica dispensada de observar normas de acessibilidade.", "está obrigada à observância da LBI e de outras normas de acessibilidade vigentes.", "só observa a LBI se houver vagas reservadas.", "pode excluir candidatos com deficiência sensorial.", "responde apenas ao edital."],
  1, "Obrigação expressa da banca organizadora.",
  "Art. 38. A entidade contratada para a realização de processo seletivo público ou privado para cargo, função ou emprego está obrigada à observância do disposto nesta Lei e em outras normas de acessibilidade vigentes.");

Q(P, "q4-lbi-43", D("art. 3º, I"),
  "Segundo a LBI, acessibilidade é a possibilidade e condição de alcance para utilização, com segurança e autonomia, de espaços, edificações, transportes, informação e comunicação",
  ["apenas na zona urbana.", "tanto na zona urbana como na rural, por pessoa com deficiência ou com mobilidade reduzida.", "somente em prédios públicos.", "exclusivamente por pessoa com deficiência física.", "apenas em locais privados de uso coletivo."],
  1, "Zona URBANA e RURAL; pessoa com deficiência OU com mobilidade reduzida.",
  "I - acessibilidade: possibilidade e condição de alcance para utilização, com segurança e autonomia, de espaços, mobiliários, equipamentos urbanos, edificações, transportes, informação e comunicação (...) tanto na zona urbana como na rural, por pessoa com deficiência ou com mobilidade reduzida;");

Q(P, "q4-lbi-44", D("art. 9º, I a V"),
  "Entre as finalidades do atendimento prioritário à pessoa com deficiência NÃO está:",
  ["proteção e socorro em quaisquer circunstâncias.", "atendimento em todas as instituições e serviços de atendimento ao público.", "disponibilização de pontos de parada e terminais acessíveis de transporte coletivo.", "acesso a informações e recursos de comunicação acessíveis.", "isenção de tarifa em todo transporte interestadual."],
  4, "Isenção de tarifa não está no art. 9º. As demais são os incisos I, II, IV e V.",
  "Art. 9o (...) I - proteção e socorro em quaisquer circunstâncias; II - atendimento em todas as instituições e serviços de atendimento ao público; III - disponibilização de recursos (...); IV - disponibilização de pontos de parada, estações e terminais acessíveis de transporte coletivo (...); V - acesso a informações e disponibilização de recursos de comunicação acessíveis;", true);

Q(P, "q4-lbi-45", D("art. 8º"),
  "É dever de quem assegurar à pessoa com deficiência, com prioridade, a efetivação dos direitos à vida, saúde, educação, trabalho, entre outros?",
  ["Somente do Estado.", "Do Estado, da sociedade e da família.", "Apenas da família.", "Do Ministério Público.", "Das organizações não governamentais."],
  1, "Tríplice responsabilidade: ESTADO, SOCIEDADE e FAMÍLIA.",
  "Art. 8o É dever do Estado, da sociedade e da família assegurar à pessoa com deficiência, com prioridade, a efetivação dos direitos referentes à vida, à saúde, (...) ao trabalho (...).");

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
