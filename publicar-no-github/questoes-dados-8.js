// =============================================================
// QUESTÕES INÉDITAS – LOTE 8: Direito Penal (CP, arts. 289 a 359)
// Ênfase nos artigos que o PDF marca como já cobrados no TJ-SP.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = true) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Direito Penal";
const A = n => "CP, " + n;

Q(P, "q8-pen-1", A("art. 289"),
  "Falsificar moeda metálica ou papel-moeda de curso legal no país ou no estrangeiro, fabricando-a ou alterando-a, é crime punido com",
  ["detenção de 1 a 3 anos.", "reclusão de 3 a 12 anos e multa.", "reclusão de 2 a 8 anos.", "reclusão de 1 a 5 anos.", "detenção de 6 meses a 2 anos e multa."],
  1, "Moeda falsa: reclusão de 3 a 12 anos e multa.",
  "Art. 289 - Falsificar, fabricando-a ou alterando-a, moeda metálica ou papel-moeda de curso legal no país ou no estrangeiro: Pena - reclusão, de três a doze anos, e multa.", false);

Q(P, "q8-pen-2", A("art. 289, § 2º"),
  "Quem, tendo recebido de boa-fé moeda falsa, a restitui à circulação depois de conhecer a falsidade, responde com",
  ["a mesma pena do falsificador.", "detenção de 6 meses a 2 anos e multa.", "fato atípico.", "reclusão de 1 a 4 anos.", "multa apenas."],
  1, "Forma privilegiada do § 2º.",
  "§ 2º - Quem, tendo recebido de boa-fé, como verdadeira, moeda falsa ou alterada, a restitui à circulação, depois de conhecer a falsidade, é punido com detenção, de seis meses a dois anos, e multa.", false);

Q(P, "q8-pen-3", A("art. 293"),
  "Falsificar selo destinado a controle tributário ou papel de crédito público é crime de",
  ["falsificação de documento público (art. 297).", "falsificação de papéis públicos (art. 293), punido com reclusão de 2 a 8 anos e multa.", "moeda falsa.", "falsidade ideológica.", "estelionato."],
  1, "Art. 293: papéis públicos; reclusão de 2 a 8 anos e multa. (TJ-SP 2007/15/23.)",
  "Art. 293 - Falsificar, fabricando-os ou alterando-os: I - selo destinado a controle tributário, papel selado ou qualquer papel de emissão legal destinado à arrecadação de tributo; II - papel de crédito público que não seja moeda de curso legal; (...) Pena - reclusão, de dois a oito anos, e multa.");

Q(P, "q8-pen-4", A("art. 294"),
  "Fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado à falsificação de papéis públicos configura",
  ["fato atípico, por ser ato preparatório.", "petrechos de falsificação, punido com reclusão de 1 a 3 anos e multa.", "tentativa de falsificação.", "moeda falsa.", "receptação."],
  1, "O legislador transformou o ato preparatório em crime autônomo. (TJ-SP 2021/23/24.)",
  "Art. 294 - Fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado à falsificação de qualquer dos papéis referidos no artigo anterior: Pena - reclusão, de um a três anos, e multa.");

Q(P, "q8-pen-5", A("art. 296"),
  "Falsificar selo público destinado a autenticar atos da União, Estado ou Município é punido com",
  ["reclusão de 2 a 6 anos e multa.", "detenção de 1 a 3 anos.", "reclusão de 3 a 12 anos.", "detenção de 3 meses a 1 ano.", "reclusão de 1 a 5 anos."],
  0, "Art. 296: reclusão de 2 a 6 anos e multa. (TJ-SP 2023/24.)",
  "Art. 296 - Falsificar, fabricando-os ou alterando-os: I - selo público destinado a autenticar atos da União, de Estado ou de Município; II - selo ou sinal atribuído por lei a entidade de direito público, ou a autoridade, ou sinal público de tabelião: Pena - reclusão, de dois a seis anos, e multa.");

Q(P, "q8-pen-6", A("art. 296, § 1º"),
  "Incorre nas mesmas penas da falsificação de selo ou sinal público quem",
  ["apenas guarda selo verdadeiro.", "faz uso indevido do selo ou sinal verdadeiro em prejuízo de outrem ou em proveito próprio ou alheio.", "perde um selo.", "recebe selo de boa-fé.", "cria logotipo de empresa privada."],
  1, "Uso indevido do selo VERDADEIRO também é punido. (TJ-SP 2024.)",
  "§ 1º - Incorre nas mesmas penas: I - quem faz uso do selo ou sinal falsificado; II - quem utiliza indevidamente o selo ou sinal verdadeiro em prejuízo de outrem ou em proveito próprio ou alheio; III - quem altera, falsifica ou faz uso indevido de marcas, logotipos, siglas ou quaisquer outros símbolos utilizados ou identificadores de órgãos ou entidades da Administração Pública.");

Q(P, "q8-pen-7", A("art. 297"),
  "Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro, é punido com",
  ["reclusão de 1 a 5 anos e multa.", "reclusão de 2 a 6 anos e multa.", "detenção de 1 a 3 anos.", "reclusão de 2 a 12 anos.", "reclusão de 3 a 8 anos."],
  1, "Documento PÚBLICO: 2 a 6 anos. Documento PARTICULAR (art. 298): 1 a 5 anos. (Muito cobrado.)",
  "Art. 297 - Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro: Pena - reclusão, de dois a seis anos, e multa.");

Q(P, "q8-pen-8", A("art. 297, § 2º"),
  "Para os efeitos penais, equipara-se a documento público",
  ["a carta pessoal.", "o testamento particular e as ações de sociedade comercial.", "o contrato de locação.", "o recibo de aluguel.", "o boletim escolar particular."],
  1, "Equiparados: documento de entidade paraestatal, título ao portador ou transmissível por endosso, ações de sociedade comercial, livros mercantis e testamento particular. (TJ-SP 2010/12/18.)",
  "§ 2º - Para os efeitos penais, equiparam-se a documento público o emanado de entidade paraestatal, o título ao portador ou transmissível por endosso, as ações de sociedade comercial, os livros mercantis e o testamento particular.");

