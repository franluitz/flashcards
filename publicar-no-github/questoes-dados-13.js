// =============================================================
// QUESTÕES INÉDITAS – LOTE 13: complemento (Constitucional, Português, Informática)
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const C = "Direito Constitucional", P = "Língua Portuguesa", I = "Informática";

Q(C, "q13-con-1", "CF/88, art. 3º",
  "Constitui objetivo fundamental da República Federativa do Brasil:",
  ["a soberania.", "o pluralismo político.", "erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais.", "a dignidade da pessoa humana.", "a independência nacional."],
  2, "Objetivos (art. 3º) começam com verbos: construir, garantir, erradicar, promover. Soberania e dignidade são fundamentos; independência nacional é princípio de relações internacionais.",
  "Art. 3º Constituem objetivos fundamentais da República Federativa do Brasil: I - construir uma sociedade livre, justa e solidária; II - garantir o desenvolvimento nacional; III - erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; IV - promover o bem de todos (...).");

Q(C, "q13-con-2", "CF/88, art. 5º, caput",
  "O caput do art. 5º da CF garante a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e",
  ["ao trabalho.", "à propriedade.", "à saúde.", "à educação.", "ao lazer."],
  1, "Os cinco direitos do caput: vida, liberdade, igualdade, segurança e propriedade.",
  "Art. 5º Todos são iguais perante a lei, sem distinção de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no País a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade (...).");

Q(C, "q13-con-3", "CF/88, art. 5º, XXXIII",
  "Todos têm direito a receber dos órgãos públicos informações de seu interesse particular ou de interesse coletivo, que serão prestadas no prazo da lei,",
  ["sem exceção.", "ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado.", "somente mediante pagamento.", "apenas por advogado.", "só se houver processo."],
  1, "Direito à informação, com ressalva do sigilo imprescindível.",
  "XXXIII - todos têm direito a receber dos órgãos públicos informações de seu interesse particular, ou de interesse coletivo ou geral, que serão prestadas no prazo da lei, sob pena de responsabilidade, ressalvadas aquelas cujo sigilo seja imprescindível à segurança da sociedade e do Estado;");

Q(C, "q13-con-4", "CF/88, art. 5º, XXXIV",
  "São a todos assegurados, independentemente do pagamento de taxas,",
  ["o registro de imóveis.", "o direito de petição aos Poderes Públicos e a obtenção de certidões em repartições públicas para defesa de direitos.", "as custas judiciais.", "a emissão de passaporte.", "a autenticação de documentos."],
  1, "Petição e certidões para defesa de direitos: gratuitas.",
  "XXXIV - são a todos assegurados, independentemente do pagamento de taxas: a) o direito de petição aos Poderes Públicos em defesa de direitos ou contra ilegalidade ou abuso de poder; b) a obtenção de certidões em repartições públicas, para defesa de direitos e esclarecimento de situações de interesse pessoal;");

Q(C, "q13-con-5", "CF/88, art. 5º, XXXVIII",
  "É reconhecida a instituição do júri, assegurada, entre outras, a competência para o julgamento",
  ["de todos os crimes graves.", "dos crimes dolosos contra a vida.", "dos crimes culposos.", "dos crimes contra a Administração.", "das contravenções."],
  1, "Júri: plenitude de defesa, sigilo das votações, soberania dos veredictos e crimes dolosos contra a vida.",
  "XXXVIII - é reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados: a) a plenitude de defesa; b) o sigilo das votações; c) a soberania dos veredictos; d) a competência para o julgamento dos crimes dolosos contra a vida;");

Q(C, "q13-con-6", "CF/88, art. 5º, XXXIX e XL",
  "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal, e a lei penal",
  ["sempre retroage.", "não retroagirá, salvo para beneficiar o réu.", "nunca retroage.", "retroage para prejudicar.", "retroage só em crimes hediondos."],
  1, "Anterioridade e retroatividade benéfica.",
  "XXXIX - não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal; XL - a lei penal não retroagirá, salvo para beneficiar o réu;");

Q(C, "q13-con-7", "CF/88, art. 5º, LV",
  "Aos litigantes, em processo judicial ou administrativo, e aos acusados em geral são assegurados",
  ["o duplo grau obrigatório.", "o contraditório e a ampla defesa, com os meios e recursos a ela inerentes.", "a gratuidade sempre.", "a dispensa de advogado.", "o sigilo de todos os atos."],
  1, "Contraditório e ampla defesa valem também no processo ADMINISTRATIVO.",
  "LV - aos litigantes, em processo judicial ou administrativo, e aos acusados em geral são assegurados o contraditório e ampla defesa, com os meios e recursos a ela inerentes;");

