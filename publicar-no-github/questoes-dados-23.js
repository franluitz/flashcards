// =============================================================
// QUESTÕES INÉDITAS – LOTE 23: casos no estilo da prova atual (VUNESP)
// Direito Penal e Direito Processual Penal
// Cada questão conta um caso; as erradas trocam uma palavra, um prazo
// ou o nome do crime. A 1ª alternativa da lista é a CERTA: a função S
// distribui o gabarito entre A e E (posição fixa por questão).
// hist = true: aparece no botão "Casos no estilo da prova atual".
// =============================================================
window.S_CASO = function (prefixo) {
    let n = 0;
    return function (d, ref, enun, alt, exp, lei) {
        n++;
        const alvo = (n * 3 + prefixo.length) % 5;
        const a = alt.slice(1);
        a.splice(alvo, 0, alt[0]);
        QUESTOES.push({ id: prefixo + n, d, ref, enun, alt: a, resp: alvo, exp, lei, tj: false, hist: true });
    };
};
(function () {
const P = "Direito Penal", PP = "Direito Processual Penal";
const C = n => "CP, " + n, D = n => "CPP, " + n;
let S = window.S_CASO("q23-pen-");

// ===================== DIREITO PENAL =====================
S(P, C("art. 297, § 2º"),
"Após a morte da tia, Bento encontrou na gaveta o testamento particular que ela havia redigido. Inconformado por ter recebido apenas um relógio, alterou o documento verdadeiro para fazer constar que também lhe caberia a casa de praia. Diante da situação hipotética, é correto afirmar que Bento praticou o crime de",
["falsificação de documento público, pois o testamento particular é equiparado a documento público para efeitos penais.",
 "falsificação de documento particular, pois o testamento foi redigido sem a intervenção de tabelião ou de outro agente público.",
 "falsidade ideológica, pois a alteração recaiu sobre o conteúdo do documento, e não sobre a sua forma material.",
 "supressão de documento, pois a alteração fez desaparecer a vontade que a testadora havia declarado de forma válida.",
 "falsificação de documento particular, com a pena aumentada de um terço por se tratar de direito de herança."],
"A pegadinha está no nome: o testamento é PARTICULAR, mas a lei o equipara a documento PÚBLICO. Falsidade ideológica seria inserir declaração falsa em documento formalmente verdadeiro; aqui houve alteração material.",
"Art. 297, § 2º - Para os efeitos penais, equiparam-se a documento público o emanado de entidade paraestatal, o título ao portador ou transmissível por endosso, as ações de sociedade comercial, os livros mercantis e o testamento particular.");

S(P, C("art. 298, parágrafo único"),
"Lívia comprou um aparelho de gravação e, com dados obtidos na internet, fabricou um cartão de crédito em nome de terceiro. Antes de usá-lo, foi surpreendida pela polícia com o cartão pronto. Nessa situação, a conduta de Lívia",
["configura falsificação de documento particular, ao qual se equipara o cartão de crédito ou débito.",
 "configura falsificação de documento público, ao qual se equipara o cartão de crédito ou débito.",
 "é atípica, porque o crime somente se consuma com o efetivo uso do cartão em prejuízo de alguém.",
 "configura falsa identidade, porque o cartão trazia o nome de pessoa diversa da portadora.",
 "configura uso de documento falso na forma tentada, porque a polícia impediu a compra."],
"Cartão de crédito ou débito = documento PARTICULAR por equiparação. O crime de falsificação consuma-se com o falso, sem necessidade de uso.",
"Art. 298, parágrafo único. Para fins do disposto no caput, equipara-se a documento particular o cartão de crédito ou débito.");

S(P, C("art. 299, parágrafo único"),
"Otávio, funcionário público encarregado de lavrar certidões, prevaleceu-se do cargo e inseriu em documento público verdadeiro a declaração falsa de que seu cunhado havia prestado serviço voluntário, com o fim de criar obrigação para o órgão. À luz do Código Penal, Otávio responderá por",
["falsidade ideológica, com a pena aumentada de sexta parte por ter se prevalecido do cargo.",
 "falsidade ideológica, com a pena aumentada de um terço por ter se prevalecido do cargo.",
 "falsificação de documento público, com a pena aumentada de sexta parte por ser funcionário.",
 "prevaricação, pois praticou indevidamente ato de ofício para satisfazer interesse pessoal.",
 "falsidade de atestado médico ou certidão, por ter atestado fato inexistente em razão da função."],
"O documento é materialmente verdadeiro; falsa é a DECLARAÇÃO: falsidade ideológica. O aumento é de SEXTA PARTE (e não de um terço) quando o funcionário se prevalece do cargo ou quando a falsificação é de assentamento de registro civil.",
"Art. 299, parágrafo único - Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, ou se a falsificação ou alteração é de assentamento de registro civil, aumenta-se a pena de sexta parte.");

S(P, C("art. 301"),
"Helena, servidora de escola estadual, certificou falsamente, em razão da função, que Caio havia atuado como mesário, fato que o habilitou a obter isenção de serviço de caráter público. Caio nada pagou pelo favor. É correto afirmar que Helena praticou",
["certidão ou atestado ideologicamente falso, sem incidência de multa, pois não houve o fim de lucro.",
 "certidão ou atestado ideologicamente falso, com incidência obrigatória de multa, ainda que sem fim de lucro.",
 "falsidade ideológica, porque toda declaração falsa em documento público se enquadra nesse tipo penal.",
 "falsidade material de atestado ou certidão, porque a certidão foi emitida em papel oficial da escola.",
 "corrupção passiva privilegiada, porque cedeu a pedido de outrem sem receber nenhuma vantagem."],
"Funcionário que ATESTA OU CERTIFICA falsamente, em razão da função, fato que habilite alguém a cargo, isenção de ônus ou de serviço público: art. 301. A multa só entra se houver FIM DE LUCRO (§ 2º).",
"Art. 301 - Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância que habilite alguém a obter cargo público, isenção de ônus ou de serviço de caráter público, ou qualquer outra vantagem. (...) § 2º - Se o crime é praticado com o fim de lucro, aplica-se, além da pena privativa de liberdade, a de multa.");

S(P, C("arts. 307 e 308"),
"Parado em uma blitz, Ruan entregou ao policial, como se fosse sua, a carteira de identidade verdadeira do irmão gêmeo, que a havia cedido justamente para esse fim. Com base no Código Penal, é correto afirmar que",
["ambos respondem pelo mesmo crime, pois a lei pune tanto quem usa como próprio quanto quem cede a outrem documento de identidade alheia.",
 "apenas Ruan responde por crime, pois o ato de ceder o próprio documento de identidade a outra pessoa não é punido por nenhum dispositivo da lei penal.",
 "Ruan responde por uso de documento falso e o irmão, por falsificação de documento público, ambos com a mesma pena.",
 "nenhum dos dois responde por crime, pois o documento era verdadeiro e não passou por nenhuma espécie de alteração.",
 "Ruan responde por falsa identidade e o irmão, por favorecimento pessoal, por tê-lo auxiliado a iludir a autoridade."],
"Documento VERDADEIRO de outra pessoa usado como próprio: art. 308, que pune também quem CEDE. Falsa identidade (307) é atribuir-se identidade falsa sem usar documento alheio; uso de documento falso (304) exige papel falsificado.",
"Art. 308 - Usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia ou ceder a outrem, para que dele se utilize, documento dessa natureza, próprio ou de terceiro.");

S(P, C("art. 311-A"),
"Sônia, funcionária pública que atuava na impressão das provas de um concurso, repassou à sobrinha, para beneficiá-la, o conteúdo sigiloso do exame. A fraude foi descoberta antes da aplicação e não houve dano à Administração. A respeito do caso, é correto afirmar que Sônia",
["responde por fraude em certame de interesse público, com a pena aumentada de um terço por ser funcionária pública.",
 "responde por fraude em certame de interesse público, com a pena aumentada de metade por ser funcionária pública.",
 "não responde por fraude em certame de interesse público, porque a descoberta antes da prova impediu a consumação.",
 "responde por violação de sigilo funcional, crime que afasta a fraude em certame quando o agente é funcionário.",
 "responde por fraude em certame somente se ficar comprovado que a sobrinha foi aprovada no concurso."],
"Basta divulgar indevidamente o conteúdo sigiloso com o fim de beneficiar alguém. Dano à Administração só QUALIFICA (§ 2º). Funcionário público: aumento de 1/3 (§ 3º).",
"Art. 311-A. Utilizar ou divulgar, indevidamente, com o fim de beneficiar a si ou a outrem, ou de comprometer a credibilidade do certame, conteúdo sigiloso de: I - concurso público (...). § 3º Aumenta-se a pena de 1/3 (um terço) se o fato é cometido por funcionário público.");

S(P, C("art. 312, § 1º"),
"Nívea, escrevente lotada na 2ª Vara, sabia que o depósito da 5ª Vara ficava destrancado na troca de turno. Valendo-se do livre trânsito que o cargo lhe dava, entrou no local e levou um celular apreendido, bem de que não tinha a posse. É correto afirmar que Nívea praticou",
["peculato, pois subtraiu o bem valendo-se de facilidade que lhe proporcionava a qualidade de funcionária.",
 "furto simples, pois não tinha a posse do bem em razão do cargo, requisito de todas as formas de peculato.",
 "peculato culposo, pois se aproveitou do descuido do servidor responsável pela guarda do depósito.",
 "furto qualificado, pois o abuso de confiança substitui a condição de funcionária na definição do crime.",
 "peculato mediante erro de outrem, pois se beneficiou da falha de quem deixou aberto o depósito."],
"É o peculato-FURTO: o funcionário NÃO tem a posse, mas subtrai valendo-se da facilidade do cargo. A posse em razão do cargo só é exigida no caput (apropriação ou desvio).",
"Art. 312, § 1º - Aplica-se a mesma pena, se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário.");

S(P, C("art. 312, §§ 2º e 3º"),
"Por esquecer aberta a sala de bens apreendidos, o servidor Ivo concorreu culposamente para que terceiro furtasse um notebook. Processado por peculato culposo, foi condenado e, um mês depois do trânsito em julgado da sentença, reparou integralmente o dano. Nesse caso, a reparação",
["reduz de metade a pena imposta, por ter ocorrido depois da sentença irrecorrível.",
 "extingue a punibilidade, por ter sido integral e espontânea, ainda que tardia.",
 "reduz a pena de um a dois terços, por ter ocorrido depois da sentença irrecorrível.",
 "não produz efeito penal, por ter ocorrido depois da sentença irrecorrível.",
 "converte a pena de detenção em multa, por se tratar de crime culposo."],
"Peculato CULPOSO: reparou ANTES da sentença irrecorrível = extingue a punibilidade; reparou DEPOIS = reduz de METADE. No peculato doloso esse benefício não existe.",
"Art. 312, § 3º - No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.");

S(P, C("art. 313"),
"Um contribuinte, confuso com os guichês, entregou por engano ao servidor Plínio R$ 800,00 que deveriam ser pagos em outro setor. Plínio, que estava no exercício do cargo e nada fez para causar o engano, percebeu o erro e ficou com o dinheiro. Plínio praticou o crime de",
["peculato mediante erro de outrem.",
 "peculato culposo.",
 "corrupção passiva privilegiada, em concurso.",
 "excesso de exação.",
 "concussão."],
"O dinheiro chegou ao servidor, no exercício do cargo, por ERRO DE OUTREM (que ele não provocou), e ele se apropriou. Não houve exigência (concussão), nem solicitação ou recebimento de vantagem em razão da função (corrupção).",
"Art. 313 - Apropriar-se de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem: Pena - reclusão, de um a quatro anos, e multa.");

S(P, C("arts. 313-A e 313-B"),
"Considere duas situações: (1) Dora, funcionária autorizada a operar o banco de dados de multas, excluiu indevidamente dados corretos para livrar o namorado do pagamento; (2) Elias, funcionário sem autorização da autoridade competente, alterou o próprio programa de informática do órgão, por curiosidade. É correto afirmar que",
["Dora praticou inserção de dados falsos em sistema de informações e Elias, modificação ou alteração não autorizada de sistema de informações.",
 "Dora praticou modificação ou alteração não autorizada de sistema de informações e Elias, inserção de dados falsos em sistema de informações.",
 "ambos praticaram inserção de dados falsos em sistema de informações, sendo a pena de Elias reduzida pela falta de intenção de lucro.",
 "somente Dora praticou crime, pois a alteração de programa só é punida quando causa dano para a Administração ou para o administrado.",
 "ambos praticaram modificação ou alteração não autorizada de sistema de informações, pois nenhum deles tinha ordem para agir."],
"313-A: funcionário AUTORIZADO mexe nos DADOS com o fim de vantagem ou dano (inserir falso OU excluir correto). 313-B: funcionário SEM autorização mexe no SISTEMA ou PROGRAMA. O dano, no 313-B, só aumenta a pena (de 1/3 até metade).",
"Art. 313-A. Inserir ou facilitar, o funcionário autorizado, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas informatizados (...). Art. 313-B. Modificar ou alterar, o funcionário, sistema de informações ou programa de informática sem autorização ou solicitação de autoridade competente.");

S(P, C("art. 314"),
"Rosa, escrevente, tinha sob sua guarda, em razão do cargo, os autos físicos de uma ação. Para prejudicar a colega que sucederia na função, inutilizou parcialmente um livro oficial que estava em seu poder. O fato não constitui crime mais grave. É correto afirmar que Rosa praticou",
["extravio, sonegação ou inutilização de livro ou documento, ainda que a inutilização tenha sido apenas parcial.",
 "supressão de documento, pois destruiu documento verdadeiro de que não podia dispor em prejuízo alheio.",
 "subtração ou inutilização de livro ou documento, crime praticado contra a Administração em geral.",
 "extravio, sonegação ou inutilização de livro ou documento, na forma tentada, por não ter sido total o dano.",
 "prevaricação, pois agiu contra disposição expressa de lei para satisfazer sentimento pessoal."],
"Funcionário + guarda EM RAZÃO DO CARGO = art. 314, e a lei diz \"total ou parcialmente\". O art. 337 é o equivalente praticado por PARTICULAR; o 305 é crime contra a fé pública.",
"Art. 314 - Extraviar livro oficial ou qualquer documento, de que tem a guarda em razão do cargo; sonegá-lo ou inutilizá-lo, total ou parcialmente: Pena - reclusão, de um a quatro anos, se o fato não constitui crime mais grave.");

S(P, C("art. 316"),
"Aprovado em concurso, mas ainda sem tomar posse, Murilo procurou o dono de um bar e, em razão do cargo que assumiria na fiscalização, exigiu R$ 5.000,00 para não o incomodar no futuro. O comerciante recusou-se a pagar. É correto afirmar que Murilo praticou",
["concussão consumada, pois a exigência pode ocorrer antes de assumir a função e independe do pagamento.",
 "concussão tentada, pois a recusa do comerciante impediu que o agente recebesse a vantagem indevida.",
 "corrupção passiva consumada, pois a vantagem foi pedida em razão da função que ainda iria exercer.",
 "extorsão, pois quem ainda não tomou posse não pode praticar crime próprio de funcionário público.",
 "tráfico de influência, pois obteve promessa a pretexto de influir em ato de outro funcionário."],
"O verbo decide: EXIGIR = concussão; SOLICITAR ou RECEBER = corrupção passiva. A lei alcança quem está fora da função ou ainda não a assumiu, desde que em razão dela. É crime formal: consuma-se com a exigência.",
"Art. 316 - Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida: Pena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.");

S(P, C("art. 316, § 1º"),
"Fiscal de tributos, Raul exigiu de um comerciante imposto efetivamente devido. Para apressar o pagamento, colou na porta da loja um cartaz com a palavra \"caloteiro\", meio vexatório que a lei não autoriza. É correto afirmar que Raul praticou",
["excesso de exação, pois empregou na cobrança de tributo devido meio vexatório não autorizado em lei.",
 "excesso de exação, crime que somente existe quando o tributo exigido é indevido e o agente sabe disso.",
 "concussão, pois exigiu vantagem em razão da função que exercia, expondo o contribuinte à humilhação.",
 "violência arbitrária, pois constrangeu o comerciante no exercício da função, ainda que sem contato físico.",
 "fato atípico, pois o tributo era devido e a sua cobrança constitui dever legal do agente fiscal."],
"Duas formas de excesso de exação: (1) exigir tributo que sabe ou deveria saber INDEVIDO; (2) tributo DEVIDO, mas cobrado com meio VEXATÓRIO ou GRAVOSO não autorizado em lei. O caso é a segunda.",
"Art. 316, § 1º - Se o funcionário exige tributo ou contribuição social que sabe ou deveria saber indevido, ou, quando devido, emprega na cobrança meio vexatório ou gravoso, que a lei não autoriza: Pena - reclusão, de 3 (três) a 8 (oito) anos, e multa.");

S(P, C("art. 317, § 2º"),
"Atendendo a um pedido insistente do ex-chefe, a escrevente Bruna deixou de expedir um ofício, com infração de dever funcional. Ela não recebeu nem lhe foi prometida vantagem alguma, e agiu apenas por ceder à influência dele. É correto afirmar que Bruna praticou",
["corrupção passiva, na modalidade em que o agente cede a pedido ou influência de outrem.",
 "prevaricação, na modalidade em que o agente satisfaz interesse ou sentimento pessoal.",
 "condescendência criminosa, por ter agido com indulgência em relação ao ex-superior.",
 "advocacia administrativa, por ter patrocinado interesse privado perante a Administração.",
 "fato atípico, porque a corrupção passiva exige o recebimento ou a promessa de vantagem."],
"Cedeu a PEDIDO ou INFLUÊNCIA de outrem = corrupção passiva privilegiada (detenção de 3 meses a 1 ano, ou multa). Se o motivo fosse interesse ou sentimento PRÓPRIO, seria prevaricação.",
"Art. 317, § 2º - Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem: Pena - detenção, de três meses a um ano, ou multa.");

S(P, C("arts. 319 e 320"),
"A chefe de seção Marta descobriu que o subordinado Joel havia cometido infração no exercício do cargo. Com pena dele, por saber que tinha filhos pequenos, não o responsabilizou. Não tendo competência para punir, também não levou o fato à autoridade competente. Marta praticou o crime de",
["condescendência criminosa.",
 "prevaricação.",
 "favorecimento pessoal.",
 "corrupção passiva privilegiada.",
 "abandono de função."],
"Palavra-chave: INDULGÊNCIA (pena, tolerância) do superior com o SUBORDINADO que cometeu infração no exercício do cargo. A prevaricação é retardar ou deixar de praticar ato de ofício por interesse ou sentimento pessoal, sem essa relação específica.",
"Art. 320 - Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente: Pena - detenção, de quinze dias a um mês, ou multa.");

S(P, C("art. 321"),
"Valendo-se da qualidade de funcionária, Celina passou a pedir pessoalmente a colegas de outro setor que deferissem o alvará de um amigo comerciante. O pedido do amigo era legítimo, e ela nada recebeu. Diante disso, é correto afirmar que Celina",
["praticou advocacia administrativa, sendo a ilegitimidade do interesse apenas circunstância que agrava a pena.",
 "não praticou crime, pois o patrocínio só é punido quando o interesse privado defendido é ilegítimo.",
 "não praticou advocacia administrativa, crime que só pode ser cometido por funcionário que seja advogado inscrito na OAB.",
 "praticou tráfico de influência, por ter atuado a pretexto de influir em ato praticado por funcionário.",
 "praticou prevaricação, por ter atuado para satisfazer sentimento pessoal de amizade pelo comerciante."],
"O nome engana: não precisa ser advogado. Basta PATROCINAR interesse privado perante a Administração valendo-se da qualidade de funcionário. Interesse legítimo = 1 a 3 meses ou multa; ILEGÍTIMO = 3 meses a 1 ano, além da multa.",
"Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário: Pena - detenção, de um a três meses, ou multa. Parágrafo único - Se o interesse é ilegítimo: Pena - detenção, de três meses a um ano, além da multa.");

S(P, C("art. 325, § 1º"),
"Para agradar a um primo investigador particular, o escrevente Nilo emprestou-lhe a senha de acesso ao banco de dados do Tribunal. O primo chegou a entrar no sistema, mas nenhum dano resultou à Administração. Considerando que o fato não constitui crime mais grave, Nilo",
["responde por violação de sigilo funcional, pois permitir o acesso de pessoa não autorizada por meio de senha já é crime.",
 "responde por violação de sigilo funcional somente se houver dano à Administração ou a terceiro, o que não ocorreu.",
 "responde por modificação não autorizada de sistema de informações, por ter facilitado o ingresso de estranho no sistema.",
 "não responde por crime, pois a lei pune a revelação do fato sigiloso, e não o simples empréstimo de senha pessoal.",
 "responde por corrupção passiva privilegiada, por ter cedido a pedido de parente sem receber vantagem indevida."],
"O § 1º do art. 325 pune quem permite ou facilita, por empréstimo de SENHA, o acesso de pessoa não autorizada. O dano apenas QUALIFICA o crime (§ 2º: reclusão de 2 a 6 anos e multa).",
"Art. 325, § 1º Nas mesmas penas deste artigo incorre quem: I - permite ou facilita, mediante atribuição, fornecimento e empréstimo de senha ou qualquer outra forma, o acesso de pessoas não autorizadas a sistemas de informações ou banco de dados da Administração Pública.");

S(P, C("art. 327"),
"Tales, estagiário não remunerado de uma autarquia, e Vera, ocupante de cargo em comissão no mesmo órgão, desviaram juntos dinheiro público de que tinham a posse em razão da função. Para efeitos penais, é correto afirmar que",
["ambos são funcionários públicos, e a pena de Vera será aumentada da terça parte por ocupar cargo em comissão.",
 "ambos são funcionários públicos, e a pena de Vera será aumentada da sexta parte por ocupar cargo em comissão.",
 "somente Vera é funcionária pública, pois o conceito penal exige vínculo permanente ou remunerado com o Estado.",
 "somente Vera é funcionária pública, mas Tales responderá por peculato com a pena reduzida pela falta de remuneração.",
 "ambos são funcionários públicos por equiparação, sem aumento de pena, por integrarem a administração indireta."],
"Conceito penal é amplo: \"embora transitoriamente ou SEM REMUNERAÇÃO\". O aumento da TERÇA PARTE vale para cargo em comissão ou função de direção ou assessoramento.",
"Art. 327 - Considera-se funcionário público, para os efeitos penais, quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública. (...) § 2º - A pena será aumentada da terça parte quando os autores dos crimes previstos neste Capítulo forem ocupantes de cargos em comissão ou de função de direção ou assessoramento (...).");

S(P, C("arts. 329, 330 e 331"),
"Ao receber ordem legal do oficial de justiça para abrir o portão, Gérson limitou-se a cruzar os braços e a dizer, com educação, que não abriria. Não ameaçou, não agrediu nem ofendeu ninguém. É correto afirmar que Gérson praticou",
["desobediência, pois deixou de cumprir a ordem legal de funcionário público sem empregar violência ou ameaça.",
 "resistência, pois se opôs à execução de ato legal, conduta que dispensa o emprego de violência ou de grave ameaça.",
 "desacato, pois a recusa em cumprir a ordem na presença do funcionário representa menosprezo pela função.",
 "resistência na forma tentada, pois não conseguiu impedir de modo definitivo a execução do ato judicial.",
 "fato atípico, pois a recusa passiva e respeitosa a uma ordem não encontra previsão no Código Penal."],
"Recusa PASSIVA = desobediência. Com VIOLÊNCIA OU AMEAÇA = resistência. Com OFENSA à função = desacato.",
"Art. 329 - Opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo (...). Art. 330 - Desobedecer a ordem legal de funcionário público. Art. 331 - Desacatar funcionário público no exercício da função ou em razão dela.");

S(P, C("arts. 333 e 317"),
"No balcão do cartório, o advogado Saulo ofereceu R$ 300,00 ao escrevente Ciro para que retardasse a juntada de uma petição. Ciro recusou na hora e comunicou o fato ao juiz. Diante da situação hipotética, é correto afirmar que",
["Saulo praticou corrupção ativa consumada, e Ciro não praticou crime.",
 "Saulo praticou corrupção ativa tentada, e Ciro não praticou crime.",
 "Saulo praticou corrupção passiva consumada, e Ciro não praticou crime.",
 "Saulo praticou tráfico de influência, e Ciro praticou prevaricação.",
 "nenhum dos dois praticou crime, pois a petição foi juntada no prazo."],
"Corrupção ATIVA é do particular e consuma-se com o simples OFERECER ou PROMETER, mesmo recusado. Se o ato fosse retardado por causa da vantagem, a pena aumentaria de 1/3.",
"Art. 333 - Oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício: Pena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.");

S(P, C("arts. 332 e 357"),
"Denis cobrou R$ 2.000,00 da mãe de um réu dizendo que, por ser amigo de infância do JUIZ da causa, influiria na sentença. Insinuou ainda que parte do dinheiro iria para o próprio magistrado. Tudo era mentira. É correto afirmar que Denis praticou",
["exploração de prestígio, com a pena aumentada de um terço pela insinuação de que o dinheiro se destinava também ao juiz.",
 "tráfico de influência, com a pena aumentada de metade pela insinuação de que a vantagem se destinava também ao juiz.",
 "exploração de prestígio, com a pena aumentada de metade pela insinuação de que o dinheiro se destinava também ao juiz.",
 "corrupção ativa, com a pena aumentada de um terço, pois o dinheiro seria oferecido a funcionário público.",
 "tráfico de influência, sem aumento de pena, pois o juiz nem sequer soube do uso indevido do seu nome."],
"A pretexto de influir em JUIZ, jurado, MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha = EXPLORAÇÃO DE PRESTÍGIO (357, +1/3). Funcionário público em geral = TRÁFICO DE INFLUÊNCIA (332, +metade).",
"Art. 357 - Solicitar ou receber dinheiro ou qualquer outra utilidade, a pretexto de influir em juiz, jurado, órgão do Ministério Público, funcionário de justiça, perito, tradutor, intérprete ou testemunha (...). Parágrafo único - As penas aumentam-se de um terço, se o agente alega ou insinua que o dinheiro ou utilidade também se destina a qualquer das pessoas referidas neste artigo.");

S(P, C("art. 336"),
"Irritada com a cobrança judicial contra o marido, Olga foi ao fórum e rasgou, à vista de todos, o edital afixado por ordem do juiz. Também rompeu o lacre colocado por funcionário público, por determinação legal, para cerrar um armário. É correto afirmar que",
["as duas condutas se amoldam ao crime de inutilização de edital ou de sinal.",
 "só o ato de rasgar o edital se amolda ao crime de inutilização de edital ou de sinal.",
 "só o rompimento do lacre se amolda ao crime de inutilização de edital ou de sinal.",
 "as duas condutas se amoldam ao crime de subtração ou inutilização de documento.",
 "as duas condutas se amoldam ao crime de supressão de documento público."],
"O art. 336 reúne: rasgar, inutilizar ou conspurcar EDITAL afixado por ordem de funcionário público e violar ou inutilizar SELO ou SINAL empregado para identificar ou cerrar qualquer objeto.",
"Art. 336 - Rasgar ou, de qualquer forma, inutilizar ou conspurcar edital afixado por ordem de funcionário público; violar ou inutilizar selo ou sinal empregado, por determinação legal ou por ordem de funcionário público, para identificar ou cerrar qualquer objeto: Pena - detenção, de um mês a um ano, ou multa.");

S(P, C("arts. 339, 340 e 341"),
"Considere três situações: (1) Ana comunicou à polícia um roubo que sabia não ter acontecido, sem apontar autor; (2) Beto imputou ao vizinho, que sabia inocente, um furto, e o vizinho passou a ser investigado em inquérito policial; (3) Caio assumiu perante o delegado um crime inexistente. Os crimes praticados por Ana, Beto e Caio são, correta e respectivamente,",
["comunicação falsa de crime, denunciação caluniosa e autoacusação falsa.",
 "denunciação caluniosa, comunicação falsa de crime e autoacusação falsa.",
 "comunicação falsa de crime, calúnia e falso testemunho.",
 "autoacusação falsa, denunciação caluniosa e comunicação falsa de crime.",
 "comunicação falsa de crime, denunciação caluniosa e favorecimento pessoal."],
"SEM autor determinado = comunicação falsa (340). COM pessoa determinada que sabe inocente, dando causa a investigação = denunciação caluniosa (339). A SI MESMO = autoacusação falsa (341).",
"Art. 340 - Provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou de contravenção que sabe não se ter verificado. Art. 341 - Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem.");

S(P, C("art. 339, §§ 1º e 2º"),
"Servindo-se de anonimato, Zilda deu causa à instauração de inquérito policial contra a ex-sócia, imputando-lhe prática de CONTRAVENÇÃO de que a sabia inocente. Com base no Código Penal, Zilda responderá por denunciação caluniosa, com a pena",
["aumentada de sexta parte pelo anonimato e diminuída de metade por se tratar de contravenção.",
 "aumentada de um terço pelo anonimato e diminuída de metade por se tratar de contravenção.",
 "aumentada de sexta parte pelo anonimato e diminuída de um terço por se tratar de contravenção.",
 "aumentada de sexta parte pelo anonimato, sem diminuição, pois a lei não distingue a contravenção.",
 "diminuída de metade por se tratar de contravenção, sem aumento, pois o anonimato é irrelevante."],
"Anonimato ou nome suposto: + SEXTA PARTE (§ 1º). Imputação de contravenção: - METADE (§ 2º).",
"Art. 339, § 1º - A pena é aumentada de sexta parte, se o agente se serve de anonimato ou de nome suposto. § 2º - A pena é diminuída de metade, se a imputação é de prática de contravenção.");

S(P, C("arts. 342 e 343"),
"Em ação penal, Lauro deu R$ 1.000,00 à testemunha Mirela para que ela negasse a verdade em seu depoimento. Mirela mentiu em juízo, mas, arrependida, retratou-se e declarou a verdade antes da sentença daquele processo. É correto afirmar que",
["o fato deixa de ser punível quanto a Mirela, mas Lauro continua respondendo por crime próprio de quem dá dinheiro a testemunha.",
 "o fato deixa de ser punível quanto a Mirela e, por consequência, também quanto a Lauro, em razão da retratação feita antes da sentença.",
 "a retratação apenas reduz a pena de Mirela, de um sexto a um terço, e não aproveita a Lauro, que não prestou depoimento.",
 "a retratação de Mirela é ineficaz, pois deveria ter ocorrido antes do encerramento da audiência em que ela mentiu.",
 "Mirela e Lauro respondem por falso testemunho em coautoria, sendo a retratação apenas uma atenuante genérica."],
"Retratação ANTES DA SENTENÇA no processo em que ocorreu o ilícito: o fato deixa de ser punível (342, § 2º). Quem dá, oferece ou promete dinheiro responde pelo art. 343, crime autônomo.",
"Art. 342, § 2º O fato deixa de ser punível se, antes da sentença no processo em que ocorreu o ilícito, o agente se retrata ou declara a verdade. Art. 343. Dar, oferecer ou prometer dinheiro ou qualquer outra vantagem a testemunha, perito, contador, tradutor ou intérprete, para fazer afirmação falsa, negar ou calar a verdade (...).");

S(P, C("art. 344"),
"Réu em processo ADMINISTRATIVO, Fausto ameaçou gravemente a servidora que nele atuava, a fim de favorecer interesse próprio. A defesa sustentou que o crime de coação no curso do processo só alcança processos judiciais. A tese da defesa está",
["incorreta, pois o crime abrange processo judicial, policial ou administrativo, ou juízo arbitral.",
 "incorreta, pois o crime abrange processo judicial ou administrativo, excluídos o policial e o juízo arbitral.",
 "correta, pois a coação exercida em processo administrativo configura apenas o crime de ameaça.",
 "correta, pois a coação exercida contra servidor em processo administrativo configura desacato.",
 "incorreta, desde que da ameaça tenha resultado efetivo prejuízo para o andamento do processo."],
"O art. 344 protege autoridade, parte ou qualquer pessoa que intervenha em processo JUDICIAL, POLICIAL ou ADMINISTRATIVO, ou em JUÍZO ARBITRAL. Exige violência ou GRAVE ameaça, e não exige resultado.",
"Art. 344 - Usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte, ou qualquer outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo, ou em juízo arbitral.");

S(P, C("art. 345"),
"Cansado de esperar a devolução da bicicleta que havia emprestado, Téo entrou no quintal do vizinho, sem violência, e a levou de volta, embora a lei não lhe permitisse agir assim. A pretensão de Téo era legítima. É correto afirmar que",
["houve exercício arbitrário das próprias razões, que, por não ter havido violência, somente se procede mediante queixa.",
 "houve exercício arbitrário das próprias razões, que se procede mediante ação pública, com ou sem o emprego de violência.",
 "houve exercício arbitrário das próprias razões, que, por não ter havido violência, se procede mediante representação.",
 "não houve crime, pois a legitimidade da pretensão autoriza a retomada do bem, desde que feita sem violência.",
 "houve furto, pois a retomada do bem sem autorização judicial afasta a legitimidade da pretensão do dono."],
"O crime existe ainda que a pretensão seja LEGÍTIMA. Sem violência = QUEIXA (ação privada). Com violência = ação pública, além da pena correspondente à violência.",
"Art. 345 - Fazer justiça pelas próprias mãos, para satisfazer pretensão, embora legítima, salvo quando a lei o permite (...). Parágrafo único - Se não há emprego de violência, somente se procede mediante queixa.");

S(P, C("art. 347"),
"Antes mesmo de instaurado o processo penal, Vânia lavou o piso e trocou os móveis da sala onde houvera um crime, com o fim de induzir o perito a erro. É correto afirmar que Vânia praticou fraude processual,",
["aplicando-se as penas em dobro, ainda que o processo penal não tenha sido iniciado.",
 "aplicando-se as penas em dobro somente se o processo penal já estiver iniciado.",
 "aplicando-se as penas aumentadas de um terço, por se destinar a processo penal.",
 "aplicando-se as penas do caput, pois a pena em dobro se restringe ao processo civil.",
 "na forma tentada, pois o crime pressupõe a existência de processo já em andamento."],
"No processo CIVIL ou ADMINISTRATIVO exige-se a pendência (\"na pendência de processo\"). Se a inovação se destina a processo PENAL, ainda que NÃO INICIADO, as penas aplicam-se em DOBRO.",
"Art. 347 - Inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito (...). Parágrafo único - Se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado, as penas aplicam-se em dobro.");

S(P, C("arts. 359 e 324"),
"Por decisão judicial, Heitor, servidor municipal, foi suspenso do exercício da função pública. Mesmo assim, continuou despachando no gabinete, como se nada houvesse. Ciente da decisão, Heitor praticou o crime de",
["desobediência a decisão judicial sobre perda ou suspensão de direito.",
 "exercício funcional ilegalmente antecipado ou prolongado.",
 "usurpação de função pública.",
 "abandono de função.",
 "desobediência comum, prevista entre os crimes praticados por particular."],
"A palavra que decide é JUDICIAL: exercer função de que foi suspenso ou privado por DECISÃO JUDICIAL = art. 359. Se a comunicação de exoneração, remoção, substituição ou suspensão fosse OFICIAL (administrativa), seria o art. 324.",
"Art. 359 - Exercer função, atividade, direito, autoridade ou múnus, de que foi suspenso ou privado por decisão judicial: Pena - detenção, de três meses a dois anos, ou multa.");

// ===================== PROCESSO PENAL =====================
S = window.S_CASO("q23-ppe-");

S(PP, D("arts. 252 e 254"),
"A juíza Márcia recebeu dois processos criminais: no primeiro, seu primo, parente colateral de quarto grau, atuou como delegado; no segundo, ela própria havia servido como testemunha dos fatos. À luz do Código de Processo Penal, é correto afirmar que Márcia",
["está impedida apenas no segundo processo, pois no primeiro o parentesco ultrapassa o terceiro grau.",
 "está impedida nos dois processos, pois o parentesco colateral gera impedimento até o quarto grau, inclusive.",
 "é suspeita no primeiro processo e impedida no segundo, em razão do parentesco e do testemunho.",
 "é suspeita nos dois processos, devendo a parte recusá-la, sob pena de preclusão da matéria.",
 "está impedida apenas no primeiro processo, pois ter sido testemunha gera mera suspeição."],
"Impedimento por parentesco: linha reta ou colateral até o TERCEIRO grau; primo é 4º grau. Ter servido como testemunha é IMPEDIMENTO (art. 252, II).",
"Art. 252. O juiz não poderá exercer jurisdição no processo em que: I - tiver funcionado seu cônjuge ou parente, consanguíneo ou afim, em linha reta ou colateral até o terceiro grau, inclusive, como defensor ou advogado, órgão do Ministério Público, autoridade policial, auxiliar da justiça ou perito; II - ele próprio houver desempenhado qualquer dessas funções ou servido como testemunha.");

S(PP, D("art. 256"),
"Descontente com o juiz da causa, o réu Alan injuriou-o de propósito no corredor do fórum e, em seguida, arguiu a suspeição do magistrado por inimizade capital. De acordo com o Código de Processo Penal, a suspeição",
["não poderá ser declarada nem reconhecida, pois a parte deu motivo para criá-la de propósito.",
 "deverá ser declarada de ofício, pois a inimizade capital dispensa a análise da sua origem.",
 "poderá ser reconhecida, desde que a injúria seja comprovada por ao menos duas testemunhas.",
 "converte-se em impedimento, por se tratar de fato ocorrido depois de iniciado o processo.",
 "poderá ser reconhecida somente pelo tribunal, por meio de recurso em sentido estrito."],
"Ninguém se beneficia da própria provocação: se a parte injuriar o juiz ou, de propósito, der motivo, a suspeição não pode ser declarada nem reconhecida.",
"Art. 256. A suspeição não poderá ser declarada nem reconhecida, quando a parte injuriar o juiz ou de propósito der motivo para criá-la.");

S(PP, D("art. 265"),
"Sem justo motivo e sem nada comunicar ao juiz, o advogado Régis abandonou a defesa de Wagner no meio da instrução. Conforme a redação ATUAL do Código de Processo Penal, é correto afirmar que Régis",
["responderá por infração disciplinar perante o órgão correicional competente, e Wagner será intimado para constituir novo defensor, se quiser.",
 "pagará multa de dez a cem salários mínimos fixada pelo juiz, e Wagner será intimado para constituir novo defensor, se quiser.",
 "responderá por infração disciplinar perante o órgão correicional competente, e o juiz nomeará de imediato defensor dativo, sem ouvir Wagner.",
 "pagará multa de dez a cem salários mínimos, sem prejuízo das demais sanções cabíveis, e o processo ficará suspenso por trinta dias.",
 "não sofrerá sanção, pois o abandono da causa é direito do advogado, bastando a posterior justificativa por escrito."],
"ATUALIZAÇÃO: a Lei 14.752/2023 acabou com a multa de 10 a 100 salários mínimos. Hoje: infração DISCIPLINAR. E o acusado é intimado para constituir novo defensor; só se não for localizado nomeia-se defensor público ou dativo. Questões antigas ainda trazem a multa.",
"Art. 265. O defensor não poderá abandonar o processo sem justo motivo, previamente comunicado ao juiz, sob pena de responder por infração disciplinar perante o órgão correicional competente. (Redação dada pela Lei nº 14.752, de 2023)");

S(PP, D("arts. 351, 353 e 360"),
"Em uma mesma ação penal, foram denunciados: Abel, residente em outra comarca, em endereço certo e fora do território do juiz processante; e Brás, preso em penitenciária da própria comarca. De acordo com o Código de Processo Penal, as citações devem ser feitas",
["por carta precatória, quanto a Abel, e pessoalmente, quanto a Brás.",
 "por edital, quanto a Abel, e por intermédio do diretor do presídio, quanto a Brás.",
 "por carta precatória, quanto a Abel, e por requisição ao diretor do presídio, quanto a Brás.",
 "por carta rogatória, quanto a Abel, e pessoalmente, quanto a Brás.",
 "por hora certa, quanto a Abel, e por edital, quanto a Brás."],
"Réu PRESO: citação PESSOAL (art. 360), e não por meio do diretor. Quem é citado por intermédio do chefe é o MILITAR. Fora da jurisdição, em lugar certo: PRECATÓRIA.",
"Art. 353. Quando o réu estiver fora do território da jurisdição do juiz processante, será citado mediante precatória. Art. 360. Se o réu estiver preso, será pessoalmente citado.");

S(PP, D("arts. 362 e 366"),
"Dois acusados deixaram de responder ao processo: Clóvis, que se ocultava para não ser citado e foi citado com hora certa; e Dimas, citado por edital por não ter sido encontrado. Nenhum compareceu nem constituiu advogado. É correto afirmar que",
["a Clóvis será nomeado defensor dativo, prosseguindo o processo; quanto a Dimas, ficam suspensos o processo e o prazo prescricional.",
 "a Dimas será nomeado defensor dativo, prosseguindo o processo; quanto a Clóvis, ficam suspensos o processo e o prazo prescricional.",
 "quanto a ambos ficam suspensos o processo e o prazo prescricional, pois as duas formas de citação são consideradas fictas.",
 "a ambos será nomeado defensor dativo, prosseguindo o processo, sem suspensão do prazo prescricional para qualquer deles.",
 "quanto a Dimas fica suspenso apenas o processo, continuando a correr o prazo prescricional; a Clóvis será nomeado defensor."],
"HORA CERTA (réu que se oculta): não compareceu, nomeia-se dativo e SEGUE. EDITAL (não encontrado) + não comparece + não constitui advogado: SUSPENDEM-SE o processo E a prescrição.",
"Art. 362, parágrafo único. Completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado defensor dativo. Art. 366. Se o acusado, citado por edital, não comparecer, nem constituir advogado, ficarão suspensos o processo e o curso do prazo prescricional (...).");

S(PP, D("art. 367"),
"Citada pessoalmente, Eloá apresentou resposta à acusação. Meses depois, mudou de residência e não comunicou o novo endereço ao juízo, razão pela qual não foi localizada para a audiência. Nessa situação, o processo",
["seguirá sem a presença da acusada.",
 "ficará suspenso, assim como o prazo prescricional.",
 "ficará suspenso até que ela seja citada por edital.",
 "seguirá, depois de nova citação com hora certa.",
 "será extinto, sem resolução do mérito."],
"Não confunda: suspensão é para quem foi citado por EDITAL (366). Citado ou intimado PESSOALMENTE que falta sem motivo ou muda de residência sem avisar: o processo segue sem a presença dele (367).",
"Art. 367. O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.");

S(PP, D("art. 370"),
"Em ação penal, o réu Jonas é defendido por advogado constituído, e a corré Kátia, por defensor nomeado. Foi proferida decisão da qual os defensores e o Ministério Público devem ser intimados. De acordo com o Código de Processo Penal, a intimação será feita",
["por publicação no órgão oficial, quanto ao advogado constituído, e pessoalmente, quanto ao defensor nomeado e ao Ministério Público.",
 "por publicação no órgão oficial, quanto aos dois defensores, e pessoalmente, apenas quanto ao Ministério Público.",
 "pessoalmente, quanto ao advogado constituído, e por publicação no órgão oficial, quanto ao defensor nomeado e ao Ministério Público.",
 "pessoalmente, quanto a todos, pois em matéria penal a publicação no órgão oficial não vale como intimação de defensor.",
 "por publicação no órgão oficial, quanto a todos, desde que conste o nome do acusado, sob pena de nulidade."],
"CONSTITUÍDO (e advogado do querelante e do assistente): PUBLICAÇÃO, com o nome do acusado. NOMEADO e MP: PESSOAL.",
"Art. 370, § 1º A intimação do defensor constituído, do advogado do querelante e do assistente far-se-á por publicação no órgão incumbido da publicidade dos atos judiciais da comarca, incluindo, sob pena de nulidade, o nome do acusado. (...) § 4º A intimação do Ministério Público e do defensor nomeado será pessoal.");

S(PP, D("art. 394"),
"O Ministério Público denunciou: Félix, por crime com pena máxima de exatamente 4 anos de reclusão; e Gilda, por crime com pena máxima de 3 anos de detenção. Não há previsão de rito especial para nenhum deles. Os procedimentos a serem observados são, correta e respectivamente,",
["comum ordinário e comum sumário.",
 "comum sumário e comum sumaríssimo.",
 "comum sumário e comum sumário.",
 "comum ordinário e comum sumaríssimo.",
 "especial e comum sumário."],
"IGUAL ou superior a 4 anos = ORDINÁRIO. INFERIOR a 4 = SUMÁRIO. Menor potencial ofensivo (até 2 anos) = SUMARÍSSIMO. O \"exatamente 4\" é a armadilha.",
"Art. 394, § 1º I - ordinário, quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 (quatro) anos de pena privativa de liberdade; II - sumário, quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos (...); III - sumaríssimo, para as infrações penais de menor potencial ofensivo, na forma da lei.");

S(PP, D("art. 394-A"),
"Vítima de violência doméstica, Irene acompanha o processo contra o agressor. No balcão, perguntou ao escrevente se haveria prioridade no andamento e se teria de pagar taxas. Com base no Código de Processo Penal, o escrevente informará corretamente que o processo",
["tem prioridade em todas as instâncias e independe do pagamento de custas, taxas ou despesas, salvo em caso de má-fé.",
 "tem prioridade em todas as instâncias, desde que a vítima a requeira, e independe de custas, salvo em caso de má-fé.",
 "tem prioridade apenas em primeira instância e independe do pagamento de custas, taxas ou despesas, salvo má-fé.",
 "tem prioridade em todas as instâncias, mas o pagamento de custas depende da comprovação de pobreza da vítima.",
 "não tem prioridade, reservada aos crimes hediondos, mas independe do pagamento de custas, taxas ou despesas."],
"Redação da Lei 14.994/2024: hediondo OU violência contra a mulher = prioridade em TODAS as instâncias, sem precisar de requerimento (a prova de 2025 usou exatamente essa troca). Isenção de custas, salvo má-fé.",
"Art. 394-A. Os processos que apurem a prática de crime hediondo ou violência contra a mulher terão prioridade de tramitação em todas as instâncias. § 1º Os processos que apurem violência contra a mulher independerão do pagamento de custas, taxas ou despesas processuais, salvo em caso de má-fé.");

S(PP, D("arts. 396 e 396-A"),
"Citado pessoalmente em processo de rito ordinário, Leandro deixou escoar o prazo sem apresentar resposta à acusação e sem constituir defensor. Diante disso, o juiz deverá",
["nomear defensor para oferecer a resposta, concedendo-lhe vista dos autos por 10 dias.",
 "nomear defensor para oferecer a resposta, concedendo-lhe vista dos autos por 5 dias.",
 "decretar a revelia e presumir verdadeiros os fatos narrados na denúncia.",
 "suspender o processo e o prazo prescricional até o comparecimento do acusado.",
 "designar desde logo a audiência, pois a resposta à acusação é peça facultativa."],
"A resposta é OBRIGATÓRIA: prazo de 10 dias para o réu e, se ele não a apresenta, nomeia-se defensor com vista por mais 10 dias. No processo penal não há presunção de veracidade.",
"Art. 396-A, § 2º Não apresentada a resposta no prazo legal, ou se o acusado, citado, não constituir defensor, o juiz nomeará defensor para oferecê-la, concedendo-lhe vista dos autos por 10 (dez) dias.");

S(PP, D("art. 397"),
"Na resposta à acusação, a defesa demonstrou que o fato narrado evidentemente não constitui crime. No mesmo processo, quanto ao corréu, alegou inimputabilidade por doença mental. Com base no Código de Processo Penal, o juiz",
["deverá absolver sumariamente o primeiro, mas não o corréu, pois a inimputabilidade é ressalvada pela lei.",
 "deverá absolver sumariamente os dois, pois a atipicidade e a inimputabilidade são hipóteses expressas de absolvição sumária.",
 "deverá absolver sumariamente apenas o corréu, pois a atipicidade depende de instrução.",
 "não poderá absolver nenhum deles antes da audiência de instrução e julgamento.",
 "deverá rejeitar a denúncia quanto aos dois, por falta de justa causa para a ação."],
"Cabe absolvição sumária por excludente da culpabilidade, SALVO inimputabilidade, porque ela pode levar a medida de segurança e exige instrução.",
"Art. 397. (...) o juiz deverá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.");

S(PP, D("arts. 401 e 532"),
"Ao organizar as intimações, a escrevente separou dois processos: o primeiro segue o rito ordinário; o segundo, o rito sumário. A acusação quer ouvir o máximo de testemunhas permitido em cada um, sem contar as referidas e as que não prestam compromisso. Os números são, correta e respectivamente,",
["8 e 5.", "8 e 3.", "10 e 5.", "5 e 8.", "8 e 8."],
"Ordinário: até 8 por parte. Sumário: até 5. Plenário do júri: também 5 (art. 422).",
"Art. 401. Na instrução poderão ser inquiridas até 8 (oito) testemunhas arroladas pela acusação e 8 (oito) pela defesa. § 1º Nesse número não se compreendem as que não prestem compromisso e as referidas. Art. 532. Na instrução, poderão ser inquiridas até 5 (cinco) testemunhas arroladas pela acusação e 5 (cinco) pela defesa.");

S(PP, D("arts. 413 a 416"),
"Encerrada a primeira fase do júri, o juiz ficou convencido da materialidade do fato em relação a Sérgio, mas não encontrou indícios suficientes de autoria. Quanto ao corréu Túlio, ficou provado que ele não participou do fato. É correto afirmar que o juiz deverá",
["impronunciar Sérgio e absolver sumariamente Túlio, cabendo apelação das duas decisões.",
 "impronunciar Sérgio e absolver sumariamente Túlio, cabendo recurso em sentido estrito das duas decisões.",
 "pronunciar Sérgio e absolver sumariamente Túlio, pois na dúvida quanto à autoria decide o júri.",
 "absolver sumariamente Sérgio e impronunciar Túlio, cabendo apelação das duas decisões.",
 "desclassificar a conduta de Sérgio e impronunciar Túlio, com remessa dos autos ao juiz competente."],
"FALTA de indícios suficientes = IMPRONÚNCIA. PROVADO que não é autor ou partícipe = ABSOLVIÇÃO SUMÁRIA. Macete: Impronúncia e Absolvição (começam com vogal) = Apelação (vogal); Pronúncia e Desclassificação (consoante) = RESE (consoante).",
"Art. 414. Não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o juiz, fundamentadamente, impronunciará o acusado. Art. 416. Contra a sentença de impronúncia ou de absolvição sumária caberá apelação.");

S(PP, D("arts. 447 e 463"),
"No dia do julgamento pelo Tribunal do Júri, foram sorteados e convocados 25 jurados, mas só 16 compareceram. O defensor pediu o adiamento, alegando que o número era insuficiente para a instalação da sessão. O pedido deve ser",
["indeferido, pois a sessão se instala com o comparecimento de, pelo menos, 15 jurados, dos quais 7 formarão o Conselho de Sentença.",
 "deferido, pois a sessão somente se instala com o comparecimento de, pelo menos, 18 jurados, dos quais 7 formarão o Conselho de Sentença.",
 "indeferido, pois a sessão se instala com o comparecimento de qualquer número de jurados superior aos 7 do Conselho de Sentença.",
 "deferido, pois a sessão somente se instala com a presença dos 25 jurados sorteados, salvo motivo de força maior comprovado.",
 "indeferido, pois a sessão se instala com o comparecimento de, pelo menos, 15 jurados, dos quais 5 formarão o Conselho de Sentença."],
"25 sorteados, 15 no mínimo para instalar, 7 no Conselho.",
"Art. 447. O Tribunal do Júri é composto por 1 (um) juiz togado, seu presidente e por 25 (vinte e cinco) jurados que serão sorteados dentre os alistados, 7 (sete) dos quais constituirão o Conselho de Sentença. Art. 463. Comparecendo, pelo menos, 15 (quinze) jurados, o juiz presidente declarará instalados os trabalhos (...).");

S(PP, D("arts. 581 e 593"),
"Na mesma semana, o juiz proferiu duas decisões: não recebeu a denúncia contra Norma e, em outro processo, condenou Orlando em sentença definitiva. O Ministério Público pretende recorrer da primeira e a defesa, da segunda. Os recursos cabíveis e os prazos de interposição são, correta e respectivamente,",
["recurso em sentido estrito, em 5 dias, e apelação, em 5 dias.",
 "recurso em sentido estrito, em 5 dias, e apelação, em 15 dias.",
 "apelação, em 5 dias, e recurso em sentido estrito, em 5 dias.",
 "apelação, em 10 dias, e apelação, em 5 dias.",
 "recurso em sentido estrito, em 2 dias, e apelação, em 8 dias."],
"CPP comum: não recebeu a denúncia = RESE (art. 581, I). Condenação = APELAÇÃO. Os dois: 5 dias para interpor. (As razões é que têm prazo próprio: 8 dias na apelação e 2 no RESE.) No Juizado, a rejeição desafia APELAÇÃO em 10 dias.",
"Art. 581. Caberá recurso, no sentido estrito, da decisão, despacho ou sentença: I - que não receber a denúncia ou a queixa. Art. 586. O recurso voluntário poderá ser interposto no prazo de cinco dias. Art. 593. Caberá apelação no prazo de 5 (cinco) dias (...).");

S(PP, D("art. 615, § 1º"),
"No julgamento de uma apelação criminal, por ausência de um integrante, houve empate entre os desembargadores quanto à condenação do réu Paulo. De acordo com o Código de Processo Penal, em sua redação atual,",
["prevalecerá a decisão mais favorável a Paulo.",
 "prevalecerá a sentença recorrida, qualquer que seja.",
 "o julgamento será suspenso até o retorno do ausente.",
 "será convocado juiz de primeiro grau para desempatar.",
 "prevalecerá a posição defendida pelo relator."],
"ATUALIZAÇÃO (Lei 14.836/2024): em TODO julgamento colegiado penal, empate = decisão mais favorável ao imputado, proclamada de imediato, mesmo que falte integrante.",
"Art. 615, § 1º Em todos os julgamentos em matéria penal ou processual penal em órgãos colegiados, havendo empate, prevalecerá a decisão mais favorável ao indivíduo imputado (...). (Redação dada pela Lei nº 14.836, de 2024)");

S(PP, D("arts. 654 e 647-A"),
"Quitéria, cozinheira, sem formação jurídica, redigiu à mão um pedido de habeas corpus em favor do vizinho preso. Ao examinar o caso, o juiz verificou que outro detento, não mencionado na petição, também sofria coação ilegal. É correto afirmar que",
["Quitéria pode impetrar a ordem em favor de outrem, e o juiz pode concedê-la de ofício ao outro detento.",
 "Quitéria pode impetrar a ordem apenas em favor próprio, mas o juiz pode concedê-la de ofício aos dois.",
 "Quitéria pode impetrar a ordem em favor de outrem, mas o juiz depende de pedido para favorecer o outro detento.",
 "Quitéria precisa de advogado para impetrar a ordem, e o juiz depende de pedido para favorecer o outro detento.",
 "Quitéria precisa de advogado para impetrar a ordem, mas o juiz pode suprir a falta agindo de ofício."],
"HC: QUALQUER PESSOA, em seu favor ou de OUTREM, e também o MP, sem advogado. A concessão DE OFÍCIO foi reforçada pela Lei 14.836/2024 (art. 647-A), inclusive para HC coletivo.",
"Art. 654. O habeas corpus poderá ser impetrado por qualquer pessoa, em seu favor ou de outrem, bem como pelo Ministério Público. (...) § 2º Os juízes e os tribunais têm competência para expedir de ofício ordem de habeas corpus, quando no curso de processo verificarem que alguém sofre ou está na iminência de sofrer coação ilegal.");

S(PP, D("art. 664"),
"Ao impetrar habeas corpus no Tribunal, a advogada Rute requereu, na própria petição, ser avisada da data do julgamento para falar aos desembargadores. Segundo a redação dada ao Código de Processo Penal em 2026, a impetrante",
["será intimada da data do julgamento, assegurada a sustentação oral.",
 "será intimada da data do julgamento, vedada, porém, a sustentação oral.",
 "não será intimada, pois o habeas corpus independe de pauta.",
 "será intimada só se o relator já tiver negado a liminar.",
 "terá sustentação oral somente se o paciente estiver preso."],
"NOVIDADE da Lei 15.605/2026: se o impetrante requerer NA IMPETRAÇÃO, é intimado da data e tem sustentação oral. Também cabe sustentação no agravo interno contra a decisão que extingue o HC ou nega seguimento.",
"Resumo do art. 664, §§ 1º a 3º, incluídos pela Lei nº 15.605, de 2026: intimação do impetrante que a requerer na impetração, com sustentação oral assegurada, inclusive no agravo interno, aplicando-se o art. 937 do CPC.");

S(PP, "Lei 9.099/95, arts. 76 e 77",
"Em audiência preliminar no Juizado Especial Criminal, o Ministério Público propôs a Ugo, sem antecedentes, a aplicação imediata de pena de multa. Dois anos antes, porém, Ugo havia sido beneficiado, em outro caso, com o mesmo instituto. A proposta",
["não deveria ter sido feita, pois o autor foi beneficiado com transação penal no prazo de cinco anos.",
 "não deveria ter sido feita, pois a transação penal só pode ser concedida uma única vez a cada acusado.",
 "é válida, pois o impedimento decorrente da transação penal anterior dura somente um ano.",
 "é válida, pois somente a condenação definitiva por crime impede uma nova transação penal.",
 "é válida, desde que a multa seja convertida em pena restritiva de direitos de igual duração."],
"Não cabe nova transação para quem foi beneficiado nos CINCO ANOS anteriores. E a transação não gera reincidência: é registrada só para impedir novamente o benefício nesse prazo.",
"Art. 76, § 2º Não se admitirá a proposta se ficar comprovado: I - ter sido o autor da infração condenado, pela prática de crime, à pena privativa de liberdade, por sentença definitiva; II - ter sido o agente beneficiado anteriormente, no prazo de cinco anos, pela aplicação de pena restritiva ou multa, nos termos deste artigo.");

S(PP, "Lei 9.099/95, arts. 82 e 83",
"No Juizado Especial Criminal, a queixa oferecida por Wilma foi rejeitada. Seu advogado opôs embargos de declaração por obscuridade e, depois, pretende recorrer. De acordo com a Lei nº 9.099/95, é correto afirmar que os embargos foram opostos em até",
["5 dias e interromperam o prazo para a apelação, que é de 10 dias.",
 "5 dias e suspenderam o prazo para a apelação, que é de 10 dias.",
 "2 dias e interromperam o prazo para a apelação, que é de 5 dias.",
 "5 dias e interromperam o prazo para o recurso em sentido estrito, que é de 5 dias.",
 "2 dias e não alteraram o prazo para a apelação, que é de 10 dias."],
"JECRIM: embargos em 5 dias, e INTERROMPEM (desde a Lei 13.105/2015; antes suspendiam). Rejeição da denúncia ou queixa e sentença = APELAÇÃO em 10 dias, já com as razões.",
"Art. 82. Da decisão de rejeição da denúncia ou queixa e da sentença caberá apelação (...). § 1º A apelação será interposta no prazo de dez dias (...). Art. 83, § 1º Os embargos de declaração serão opostos (...) no prazo de cinco dias, contados da ciência da decisão. § 2º Os embargos de declaração interrompem o prazo para a interposição de recurso.");

S(PP, "Lei 9.099/95, art. 89",
"Xavier foi denunciado por crime com pena mínima de 1 ano e pena máxima de 4 anos. Não responde a outro processo nem tem condenação. O advogado disse ao cliente que nenhum benefício da Lei nº 9.099/95 seria possível, porque o crime não é de menor potencial ofensivo. A orientação está",
["errada, pois cabe a suspensão condicional do processo, por dois a quatro anos, já que a pena mínima não supera um ano.",
 "errada, pois cabe a suspensão condicional do processo, por um a dois anos, já que a pena mínima não supera um ano.",
 "certa, pois os institutos da Lei nº 9.099/95 só se aplicam aos crimes cuja pena máxima não supere dois anos.",
 "errada, pois cabe a transação penal, por dois a quatro anos, já que a pena máxima não supera quatro anos.",
 "certa, pois a suspensão condicional do processo exige que a pena máxima do crime não supere três anos."],
"Transação olha a pena MÁXIMA (até 2 anos). SURSIS PROCESSUAL olha a pena MÍNIMA (igual ou inferior a 1 ano), abrangida ou não pela lei. Prazo: 2 a 4 anos.",
"Art. 89. Nos crimes em que a pena mínima cominada for igual ou inferior a um ano, abrangidas ou não por esta Lei, o Ministério Público, ao oferecer a denúncia, poderá propor a suspensão do processo, por dois a quatro anos (...).");
})();