Q(P, "q8-pen-9", A("art. 298"),
  "Quem falsifica cartão de crédito alheio comete",
  ["falsificação de documento público.", "falsificação de documento particular, pois o cartão de crédito ou débito se equipara a documento particular.", "estelionato apenas.", "falsidade ideológica.", "fato atípico."],
  1, "Parágrafo único do art. 298: cartão de crédito ou débito = documento particular. (TJ-SP várias vezes.)",
  "Art. 298 - Falsificar, no todo ou em parte, documento particular ou alterar documento particular verdadeiro: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único. Para fins do disposto no caput, equipara-se a documento particular o cartão de crédito ou débito.");

Q(P, "q8-pen-10", A("art. 299"),
  "Inserir declaração falsa em documento verdadeiro, com o fim de criar obrigação, caracteriza",
  ["falsidade material.", "falsidade ideológica.", "uso de documento falso.", "supressão de documento.", "estelionato."],
  1, "Na IDEOLÓGICA, o papel é verdadeiro e o conteúdo é falso. (TJ-SP 2014/18/21/23/24.)",
  "Art. 299 - Omitir, em documento público ou particular, declaração que dele devia constar, ou nele inserir ou fazer inserir declaração falsa ou diversa da que devia ser escrita, com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante: Pena - reclusão, de um a cinco anos, e multa, se o documento é público, e reclusão de um a três anos, e multa, de quinhentos mil réis a cinco contos de réis, se o documento é particular.");

Q(P, "q8-pen-11", A("art. 299, parágrafo único"),
  "Na falsidade ideológica, a pena aumenta de sexta parte se o agente é funcionário público que se prevalece do cargo, ou se a falsificação",
  ["é de documento particular.", "ou alteração é de assentamento de registro civil.", "causa prejuízo acima de 40 salários.", "envolve cartão de crédito.", "é praticada à noite."],
  1, "Duas hipóteses de aumento de 1/6: funcionário que se prevalece do cargo e assentamento de registro civil. (TJ-SP 2015.)",
  "Parágrafo único - Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, ou se a falsificação ou alteração é de assentamento de registro civil, aumenta-se a pena de sexta parte.");

Q(P, "q8-pen-12", A("art. 300"),
  "Reconhecer como verdadeira, no exercício de função pública, firma ou letra que não o seja configura",
  ["falsidade ideológica.", "falso reconhecimento de firma ou letra.", "certidão falsa.", "prevaricação.", "corrupção passiva."],
  1, "Crime próprio de quem tem função pública (ex.: tabelião). (TJ-SP 2006/23.)",
  "Art. 300 - Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja: Pena - reclusão, de um a cinco anos, e multa, se o documento é público; e de um a três anos, e multa, se o documento é particular.");

Q(P, "q8-pen-13", A("art. 301"),
  "Atestar falsamente, em razão de função pública, fato que habilite alguém a obter cargo público configura",
  ["falsidade ideológica.", "certidão ou atestado ideologicamente falso, punido com detenção de 2 meses a 1 ano.", "corrupção passiva.", "advocacia administrativa.", "falsificação de documento público."],
  1, "Art. 301: crime específico, pena baixa. (TJ-SP 2014.)",
  "Art. 301 - Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância que habilite alguém a obter cargo público, isenção de ônus ou de serviço de caráter público, ou qualquer outra vantagem: Pena - detenção, de dois meses a um ano.");

Q(P, "q8-pen-14", A("art. 302"),
  "O médico que, no exercício da profissão, dá atestado falso comete crime punido com",
  ["reclusão de 1 a 5 anos.", "detenção de 1 mês a 1 ano, aplicando-se também multa se o crime for cometido com fim de lucro.", "apenas multa.", "detenção de 3 meses a 2 anos.", "reclusão de 2 a 6 anos."],
  1, "Falsidade de atestado médico; com fim de lucro, soma-se multa. (TJ-SP 2006/11/18/23.)",
  "Art. 302 - Dar o médico, no exercício da sua profissão, atestado falso: Pena - detenção, de um mês a um ano. Parágrafo único - Se o crime é cometido com o fim de lucro, aplica-se também multa.");

Q(P, "q8-pen-15", A("art. 304"),
  "Quem faz uso de documento falso responde com",
  ["metade da pena da falsificação.", "a pena cominada à falsificação ou à alteração.", "detenção de 1 a 6 meses.", "o dobro da pena da falsificação.", "multa apenas."],
  1, "Uso de documento falso: MESMA pena da falsificação respectiva. (TJ-SP 2006/21/23.)",
  "Art. 304 - Fazer uso de qualquer dos papéis falsificados ou alterados, a que se referem os arts. 297 a 302: Pena - a cominada à falsificação ou à alteração.");

Q(P, "q8-pen-16", A("art. 305"),
  "Destruir, suprimir ou ocultar, em benefício próprio ou de outrem, documento público verdadeiro de que não podia dispor configura",
  ["dano.", "supressão de documento, com reclusão de 2 a 6 anos e multa.", "furto.", "falsidade material.", "fraude processual."],
  1, "Supressão de documento: público 2 a 6; particular 1 a 5. (TJ-SP 2018.)",
  "Art. 305 - Destruir, suprimir ou ocultar, em benefício próprio ou de outrem, ou em prejuízo alheio, documento público ou particular verdadeiro, de que não podia dispor: Pena - reclusão, de dois a seis anos, e multa, se o documento é público, e reclusão, de um a cinco anos, e multa, se o documento é particular.");

Q(P, "q8-pen-17", A("art. 307"),
  "Atribuir-se falsa identidade para obter vantagem é crime punido com detenção de 3 meses a 1 ano, ou multa,",
  ["em qualquer caso.", "se o fato não constitui elemento de crime mais grave.", "somente se houver prejuízo.", "apenas se praticado por funcionário.", "somente na forma tentada."],
  1, "Crime expressamente SUBSIDIÁRIO. (TJ-SP 2018/23/24.)",
  "Art. 307 - Atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem: Pena - detenção, de três meses a um ano, ou multa, se o fato não constitui elemento de crime mais grave.");