Q(C, "q13-con-8", "CF/88, art. 5º, LVI",
  "Segundo a CF, são inadmissíveis, no processo,",
  ["as provas testemunhais.", "as provas obtidas por meios ilícitos.", "as perícias particulares.", "os documentos digitais.", "as confissões."],
  1, "Vedação às provas ilícitas.",
  "LVI - são inadmissíveis, no processo, as provas obtidas por meios ilícitos;");

Q(C, "q13-con-9", "CF/88, art. 5º, LXII",
  "A prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente",
  ["apenas ao advogado.", "ao juiz competente e à família do preso ou à pessoa por ele indicada.", "ao Ministério Público apenas.", "à imprensa.", "à OAB."],
  1, "Comunicação imediata ao juiz e à família ou pessoa indicada.",
  "LXII - a prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente e à família do preso ou à pessoa por ele indicada;");

Q(C, "q13-con-10", "CF/88, art. 5º, LXV e LXVI",
  "A prisão ilegal será",
  ["mantida até o julgamento.", "imediatamente relaxada pela autoridade judiciária.", "convertida em preventiva.", "comunicada ao MP para decidir.", "mantida por 24 horas."],
  1, "Prisão ilegal: relaxamento imediato; ninguém será levado à prisão ou nela mantido quando a lei admitir liberdade provisória.",
  "LXV - a prisão ilegal será imediatamente relaxada pela autoridade judiciária; LXVI - ninguém será levado à prisão ou nela mantido, quando a lei admitir a liberdade provisória, com ou sem fiança;");

Q(P, "q13-por-1", "Concordância verbal",
  "Assinale a alternativa correta.",
  ["Mais de dez servidores faltou.", "Cerca de vinte pessoas aguardavam no balcão.", "Um dos advogados que protocolou a petição saíram.", "Os autos, a petição e o mandado sumiu.", "A gente fomos ao fórum."],
  1, "\"Cerca de vinte pessoas\": verbo concorda com o numeral/substantivo (aguardavam). \"Mais de dez\": plural. \"A gente\": 3ª do singular.",
  "Expressões de quantidade (cerca de, mais de + plural): verbo no plural. A gente: singular.");

Q(P, "q13-por-2", "Concordância verbal",
  "Está correta a frase:",
  ["Bateu três horas no relógio do fórum.", "Bateram três horas no relógio do fórum.", "Deu três horas.", "Soou as três horas.", "Já é três horas."],
  1, "Dar, bater e soar (horas) concordam com o número de horas, salvo se o sujeito for o relógio: \"O relógio bateu três horas\". Ser (horas): são três horas.",
  "Bateram/deram/soaram três horas; o relógio bateu três horas; são três horas, é uma hora.");

Q(P, "q13-por-3", "Regência verbal",
  "Assinale a alternativa correta quanto à regência do verbo \"proceder\" (dar início, realizar).",
  ["O escrevente procedeu a juntada.", "O escrevente procedeu à juntada.", "O escrevente procedeu na juntada.", "O escrevente procedeu da juntada.", "O escrevente procedeu com a juntada."],
  1, "Proceder (realizar) é VTI com A: proceder à juntada, à leitura, à citação.",
  "Proceder a (realizar); proceder de (originar-se); proceder (ter fundamento) – intransitivo.");

Q(P, "q13-por-4", "Regência verbal",
  "Está correta a regência do verbo \"pagar\" em:",
  ["Paguei o advogado os honorários.", "Paguei ao advogado os honorários.", "Paguei-o os honorários.", "Paguei aos honorários.", "Paguei com o advogado."],
  1, "Pagar: coisa = objeto direto; pessoa = objeto indireto (ao advogado).",
  "Pagar/perdoar: algo (OD) a alguém (OI).");

Q(P, "q13-por-5", "Crase",
  "Assinale a alternativa em que a crase é facultativa.",
  ["Entregou o ofício à secretária.", "Fez referência à sua colega.", "Chegou à uma hora.", "Foi à Bahia.", "Dirigiu-se à juíza."],
  1, "Antes de pronome possessivo feminino singular, o artigo é opcional, logo a crase é facultativa (à sua / a sua).",
  "Crase facultativa: antes de possessivo feminino, de nomes próprios femininos e após \"até\".");

