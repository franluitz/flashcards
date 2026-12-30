// =============================================================
// QUESTÕES INÉDITAS – LOTE 26: estilo da prova atual (VUNESP)
// Língua Portuguesa, Raciocínio Lógico e Informática
// A 1ª alternativa da lista é a CERTA (S_CASO, em questoes-dados-23.js,
// distribui o gabarito entre A e E).
// =============================================================
(function () {
const P = "Língua Portuguesa", R = "Raciocínio Lógico", I = "Informática";
const TX = "Leia o texto.\n\n\"Durante anos, seu Anselmo carimbou papéis no balcão do cartório. Quando chegou o sistema eletrônico, os colegas apostaram que ele não resistiria um mês. Resistiu. Mais do que isso: tornou-se o socorro dos novatos, que dominavam a máquina, mas tropeçavam no processo. 'O computador guarda tudo', dizia ele, 'só não sabe o que procurar.' No dia da aposentadoria, deixou sobre a mesa o velho carimbo e um bilhete: 'Para quando faltar luz.'\"\n\n";
let S = window.S_CASO("q26-por-");

S(P, "Interpretação de texto",
TX + "É correto concluir do texto que os novatos recorriam a seu Anselmo porque",
["conheciam bem a ferramenta, mas não o trabalho a que ela servia.",
 "conheciam bem o processo, mas não a ferramenta recém-implantada.",
 "duvidavam da capacidade dele de se adaptar ao sistema eletrônico.",
 "preferiam o carimbo e o papel ao sistema eletrônico do cartório.",
 "temiam que a falta de energia interrompesse o serviço no balcão."],
"O texto diz que eles \"dominavam a máquina, mas tropeçavam no processo\". A segunda alternativa inverte os termos, a troca mais comum da banca. Quem duvidava de Anselmo eram os colegas, e não os novatos.",
"Interpretação: a resposta deve estar apoiada no texto; desconfie da alternativa que usa as palavras do texto com a relação invertida.");

S(P, "Interpretação de texto – efeito de sentido",
TX + "O bilhete deixado por seu Anselmo (\"Para quando faltar luz\") produz efeito de",
["ironia bem-humorada, ao sugerir que o recurso antigo ainda pode ser útil.",
 "ressentimento, ao acusar os colegas de terem apostado contra ele.",
 "advertência formal, ao determinar o procedimento a seguir em caso de pane.",
 "nostalgia, ao pedir que o cartório volte a trabalhar com papel.",
 "contradição, ao negar que ele tenha aprendido a usar o sistema."],
"O carimbo não depende de energia: a frase brinca com a fragilidade da novidade, sem mágoa e sem ordem.",
"Humor e ironia: o sentido nasce da quebra de expectativa entre o que se diz e a situação em que se diz.");

S(P, "Sentido próprio e figurado",
TX + "Assinale a alternativa em que o termo destacado em maiúsculas está empregado em sentido FIGURADO.",
["\"dominavam a máquina, mas TROPEÇAVAM no processo\"",
 "\"seu Anselmo CARIMBOU papéis no balcão do cartório\"",
 "\"os colegas APOSTARAM que ele não resistiria um mês\"",
 "\"DEIXOU sobre a mesa o velho carimbo e um bilhete\"",
 "\"Quando chegou o sistema ELETRÔNICO, os colegas\""],
"Ninguém tropeça literalmente em um processo: aqui, \"tropeçar\" é errar, ter dificuldade.",
"Sentido próprio (denotação): literal. Sentido figurado (conotação): deslocado por semelhança ou associação.");

S(P, "Concordância verbal",
"Uma escrevente revisa cinco frases de um relatório. A única que está de acordo com a norma-padrão de concordância é:",
["Faltavam ao processo dois documentos que a parte prometera juntar.",
 "Haviam muitos processos aguardando a conclusão dos autos naquela semana.",
 "Fazem três anos que os autos foram remetidos ao arquivo geral.",
 "Existe, no cartório, várias caixas à espera de digitalização.",
 "Devem haver outras razões para a demora na entrega do laudo."],
"\"Dois documentos\" é o sujeito de \"faltavam\". HAVER (existir) e FAZER (tempo) são impessoais: \"havia\", \"faz\", \"deve haver\". EXISTIR concorda: \"existem várias caixas\".",
"Haver no sentido de existir e fazer indicando tempo ficam no singular, e transmitem a impessoalidade ao auxiliar.");

S(P, "Crase",
"Ao chegar ao fórum, Celina dirigiu-se ___ diretora e referiu-se ___ falhas que, ___ noite, haviam tirado o sistema do ar. De acordo com a norma-padrão, as lacunas devem ser preenchidas, respectivamente, com:",
["à ... às ... à", "a ... às ... à", "à ... as ... à", "à ... às ... a", "a ... as ... a"],
"Dirigir-se A + A diretora; referir-se A + AS falhas; \"à noite\" é locução adverbial feminina.",
"Há crase na fusão da preposição \"a\" com o artigo feminino e nas locuções femininas (à noite, à tarde, às pressas).");

S(P, "Pontuação – vírgula",
"Um estagiário escreveu cinco versões da mesma informação. Está corretamente pontuada, de acordo com a norma-padrão, a versão:",
["O perito, que chegara atrasado, pediu desculpas, e a audiência enfim começou.",
 "O perito que chegara atrasado, pediu desculpas, e a audiência enfim começou.",
 "O perito, que chegara atrasado pediu desculpas, e a audiência enfim começou.",
 "O perito, que chegara atrasado, pediu, desculpas e a audiência enfim começou.",
 "O perito, que chegara atrasado, pediu desculpas, e a audiência enfim, começou."],
"A oração explicativa fica entre DUAS vírgulas. Não se separa sujeito do verbo nem verbo do complemento. A vírgula antes do \"e\" é aceita porque os sujeitos são diferentes. \"Enfim\" ficaria sem vírgulas ou entre duas.",
"Não se usa vírgula entre sujeito e verbo nem entre verbo e complemento; termo intercalado pede duas vírgulas.");

S(P, "Colocação pronominal",
"Ao redigir uma certidão, Otília hesitou quanto à posição do pronome. Está de acordo com a norma-padrão:",
["Não se localizaram os autos que nos foram solicitados ontem.",
 "Não localizaram-se os autos que nos foram solicitados ontem.",
 "Não se localizaram os autos que foram-nos solicitados ontem.",
 "Se localizaram os autos, e ninguém avisou-nos do ocorrido.",
 "Os autos que localizaram-se ontem já nos foram entregues."],
"\"Não\", \"ninguém\" e o relativo \"que\" ATRAEM o pronome (próclise). E não se inicia período com pronome oblíquo átono.",
"Próclise obrigatória: palavra negativa, pronome relativo, conjunção subordinativa, advérbio sem vírgula, indefinido.");

S(P, "Conjunções – relação de sentido",
"Considere: \"Embora o prazo fosse curto, a equipe concluiu o mutirão.\" Mantidos o sentido e a norma-padrão, a frase pode ser reescrita assim:",
["Conquanto o prazo fosse curto, a equipe concluiu o mutirão.",
 "Porquanto o prazo fosse curto, a equipe concluiu o mutirão.",
 "Contanto que o prazo fosse curto, a equipe concluiu o mutirão.",
 "Uma vez que o prazo era curto, a equipe concluiu o mutirão.",
 "À medida que o prazo era curto, a equipe concluiu o mutirão."],
"CONQUANTO = embora (concessão). PORQUANTO = porque (causa/explicação). CONTANTO QUE = condição. A banca aposta na semelhança das palavras.",
"Concessivas: embora, conquanto, ainda que, mesmo que, posto que, se bem que, apesar de que.");

S(P, "Pronomes – substituição",
"Considere: \"O escrevente entregou os autos ao advogado e avisou o juiz.\" Substituídas as expressões \"ao advogado\" e \"o juiz\" por pronomes, tem-se, de acordo com a norma-padrão:",
["O escrevente entregou-lhe os autos e avisou-o.",
 "O escrevente entregou-o os autos e avisou-lhe.",
 "O escrevente entregou-lhe os autos e avisou-lhe.",
 "O escrevente entregou-lhe os autos e avisou ele.",
 "O escrevente entregou-o os autos e avisou-o."],
"Objeto INDIRETO (a alguém) = LHE. Objeto DIRETO (alguém) = O. Quem entrega, entrega algo A alguém; quem avisa, avisa ALGUÉM.",
"O, a, os, as: objeto direto. Lhe, lhes: objeto indireto.");

S(P, "Regência e pronome relativo",
"\"O cargo ___ Damião aspira exige o domínio das normas ___ todo servidor deve obediência.\" De acordo com a norma-padrão, as lacunas devem ser preenchidas, respectivamente, com:",
["a que ... às quais", "que ... as quais", "a que ... as quais", "que ... às quais", "de que ... das quais"],
"ASPIRAR (desejar) pede a preposição \"a\": aspira A um cargo. Deve obediência ÀS normas: \"às quais\".",
"A preposição exigida pelo verbo ou pelo nome vem antes do pronome relativo.");

S(P, "Verbos – flexão",
"\"Quando o perito ___ as fotografias e o promotor ___ no debate, a dúvida será desfeita.\" De acordo com a norma-padrão, as formas dos verbos VER e INTERVIR são, respectivamente,",
["vir ... intervier", "ver ... intervir", "vir ... intervir", "ver ... intervier", "vier ... intervier"],
"Futuro do subjuntivo de VER: quando eu VIR. De VIR: quando eu VIER; INTERVIR segue VIR: INTERVIER.",
"O futuro do subjuntivo sai da 3ª pessoa do plural do pretérito perfeito: viram > vir; intervieram > intervier.");

S(P, "Vozes verbais",
"Na ata constava: \"O juiz havia deferido os pedidos.\" Na voz passiva analítica, mantidos o tempo e o modo verbais, a frase será:",
["Os pedidos haviam sido deferidos pelo juiz.",
 "Os pedidos têm sido todos deferidos pelo juiz.",
 "Os pedidos tinham deferido pelo juiz.",
 "Os pedidos seriam deferidos pelo juiz.",
 "Os pedidos eram deferidos pelo juiz."],
"\"Havia deferido\" é mais-que-perfeito composto; na passiva, acrescenta-se SIDO: \"haviam sido deferidos\". O número de verbos aumenta em um.",
"Passiva analítica: verbo ser (no tempo do verbo da ativa) + particípio, que concorda com o sujeito.");

// ===================== RACIOCÍNIO LÓGICO =====================
S = window.S_CASO("q26-rlm-");

S(R, "Verdades e mentiras",
"Ana, Beto, Caio e Duda chegaram ao cartório em horários diferentes. O último a chegar mentiu, e os outros três disseram a verdade:\n\nAna: Eu não fui a primeira.\nBeto: Caio foi o segundo.\nCaio: Ana chegou antes de mim.\nDuda: Beto foi o último.\n\nConclui-se que o segundo a chegar foi",
["Ana.", "Caio.", "Duda.", "Beto.", "Ana ou Caio, sem possibilidade de decidir."],
"Teste quem é o último. ANA última: ela mentiria, logo seria a primeira (absurdo). CAIO último: Duda, que diz a verdade, afirma que o último foi Beto (absurdo). DUDA última: Beto diria a verdade, Caio seria o 2º e Ana, antes dele, seria a 1ª, mas ela afirma, com verdade, que não foi (absurdo). BETO último: funciona. Caio não é o 2º, Ana não é a 1ª e chegou antes de Caio: Duda, ANA, Caio, Beto.",
"Método: suponha quem mentiu e elimine as hipóteses que geram contradição.");

S(R, "Proposições compostas – condicional falsa",
"É FALSA a afirmação: \"Se chove, então o fórum não abre ou o prazo não corre.\" Assim, tem valor lógico VERDADEIRO:",
["Se o prazo corre, então chove.",
 "Se chove, então o prazo não corre.",
 "Ou chove, ou o fórum abre.",
 "O fórum abre se, e somente se, não chove.",
 "Não chove ou o fórum não abre."],
"Condicional falsa = V → F. Logo, CHOVE é V e \"não abre ou não corre\" é F, isto é, o fórum ABRE e o prazo CORRE. Certa: V → V = V. Atenção ao \"ou... ou\": V e V dá FALSO.",
"p → q só é falsa quando p é V e q é F. Uma disjunção só é falsa quando as duas partes são falsas.");

S(R, "Negação de proposições compostas",
"No mural, lia-se: \"Todo processo digital é público e algum servidor está em férias.\" A negação lógica dessa afirmação é:",
["Algum processo digital não é público ou nenhum servidor está em férias.",
 "Nenhum processo digital é público e todo servidor está em férias.",
 "Algum processo digital não é público e nenhum servidor está em férias.",
 "Nenhum processo digital é público ou algum servidor não está em férias.",
 "Todo processo digital não é público ou nenhum servidor está em férias."],
"De Morgan: troca E por OU e nega as duas. Negação de TODO é = ALGUM não é. Negação de ALGUM é = NENHUM é.",
"~(p ∧ q) = ~p ∨ ~q.");

S(R, "Equivalência lógica",
"Um cartaz informa: \"Se o réu não contesta, então é revel.\" Uma afirmação logicamente equivalente é:",
["O réu contesta ou é revel.",
 "O réu não contesta e é revel.",
 "O réu não contesta ou é revel.",
 "Se o réu contesta, então não é revel.",
 "Se o réu é revel, então não contesta."],
"Regra NEYMAR: NEga a primeira OU MAntém a segunda. Negar \"não contesta\" dá \"contesta\". As duas últimas são a inversa e a recíproca, que NÃO equivalem à condicional.",
"p → q ≡ ~p ∨ q ≡ ~q → ~p.");

S(R, "Diagramas lógicos",
"Em uma repartição, são verdadeiras as afirmações: todo escrevente é servidor; algum servidor é músico; nenhum músico é escrevente. É correto concluir que",
["algum servidor não é escrevente.",
 "algum escrevente é músico.",
 "todo servidor é escrevente ou músico.",
 "nenhum servidor é escrevente.",
 "todo músico é servidor."],
"Os servidores que são músicos não podem ser escreventes. Logo, existe servidor que não é escrevente. Nada garante que todos os músicos sejam servidores nem que não haja outros servidores.",
"\"Algum A é B\" + \"nenhum B é C\" ⇒ algum A não é C.");

S(R, "Argumentação lógica",
"Considere verdadeiras as afirmações: se Lia viaja, então Rui trabalha; se Rui trabalha, então Téo descansa ou Nina estuda; Téo não descansa e Nina não estuda. Conclui-se corretamente que",
["Lia não viaja e Rui não trabalha.",
 "Lia viaja e Rui não trabalha.",
 "Lia não viaja e Rui trabalha.",
 "Lia viaja, mas Rui não trabalha nem descansa.",
 "Rui trabalha ou Nina estuda."],
"Comece pela afirmação simples: \"Téo descansa ou Nina estuda\" é falso. Volte negando: Rui não trabalha; Lia não viaja.",
"Modus tollens: p → q e ~q ⇒ ~p.");

S(R, "Sequências numéricas",
"Considere a sequência 150, 156, 153, 147, 153, 150, 144, 150, 147, ... Mantido o padrão, o número 0 (zero) aparece pela primeira vez na posição",
["151.", "150.", "153.", "156.", "158."],
"De 3 em 3 posições, o valor cai 3. São três sequências: posições 1, 4, 7... (150, 147, 144...), posições 2, 5, 8... (156, 153...) e posições 3, 6, 9... (153, 150...). Na primeira: 150 ÷ 3 = 50 passos, posição 1 + 3 × 50 = 151. Nas outras, o zero vem nas posições 158 e 156, depois.",
"Sequência intercalada: separe em subsequências e trate cada uma como progressão aritmética.");

S(R, "Problemas de correspondência",
"Os cartórios A, B e C têm, respectivamente, 30, 24 e 18 servidores. Cada um tem um único anexo, que são, não necessariamente nessa ordem, D, E e F. O cartório A tem 18 servidores a mais que o seu anexo; o anexo F tem metade dos servidores do cartório a que pertence; e o anexo E tem o mesmo número de servidores de outro anexo. O total das seis unidades é 108. O número de servidores do cartório A e seu anexo supera o do cartório C e seu anexo em",
["12.", "6.", "9.", "15.", "18."],
"A = 30, e seu anexo tem 12; F não é o anexo de A (metade seria 15). Os três cartórios somam 72; os anexos, 36; faltam 24 para os outros dois. Se F fosse de C, teria 9, e o restante teria 15: 12, 9 e 15, sem repetição, o que contraria o enunciado. Então F é de B, com 12, e o anexo de C tem 12. A: 42. C: 30. Diferença: 12.",
"Organize em tabela, use o total e elimine a hipótese que contraria o enunciado.");

S(R, "Conjuntos",
"Dos 60 servidores de um fórum, 35 fizeram o curso de Word, 28 fizeram o de Excel e 8 não fizeram nenhum dos dois. O número de servidores que fizeram APENAS UM dos cursos é",
["41.", "11.", "52.", "24.", "63."],
"Fizeram algum: 60 - 8 = 52. Os dois: 35 + 28 - 52 = 11. Só Word: 24. Só Excel: 17. Apenas um: 24 + 17 = 41. As alternativas 11, 24 e 52 são os resultados intermediários, a armadilha típica.",
"n(A ∪ B) = n(A) + n(B) - n(A ∩ B).");

// ===================== INFORMÁTICA =====================
S = window.S_CASO("q26-inf-");

S(I, "MS-Word 365 – formatação de fonte",
"Em um documento vazio do MS-Word 365, em configuração padrão, uma escrevente executou, nesta ordem: 1. pressionou o botão Negrito; 2. digitou SÃO e um espaço; 3. pressionou o botão Itálico; 4. digitou PAULO e um espaço; 5. pressionou o botão Negrito; 6. digitou CAPITAL; 7. selecionou todo o parágrafo; 8. pressionou o botão Negrito. Ao final, os números de palavras em negrito e em itálico são, respectivamente,",
["3 e 2.", "0 e 2.", "1 e 2.", "2 e 2.", "3 e 1."],
"Antes do passo 7: SÃO (negrito), PAULO (negrito e itálico), CAPITAL (itálico). A seleção está MISTA quanto ao negrito; o primeiro clique aplica o negrito a TODA a seleção: 3. Itálico: PAULO e CAPITAL = 2.",
"Em seleção com formatação mista, o primeiro clique no botão aplica o efeito a tudo; o segundo clique o retira.");

S(I, "MS-Excel 365 – funções SE, MÉDIA e CONT.SE",
"Em uma planilha do MS-Excel 365, as células A1, A2 e A3 contêm, respectivamente, 5, 10 e 24. O escrevente digitou em B1:\n\n=SE(MÉDIA(A1:A3)>15;MÁXIMO(A1:A3);CONT.SE(A1:A3;\">10\"))\n\nO resultado em B1 será",
["1.", "2.", "13.", "24.", "5."],
"Média: 39 ÷ 3 = 13. 13 > 15 é FALSO, então vale o 3º argumento: contar os valores MAIORES que 10. O próprio 10 não entra; só o 24. Resultado: 1.",
"=SE(teste;valor se verdadeiro;valor se falso). \">10\" exclui o 10; \">=10\" o incluiria.");

S(I, "MS-Excel 365 – referências absolutas e mistas",
"A célula C2 de uma planilha do MS-Excel 365 contém a fórmula =A$1+$B2. Um servidor copiou C2 e colou em D4. A fórmula em D4 será",
["=B$1+$B4", "=B$3+$C4", "=A$1+$B4", "=B$1+$C2", "=A$3+$B2"],
"De C2 a D4: 1 coluna à direita e 2 linhas abaixo. A$1: a coluna anda (B), a linha 1 está travada. $B2: a coluna B está travada, a linha anda (4).",
"O $ trava o que vem logo DEPOIS dele: $B trava a coluna; $1 trava a linha.");

S(I, "MS-Excel 365 – PROCV",
"Uma planilha do MS-Excel 365 tem, de A2 a C4, os dados: Ana, Penal, 12; Bia, Cível, 15; Caio, Família, 9 (nome, setor e número de processos). Duas fórmulas foram digitadas: =PROCV(\"Caio\";A2:C4;3;FALSO) e =PROCV(\"Davi\";A2:C4;2;FALSO). Os resultados são, respectivamente,",
["9 e #N/D.", "Família e #N/D.", "9 e #REF!.", "Família e #REF!.", "9 e Família."],
"O 3º argumento é o número da COLUNA do intervalo: 3 = processos. FALSO exige correspondência EXATA: Davi não existe, #N/D. #REF! apareceria se a coluna pedida fosse maior que o intervalo.",
"=PROCV(valor;matriz;nº da coluna;FALSO = correspondência exata).");

S(I, "Windows 11 – OneDrive",
"Em um notebook com MS-Windows 11 e OneDrive, a servidora Leda vai viajar para um local sem internet e precisa garantir que uma pasta esteja acessível, sem que os arquivos voltem a ficar somente on-line por falta de espaço. No menu de contexto da pasta, ela deve escolher a opção",
["Sempre manter neste dispositivo.",
 "Liberar espaço.",
 "Exibir online.",
 "Copiar como caminho.",
 "Fixar no Acesso rápido do Explorador."],
"\"Sempre manter neste dispositivo\" baixa e mantém a cópia local. \"Liberar espaço\" faz o contrário: deixa o arquivo só na nuvem. Fixar cria atalho, não baixa o conteúdo.",
"OneDrive, Arquivos Sob Demanda: nuvem = só on-line; círculo com visto = disponível localmente; círculo verde cheio = sempre disponível neste dispositivo.");

S(I, "Windows 11 – Explorador de Arquivos",
"No Explorador de Arquivos do MS-Windows 11, em configuração padrão, Ivo selecionou o arquivo laudo.docx, gravado no disco local, e pressionou SHIFT+DELETE, confirmando a operação. Depois, selecionou ata.docx, na mesma pasta, e pressionou DELETE. Quanto à Lixeira, é correto afirmar que",
["apenas ata.docx poderá ser restaurado por ela.",
 "apenas laudo.docx poderá ser restaurado por ela.",
 "os dois arquivos poderão ser restaurados por ela.",
 "nenhum dos arquivos poderá ser restaurado por ela.",
 "laudo.docx poderá ser restaurado por ela durante 30 dias."],
"SHIFT+DELETE exclui de modo permanente, sem passar pela Lixeira. DELETE, em arquivo do disco local, envia para a Lixeira.",
"DELETE = Lixeira. SHIFT+DELETE = exclusão permanente.");

S(I, "Correio eletrônico – Para, Cc e Cco",
"Rita enviou uma mensagem com Bruno no campo Para, Carla no campo Cc e Diego no campo Cco. Ao recebê-la, Carla clicou em Responder a todos e enviou a resposta sem alterar os destinatários. Receberão a resposta de Carla",
["Rita e Bruno, apenas.",
 "Rita, Bruno e Diego.",
 "Rita, apenas.",
 "Bruno e Diego, apenas.",
 "Rita e Diego, apenas."],
"\"Responder a todos\" vai ao remetente e aos destinatários VISÍVEIS (Para e Cc). Quem estava em Cco é invisível para Carla e não recebe.",
"Cco: cópia oculta; os demais destinatários não sabem que ele recebeu a mensagem.");

S(I, "Internet – busca na web",
"Um escrevente quer localizar, no Google, páginas do site do Tribunal (tjsp.jus.br) que contenham exatamente a expressão teletrabalho parcial, com as palavras juntas e nessa ordem. A busca adequada é",
["\"teletrabalho parcial\" site:tjsp.jus.br",
 "teletrabalho parcial site:tjsp.jus.br",
 "\"teletrabalho parcial\" -tjsp.jus.br",
 "teletrabalho -parcial site:tjsp.jus.br",
 "\"teletrabalho parcial\" filetype:tjsp.jus.br"],
"Aspas = expressão exata. site: = restringe ao domínio. O sinal de menos EXCLUI. filetype: filtra o tipo de arquivo (ex.: pdf).",
"Operadores: \"expressão\"; site:domínio; -palavra; filetype:extensão.");
})();