Q(P, "q8-pen-18", A("art. 308"),
  "Usar, como próprio, passaporte, título de eleitor ou documento de identidade alheio configura crime punido com",
  ["detenção de 4 meses a 2 anos e multa, se o fato não constitui elemento de crime mais grave.", "reclusão de 2 a 6 anos.", "detenção de 3 meses a 1 ano.", "reclusão de 1 a 5 anos.", "multa apenas."],
  0, "Art. 308: 4 meses a 2 anos e multa, subsidiário. (TJ-SP 2018/21/23/24.)",
  "Art. 308 - Usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia ou ceder a outrem, para que dele se utilize, documento dessa natureza, próprio ou de terceiro: Pena - detenção, de quatro meses a dois anos, e multa, se o fato não constitui elemento de crime mais grave.");

Q(P, "q8-pen-19", A("art. 311-A"),
  "Divulgar indevidamente o conteúdo sigiloso de concurso público, com o fim de beneficiar a si ou a outrem, é crime punido com",
  ["detenção de 6 meses a 1 ano.", "reclusão de 1 a 4 anos e multa.", "reclusão de 2 a 12 anos.", "apenas multa.", "fato atípico."],
  1, "Fraudes em certames de interesse público: 1 a 4 anos; com dano à Administração, 2 a 6; aumento de 1/3 se funcionário público. (TJ-SP 2013/21/23/24.)",
  "Art. 311-A. Utilizar ou divulgar, indevidamente, com o fim de beneficiar a si ou a outrem, ou de comprometer a credibilidade do certame, conteúdo sigiloso de: I - concurso público; (...) Pena - reclusão, de 1 (um) a 4 (quatro) anos, e multa.");

Q(P, "q8-pen-20", A("art. 311-A, § 1º"),
  "Nas mesmas penas da fraude em certame incorre quem",
  ["apenas faz a prova.", "permite ou facilita, por qualquer meio, o acesso de pessoas não autorizadas às informações sigilosas.", "erra o gabarito.", "chega atrasado à prova.", "pede revisão de nota."],
  1, "Quem facilita o acesso também responde. (TJ-SP 2023.)",
  "§ 1º Nas mesmas penas incorre quem permite ou facilita, por qualquer meio, o acesso de pessoas não autorizadas às informações mencionadas no caput.");

Q(P, "q8-pen-21", A("art. 312, caput"),
  "O funcionário que se apropria de dinheiro particular de que tem a posse em razão do cargo comete",
  ["apropriação indébita.", "peculato-apropriação, com reclusão de 2 a 12 anos e multa.", "furto.", "estelionato.", "concussão."],
  1, "O bem pode ser público OU particular, desde que a posse decorra do cargo. (Muito cobrado.)",
  "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio: Pena - reclusão, de dois a doze anos, e multa.");

Q(P, "q8-pen-22", A("art. 312, § 1º"),
  "O funcionário que, sem ter a posse do bem, o subtrai valendo-se da facilidade que lhe proporciona a qualidade de funcionário comete",
  ["furto qualificado.", "peculato-furto, com a mesma pena do peculato.", "apropriação indébita.", "concussão.", "prevaricação."],
  1, "§ 1º: peculato-FURTO (impróprio).",
  "§ 1º - Aplica-se a mesma pena, se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário.");

Q(P, "q8-pen-23", A("art. 312, § 3º"),
  "No peculato culposo, a reparação do dano feita DEPOIS da sentença irrecorrível",
  ["extingue a punibilidade.", "reduz de metade a pena imposta.", "não produz efeito.", "converte em multa.", "gera perdão judicial."],
  1, "Antes da sentença irrecorrível: extingue. Depois: reduz pela METADE. (Muito cobrado.)",
  "§ 3º - No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.");

Q(P, "q8-pen-24", A("art. 313"),
  "Um escrevente recebe, por erro de uma parte, depósito em sua conta e se apropria do valor. Trata-se de",
  ["peculato-apropriação.", "peculato mediante erro de outrem, com reclusão de 1 a 4 anos e multa.", "estelionato.", "concussão.", "corrupção passiva."],
  1, "Art. 313: o bem chega ao funcionário por ERRO de outrem. (TJ-SP 2006/10/24.)",
  "Art. 313 - Apropriar-se de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem: Pena - reclusão, de um a quatro anos, e multa.");

Q(P, "q8-pen-25", A("art. 313-A"),
  "O funcionário autorizado que insere dados falsos no sistema da Administração para obter vantagem indevida comete",
  ["modificação não autorizada de sistema.", "inserção de dados falsos em sistema de informações, com reclusão de 2 a 12 anos e multa.", "falsidade ideológica.", "dano.", "violação de sigilo."],
  1, "313-A (funcionário AUTORIZADO, dados falsos): 2 a 12 anos. 313-B (alterar sistema sem autorização): detenção 3 meses a 2 anos.",
  "Art. 313-A. Inserir ou facilitar, o funcionário autorizado, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública com o fim de obter vantagem indevida para si ou para outrem ou para causar dano: Pena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.", false);

Q(P, "q8-pen-26", A("art. 314"),
  "Extraviar livro oficial ou documento de que tem a guarda em razão do cargo, ou sonegá-lo ou inutilizá-lo, configura crime punido com",
  ["detenção de 1 a 6 meses.", "reclusão de 1 a 4 anos, se o fato não constitui crime mais grave.", "reclusão de 2 a 12 anos.", "multa.", "reclusão de 2 a 5 anos."],
  1, "Art. 314: crime funcional subsidiário.",
  "Art. 314 - Extraviar livro oficial ou qualquer documento, de que tem a guarda em razão do cargo; sonegá-lo ou inutilizá-lo, total ou parcialmente: Pena - reclusão, de um a quatro anos, se o fato não constitui crime mais grave.", false);

