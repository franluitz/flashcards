// =============================================================
// LEITURA DA LEI SECA – CÓDIGO PENAL (arts. 293 a 359 do edital)
// Texto legal: domínio público (Decreto-Lei 2.848/1940, redação atual).
// Anos = provas do TJ-SP (VUNESP) em que o dispositivo já foi cobrado.
// ==trecho== = grifo (destaque do que mais cai: verbos, penas, exceções).
// Dicas 💡 = comentários próprios do app.
// Formato da parte: [rótulo, texto, "anos"]  (anos: "2007/15/23")
// =============================================================
(function () {
window.LEITURAS = window.LEITURAS || [];

const A = (n, nome, partes, dica) => ({ n, nome, partes, dica });

window.LEITURAS.push({
  id: "penal",
  titulo: "Código Penal",
  sub: "Crimes contra a fé pública, a Administração Pública e a Administração da Justiça",
  secoes: [

  // ------------------------------------------------------------
  { titulo: "Título X – Dos crimes contra a fé pública",
    sub: "Capítulo II – Da falsidade de títulos e outros papéis públicos",
    arts: [
    A("293", "Falsificação de papéis públicos", [
      ["caput", "==Falsificar, fabricando-os ou alterando-os:==\nI – selo destinado a controle tributário, papel selado ou qualquer papel de emissão legal destinado à arrecadação de tributo;\nII – papel de crédito público que não seja moeda de curso legal;\nIII – vale postal;\nIV – cautela de penhor, caderneta de depósito de caixa econômica ou de outro estabelecimento mantido por entidade de direito público;\nV – talão, recibo, guia, alvará ou qualquer outro documento relativo a arrecadação de rendas públicas ou a depósito ou caução por que o poder público seja responsável;\nVI – bilhete, passe ou conhecimento de empresa de transporte administrada pela União, por Estado ou por Município:\nPena – ==reclusão, de 2 a 8 anos, e multa==.", "2007/15/23"],
      ["§ 1º", "Incorre na ==mesma pena== quem:\nI – ==usa, guarda, possui ou detém== qualquer dos papéis falsificados a que se refere este artigo;\nII – importa, exporta, adquire, vende, troca, cede, empresta, guarda, fornece ou restitui à circulação selo falsificado destinado a controle tributário;\nIII – importa, exporta, adquire, vende, expõe à venda, mantém em depósito, guarda, troca, cede, empresta, fornece, porta ou, de qualquer forma, utiliza em proveito próprio ou alheio, no exercício de atividade comercial ou industrial, produto ou mercadoria:\na) em que tenha sido aplicado selo que se destine a controle tributário, falsificado;\nb) sem selo oficial, nos casos em que a legislação tributária determina a obrigatoriedade de sua aplicação."],
      ["§ 2º", "Suprimir, em qualquer desses papéis, quando legítimos, com o fim de torná-los novamente utilizáveis, carimbo ou sinal indicativo de sua inutilização:\nPena – reclusão, de 1 a 4 anos, e multa."],
      ["§ 3º", "Incorre na mesma pena quem usa, depois de alterado, qualquer dos papéis a que se refere o parágrafo anterior."],
      ["§ 4º", "Quem usa ou restitui à circulação, ==embora recebido de boa-fé==, qualquer dos papéis falsificados ou alterados, a que se referem este artigo e o seu § 2º, ==depois de conhecer a falsidade== ou alteração, incorre na pena de ==detenção, de 6 meses a 2 anos, ou multa==.", "2011"],
      ["§ 5º", "Equipara-se a atividade comercial, para os fins do inciso III do § 1º, qualquer forma de comércio irregular ou clandestino, inclusive o exercido em vias, praças ou outros logradouros públicos e em residências."]
    ], "Moeda de curso legal NÃO entra aqui (é moeda falsa, art. 289). O § 4º é a figura “privilegiada”: recebeu de boa-fé, descobriu que era falso e mesmo assim usou → pena bem menor (detenção, 6 meses a 2 anos, OU multa)."),

    A("294", "Petrechos de falsificação", [
      ["caput", "==Fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado à falsificação== de qualquer dos papéis referidos no artigo anterior:\nPena – ==reclusão, de um a três anos, e multa==.", "2021/23/24"]
    ], "Pune o “kit” da falsificação, antes mesmo de falsificar. Cinco verbos: fabricar, adquirir, fornecer, possuir, guardar."),

    A("295", "Aumento de pena (funcionário público)", [
      ["caput", "Se o agente é ==funcionário público==, e comete o crime ==prevalecendo-se do cargo==, aumenta-se a pena de ==sexta parte==.", "2012/17/23"]
    ], "Regra que se repete nas falsidades: funcionário + prevalecendo-se do cargo = +1/6. Não basta ser funcionário; tem que usar o cargo.")
  ]},

  // ------------------------------------------------------------
  { titulo: "Capítulo III – Da falsidade documental",
    arts: [
    A("296", "Falsificação do selo ou sinal público", [
      ["caput", "Falsificar, fabricando-os ou alterando-os:\nI – ==selo público destinado a autenticar atos oficiais== da União, de Estado ou de Município;\nII – selo ou sinal atribuído por lei a entidade de direito público, ou a autoridade, ou ==sinal público de tabelião==:\nPena – ==reclusão, de dois a seis anos, e multa==.", "2023/24"],
      ["§ 1º", "Incorre nas ==mesmas penas==:\nI – quem ==faz uso== do selo ou sinal falsificado;\nII – quem ==utiliza indevidamente o selo ou sinal verdadeiro== em prejuízo de outrem ou em proveito próprio ou alheio;\nIII – quem altera, falsifica ou faz uso indevido de ==marcas, logotipos, siglas== ou quaisquer outros símbolos utilizados ou identificadores de órgãos ou entidades da Administração Pública.", "2024"],
      ["§ 2º", "Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, aumenta-se a pena de ==sexta parte==.", "2023"]
    ], "Pegadinha clássica: usar indevidamente o selo VERDADEIRO também é crime, com a mesma pena de quem falsifica."),

    A("297", "Falsificação de documento público", [
      ["caput", "==Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro==:\nPena – ==reclusão, de dois a seis anos, e multa==.", "2012/13/18/23/24"],
      ["§ 1º", "Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, aumenta-se a pena de ==sexta parte==.", "2018"],
      ["§ 2º", "Para os efeitos penais, ==equiparam-se a documento público== o emanado de ==entidade paraestatal==, o ==título ao portador ou transmissível por endosso==, as ==ações de sociedade comercial==, os ==livros mercantis== e o ==testamento particular==.", "2010/12/18"],
      ["§ 3º", "Nas mesmas penas incorre quem insere ou faz inserir:\nI – na folha de pagamento ou em documento de informações que seja destinado a fazer prova perante a ==previdência social==, pessoa que não possua a qualidade de segurado obrigatório;\nII – na Carteira de Trabalho e Previdência Social do empregado ou em documento que deva produzir efeito perante a previdência social, declaração falsa ou diversa da que deveria ter sido escrita;\nIII – em documento contábil ou em qualquer outro documento relacionado com as obrigações da empresa perante a previdência social, declaração falsa ou diversa da que deveria ter constado.", "2024"],
      ["§ 4º", "Nas mesmas penas incorre quem ==omite==, nos documentos mencionados no § 3º, nome do segurado e seus dados pessoais, a remuneração, a vigência do contrato de trabalho ou de prestação de serviços."]
    ], "Decore a lista do § 2º (cai MUITO): paraestatal, título ao portador/endosso, ações de sociedade comercial, livros mercantis e TESTAMENTO PARTICULAR. Apesar do nome “particular”, o testamento é equiparado a documento PÚBLICO."),

    A("298", "Falsificação de documento particular", [
      ["caput", "==Falsificar, no todo ou em parte, documento particular ou alterar documento particular verdadeiro==:\nPena – ==reclusão, de um a cinco anos, e multa==.", "2007/14/18/23/24"],
      ["Parágrafo único", "(Falsificação de cartão) Para fins do disposto no caput, ==equipara-se a documento particular o cartão de crédito ou débito==."]
    ], "Compare: documento público = 2 a 6 anos; documento particular = 1 a 5 anos. Cartão de crédito/débito é documento PARTICULAR."),

    A("299", "Falsidade ideológica", [
      ["caput", "==Omitir==, em documento público ou particular, declaração que dele devia constar, ou nele ==inserir ou fazer inserir declaração falsa ou diversa== da que devia ser escrita, ==com o fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante==:\nPena – reclusão, de ==um a cinco anos==, e multa, se o documento é ==público==, e reclusão de ==um a três anos==, e multa, se o documento é ==particular==.", "2014/18/21/23/24"],
      ["Parágrafo único", "Se o agente é ==funcionário público==, e comete o crime prevalecendo-se do cargo, ==ou se a falsificação ou alteração é de assentamento de registro civil==, aumenta-se a pena de ==sexta parte==.", "2015"]
    ], "Ideológica = o papel é verdadeiro, o CONTEÚDO é falso. Material (arts. 297/298) = o próprio documento é forjado ou adulterado. Aumento de 1/6 também para registro civil."),

    A("300", "Falso reconhecimento de firma ou letra", [
      ["caput", "==Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja==:\nPena – reclusão de ==um a cinco anos==, e multa, se o documento é público; e de ==um a três anos==, e multa, se o documento é particular.", "2006/23"]
    ], "Crime próprio: só quem tem função pública de reconhecer firma (ex.: tabelião/escrevente de cartório). Penas iguais às da falsidade ideológica."),

    A("301", "Certidão ou atestado ideologicamente falso", [
      ["caput", "==Atestar ou certificar falsamente, em razão de função pública==, fato ou circunstância que habilite alguém a obter cargo público, isenção de ônus ou de serviço de caráter público, ou qualquer outra vantagem:\nPena – ==detenção de dois meses a um ano==.", "2014"],
      ["§ 1º", "(Falsidade material de atestado ou certidão) Falsificar, no todo ou em parte, atestado ou certidão, ou alterar o teor de certidão ou de atestado verdadeiro, para prova de fato ou circunstância que habilite alguém a obter cargo público, isenção de ônus ou de serviço de caráter público, ou qualquer outra vantagem:\nPena – detenção, de três meses a dois anos."],
      ["§ 2º", "Se o crime é praticado ==com o fim de lucro==, aplica-se, além da pena privativa de liberdade, a de ==multa==."]
    ], "Caput = funcionário que atesta falso (ideológica). § 1º = qualquer pessoa que forja/altera a certidão (material). Fim de lucro → soma multa."),

    A("302", "Falsidade de atestado médico", [
      ["caput", "Dar ==o médico==, no exercício da sua profissão, ==atestado falso==:\nPena – ==detenção, de um mês a um ano==.", "2006/11/18/23"],
      ["Parágrafo único", "Se o crime é cometido ==com o fim de lucro==, aplica-se ==também multa==.", "2018"]
    ], "Crime próprio do MÉDICO. Pena original sem multa; a multa só entra se houver fim de lucro."),

    A("303", "Reprodução ou adulteração de selo ou peça filatélica", [
      ["caput", "Reproduzir ou alterar selo ou peça filatélica que tenha valor para coleção, salvo quando a reprodução ou a alteração está visivelmente anotada na face ou no verso do selo ou peça:\nPena – detenção, de um a três anos, e multa."],
      ["Parágrafo único", "Na mesma pena incorre quem, para fins de comércio, faz uso do selo ou peça filatélica."]
    ], ""),

    A("304", "Uso de documento falso", [
      ["caput", "==Fazer uso== de qualquer dos papéis falsificados ou alterados, ==a que se referem os arts. 297 a 302==:\nPena – ==a cominada à falsificação ou à alteração==.", "2006/21/23"]
    ], "Não tem pena própria: quem usa recebe a mesma pena de quem falsificou. Abrange só os arts. 297 a 302."),

    A("305", "Supressão de documento", [
      ["caput", "==Destruir, suprimir ou ocultar==, em benefício próprio ou de outrem, ou em prejuízo alheio, ==documento público ou particular verdadeiro==, de que não podia dispor:\nPena – reclusão, de ==dois a seis anos==, e multa, se o documento é público, e reclusão, de ==um a cinco anos==, e multa, se o documento é particular.", "2018"]
    ], "Aqui o documento é VERDADEIRO; o crime é sumir com ele."),

    A("307", "Falsa identidade", [
      ["caput", "==Atribuir-se ou atribuir a terceiro falsa identidade== para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem:\nPena – ==detenção, de três meses a um ano, ou multa==, ==se o fato não constitui elemento de crime mais grave==.", "2018/23/24"]
    ], "Crime subsidiário (“se o fato não constitui elemento de crime mais grave”). Aqui a pessoa se apresenta com identidade falsa, sem usar documento alheio."),

    A("308", "Uso de documento de identidade alheia", [
      ["caput", "==Usar, como próprio==, passaporte, título de eleitor, caderneta de reservista ou qualquer ==documento de identidade alheia== ou ==ceder a outrem==, para que dele se utilize, documento dessa natureza, ==próprio ou de terceiro==:\nPena – ==detenção, de quatro meses a dois anos, e multa==, se o fato não constitui elemento de crime mais grave.", "2018/21/23/24"]
    ], "Dois comportamentos: USAR documento alheio como se fosse seu, ou CEDER o próprio (ou de terceiro) para outra pessoa usar. Também é subsidiário.")
  ]},

  // ------------------------------------------------------------
  { titulo: "Capítulo V – Das fraudes em certames de interesse público",
    arts: [
    A("311-A", "Fraudes em certames de interesse público", [
      ["caput", "==Utilizar ou divulgar, indevidamente==, com o fim de beneficiar a si ou a outrem, ou de comprometer a credibilidade do certame, ==conteúdo sigiloso== de:\nI – concurso público;\nII – avaliação ou exame públicos;\nIII – processo seletivo para ingresso no ensino superior; ou\nIV – exame ou processo seletivo previstos em lei:\nPena – ==reclusão, de 1 (um) a 4 (quatro) anos, e multa==.", "2013/21/23/24"],
      ["§ 1º", "Nas mesmas penas incorre quem ==permite ou facilita==, por qualquer meio, o acesso de pessoas não autorizadas às informações mencionadas no caput.", "2023"],
      ["§ 2º", "Se da ação ou omissão ==resulta dano à administração pública==:\nPena – ==reclusão, de 2 (dois) a 6 (seis) anos, e multa==.", "2018/23/24"],
      ["§ 3º", "==Aumenta-se a pena de 1/3 (um terço)== se o fato é cometido por ==funcionário público==.", "2023/24"]
    ], "Atenção ao número: aqui o aumento para funcionário é de 1/3 (nas falsidades é 1/6). Com dano à Administração, a pena sobe para 2 a 6 anos.")
  ]},

  // ------------------------------------------------------------
  { titulo: "Título XI – Dos crimes contra a Administração Pública",
    sub: "Capítulo I – Dos crimes praticados por funcionário público contra a Administração em geral",
    arts: [
    A("312", "Peculato", [
      ["caput", "==Apropriar-se== o funcionário público de dinheiro, valor ou qualquer outro bem móvel, ==público ou particular==, ==de que tem a posse em razão do cargo==, ou ==desviá-lo==, em proveito próprio ou alheio:\nPena – ==reclusão, de 2 a 12 anos, e multa==.", "2006/07/11/13/14/18/23"],
      ["§ 1º", "(Peculato-furto) Aplica-se a mesma pena, se o funcionário público, ==embora não tendo a posse== do dinheiro, valor ou bem, ==o subtrai, ou concorre para que seja subtraído==, em proveito próprio ou alheio, ==valendo-se de facilidade que lhe proporciona a qualidade de funcionário==."],
      ["§ 2º", "(Peculato culposo) Se o funcionário ==concorre culposamente para o crime de outrem==:\nPena – ==detenção, de três meses a um ano==.", "2007/13/15/17/18/24"],
      ["§ 3º", "No caso do parágrafo anterior, a ==reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade==; ==se lhe é posterior, reduz de metade a pena imposta==.", "2006/13/14/15/24"]
    ], "O artigo mais cobrado do bloco. Caput: apropriação (tinha a posse) ou desvio. § 1º: não tinha a posse e subtrai. § 3º só vale para o peculato CULPOSO: reparou ANTES da sentença irrecorrível → extingue a punibilidade; DEPOIS → reduz pela metade."),

    A("313", "Peculato mediante erro de outrem", [
      ["caput", "==Apropriar-se de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem==:\nPena – ==reclusão, de um a quatro anos, e multa==.", "2006/10/24"]
    ], "Também chamado de “peculato-estelionato”. O erro é espontâneo da vítima; o funcionário não o provocou, só se aproveita dele."),

    A("313-A", "Inserção de dados falsos em sistema de informações", [
      ["caput", "Inserir ou facilitar, ==o funcionário autorizado==, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública com o fim de obter vantagem indevida para si ou para outrem ou para causar dano:\nPena – ==reclusão, de 2 (dois) a 12 (doze) anos, e multa=="]
    ], "Funcionário AUTORIZADO a mexer no sistema. Pena alta, igual à do peculato."),

    A("313-B", "Modificação ou alteração não autorizada de sistema de informações", [
      ["caput", "Modificar ou alterar, o funcionário, sistema de informações ou programa de informática ==sem autorização ou solicitação de autoridade competente==:\nPena – ==detenção, de 3 (três) meses a 2 (dois) anos, e multa=="],
      ["Parágrafo único", "As penas são aumentadas ==de um terço até a metade== se da modificação ou alteração resulta dano para a Administração Pública ou para o administrado."]
    ], "313-A mexe nos DADOS (pena alta); 313-B mexe no SISTEMA/PROGRAMA (pena menor)."),

    A("314", "Extravio, sonegação ou inutilização de livro ou documento", [
      ["caput", "==Extraviar livro oficial ou qualquer documento, de que tem a guarda em razão do cargo==; sonegá-lo ou inutilizá-lo, total ou parcialmente:\nPena – reclusão, de um a quatro anos, se o fato não constitui crime mais grave."]
    ], "Praticado pelo FUNCIONÁRIO que tem a guarda. Se for particular, ver art. 337."),

    A("315", "Emprego irregular de verbas ou rendas públicas", [
      ["caput", "==Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei==:\nPena – ==detenção, de um a três meses, ou multa==.", "2018"]
    ], "O dinheiro continua na Administração, só que usado em finalidade diferente da lei. Se for para proveito próprio, é peculato."),

    A("316", "Concussão", [
      ["caput", "==Exigir==, para si ou para outrem, direta ou indiretamente, ==ainda que fora da função ou antes de assumi-la, mas em razão dela==, vantagem indevida:\nPena – ==reclusão, de dois a doze anos, e multa==.", "2012/14/24"],
      ["§ 1º", "(Excesso de exação) Se o funcionário exige ==tributo ou contribuição social que sabe ou deveria saber indevido==, ou, quando devido, ==emprega na cobrança meio vexatório ou gravoso==, que a lei não autoriza:\nPena – ==reclusão, de 3 (três) a 8 (oito) anos, e multa==.", "2014/23/24"],
      ["§ 2º", "Se o funcionário ==desvia==, em proveito próprio ou de outrem, o que recebeu indevidamente para recolher aos cofres públicos:\nPena – ==reclusão, de dois a doze anos, e multa==.", "2023/24"]
    ], "Verbo-chave: EXIGIR (há imposição). Compare: corrupção passiva = solicitar/receber/aceitar. Excesso de exação = cobrança de tributo indevido ou por meio vexatório."),

    A("317", "Corrupção passiva", [
      ["caput", "==Solicitar ou receber==, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ==ou aceitar promessa== de tal vantagem:\nPena – ==reclusão, de 2 (dois) a 12 (doze) anos, e multa==.", "2014/18/23"],
      ["§ 1º", "A pena é ==aumentada de um terço==, se, em consequência da vantagem ou promessa, o funcionário ==retarda ou deixa de praticar qualquer ato de ofício ou o pratica infringindo dever funcional==.", "2011"],
      ["§ 2º", "(Corrupção passiva privilegiada) Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, ==cedendo a pedido ou influência de outrem==:\nPena – ==detenção, de três meses a um ano, ou multa==.", "2014"]
    ], "Três verbos: solicitar, receber, aceitar promessa. § 2º não envolve vantagem: o funcionário só “cede a pedido” (o famoso jeitinho) → pena pequena."),

    A("319", "Prevaricação", [
      ["caput", "==Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei==, ==para satisfazer interesse ou sentimento pessoal==:\nPena – ==detenção, de três meses a um ano, e multa==.", "2011/13/23/24"]
    ], "A marca da prevaricação é o motivo: interesse ou SENTIMENTO PESSOAL (amizade, vingança, preguiça). Se for por pedido de outrem, é corrupção passiva privilegiada (317, § 2º)."),

    A("319-A", "Prevaricação imprópria (celular no presídio)", [
      ["caput", "Deixar o Diretor de Penitenciária e/ou agente público, de cumprir seu dever de ==vedar ao preso o acesso a aparelho telefônico, de rádio ou similar==, que permita a comunicação com outros presos ou com o ambiente externo:\nPena: detenção, de 3 (três) meses a 1 (um) ano."]
    ], ""),

    A("320", "Condescendência criminosa", [
      ["caput", "Deixar o funcionário, ==por indulgência==, de ==responsabilizar subordinado== que cometeu infração no exercício do cargo ou, quando lhe falte competência, ==não levar o fato ao conhecimento da autoridade competente==:\nPena – ==detenção, de quinze dias a um mês, ou multa==.", "2015/24"]
    ], "Indulgência = pena, tolerância com o subordinado. Uma das menores penas do Código (15 dias a 1 mês)."),

    A("321", "Advocacia administrativa", [
      ["caput", "==Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário==:\nPena – ==detenção, de um a três meses, ou multa==.", "2010/14/18/23"],
      ["Parágrafo único", "Se o ==interesse é ilegítimo==:\nPena – ==detenção, de três meses a um ano, além da multa==.", "2010"]
    ], "Patrocinar = defender, “fazer lobby”. O crime existe mesmo que o interesse seja legítimo; se for ilegítimo, a pena aumenta."),

    A("322", "Violência arbitrária", [
      ["caput", "Praticar violência, no exercício de função ou a pretexto de exercê-la:\nPena – detenção, de seis meses a três anos, ==além da pena correspondente à violência==."]
    ], ""),

    A("323", "Abandono de função", [
      ["caput", "==Abandonar cargo público, fora dos casos permitidos em lei==:\nPena – ==detenção, de quinze dias a um mês, ou multa==.", "2023"],
      ["§ 1º", "Se do fato ==resulta prejuízo público==:\nPena – ==detenção, de três meses a um ano, e multa==.", "2010/17/23"],
      ["§ 2º", "Se o fato ocorre em lugar compreendido na ==faixa de fronteira==:\nPena – ==detenção, de um a três anos, e multa==.", "2010/17"]
    ], "Escada de penas: simples (15 dias a 1 mês) → com prejuízo público (3 meses a 1 ano) → faixa de fronteira (1 a 3 anos)."),

    A("324", "Exercício funcional ilegalmente antecipado ou prolongado", [
      ["caput", "Entrar no exercício de função pública ==antes de satisfeitas as exigências legais==, ou continuar a exercê-la, sem autorização, ==depois de saber oficialmente que foi exonerado, removido, substituído ou suspenso==:\nPena – detenção, de quinze dias a um mês, ou multa."]
    ], ""),

    A("325", "Violação de sigilo funcional", [
      ["caput", "==Revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo==, ou facilitar-lhe a revelação:\nPena – detenção, de seis meses a dois anos, ou multa, se o fato não constitui crime mais grave."],
      ["§ 1º", "Nas mesmas penas deste artigo incorre quem:\nI – permite ou facilita, mediante atribuição, fornecimento e ==empréstimo de senha== ou qualquer outra forma, o acesso de pessoas não autorizadas a sistemas de informações ou banco de dados da Administração Pública;\nII – se utiliza, indevidamente, do acesso restrito."],
      ["§ 2º", "Se da ação ou omissão ==resulta dano== à Administração Pública ou a outrem:\nPena – ==reclusão, de 2 (dois) a 6 (seis) anos, e multa==."]
    ], "Emprestar a senha do sistema para pessoa não autorizada também é violação de sigilo funcional (§ 1º, I)."),

    A("326", "Violação do sigilo de proposta de concorrência", [
      ["caput", "Devassar o sigilo de proposta de concorrência pública, ou proporcionar a terceiro o ensejo de devassá-lo:\nPena – detenção, de três meses a um ano, e multa."]
    ], ""),

    A("327", "Funcionário público (conceito penal)", [
      ["caput", "Considera-se funcionário público, para os efeitos penais, quem, ==embora transitoriamente ou sem remuneração==, exerce ==cargo, emprego ou função pública==.", "2014"],
      ["§ 1º", "==Equipara-se a funcionário público== quem exerce cargo, emprego ou função em ==entidade paraestatal==, e quem trabalha para ==empresa prestadora de serviço contratada ou conveniada para a execução de atividade típica da Administração Pública==.", "2014"],
      ["§ 2º", "A pena será ==aumentada da terça parte== quando os autores dos crimes previstos neste Capítulo forem ocupantes de ==cargos em comissão ou de função de direção ou assessoramento== de órgão da administração direta, sociedade de economia mista, empresa pública ou fundação instituída pelo poder público.", "2014"]
    ], "Conceito amplo: mesário, jurado e estagiário também podem ser funcionários para o Direito Penal (transitório e sem remuneração). Cargo em comissão/direção/assessoramento → +1/3.")
  ]},

  // ------------------------------------------------------------
  { titulo: "Capítulo II – Dos crimes praticados por particular contra a Administração em geral",
    arts: [
    A("328", "Usurpação de função pública", [
      ["caput", "==Usurpar o exercício de função pública==:\nPena – ==detenção, de três meses a dois anos, e multa==.", "2018/24"],
      ["Parágrafo único", "Se do fato o agente ==aufere vantagem==:\nPena – ==reclusão, de dois a cinco anos, e multa==."]
    ], "Usurpar = exercer a função como se fosse funcionário, sem ser. Com vantagem, vira reclusão de 2 a 5 anos."),

    A("329", "Resistência", [
      ["caput", "==Opor-se à execução de ato legal, mediante violência ou ameaça== a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio:\nPena – ==detenção, de dois meses a dois anos==.", "2006/24"],
      ["§ 1º", "Se o ato, em razão da resistência, ==não se executa==:\nPena – ==reclusão, de um a três anos==.", "2007/12"],
      ["§ 2º", "As penas deste artigo são aplicáveis ==sem prejuízo das correspondentes à violência==.", "2012"]
    ], "Resistência exige VIOLÊNCIA ou AMEAÇA. Sem isso, apenas descumprir a ordem é desobediência (art. 330). Se o ato não se executa, a pena vira reclusão."),

    A("330", "Desobediência", [
      ["caput", "==Desobedecer a ordem legal de funcionário público==:\nPena – ==detenção, de quinze dias a seis meses, e multa==.", "2006/07"]
    ], "Desobediência = não cumprir, sem violência. A ordem tem que ser LEGAL."),

    A("331", "Desacato", [
      ["caput", "==Desacatar funcionário público no exercício da função ou em razão dela==:\nPena – ==detenção, de seis meses a dois anos, ou multa==.", "2007/18/24"]
    ], "Desacatar = humilhar, ofender, desprestigiar o funcionário por causa da função."),

    A("332", "Tráfico de influência", [
      ["caput", "Solicitar, exigir, cobrar ou obter, para si ou para outrem, vantagem ou promessa de vantagem, ==a pretexto de influir em ato praticado por funcionário público== no exercício da função:\nPena – reclusão, de 2 (dois) a 5 (cinco) anos, e multa."],
      ["Parágrafo único", "A pena é ==aumentada da metade==, se o agente alega ou insinua que a vantagem é também destinada ao funcionário."]
    ], "Compare com a exploração de prestígio (art. 357): lá a influência alegada é sobre juiz, jurado, MP, testemunha etc., e o aumento é de 1/3. Aqui é sobre funcionário público em geral, e o aumento é da METADE."),

    A("333", "Corrupção ativa", [
      ["caput", "==Oferecer ou prometer vantagem indevida a funcionário público==, para determiná-lo a praticar, omitir ou retardar ato de ofício:\nPena – ==reclusão, de 2 (dois) a 12 (doze) anos, e multa==.", "2018"],
      ["Parágrafo único", "A pena é ==aumentada de um terço==, se, em razão da vantagem ou promessa, o funcionário retarda ou omite ato de ofício, ou o pratica infringindo dever funcional."]
    ], "Corrupção ativa (particular): oferecer/prometer. Passiva (funcionário): solicitar/receber/aceitar. Se o particular apenas cede a uma exigência do funcionário, não há corrupção ativa: a vítima é ele, e o funcionário comete concussão."),

    A("336", "Inutilização de edital ou de sinal", [
      ["caput", "==Rasgar ou, de qualquer forma, inutilizar ou conspurcar edital afixado por ordem de funcionário público==; ==violar ou inutilizar selo ou sinal== empregado, por determinação legal ou por ordem de funcionário público, para identificar ou cerrar qualquer objeto:\nPena – ==detenção, de um mês a um ano, ou multa==.", "2023/24"]
    ], "Conspurcar = sujar, manchar. Ex.: rasgar o edital de leilão afixado no fórum."),

    A("337", "Subtração ou inutilização de livro ou documento", [
      ["caput", "==Subtrair, ou inutilizar, total ou parcialmente, livro oficial, processo ou documento confiado à custódia de funcionário==, em razão de ofício, ou de particular em serviço público:\nPena – ==reclusão, de dois a cinco anos==, se o fato não constitui crime mais grave.", "2023/24"]
    ], "Praticado por PARTICULAR. O funcionário que tem a guarda e extravia responde pelo art. 314.")
  ]},

  // ------------------------------------------------------------
  { titulo: "Capítulo III – Dos crimes contra a Administração da Justiça",
    nota: "Em 2014 a prova pediu quais crimes fazem parte deste capítulo.",
    notaAnos: "2014",
    arts: [
    A("339", "Denunciação caluniosa", [
      ["caput", "==Dar causa à instauração== de inquérito policial, de procedimento investigatório criminal, de processo judicial, de processo administrativo disciplinar, de inquérito civil ou de ação de improbidade administrativa contra alguém, imputando-lhe crime, infração ético-disciplinar ou ato ímprobo ==de que o sabe inocente==:\nPena – ==reclusão, de dois a oito anos, e multa==.", "2006/07/13/14/17/18/21/24"],
      ["§ 1º", "A pena é ==aumentada de sexta parte==, se o agente se serve de ==anonimato ou de nome suposto==.", "2007/11/24"],
      ["§ 2º", "A pena é ==diminuída de metade==, se a imputação é de prática de ==contravenção==.", "2011/23"]
    ], "O mais cobrado do capítulo. Aqui há uma pessoa determinada acusada (“contra alguém”), e o agente SABE que ela é inocente. Anonimato → +1/6; contravenção → −1/2."),

    A("340", "Comunicação falsa de crime ou de contravenção", [
      ["caput", "==Provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou de contravenção que sabe não se ter verificado==:\nPena – ==detenção, de um a seis meses, ou multa==.", "2007/11/14/18/24"]
    ], "Diferença para o 339: aqui NÃO se aponta um culpado; só se inventa um crime que não aconteceu."),

    A("341", "Autoacusação falsa", [
      ["caput", "==Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem==:\nPena – ==detenção, de três meses a dois anos, ou multa==.", "2014/15/18/23/24"]
    ], "Só vale para CRIME (não contravenção). Ex.: assumir a culpa no lugar do filho."),

    A("342", "Falso testemunho ou falsa perícia", [
      ["caput", "==Fazer afirmação falsa, ou negar ou calar a verdade== como ==testemunha, perito, contador, tradutor ou intérprete== em processo judicial, ou administrativo, inquérito policial, ou em juízo arbitral:\nPena – ==reclusão, de 2 (dois) a 4 (quatro) anos, e multa==.", "2010/17/18/24"],
      ["§ 1º", "As penas ==aumentam-se de um sexto a um terço==, se o crime é praticado ==mediante suborno== ou se cometido com o fim de obter prova destinada a produzir efeito em ==processo penal==, ou em processo civil em que for parte entidade da administração pública direta ou indireta.", "2017"],
      ["§ 2º", "==O fato deixa de ser punível se, antes da sentença no processo em que ocorreu o ilícito, o agente se retrata ou declara a verdade==.", "2007/13/17/23/24"]
    ], "Três condutas: afirmar o falso, negar a verdade ou calar a verdade. Retratação ANTES DA SENTENÇA do processo em que mentiu → deixa de ser punível (cai muito)."),

    A("343", "Corrupção ativa de testemunha, perito etc.", [
      ["caput", "==Dar, oferecer ou prometer dinheiro ou qualquer outra vantagem a testemunha, perito, contador, tradutor ou intérprete==, para fazer afirmação falsa, negar ou calar a verdade em depoimento, perícia, cálculos, tradução ou interpretação:\nPena – ==reclusão, de três a quatro anos, e multa==.", "2014/21"],
      ["Parágrafo único", "As penas aumentam-se de um sexto a um terço, se o crime é cometido com o fim de obter prova destinada a produzir efeito em processo penal ou em processo civil em que for parte entidade da administração pública direta ou indireta."]
    ], "Quem suborna a testemunha responde aqui (pena maior: 3 a 4 anos); a testemunha subornada responde pelo 342 com aumento."),

    A("344", "Coação no curso do processo", [
      ["caput", "==Usar de violência ou grave ameaça==, com o fim de favorecer interesse próprio ou alheio, ==contra autoridade, parte, ou qualquer outra pessoa que funciona ou é chamada a intervir em processo== judicial, policial ou administrativo, ou em juízo arbitral:\nPena – ==reclusão, de um a quatro anos, e multa, além da pena correspondente à violência==.", "2021"],
      ["Parágrafo único", "A pena ==aumenta-se de 1/3 (um terço) até a metade== se o processo envolver ==crime contra a dignidade sexual==.", "2023"]
    ], "Aumento de 1/3 até a metade quando o processo é de crime contra a dignidade sexual."),

    A("345", "Exercício arbitrário das próprias razões", [
      ["caput", "==Fazer justiça pelas próprias mãos, para satisfazer pretensão, embora legítima==, salvo quando a lei o permite:\nPena – ==detenção, de quinze dias a um mês, ou multa, além da pena correspondente à violência==.", "2006/11/18/23/24"],
      ["Parágrafo único", "==Se não há emprego de violência, somente se procede mediante queixa==.", "2010/23/24"]
    ], "Mesmo que o direito seja LEGÍTIMO, cobrar “na marra” é crime. Sem violência = ação penal privada (queixa); com violência = ação pública."),

    A("346", "Subtração ou dano de coisa própria em poder de terceiro", [
      ["caput", "Tirar, suprimir, destruir ou danificar ==coisa própria==, que se acha em poder de terceiro por determinação judicial ou convenção:\nPena – detenção, de seis meses a dois anos, e multa."]
    ], ""),

    A("347", "Fraude processual", [
      ["caput", "==Inovar artificiosamente==, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, ==com o fim de induzir a erro o juiz ou o perito==:\nPena – ==detenção, de três meses a dois anos, e multa==.", "2006/12/14/24"],
      ["Parágrafo único", "Se a inovação se destina a produzir efeito em ==processo penal, ainda que não iniciado==, as penas ==aplicam-se em dobro==.", "2010/12/23"]
    ], "Ex.: limpar a cena para enganar a perícia. Processo PENAL (mesmo não iniciado) → pena em DOBRO."),

    A("357", "Exploração de prestígio", [
      ["caput", "==Solicitar ou receber dinheiro ou qualquer outra utilidade, a pretexto de influir em juiz, jurado, órgão do Ministério Público, funcionário de justiça, perito, tradutor, intérprete ou testemunha==:\nPena – ==reclusão, de um a cinco anos, e multa==.", "2006/07/11/12/15/18/21/24"],
      ["Parágrafo único", "As penas ==aumentam-se de um terço==, se o agente ==alega ou insinua que o dinheiro ou utilidade também se destina== a qualquer das pessoas referidas neste artigo.", "2006/18"]
    ], "Um dos campeões de cobrança. Verbos: solicitar ou receber. Aumento de 1/3 (no tráfico de influência, art. 332, o aumento é da metade)."),

    A("359", "Desobediência a decisão judicial sobre perda ou suspensão de direito", [
      ["caput", "==Exercer função, atividade, direito, autoridade ou múnus, de que foi suspenso ou privado por decisão judicial==:\nPena – ==detenção, de três meses a dois anos, ou multa==.", "2007/23/24"]
    ], "Ex.: continuar dirigindo profissionalmente depois de ter o direito suspenso por decisão judicial.")
  ]}

  ]
});
})();
