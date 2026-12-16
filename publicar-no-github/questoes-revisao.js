// =============================================================
// REVISÃO DAS ALTERNATIVAS
// Em muitas questões a alternativa certa era a mais longa, o que
// entregava a resposta. Aqui as alternativas dessas questões são
// reescritas no padrão VUNESP: todas com tamanho parecido, e cada
// erradas trocando só um detalhe (prazo, quórum, verbo, exceção).
// Formato: R(id, [certa, errada1, errada2, errada3, errada4]).
// A certa continua na mesma posição em que já estava.
// Carregar DEPOIS de todos os questoes-dados*.js.
// =============================================================
(function () {
if (typeof QUESTOES === "undefined") return;
const porId = {};
QUESTOES.forEach(q => { porId[q.id] = q; });
window.REVISAO_ALT = window.REVISAO_ALT || {};
const R = (id, alts) => { window.REVISAO_ALT[id] = alts; };

// ---------------- LOTE 1 ----------------
R("q-pen1", ["comete peculato culposo, e a reparação do dano antes da sentença irrecorrível extingue a punibilidade.",
  "comete peculato culposo, e a reparação do dano antes da sentença irrecorrível reduz a pena de metade.",
  "comete peculato doloso, pois concorreu para a subtração, e a reparação do dano extingue a punibilidade.",
  "comete peculato culposo, e a reparação do dano após a sentença irrecorrível extingue a punibilidade.",
  "não comete crime, pois o peculato só é punido na forma dolosa, cabendo apenas sanção disciplinar."]);
R("q-pen3", ["exerce cargo, emprego ou função pública, ainda que transitoriamente ou sem remuneração.",
  "exerce cargo, emprego ou função pública, desde que de forma permanente e com remuneração.",
  "exerce cargo ou emprego público, excluídos os que exercem apenas função pública transitória.",
  "exerce cargo, emprego ou função pública, desde que aprovado em concurso e já empossado.",
  "exerce função pública remunerada, excluídos os que a exercem de forma gratuita ou honorífica."]);
R("q-pen5", ["antes da sentença no processo em que ocorreu o ilícito.",
  "até o trânsito em julgado da sentença no processo em que ocorreu o ilícito.",
  "antes do recebimento da denúncia pelo falso testemunho.",
  "antes da sentença, desde que haja concordância do Ministério Público.",
  "a qualquer tempo, desde que antes da condenação pelo falso testemunho."]);
R("q-pen6", ["Resistência: opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente.",
  "Desobediência: opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente.",
  "Desacato: desobedecer a ordem legal de funcionário público, ainda que sem violência ou ameaça.",
  "Resistência: desobedecer a ordem legal de funcionário público, sem empregar violência ou ameaça.",
  "Desacato: opor-se à execução de ato legal, mediante violência ou ameaça a quem o executa."]);
R("q-ppe5", ["as contravenções penais e os crimes com pena máxima não superior a 2 anos, cumulada ou não com multa.",
  "as contravenções penais e os crimes com pena mínima não superior a 2 anos, cumulada ou não com multa.",
  "as contravenções penais e os crimes com pena máxima não superior a 4 anos, cumulada ou não com multa.",
  "apenas os crimes com pena máxima não superior a 2 anos, excluídas as contravenções penais.",
  "as contravenções penais e os crimes com pena máxima não superior a 2 anos, desde que sem multa."]);
R("q-pci4", ["em que ele próprio, seu cônjuge ou parente até o terceiro grau seja parte.",
  "em que for amigo íntimo ou inimigo de qualquer das partes ou de seus advogados.",
  "em que ele próprio, seu cônjuge ou parente até o quarto grau seja parte.",
  "em que alguma das partes for sua credora ou devedora, ou de seu cônjuge.",
  "em que tiver aconselhado alguma das partes acerca do objeto da causa."]);
R("q-pci5", ["independem de despacho, devendo ser praticados de ofício pelo servidor e revistos pelo juiz quando necessário.",
  "dependem de despacho do juiz, devendo ser praticados pelo servidor somente após a determinação expressa.",
  "independem de despacho, mas só podem ser praticados pelo escrivão ou chefe, vedada a delegação ao servidor.",
  "independem de despacho e são praticados pelo servidor, não podendo ser revistos pelo juiz em nenhuma hipótese.",
  "têm natureza de decisão interlocutória e, por isso, desafiam recurso de agravo de instrumento pelas partes."]);
R("q-con1", ["em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.",
  "em caso de flagrante delito ou desastre, ou para prestar socorro, ou, a qualquer hora, por determinação judicial.",
  "em caso de flagrante delito ou desastre, ou, durante o dia, por determinação judicial ou da autoridade policial.",
  "somente durante o dia, em caso de flagrante delito, desastre, socorro ou determinação judicial.",
  "em caso de desastre ou para prestar socorro, ou, durante o dia, por determinação judicial, excluído o flagrante."]);
R("q-con3", ["Ministro do Supremo Tribunal Federal e oficial das Forças Armadas.",
  "Ministro do Superior Tribunal de Justiça e Ministro de Estado da Justiça.",
  "Senador da República e Ministro do Tribunal Superior do Trabalho.",
  "Deputado Federal e Ministro do Superior Tribunal de Justiça.",
  "Governador de Estado e oficial da Polícia Militar do Estado."]);
R("q-con5", ["é de até 2 anos, prorrogável uma vez, por igual período.",
  "é de até 2 anos, prorrogável uma vez, por até 1 ano.",
  "é de até 4 anos, prorrogável uma vez, por igual período.",
  "é de 2 anos, prorrogável sucessivas vezes, por igual período.",
  "é de até 2 anos, improrrogável, salvo previsão no edital."]);
R("q-con6", ["3 anos de efetivo exercício, sendo obrigatória a avaliação especial de desempenho por comissão.",
  "3 anos de efetivo exercício, sendo facultativa a avaliação especial de desempenho por comissão.",
  "2 anos de efetivo exercício, sendo obrigatória a avaliação especial de desempenho por comissão.",
  "3 anos da data da posse, sendo obrigatória a avaliação especial de desempenho pela chefia imediata.",
  "5 anos de efetivo exercício, sendo obrigatória a avaliação especial de desempenho por comissão."]);
R("q-con8", ["um cargo de professor com outro técnico ou científico.",
  "dois cargos técnicos ou científicos, de qualquer natureza.",
  "um cargo técnico com outro administrativo de nível médio.",
  "três cargos de professor, se houver compatibilidade.",
  "um cargo de juiz com outro técnico ou científico."]);
R("q-adm2", ["8 anos, contados a partir da ocorrência do fato.",
  "8 anos, contados a partir do conhecimento do fato.",
  "5 anos, contados a partir do término do mandato.",
  "10 anos, contados a partir da ocorrência do fato.",
  "5 anos, contados a partir da ocorrência do fato."]);
R("q-adm3", ["multa civil de até 24 vezes o valor da remuneração e proibição de contratar com o poder público por até 4 anos.",
  "multa civil de até 24 vezes o valor da remuneração e suspensão dos direitos políticos por até 4 anos.",
  "multa civil de até 12 vezes o valor da remuneração e proibição de contratar com o poder público por até 4 anos.",
  "perda da função pública, multa civil de até 24 vezes a remuneração e proibição de contratar por até 12 anos.",
  "multa civil equivalente ao dano e proibição de contratar com o poder público por até 14 anos."]);
R("q-adm4", ["de declaração de imposto de renda e proventos de qualquer natureza.",
  "de certidão negativa de débitos com a Fazenda Pública estadual.",
  "de declaração de bens registrada no Tribunal de Contas do Estado.",
  "de atestado de antecedentes criminais expedido pela Polícia Federal.",
  "de declaração de inexistência de parentes na mesma repartição."]);
R("q-adm5", ["receber, para si ou para outrem, dinheiro ou vantagem econômica, a título de presente, de quem tenha interesse que possa ser amparado por ação do agente.",
  "frustrar, em ofensa à imparcialidade, o caráter concorrencial de concurso público, de chamamento ou de procedimento licitatório, com vistas à obtenção de benefício.",
  "revelar fato ou circunstância de que tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada.",
  "ordenar ou permitir a realização de despesas não autorizadas em lei ou regulamento, causando perda patrimonial efetiva ao erário público.",
  "negar publicidade aos atos oficiais, exceto em razão de sua imprescindibilidade para a segurança da sociedade e do Estado ou de outras hipóteses legais."]);
R("q-adm6", ["após o trânsito em julgado da sentença condenatória.",
  "após a confirmação da sentença por órgão colegiado.",
  "após a publicação da sentença condenatória de primeiro grau.",
  "imediatamente, se houver risco de dano ao erário público.",
  "após o julgamento de eventuais embargos de declaração."]);
R("q-est1", ["A posse deve ocorrer em 30 dias, prorrogáveis por mais 30, e, não ocorrendo, o ato de provimento será tornado sem efeito.",
  "A posse deve ocorrer em 30 dias, prorrogáveis por mais 30, e, não ocorrendo, o funcionário será exonerado de ofício.",
  "A posse deve ocorrer em 15 dias, prorrogáveis por mais 15, e, não ocorrendo, o ato de provimento será tornado sem efeito.",
  "A posse deve ocorrer em 30 dias, improrrogáveis, e, não ocorrendo, o ato de provimento será tornado sem efeito.",
  "A posse deve ocorrer em 60 dias, prorrogáveis por mais 30, e, não ocorrendo, o candidato perde a classificação."]);
R("q-est4", ["por mais de 15 dias consecutivos ou por mais de 20 dias úteis intercalados, durante um ano.",
  "por mais de 30 dias consecutivos ou por mais de 45 dias úteis intercalados, durante um ano.",
  "por mais de 15 dias consecutivos ou por mais de 30 dias úteis intercalados, durante dois anos.",
  "por mais de 10 dias consecutivos ou por mais de 20 dias úteis intercalados, durante um ano.",
  "por mais de 20 dias consecutivos ou por mais de 15 dias úteis intercalados, durante um ano."]);
R("q-est6", ["por uma única vez, no prazo de 30 dias, sem efeito suspensivo.",
  "por uma única vez, no prazo de 30 dias, com efeito suspensivo.",
  "por uma única vez, no prazo de 15 dias, sem efeito suspensivo.",
  "por até duas vezes, no prazo de 30 dias, sem efeito suspensivo.",
  "por uma única vez, no prazo de 10 dias, com efeito suspensivo."]);
R("q-est8", ["em dias corridos, não se computando o dia inicial e prorrogando-se o vencimento que cair em dia sem expediente para o primeiro dia útil.",
  "em dias úteis, não se computando o dia inicial e prorrogando-se o vencimento que cair em dia sem expediente para o primeiro dia útil.",
  "em dias corridos, computando-se o dia inicial e prorrogando-se o vencimento que cair em dia sem expediente para o primeiro dia útil.",
  "em dias corridos, não se computando o dia inicial e antecipando-se o vencimento que cair em dia sem expediente para o último dia útil.",
  "em dias úteis, computando-se o dia inicial e mantendo-se o vencimento ainda que caia em dia sem expediente na repartição."]);
R("q-r850c", ["esteja no primeiro ano do estágio probatório.",
  "esteja nos dois primeiros anos do estágio probatório.",
  "tenha sido removido para outra unidade no último ano.",
  "tenha filhos menores de 12 anos sob sua guarda direta.",
  "resida em comarca diversa daquela de sua lotação."]);
R("q-r850d", ["o intervalo para almoço é de 30 minutos, com tolerância de até 15 minutos, entre 12h e 14h, e a superação da meta não gera horas extras nem banco de horas.",
  "o intervalo para almoço é de 1 hora, com tolerância de até 15 minutos, entre 12h e 14h, e a superação da meta não gera horas extras nem banco de horas.",
  "o intervalo para almoço é de 30 minutos, com tolerância de até 15 minutos, entre 12h e 14h, e a superação da meta gera banco de horas, mas não horas extras.",
  "o intervalo para almoço é de 30 minutos, sem tolerância, em qualquer horário escolhido pelo servidor, e a superação da meta não gera banco de horas.",
  "o intervalo para almoço é de 30 minutos, com tolerância de até 30 minutos, entre 11h e 15h, e a superação da meta gera horas extras remuneradas."]);
R("q-r963a", ["membros do Ministério Público e defensores públicos.",
  "magistrados e servidores lotados nas unidades judiciais.",
  "estagiários e voluntários das unidades do Tribunal.",
  "servidores cedidos ao Tribunal por outros órgãos.",
  "auxiliares da justiça e servidores comissionados."]);
R("q-r963b", ["for superior a 60 minutos, ininterruptos ou não, entre 12h e 23h, ou ocorrer por qualquer período entre 23h01 e 0h.",
  "for superior a 60 minutos ininterruptos, entre 6h e 23h, ou ocorrer por período superior a 30 minutos entre 23h01 e 0h.",
  "for superior a 30 minutos, ininterruptos ou não, entre 12h e 23h, ou ocorrer por qualquer período entre 23h01 e 0h.",
  "for superior a 60 minutos, ininterruptos ou não, em qualquer horário, inclusive quando decorrer de falha do equipamento do usuário.",
  "for superior a 120 minutos, ininterruptos ou não, entre 12h e 23h, ou ocorrer por qualquer período entre 0h01 e 6h."]);
R("q-r963c", ["equivalem à certificação do ato e não são objeto de certificação manual, salvo interrupção na geração automática.",
  "equivalem à certificação do ato, mas devem ser confirmados por certidão manual do cartório em até 24 horas.",
  "não equivalem à certificação do ato e, por isso, devem ser certificados manualmente pelo escrivão judicial.",
  "equivalem à certificação do ato e não admitem certificação manual em nenhuma hipótese, nem mesmo em caso de falha.",
  "equivalem à certificação do ato somente depois de homologados pelo juiz responsável pela unidade judicial."]);

R("q-r963d", ["interposto no sistema de primeiro grau, por link apropriado, juntando-se apenas a petição com as razões, dispensadas as peças do processo de origem.",
  "interposto no sistema de segundo grau, por link apropriado, juntando-se a petição com as razões e as peças obrigatórias do processo de origem.",
  "interposto no sistema de primeiro grau, por link apropriado, juntando-se a petição com as razões e cópia integral do processo de origem.",
  "protocolado no sistema legado do Tribunal, por petição avulsa, juntando-se apenas as razões, dispensadas as peças do processo de origem.",
  "interposto diretamente no gabinete do relator, por meio eletrônico, juntando-se a petição e as peças facultativas do processo de origem."]);
R("q-lc5", ["ao Comitê de Recursos Humanos, no prazo máximo de 30 dias corridos.",
  "ao Comitê de Recursos Humanos, no prazo máximo de 30 dias úteis.",
  "ao Presidente do Tribunal, no prazo máximo de 30 dias corridos.",
  "ao Comitê de Recursos Humanos, no prazo máximo de 15 dias corridos.",
  "à Secretaria de Gestão de Pessoas, no prazo máximo de 10 dias úteis."]);
R("q-ri1", ["eleger o Presidente, o Vice-Presidente e o Corregedor Geral da Justiça.",
  "julgar as ações diretas de inconstitucionalidade de lei estadual ou municipal.",
  "eleger o Presidente e o Vice-Presidente, cabendo ao Órgão Especial eleger o Corregedor.",
  "aprovar as súmulas da jurisprudência predominante do Tribunal de Justiça.",
  "eleger os membros do Conselho Superior da Magistratura e editar provimentos."]);
R("q-ri2", ["25 desembargadores e se instala com a presença de, no mínimo, 13.",
  "25 desembargadores e se instala com a presença de, no mínimo, 17.",
  "21 desembargadores e se instala com a presença de, no mínimo, 11.",
  "25 desembargadores e se instala com a presença de, no mínimo, 2/3.",
  "30 desembargadores e se instala com a presença de, no mínimo, 16."]);
R("q-ri3", ["pelo Vice-Presidente e, na falta, pelo Decano.",
  "pelo Corregedor Geral e, na falta, pelo Decano.",
  "pelo Vice-Presidente e, na falta, pelo Corregedor.",
  "pelo Decano e, na falta, pelo Vice-Presidente.",
  "pelo Vice-Presidente e, na falta, pelo mais moderno."]);
R("q-ri5", ["do voto de 2/3 dos integrantes do Órgão Especial e de aprovação exclusiva pelo Órgão Especial.",
  "do voto da maioria absoluta do Órgão Especial e de aprovação exclusiva pelo Órgão Especial.",
  "do voto de 2/3 dos integrantes do Tribunal Pleno e de aprovação pelas Turmas Especiais.",
  "do voto de 2/3 dos integrantes do Órgão Especial e de aprovação pela Seção competente.",
  "do voto da maioria simples do Tribunal Pleno e de aprovação exclusiva pelo Órgão Especial."]);
R("q-ri6", ["ficam suspensos os prazos e não se realizam audiências nem sessões de julgamento.",
  "ficam suspensos os prazos, mas se realizam normalmente as sessões de julgamento.",
  "os prazos correm normalmente, mas não se realizam audiências nem sessões de julgamento.",
  "ficam suspensos os prazos e não se realizam audiências, salvo nas Câmaras Criminais.",
  "ficam interrompidos os prazos, que recomeçam do início após o dia 20 de janeiro."]);
R("q-lbi1", ["de longo prazo de natureza física, mental, intelectual ou sensorial, que, em interação com barreiras, pode obstruir sua participação plena na sociedade.",
  "de curto ou longo prazo de natureza física, mental ou sensorial, que, independentemente de barreiras, impede sua participação plena na sociedade.",
  "permanente de natureza física, intelectual ou sensorial, atestado por perícia médica oficial, que impede o exercício de atividade laborativa.",
  "de longo prazo de natureza física, mental, intelectual ou sensorial, desde que comprovado por laudo médico emitido pelo sistema público de saúde.",
  "de qualquer duração de natureza física ou mental, excluída a sensorial, que, em interação com barreiras, pode obstruir sua participação social."]);
R("q-lbi2", ["à restituição de imposto de renda e à tramitação processual prioritária.",
  "à proteção e ao socorro em quaisquer circunstâncias e ao atendimento prioritário.",
  "ao atendimento em todas as instituições e serviços de atendimento ao público.",
  "à restituição de imposto de renda e ao acesso a informações e comunicações acessíveis.",
  "à tramitação processual prioritária e à disponibilização de pontos de parada."]);
R("q-lbi3", ["casar-se, exercer direitos sexuais e reprodutivos e adotar, como adotante ou adotando.",
  "casar-se, exercer direitos sexuais e reprodutivos, mas adotar somente como adotando.",
  "casar-se e constituir união estável, desde que com assistência do curador nomeado.",
  "exercer direitos sexuais e reprodutivos, mas casar-se somente com autorização judicial.",
  "adotar como adotante ou adotando, mas decidir sobre o número de filhos mediante curatela."]);
R("q-lbi4", ["é de uso opcional, e sua ausência não prejudica o exercício de direitos.",
  "é de uso obrigatório para quem pretende exercer o atendimento prioritário.",
  "é de uso opcional, mas sua ausência impede o exercício do atendimento prioritário.",
  "é de uso opcional e dispensa a apresentação de qualquer documento comprobatório.",
  "é de uso obrigatório e substitui o laudo médico para fins de atendimento prioritário."]);
R("q-lbi5", ["é vedada restrição ao trabalho e qualquer discriminação, inclusive nas etapas de recrutamento e nos exames admissional e periódico, bem como a exigência de aptidão plena.",
  "é vedada qualquer discriminação nas etapas de recrutamento, mas admite-se a exigência de aptidão plena no exame admissional, para segurança do próprio trabalhador.",
  "é vedada restrição ao trabalho nas etapas de recrutamento, mas a remuneração pode ser inferior à dos demais trabalhadores durante o período de adaptação ao cargo.",
  "é vedada qualquer discriminação, mas a contratação deve ocorrer preferencialmente em ambiente separado, adaptado exclusivamente às pessoas com deficiência.",
  "é vedada restrição ao trabalho, salvo nos exames admissional e periódico, nos quais o empregador pode exigir aptidão plena conforme a função a ser exercida."]);
R("q-nsc1", ["60 dias, no caso de correição ordinária, e 15 dias, no caso de correição extraordinária ou visita correcional.",
  "15 dias, no caso de correição ordinária, e 60 dias, no caso de correição extraordinária ou visita correcional.",
  "30 dias, no caso de correição ordinária, e 15 dias, no caso de correição extraordinária ou visita correcional.",
  "60 dias, no caso de correição ordinária ou extraordinária, e 5 dias, no caso de visita correcional.",
  "90 dias, no caso de correição ordinária, e 30 dias, no caso de correição extraordinária ou visita correcional."]);
R("q-nsc3", ["1 dia, e os atos processuais executados em 5 dias.",
  "2 dias, e os atos processuais executados em 5 dias.",
  "1 dia, e os atos processuais executados em 10 dias.",
  "5 dias, e os atos processuais executados em 1 dia.",
  "24 horas, e os atos processuais executados em 48 horas."]);
R("q-nsc4", ["5 dias, e a certidão de processo em segredo de justiça depende de despacho do juiz, salvo se requerida por parte ou procurador habilitado.",
  "5 dias, e a certidão de processo em segredo de justiça independe de despacho do juiz, desde que requerida por qualquer advogado inscrito na OAB.",
  "10 dias, e a certidão de processo em segredo de justiça depende de despacho do juiz, salvo se requerida por parte ou procurador habilitado.",
  "3 dias, e a certidão de processo em segredo de justiça depende de despacho do juiz, inclusive se requerida pela própria parte do processo.",
  "5 dias úteis, e a certidão de processo em segredo de justiça depende sempre de despacho do juiz e de manifestação do Ministério Público."]);
R("q-nsc6", ["a utilização de chancela ou de qualquer recurso que reproduza mecanicamente a assinatura do juiz.",
  "a expressão dos números em algarismos e por extenso, devendo constar apenas a forma por extenso.",
  "a inutilização dos espaços em branco por meio de traços horizontais ou da expressão “em branco”.",
  "a utilização de tinta azul ou preta, indelével, devendo ser usada apenas a impressão eletrônica.",
  "a assinatura do servidor responsável ao final de cada ato, devendo assinar apenas o escrivão."]);
R("q-nsc7", ["é vedado ao servidor prestá-las por telefone aos advogados, ao Ministério Público, às partes e ao público em geral.",
  "é permitido ao servidor prestá-las por telefone somente aos advogados constituídos e ao Ministério Público.",
  "é vedado ao servidor prestá-las por telefone às partes e ao público em geral, salvo aos advogados constituídos.",
  "é permitido ao servidor prestá-las por telefone a qualquer interessado, desde que o processo não tramite em segredo.",
  "é vedado ao servidor prestá-las por telefone, salvo com autorização do escrivão e registro em livro próprio."]);
R("q-nsc8", ["10 dias corridos contados do envio, sob pena de considerar-se a intimação automaticamente realizada ao término desse prazo.",
  "10 dias úteis contados do envio, sob pena de considerar-se a intimação automaticamente realizada ao término desse prazo.",
  "5 dias corridos contados do envio, sob pena de considerar-se a intimação automaticamente realizada ao término desse prazo.",
  "10 dias corridos contados do envio, sob pena de nova intimação por oficial de justiça ao término desse prazo.",
  "15 dias corridos contados do envio, sob pena de considerar-se a intimação realizada na data do próprio envio."]);
R("q-por5", ["no entanto.", "portanto.", "porquanto.", "conquanto.", "por isso."]);
R("q-por12", ["a contradição entre o que a lei garante e o que ocorre na prática.",
  "a ineficácia da lei, que deveria ser revogada por não ser cumprida.",
  "a constatação de que a prioridade aos idosos é desrespeitada em toda parte.",
  "a defesa de que as filas preferenciais sejam substituídas por senhas.",
  "a relação de causa entre a garantia legal e o desrespeito às filas."]);
R("q-atu1", ["Lula foi reeleito no segundo turno, em 25 de outubro, após ter ficado em segundo lugar no primeiro turno.",
  "Lula foi reeleito no segundo turno, em 25 de outubro, após ter ficado em primeiro lugar no primeiro turno.",
  "Lula foi reeleito no primeiro turno, em 4 de outubro, com pouco mais da metade dos votos válidos.",
  "Flávio Bolsonaro foi eleito no segundo turno, em 25 de outubro, após liderar o primeiro turno.",
  "Lula foi reeleito no segundo turno, em 1º de novembro, após ter ficado em segundo lugar no primeiro turno."]);
R("q-atu2", ["fechando o Estreito de Ormuz à navegação estrangeira, o que elevou o preço internacional do petróleo.",
  "fechando o Canal de Suez à navegação estrangeira, o que elevou o preço internacional do petróleo.",
  "fechando o Estreito de Ormuz à navegação estrangeira, o que reduziu o preço internacional do petróleo.",
  "rompendo relações diplomáticas com a ONU e retirando-se do Tratado de Não Proliferação Nuclear.",
  "assinando um acordo de cessar-fogo mediado pela China, o que reduziu o preço internacional do petróleo."]);
R("q-atu3", ["ocorreu em Antália (Turquia) e terminou sem consenso sobre um documento final.",
  "ocorreu em Belém (Brasil) e terminou sem consenso sobre um documento final.",
  "ocorreu em Antália (Turquia) e aprovou o fim gradual dos combustíveis fósseis.",
  "ocorreu em Adelaide (Austrália) e terminou sem consenso sobre um documento final.",
  "ocorreu em Antália (Turquia) e aprovou um fundo climático de US$ 1 trilhão."]);
R("q-atu4", ["a captura de Nicolás Maduro em uma operação militar dos Estados Unidos em Caracas.",
  "a renúncia de Nicolás Maduro após eleições supervisionadas pela Organização dos Estados Americanos.",
  "a captura de Nicolás Maduro em uma operação conjunta da Colômbia e do Brasil na fronteira.",
  "a assinatura de um acordo de paz definitivo entre Rússia e Ucrânia mediado pelos Estados Unidos.",
  "a eleição de Delcy Rodríguez para a presidência da Venezuela em eleições diretas e antecipadas."]);
R("q-atu5", ["não havia acordo de paz assinado, e um dos principais impasses era a exigência russa sobre o território do Donbas.",
  "não havia acordo de paz assinado, e um dos principais impasses era a exigência ucraniana de adesão imediata à União Europeia.",
  "foi assinado um acordo de paz definitivo, mediado pela China, que devolveu o território do Donbas à Ucrânia.",
  "foi assinado um cessar-fogo provisório, e um dos principais impasses era a exigência russa sobre a Crimeia e Odessa.",
  "não havia acordo de paz assinado, e as negociações foram suspensas definitivamente após a adesão da Ucrânia à OTAN."]);

// ---------- aplica: a certa fica na posição em que já estava ----------
Object.entries(window.REVISAO_ALT).forEach(([id, alts]) => {
    const q = porId[id];
    if (!q || alts.length !== 5) return;
    const erradas = alts.slice(1);
    q.alt = [];
    for (let i = 0, k = 0; i < 5; i++) q.alt.push(i === q.resp ? alts[0] : erradas[k++]);
});
})();

// =============================================================
// R2(id, [errada1, errada2]): troca as DUAS alternativas erradas mais
// curtas por versões do tamanho da certa, com um detalhe errado.
// Usado nos lotes 2 em diante (arquivos questoes-revisao-*.js).
// =============================================================
window.R2 = function (id, novas) {
    if (typeof QUESTOES === "undefined") return;
    const q = QUESTOES.find(x => x.id === id);
    if (!q || novas.length !== 2) return;
    const curtas = q.alt.map((a, i) => [a.length, i]).filter(([, i]) => i !== q.resp)
        .sort((a, b) => a[0] - b[0]).slice(0, 2).map(([, i]) => i).sort((a, b) => a - b);
    curtas.forEach((i, k) => { q.alt[i] = novas[k]; });
};