Q(P, "q8-pen-27", A("art. 315"),
  "Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei configura",
  ["peculato-desvio.", "emprego irregular de verbas ou rendas públicas, com detenção de 1 a 3 meses ou multa.", "concussão.", "improbidade apenas, sem crime.", "corrupção passiva."],
  1, "No art. 315 a verba continua na Administração, só com destinação diversa da lei. (TJ-SP 2018.)",
  "Art. 315 - Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei: Pena - detenção, de um a três meses, ou multa.");

Q(P, "q8-pen-28", A("art. 316"),
  "O núcleo do crime de concussão é",
  ["solicitar vantagem indevida.", "exigir, para si ou para outrem, vantagem indevida, em razão da função.", "receber vantagem indevida.", "oferecer vantagem indevida.", "aceitar promessa de vantagem."],
  1, "Concussão = EXIGIR. Corrupção passiva = solicitar, receber ou aceitar promessa. (TJ-SP 2012/14/24.)",
  "Art. 316 - Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida: Pena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.");

Q(P, "q8-pen-29", A("art. 316, § 1º"),
  "O funcionário que exige tributo que sabe indevido, ou emprega na cobrança meio vexatório não autorizado por lei, comete",
  ["concussão simples.", "excesso de exação, com reclusão de 3 a 8 anos e multa.", "corrupção passiva.", "prevaricação.", "peculato."],
  1, "Excesso de exação (§ 1º): 3 a 8 anos. Se desvia o que recebeu indevidamente (§ 2º): 2 a 12 anos. (TJ-SP 2014/23/24.)",
  "§ 1º - Se o funcionário exige tributo ou contribuição social que sabe ou deveria saber indevido, ou, quando devido, emprega na cobrança meio vexatório ou gravoso, que a lei não autoriza: Pena - reclusão, de 3 (três) a 8 (oito) anos, e multa.");

Q(P, "q8-pen-30", A("art. 316, § 2º"),
  "Se o funcionário desvia, em proveito próprio, o que recebeu indevidamente para recolher aos cofres públicos, a pena é de",
  ["reclusão de 3 a 8 anos.", "reclusão de 2 a 12 anos e multa.", "detenção de 1 a 3 anos.", "reclusão de 1 a 4 anos.", "a mesma do peculato culposo."],
  1, "§ 2º do art. 316: 2 a 12 anos e multa. (TJ-SP 2023/24.)",
  "§ 2º - Se o funcionário desvia, em proveito próprio ou de outrem, o que recebeu indevidamente para recolher aos cofres públicos: Pena - reclusão, de dois a doze anos, e multa.");

Q(P, "q8-pen-31", A("art. 317, § 1º"),
  "Na corrupção passiva, a pena é aumentada de um terço se, em consequência da vantagem, o funcionário",
  ["apenas recebe a vantagem.", "retarda ou deixa de praticar ato de ofício ou o pratica infringindo dever funcional.", "devolve a vantagem.", "denuncia o corruptor.", "é ocupante de cargo efetivo."],
  1, "Corrupção passiva exaurida: + 1/3. (TJ-SP 2011.)",
  "§ 1º - A pena é aumentada de um terço, se, em consequência da vantagem ou promessa, o funcionário retarda ou deixa de praticar qualquer ato de ofício ou o pratica infringindo dever funcional.");

Q(P, "q8-pen-32", A("art. 317, § 2º"),
  "O funcionário que deixa de praticar ato de ofício cedendo a pedido ou influência de outrem, sem receber vantagem, comete",
  ["prevaricação.", "corrupção passiva privilegiada, com detenção de 3 meses a 1 ano, ou multa.", "condescendência criminosa.", "advocacia administrativa.", "fato atípico."],
  1, "Cede a PEDIDO de outrem = corrupção passiva privilegiada. Se fosse por interesse pessoal, seria prevaricação. (TJ-SP 2014.)",
  "§ 2º - Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem: Pena - detenção, de três meses a um ano, ou multa.");

Q(P, "q8-pen-33", A("art. 319"),
  "Retardar indevidamente ato de ofício para satisfazer interesse ou sentimento pessoal configura",
  ["corrupção passiva.", "prevaricação, com detenção de 3 meses a 1 ano e multa.", "condescendência criminosa.", "concussão.", "advocacia administrativa."],
  1, "Prevaricação: motivação PESSOAL. (TJ-SP 2011/13/23/24.)",
  "Art. 319 - Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal: Pena - detenção, de três meses a um ano, e multa.");

Q(P, "q8-pen-34", A("art. 319-A"),
  "O diretor de presídio que deixa de cumprir seu dever de vedar ao preso o acesso a aparelho telefônico comete crime punido com",
  ["reclusão de 2 a 6 anos.", "detenção de 3 meses a 1 ano.", "multa.", "reclusão de 1 a 4 anos.", "detenção de 15 dias a 1 mês."],
  1, "Art. 319-A: detenção de 3 meses a 1 ano.",
  "Art. 319-A. Deixar o Diretor de Penitenciária e/ou agente público, de cumprir seu dever de vedar ao preso o acesso a aparelho telefônico, de rádio ou similar, que permita a comunicação com outros presos ou com o ambiente externo: Pena: detenção, de 3 (três) meses a 1 (um) ano.", false);

Q(P, "q8-pen-35", A("art. 320"),
  "O chefe que, por indulgência, deixa de levar ao conhecimento da autoridade competente a infração cometida por subordinado, quando não tem competência para puni-lo, comete",
  ["prevaricação.", "condescendência criminosa, com detenção de 15 dias a 1 mês, ou multa.", "corrupção passiva.", "favorecimento pessoal.", "fato atípico."],
  1, "Condescendência criminosa: indulgência. (TJ-SP 2015/24.)",
  "Art. 320 - Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente: Pena - detenção, de quinze dias a um mês, ou multa.");