Q(P, "q13-por-6", "Pontuação",
  "Assinale a alternativa em que o emprego dos dois-pontos está correto.",
  ["O juiz determinou: a citação do réu.", "Três documentos faltavam: a procuração, o contrato e o comprovante.", "Ele disse: que viria amanhã.", "O processo: foi arquivado.", "Chegaram: cedo."],
  1, "Dois-pontos introduzem enumeração, citação direta ou explicação; não separam verbo de complemento integrado.",
  "Dois-pontos: enumeração, fala, explicação, síntese.");

Q(P, "q13-por-7", "Pronomes",
  "Assinale a alternativa em que o pronome relativo está empregado corretamente.",
  ["A cidade onde nasci é pequena.", "O momento onde saí foi tenso.", "A lei aonde está o artigo foi revogada.", "O processo onde o juiz decidiu ontem é antigo.", "A situação onde estamos é grave."],
  0, "\"Onde\" só se refere a lugar físico. Para tempo e situação: em que, no qual.",
  "Onde = lugar. Aonde = a que lugar (com verbos de movimento).");

Q(P, "q13-por-8", "Ortografia e acentuação",
  "Assinale a alternativa em que todas as palavras estão corretas.",
  ["mal-entendido, bem-vindo, mau-humor", "mal-entendido, bem-vindo, mau humor", "malentendido, benvindo, mau humor", "mal entendido, bem vindo, mau-humor", "mal-entendido, bemvindo, mal humor"],
  1, "Mal-entendido e bem-vindo levam hífen; \"mau humor\" (adjetivo + substantivo) não.",
  "Mal + vogal ou h: hífen (mal-entendido, mal-humorado). Mau humor: sem hífen.");

Q(P, "q13-por-9", "Significação de palavras",
  "Em \"O relator deu PROVIMENTO ao recurso\", o termo significa que o recurso foi",
  ["rejeitado.", "acolhido.", "arquivado.", "adiado.", "anulado."],
  1, "Dar provimento = acolher; negar provimento = rejeitar.",
  "Provimento: acolhimento do recurso.");

Q(P, "q13-por-10", "Conjunções – sentido",
  "Em \"Não só protocolou a petição, MAS TAMBÉM pagou as custas\", a locução expressa",
  ["oposição.", "adição.", "conclusão.", "alternância.", "explicação."],
  1, "Não só... mas também: aditiva.",
  "Aditivas: e, nem, não só... mas também.");

Q(P, "q13-por-11", "Vozes verbais",
  "A frase \"Os autos foram remetidos ao tribunal\" está na voz",
  ["ativa.", "passiva analítica.", "passiva sintética.", "reflexiva.", "recíproca."],
  1, "Ser + particípio = passiva analítica.",
  "Passiva analítica: ser + particípio.");

Q(P, "q13-por-12", "Modos e tempos verbais",
  "Assinale a forma correta do imperativo negativo.",
  ["Não faz isso no balcão.", "Não faça isso no balcão.", "Não fazes isso no balcão.", "Não fazer isso no balcão.", "Não fizer isso no balcão."],
  1, "Imperativo negativo = presente do subjuntivo (não faça, para você).",
  "Imperativo negativo: formas do presente do subjuntivo.");

Q(P, "q13-por-13", "Interpretação de texto",
  "Leia: \"Por mais que se modernizem os sistemas, o atendimento humano continua sendo o rosto da instituição.\" A expressão \"Por mais que\" pode ser substituída, sem prejuízo do sentido, por",
  ["Porque.", "Ainda que.", "Assim que.", "Para que.", "Desde que."],
  1, "Por mais que = concessiva (ainda que, mesmo que).",
  "Concessivas: embora, ainda que, por mais que, mesmo que.");

Q(P, "q13-por-14", "Classes de palavras",
  "Em \"O cartório estava MEIO vazio\", a palavra destacada é",
  ["numeral.", "advérbio, por isso invariável.", "adjetivo, devendo ser \"meia\".", "substantivo.", "pronome."],
  1, "Meio = um pouco: advérbio, invariável (meio vazia, meio cansadas).",
  "Meio advérbio: invariável.");