Q(P, "q8-pen-36", A("art. 321"),
  "Patrocinar, direta ou indiretamente, interesse privado perante a Administração, valendo-se da qualidade de funcionário, configura",
  ["tráfico de influência.", "advocacia administrativa; se o interesse é ilegítimo, a pena é maior.", "exploração de prestígio.", "corrupção ativa.", "prevaricação."],
  1, "Advocacia administrativa: 1 a 3 meses ou multa; interesse ilegítimo: 3 meses a 1 ano e multa. (TJ-SP 2010/14/18/23.)",
  "Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário: Pena - detenção, de um a três meses, ou multa. Parágrafo único - Se o interesse é ilegítimo: Pena - detenção, de três meses a um ano, além da multa.");

Q(P, "q8-pen-37", A("art. 323"),
  "O abandono de cargo público, fora dos casos permitidos em lei, com prejuízo público, é punido com",
  ["detenção de 15 dias a 1 mês, ou multa.", "detenção de 3 meses a 1 ano e multa.", "detenção de 1 a 3 anos e multa.", "reclusão de 2 a 6 anos.", "apenas sanção administrativa."],
  1, "Simples: 15 dias a 1 mês ou multa. Com prejuízo: 3 meses a 1 ano e multa. Em faixa de fronteira: 1 a 3 anos e multa. (TJ-SP 2010/17/23.)",
  "Art. 323 - Abandonar cargo público, fora dos casos permitidos em lei: Pena - detenção, de quinze dias a um mês, ou multa. § 1º - Se do fato resulta prejuízo público: Pena - detenção, de três meses a um ano, e multa. § 2º - Se o fato ocorre em lugar compreendido na faixa de fronteira: Pena - detenção, de um a três anos, e multa.");

Q(P, "q8-pen-38", A("art. 323, § 2º"),
  "O abandono de cargo público em lugar compreendido na faixa de fronteira é punido com",
  ["detenção de 15 dias a 1 mês.", "detenção de 3 meses a 1 ano.", "detenção de 1 a 3 anos e multa.", "reclusão de 2 a 8 anos.", "reclusão de 1 a 4 anos."],
  2, "Faixa de fronteira: 1 a 3 anos e multa. (TJ-SP 2010/17.)",
  "§ 2º - Se o fato ocorre em lugar compreendido na faixa de fronteira: Pena - detenção, de um a três anos, e multa.");

Q(P, "q8-pen-39", A("art. 324"),
  "O servidor que continua a exercer a função depois de saber oficialmente que foi exonerado comete",
  ["usurpação de função pública.", "exercício funcional ilegalmente prolongado.", "abandono de cargo.", "prevaricação.", "fato atípico."],
  1, "Art. 324: antecipado ou prolongado; detenção de 15 dias a 1 mês ou multa.",
  "Art. 324 - Entrar no exercício de função pública antes de satisfeitas as exigências legais, ou continuar a exercê-la, sem autorização, depois de saber oficialmente que foi exonerado, removido, substituído ou suspenso: Pena - detenção, de quinze dias a um mês, ou multa.", false);

Q(P, "q8-pen-40", A("art. 325"),
  "Revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo configura",
  ["violação de sigilo funcional, com detenção de 6 meses a 2 anos, ou multa, se o fato não constitui crime mais grave.", "prevaricação.", "divulgação de segredo profissional.", "advocacia administrativa.", "corrupção passiva."],
  0, "Art. 325: subsidiário.",
  "Art. 325 - Revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo, ou facilitar-lhe a revelação: Pena - detenção, de seis meses a dois anos, ou multa, se o fato não constitui crime mais grave.", false);

Q(P, "q8-pen-41", A("art. 327"),
  "Para os efeitos penais, considera-se funcionário público quem, embora transitoriamente ou sem remuneração, exerce",
  ["apenas cargo efetivo.", "cargo, emprego ou função pública.", "somente cargo em comissão.", "atividade em empresa privada.", "mandato sindical."],
  1, "Conceito AMPLO: transitório e sem remuneração também. (TJ-SP 2014.)",
  "Art. 327 - Considera-se funcionário público, para os efeitos penais, quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública.");

Q(P, "q8-pen-42", A("art. 327, § 1º"),
  "Equipara-se a funcionário público, para fins penais, quem trabalha para",
  ["qualquer empresa privada.", "empresa prestadora de serviço contratada ou conveniada para a execução de atividade típica da Administração.", "associação de bairro.", "escritório de advocacia.", "igreja."],
  1, "§ 1º: entidade paraestatal e empresa contratada/conveniada para atividade típica. (TJ-SP 2014.)",
  "§ 1º - Equipara-se a funcionário público quem exerce cargo, emprego ou função em entidade paraestatal, e quem trabalha para empresa prestadora de serviço contratada ou conveniada para a execução de atividade típica da Administração Pública.");

Q(P, "q8-pen-43", A("art. 327, § 2º"),
  "A pena dos crimes funcionais é aumentada da terça parte quando os autores forem ocupantes de",
  ["cargos efetivos.", "cargos em comissão ou de função de direção ou assessoramento.", "cargos de nível médio.", "estágio.", "mandato eletivo apenas."],
  1, "+ 1/3: cargo em comissão ou função de direção/assessoramento. (TJ-SP 2014.)",
  "§ 2º - A pena será aumentada da terça parte quando os autores dos crimes previstos neste Capítulo forem ocupantes de cargos em comissão ou de função de direção ou assessoramento de órgão da administração direta, sociedade de economia mista, empresa pública ou fundação instituída pelo poder público.");

Q(P, "q8-pen-44", A("art. 328"),
  "O particular que se passa por oficial de justiça e cumpre um \"mandado\" comete",
  ["falsa identidade.", "usurpação de função pública; se aufere vantagem, a pena é de reclusão de 2 a 5 anos e multa.", "estelionato.", "desobediência.", "exercício arbitrário."],
  1, "Usurpação: detenção 3 meses a 2 anos e multa; com vantagem: reclusão 2 a 5 anos. (TJ-SP 2018/24.)",
  "Art. 328 - Usurpar o exercício de função pública: Pena - detenção, de três meses a dois anos, e multa. Parágrafo único - Se do fato o agente aufere vantagem: Pena - reclusão, de dois a cinco anos, e multa.");

Q(P, "q8-pen-45", A("art. 329"),
  "Opor-se à execução de ato legal mediante violência ou ameaça a funcionário competente configura resistência; se o ato, em razão disso, não se executa, a pena passa a ser de",
  ["detenção de 2 meses a 2 anos.", "reclusão de 1 a 3 anos.", "detenção de 15 dias a 6 meses.", "reclusão de 2 a 8 anos.", "multa."],
  1, "Simples: detenção 2 meses a 2 anos. Qualificada (ato não se executa): reclusão 1 a 3 anos. Sem prejuízo da pena da violência. (TJ-SP 2006/07/12/24.)",
  "Art. 329 - Opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio: Pena - detenção, de dois meses a dois anos. § 1º - Se o ato, em razão da resistência, não se executa: Pena - reclusão, de um a três anos. § 2º - As penas deste artigo são aplicáveis sem prejuízo das correspondentes à violência.");

Q(P, "q8-pen-46", A("art. 330"),
  "Desobedecer a ordem legal de funcionário público, sem violência ou ameaça, configura",
  ["resistência.", "desobediência, com detenção de 15 dias a 6 meses e multa.", "desacato.", "fato atípico.", "coação no curso do processo."],
  1, "Desobediência: sem violência. Com violência/ameaça = resistência. (TJ-SP 2006/07.)",
  "Art. 330 - Desobedecer a ordem legal de funcionário público: Pena - detenção, de quinze dias a seis meses, e multa.");

Q(P, "q8-pen-47", A("art. 331"),
  "Ofender funcionário público no exercício da função ou em razão dela configura",
  ["injúria simples.", "desacato, com detenção de 6 meses a 2 anos, ou multa.", "resistência.", "desobediência.", "calúnia."],
  1, "Desacato: 6 meses a 2 anos, ou multa. (TJ-SP 2007/18/24.)",
  "Art. 331 - Desacatar funcionário público no exercício da função ou em razão dela: Pena - detenção, de seis meses a dois anos, ou multa.");

Q(P, "q8-pen-48", A("art. 332"),
  "Solicitar vantagem a pretexto de influir em ato praticado por funcionário público configura",
  ["exploração de prestígio.", "tráfico de influência, com reclusão de 2 a 5 anos e multa.", "corrupção passiva.", "advocacia administrativa.", "estelionato."],
  1, "Tráfico de influência: funcionário público em geral. Exploração de prestígio (art. 357): juiz, jurado, MP, perito etc.",
  "Art. 332 - Solicitar, exigir, cobrar ou obter, para si ou para outrem, vantagem ou promessa de vantagem, a pretexto de influir em ato praticado por funcionário público no exercício da função: Pena - reclusão, de 2 (dois) a 5 (cinco) anos, e multa.", false);

Q(P, "q8-pen-49", A("art. 333"),
  "O particular que oferece dinheiro a funcionário para que este retarde ato de ofício comete",
  ["corrupção passiva.", "corrupção ativa, com reclusão de 2 a 12 anos e multa.", "tráfico de influência.", "concussão.", "fato atípico se o funcionário recusar."],
  1, "Oferecer ou prometer = corrupção ATIVA; consuma-se com a oferta, ainda que recusada. (TJ-SP 2018.)",
  "Art. 333 - Oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício: Pena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.");

Q(P, "q8-pen-50", A("art. 336"),
  "Rasgar edital afixado por ordem de funcionário público configura",
  ["dano.", "inutilização de edital ou de sinal, com detenção de 1 mês a 1 ano, ou multa.", "desobediência.", "supressão de documento.", "fato atípico."],
  1, "Art. 336. (TJ-SP 2023/24.)",
  "Art. 336 - Rasgar ou, de qualquer forma, inutilizar ou conspurcar edital afixado por ordem de funcionário público; violar ou inutilizar selo ou sinal empregado, por determinação legal ou por ordem de funcionário público, para identificar ou cerrar qualquer objeto: Pena - detenção, de um mês a um ano, ou multa.");

Q(P, "q8-pen-51", A("art. 337"),
  "O particular que subtrai processo confiado à custódia de funcionário em razão do ofício comete",
  ["furto.", "subtração ou inutilização de livro ou documento, com reclusão de 2 a 5 anos, se o fato não constitui crime mais grave.", "peculato.", "dano.", "supressão de documento."],
  1, "Art. 337: praticado por particular. (TJ-SP 2023/24.)",
  "Art. 337 - Subtrair, ou inutilizar, total ou parcialmente, livro oficial, processo ou documento confiado à custódia de funcionário, em razão de ofício, ou de particular em serviço público: Pena - reclusão, de dois a cinco anos, se o fato não constitui crime mais grave.");

Q(P, "q8-pen-52", A("art. 339"),
  "Dar causa à instauração de inquérito policial contra alguém, imputando-lhe crime de que o sabe inocente, configura",
  ["comunicação falsa de crime.", "denunciação caluniosa, com reclusão de 2 a 8 anos e multa.", "calúnia.", "falso testemunho.", "autoacusação falsa."],
  1, "Denunciação caluniosa: pessoa determinada + sabe inocente. (Muito cobrado.)",
  "Art. 339. Dar causa à instauração de inquérito policial, de procedimento investigatório criminal, de processo judicial, de processo administrativo disciplinar, de inquérito civil ou de ação de improbidade administrativa contra alguém, imputando-lhe crime, infração ético-disciplinar ou ato ímprobo de que o sabe inocente: Pena - reclusão, de dois a oito anos, e multa.");