Q(P, "q13-por-15", "Colocação pronominal",
  "Assinale a alternativa correta.",
  ["Não se deve protocolar sem documentos.", "Não deve-se protocolar sem documentos.", "Se deve protocolar sem documentos? (início de frase)", "Deve-se não protocolar.", "Não deve se protocolar-se."],
  0, "Palavra negativa atrai o pronome para antes do verbo auxiliar.",
  "Locução verbal com fator de próclise: não se deve protocolar / não deve protocolar-se.");

Q(I, "q13-inf-1", "Windows 10",
  "No Windows 10, o atalho Windows + R abre",
  ["o Relógio.", "a caixa Executar.", "a Lixeira.", "o Painel de Controle.", "o Bloco de Notas."],
  1, "Win+R: Executar.",
  "Win+R: Executar; Win+I: Configurações; Win+X: menu de link rápido.");

Q(I, "q13-inf-2", "Windows 10",
  "No Windows 10, o atalho Windows + V exibe",
  ["o histórico da área de transferência (quando ativado).", "o volume.", "a câmera.", "a visualização de tarefas.", "o Visualizador de Eventos."],
  0, "Win+V: histórico da área de transferência.",
  "Ctrl+V cola o último item; Win+V mostra o histórico.");

Q(I, "q13-inf-3", "Windows 10",
  "No Windows 10, Windows + Shift + S permite",
  ["salvar o arquivo aberto.", "capturar uma parte da tela (recorte).", "desligar o computador.", "abrir o Explorador.", "compartilhar arquivos."],
  1, "Recorte de tela; PrtScn captura a tela inteira.",
  "Win+Shift+S: Ferramenta de Captura (recorte).");

Q(I, "q13-inf-4", "Excel",
  "No Excel, a alça de preenchimento aplicada à célula com \"Janeiro\" e arrastada para baixo produz",
  ["Janeiro repetido.", "Fevereiro, Março, Abril...", "Janeiro1, Janeiro2...", "erro #VALOR!", "células vazias."],
  1, "O Excel reconhece listas personalizadas (meses, dias da semana) e incrementa.",
  "Alça de preenchimento: copia ou incrementa sequências.");

Q(I, "q13-inf-5", "Excel",
  "No Excel, a fórmula =ARRED(3,456;2) resulta em",
  ["3,45", "3,46", "3,5", "3", "3,456"],
  1, "ARRED arredonda para 2 casas: 3,46.",
  "ARRED(número; nº_dígitos).");

Q(I, "q13-inf-6", "Excel",
  "No Excel, toda fórmula deve começar com o sinal",
  [":", "=", "#", "$", "&"],
  1, "Também são aceitos + e - por compatibilidade, mas o padrão é =.",
  "Fórmulas começam com =.");

Q(I, "q13-inf-7", "Word",
  "No Word, o recurso que cria automaticamente um índice de títulos com números de página é o",
  ["Sumário.", "Rodapé.", "Marcador.", "Hiperlink.", "Comentário."],
  0, "Guia Referências → Sumário, baseado nos Estilos de Título.",
  "Sumário automático usa estilos Título 1, Título 2...");

Q(I, "q13-inf-8", "Word",
  "No Word em português, Ctrl + L abre",
  ["a caixa Localizar.", "o alinhamento à esquerda.", "a lista de marcadores.", "a régua.", "o layout de página."],
  0, "Ctrl+L: Localizar (pt-BR). Ctrl+U: Substituir.",
  "Word pt-BR: Ctrl+L localizar; Ctrl+U substituir; Ctrl+Q alinhar à esquerda.");

Q(I, "q13-inf-9", "Segurança da informação",
  "O ataque que torna um site indisponível por sobrecarga de requisições, vindas de muitos computadores, é o",
  ["phishing.", "DDoS.", "spoofing.", "keylogger.", "backdoor."],
  1, "DDoS = negação de serviço distribuída.",
  "DoS/DDoS: atacam a disponibilidade.");

Q(I, "q13-inf-10", "Segurança da informação",
  "Programa que, aparentando ser útil, executa funções maliciosas ocultas, como abrir uma porta para invasores, é o",
  ["worm.", "cavalo de Troia (trojan).", "adware.", "firewall.", "cookie."],
  1, "Trojan se disfarça de programa legítimo.",
  "Cavalo de Troia: disfarce + função maliciosa.");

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