Q(P, "q8-pen-53", A("art. 339, §§ 1º e 2º"),
  "Na denunciação caluniosa, a pena é aumentada de ______ se o agente usa anonimato ou nome suposto, e diminuída de ______ se a imputação é de contravenção.",
  ["um terço — um terço", "sexta parte — metade", "metade — sexta parte", "um terço — metade", "dobro — metade"],
  1, "Anonimato: + 1/6. Contravenção: − 1/2. (TJ-SP 2007/11/23/24.)",
  "§ 1º - A pena é aumentada de sexta parte, se o agente se serve de anonimato ou de nome suposto. § 2º - A pena é diminuída de metade, se a imputação é de prática de contravenção.");

Q(P, "q8-pen-54", A("art. 340"),
  "Comunicar à autoridade a ocorrência de crime que sabe não se ter verificado, sem apontar autor, configura",
  ["denunciação caluniosa.", "comunicação falsa de crime ou de contravenção, com detenção de 1 a 6 meses, ou multa.", "falso testemunho.", "fraude processual.", "fato atípico."],
  1, "Sem imputar a pessoa determinada = comunicação falsa (art. 340). (TJ-SP 2007/11/14/18/24.)",
  "Art. 340 - Provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou de contravenção que sabe não se ter verificado: Pena - detenção, de um a seis meses, ou multa.");

Q(P, "q8-pen-55", A("art. 341"),
  "Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem configura",
  ["autoacusação falsa, com detenção de 3 meses a 2 anos, ou multa.", "falso testemunho.", "favorecimento pessoal.", "denunciação caluniosa.", "fato atípico."],
  0, "Art. 341. (TJ-SP 2014/15/18/23/24.)",
  "Art. 341 - Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem: Pena - detenção, de três meses a dois anos, ou multa.");

Q(P, "q8-pen-56", A("art. 342"),
  "O perito que faz afirmação falsa em processo judicial comete",
  ["falsidade ideológica.", "falso testemunho ou falsa perícia, com reclusão de 2 a 4 anos e multa.", "fraude processual.", "denunciação caluniosa.", "prevaricação."],
  1, "Sujeitos: testemunha, perito, contador, tradutor ou intérprete. (TJ-SP 2010/17/18/24.)",
  "Art. 342. Fazer afirmação falsa, ou negar ou calar a verdade como testemunha, perito, contador, tradutor ou intérprete em processo judicial, ou administrativo, inquérito policial, ou em juízo arbitral: Pena - reclusão, de 2 (dois) a 4 (quatro) anos, e multa.");

Q(P, "q8-pen-57", A("art. 342, § 1º"),
  "As penas do falso testemunho aumentam-se de um sexto a um terço se o crime",
  ["é praticado em inquérito.", "é praticado mediante suborno ou com o fim de obter prova destinada a produzir efeito em processo penal, ou em processo civil em que for parte a Administração Pública.", "é praticado por perito.", "é tentado.", "é praticado em juízo arbitral."],
  1, "Aumento de 1/6 a 1/3. (TJ-SP 2017.)",
  "§ 1º As penas aumentam-se de um sexto a um terço, se o crime é praticado mediante suborno ou se cometido com o fim de obter prova destinada a produzir efeito em processo penal, ou em processo civil em que for parte entidade da administração pública direta ou indireta.");

Q(P, "q8-pen-58", A("art. 343"),
  "Dar dinheiro a testemunha para que faça afirmação falsa em depoimento configura crime punido com",
  ["reclusão de 2 a 4 anos.", "reclusão de 3 a 4 anos e multa.", "detenção de 1 a 3 anos.", "reclusão de 2 a 12 anos.", "a mesma pena da corrupção ativa."],
  1, "Art. 343: 3 a 4 anos e multa. (TJ-SP 2014/21.)",
  "Art. 343. Dar, oferecer ou prometer dinheiro ou qualquer outra vantagem a testemunha, perito, contador, tradutor ou intérprete, para fazer afirmação falsa, negar ou calar a verdade em depoimento, perícia, cálculos, tradução ou interpretação: Pena - reclusão, de três a quatro anos, e multa.");

Q(P, "q8-pen-59", A("art. 344"),
  "Usar de grave ameaça contra testemunha, com o fim de favorecer interesse próprio, em processo judicial configura",
  ["ameaça simples.", "coação no curso do processo, com reclusão de 1 a 4 anos e multa, além da pena da violência.", "constrangimento ilegal.", "fraude processual.", "exercício arbitrário."],
  1, "Coação no curso do processo; aumento de 1/3 até metade se o processo envolver crime contra a dignidade sexual. (TJ-SP 2021/23.)",
  "Art. 344 - Usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte, ou qualquer outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo, ou em juízo arbitral: Pena - reclusão, de 1 (um) a 4 (quatro) anos, e multa, além da pena correspondente à violência.");

Q(P, "q8-pen-60", A("art. 345, parágrafo único"),
  "No exercício arbitrário das próprias razões, se não há emprego de violência,",
  ["a ação é pública incondicionada.", "somente se procede mediante queixa.", "a ação depende de representação.", "o fato é atípico.", "aplica-se apenas multa."],
  1, "Sem violência: ação privada (queixa). (TJ-SP 2010/23/24.)",
  "Art. 345 - Fazer justiça pelas próprias mãos, para satisfazer pretensão, embora legítima, salvo quando a lei o permite: Pena - detenção, de quinze dias a um mês, ou multa, além da pena correspondente à violência. Parágrafo único - Se não há emprego de violência, somente se procede mediante queixa.");

Q(P, "q8-pen-61", A("art. 347"),
  "Alterar o estado de lugar, na pendência de processo civil, com o fim de induzir a erro o juiz configura fraude processual; se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado,",
  ["a pena é reduzida de metade.", "as penas aplicam-se em dobro.", "o fato é atípico.", "aplica-se só multa.", "a pena aumenta de um terço."],
  1, "Processo penal (ainda que não iniciado): pena em DOBRO. (TJ-SP 2006/10/12/14/23/24.)",
  "Art. 347 - Inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito: Pena - detenção, de três meses a dois anos, e multa. Parágrafo único - Se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado, as penas aplicam-se em dobro.");

Q(P, "q8-pen-62", A("art. 348, § 2º"),
  "A mãe que esconde o filho, autor de crime, para que ele escape da ação da autoridade",
  ["responde por favorecimento pessoal com pena aumentada.", "fica isenta de pena, por ser ascendente.", "responde por favorecimento real.", "comete fraude processual.", "responde por coação."],
  1, "Escusa absolutória: ascendente, descendente, cônjuge ou irmão ficam isentos de pena.",
  "Art. 348 - Auxiliar a subtrair-se à ação de autoridade pública autor de crime a que é cominada pena de reclusão: Pena - detenção, de um a seis meses, e multa. (...) § 2º - Se quem presta o auxílio é ascendente, descendente, cônjuge ou irmão do criminoso, fica isento de pena.", false);

Q(P, "q8-pen-63", A("art. 349"),
  "Prestar a criminoso, fora dos casos de coautoria ou receptação, auxílio destinado a tornar seguro o proveito do crime configura",
  ["favorecimento pessoal.", "favorecimento real.", "receptação.", "lavagem de dinheiro.", "fraude processual."],
  1, "Favorecimento REAL protege o PROVEITO; PESSOAL protege a PESSOA.",
  "Art. 349 - Prestar a criminoso, fora dos casos de co-autoria ou de receptação, auxílio destinado a tornar seguro o proveito do crime: Pena - detenção, de um a seis meses, e multa.", false);

Q(P, "q8-pen-64", A("art. 357"),
  "Solicitar dinheiro a pretexto de influir em juiz, jurado, órgão do MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha configura",
  ["tráfico de influência.", "exploração de prestígio, com reclusão de 1 a 5 anos e multa.", "corrupção passiva.", "advocacia administrativa.", "estelionato."],
  1, "Exploração de prestígio; aumento de 1/3 se alega que o dinheiro também se destina a essas pessoas. (Muito cobrado.)",
  "Art. 357 - Solicitar ou receber dinheiro ou qualquer outra utilidade, a pretexto de influir em juiz, jurado, órgão do Ministério Público, funcionário de justiça, perito, tradutor, intérprete ou testemunha: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único - As penas aumentam-se de um terço, se o agente alega ou insinua que o dinheiro ou utilidade também se destina a qualquer das pessoas referidas neste artigo.");

Q(P, "q8-pen-65", A("art. 359"),
  "Exercer função ou direito de que foi suspenso ou privado por decisão judicial configura",
  ["desobediência simples.", "desobediência a decisão judicial sobre perda ou suspensão de direito, com detenção de 3 meses a 2 anos, ou multa.", "usurpação.", "exercício funcional prolongado.", "fraude processual."],
  1, "Art. 359. (TJ-SP 2007/23/24.)",
  "Art. 359 - Exercer função, atividade, direito, autoridade ou múnus, de que foi suspenso ou privado por decisão judicial: Pena - detenção, de três meses a dois anos, ou multa.");

Q(P, "q8-pen-66", A("art. 342, § 2º"),
  "No falso testemunho, o fato deixa de ser punível se o agente se retrata ou declara a verdade",
  ["até o trânsito em julgado.", "antes da sentença no processo em que ocorreu o ilícito.", "até o recebimento da denúncia por falso testemunho.", "a qualquer tempo.", "antes do relatório do inquérito."],
  1, "Retratação ANTES DA SENTENÇA no processo em que ocorreu. (TJ-SP 2007/13/17/23/24.)",
  "§ 2º O fato deixa de ser punível se, antes da sentença no processo em que ocorreu o ilícito, o agente se retrata, ou declara a verdade.");

Q(P, "q8-pen-67", A("arts. 316 e 317"),
  "Um escrevente diz à parte: \"Só junto sua petição hoje se você me der R$ 200\". Pela distinção do CP, ele",
  ["solicitou vantagem: corrupção passiva.", "exigiu vantagem: concussão.", "praticou prevaricação.", "praticou advocacia administrativa.", "praticou tráfico de influência."],
  0, "Pedir (sem impor mal) = SOLICITAR = corrupção passiva. Se houvesse imposição/intimidação (\"exigir\"), seria concussão.",
  "Art. 317 - Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem: Pena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.");

Q(P, "q8-pen-68", A("art. 351"),
  "Promover ou facilitar a fuga de pessoa legalmente presa é crime punido, na forma simples, com",
  ["detenção de 6 meses a 2 anos.", "reclusão de 2 a 6 anos.", "detenção de 15 dias a 1 mês.", "multa apenas.", "reclusão de 1 a 4 anos."],
  0, "Fuga de pessoa presa (simples): detenção de 6 meses a 2 anos.",
  "Art. 351 - Promover ou facilitar a fuga de pessoa legalmente presa ou submetida a medida de segurança detentiva: Pena - detenção, de seis meses a dois anos.", false);

Q(P, "q8-pen-69", A("art. 297, § 1º"),
  "Se o funcionário público falsifica documento público prevalecendo-se do cargo, a pena",
  ["dobra.", "aumenta de sexta parte.", "aumenta de um terço.", "aumenta de metade.", "não se altera."],
  1, "Nos crimes de falso, o aumento pelo funcionário é de SEXTA PARTE. (TJ-SP 2018.)",
  "§ 1º - Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, aumenta-se a pena de sexta parte.");

Q(P, "q8-pen-70", A("art. 311-A, § 3º"),
  "Na fraude em certame de interesse público, aumenta-se a pena de 1/3 se o fato é cometido por",
  ["candidato reincidente.", "funcionário público.", "parente do examinador.", "menor de 21 anos.", "estudante."],
  1, "+ 1/3 se praticado por funcionário público. (TJ-SP 2023/24.)",
  "§ 3º Aumenta-se a pena de 1/3 (um terço) se o fato é cometido por funcionário público.");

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
