// =============================================================
// QUESTÕES INÉDITAS – LOTE 15: Língua Portuguesa (estilo VUNESP)
// Temas do material de Português do TJ-SP. Questões escritas para o app.
// =============================================================
(function () {
const inicio = QUESTOES.length;
const Q = (d, id, ref, enun, alt, resp, exp, lei, tj = false) => QUESTOES.push({ id, d, ref, enun, alt, resp, exp, lei, tj });
const P = "Língua Portuguesa";

Q(P, "q15-pt-1", "Coesão – anáfora",
  "Em “O servidor recebeu a petição e a encaminhou ao juiz, que a despachou no mesmo dia”, o pronome “a” (em “a encaminhou”) e o relativo “que” retomam, respectivamente,",
  ["“a petição” e “o juiz”.", "“o servidor” e “a petição”.", "“a petição” e “o mesmo dia”.", "“o juiz” e “a petição”.", "“o servidor” e “o juiz”."],
  0, "O pronome “a” retoma “a petição”; o relativo “que” retoma o antecedente imediato, “o juiz”.",
  "Anáfora: o termo coesivo retoma algo já mencionado.");

Q(P, "q15-pt-2", "Coesão – este/esse",
  "Assinale a alternativa em que o pronome demonstrativo está empregado de acordo com a norma-padrão.",
  ["Esse é o meu conselho: estude todos os dias.", "Este é o meu conselho: estude todos os dias.", "Estude todos os dias: este é o meu conselho.", "O prazo terminou ontem. Este fato surpreendeu a todos.", "Estude todos os dias: isto é o que importa."],
  1, "“Este” anuncia o que vem a seguir (o conselho vem depois dos dois-pontos). Para retomar algo já dito, usa-se “esse/isso”: “Estude todos os dias: esse é o meu conselho”; “Esse fato surpreendeu a todos”.",
  "Este/isto = anuncia o que vem. Esse/isso = retoma o que já foi dito.");

Q(P, "q15-pt-3", "Semântica – parônimos",
  "Assinale a alternativa em que a palavra destacada está empregada corretamente.",
  ["O diretor vai retificar o acordo, confirmando todos os termos.", "A chuva era eminente, e todos correram.", "O juiz deferiu o pedido, isto é, concedeu-o.", "O juiz vai diferir o pedido hoje, concedendo-o.", "O escrevente fez a seção de abertura da audiência."],
  2, "Deferir = conceder (indeferir = negar). Ratificar é confirmar; iminente é prestes a acontecer; sessão é reunião.",
  "Parônimos: retificar (corrigir) × ratificar (confirmar); eminente (ilustre) × iminente (prestes a ocorrer); deferir (conceder) × diferir (adiar).");

Q(P, "q15-pt-4", "Conotação",
  "A palavra destacada está em sentido figurado (conotativo) em:",
  ["O vidro da janela quebrou com o vento.", "O pedreiro subiu na escada.", "Aquele advogado é uma raposa nos tribunais.", "A raposa atravessou a estrada.", "O processo tem duzentas folhas."],
  2, "Chamar alguém de “raposa” atribui esperteza: sentido figurado.",
  "Conotação = sentido figurado; denotação = sentido literal.");

Q(P, "q15-pt-5", "Crase",
  "O acento indicativo de crase está corretamente empregado em:",
  ["O documento foi entregue à ele.", "Começaram à analisar os autos.", "Refiro-me à servidora que atendeu o público.", "Vendem-se apartamentos à prazo.", "Ficaram frente à frente."],
  2, "“Referir-se a” + “a servidora” = à. Não há crase antes de pronome pessoal, verbo, palavra masculina ou entre palavras repetidas.",
  "Crase = preposição “a” + artigo “a”. Proibida antes de verbo, masculino, pronome pessoal e entre palavras repetidas.");

Q(P, "q15-pt-6", "Crase facultativa",
  "A crase é facultativa em:",
  ["Fui à secretaria.", "Entreguei o processo à minha colega.", "Às 9h começou a audiência.", "Dirigiu-se à Bahia.", "Obedeceu à lei."],
  1, "Antes de pronome possessivo feminino singular, o artigo é opcional; logo, a crase também.",
  "Casos facultativos: antes de possessivo feminino singular, de nome próprio feminino de pessoa e depois de “até”.");

Q(P, "q15-pt-7", "Regência verbal",
  "A regência verbal está de acordo com a norma-padrão em:",
  ["Os candidatos assistiram o vídeo da prova.", "Prefiro ler do que escrever.", "Ele aspira ao cargo de chefe.", "A falta implicou em advertência.", "Esqueci-me o horário."],
  2, "Aspirar (desejar) pede “a”. Assistir (ver) pede “a”; preferir algo a algo; implicar (acarretar) é transitivo direto; esquecer-se pede “de”.",
  "Assistir a (ver); aspirar a (desejar); preferir A a B; implicar algo; esquecer-se de / lembrar-se de.");

Q(P, "q15-pt-8", "Regência – obedecer",
  "Assinale a frase correta quanto à regência.",
  ["Os servidores devem obedecer o estatuto.", "Paguei o funcionário ontem.", "Os alunos obedecem aos professores.", "Ele chegou no fórum cedo.", "Simpatizo-me com ela."],
  2, "Obedecer pede “a”. Pagar a alguém (pessoa = objeto indireto); chegar a um lugar; simpatizar com (não é pronominal).",
  "Obedecer a; pagar/perdoar algo a alguém; chegar a (lugar); simpatizar com.");

Q(P, "q15-pt-9", "Concordância – haver",
  "A concordância verbal está correta em:",
  ["Haviam muitos processos atrasados.", "Fazem três meses que não chove.", "Devem haver soluções melhores.", "Houve sérias divergências na reunião.", "Existia várias razões para o atraso."],
  3, "“Haver” = existir é impessoal (singular). O verbo “existir” é pessoal: “existiam várias razões”.",
  "Haver (existir/ocorrer) e fazer (tempo) são impessoais; o auxiliar acompanha (deve haver).");

Q(P, "q15-pt-10", "Concordância – se",
  "A concordância está de acordo com a norma-padrão em:",
  ["Aluga-se salas comerciais.", "Precisam-se de escreventes.", "Consertam-se relógios.", "Vende-se casas.", "Trata-se de questões difíceis, que precisa ser resolvida."],
  2, "Verbo transitivo direto + “se” = passiva sintética: concorda com o sujeito (relógios). Com verbo + preposição (precisar de, tratar de), o verbo fica no singular.",
  "VTD + se → concorda. VTI + se (índice de indeterminação) → singular.");

Q(P, "q15-pt-11", "Concordância nominal",
  "A concordância nominal está correta em:",
  ["Seguem anexo os documentos.", "Ela ficou meia preocupada.", "As candidatas estão quites com o serviço eleitoral.", "É proibida entrada de pessoas estranhas.", "Comprei duas camisas azuis-marinhos."],
  2, "“Quite” concorda: quites. Anexos (concorda); meio (advérbio, invariável); “É proibido entrada” ou “É proibida A entrada”; azul-marinho é invariável.",
  "Anexo, quite, obrigado, mesmo = variam. Meio (= um pouco), menos, alerta = invariáveis.");

Q(P, "q15-pt-12", "Concordância – quem/que",
  "Assinale a alternativa correta quanto à concordância.",
  ["Fomos nós que pediu o adiamento.", "Fui eu que pediu o adiamento.", "Fomos nós quem pediu o adiamento.", "Mais de um servidor faltaram ontem.", "Os Estados Unidos é um país grande."],
  2, "Com “quem”, aceita-se o verbo na 3ª pessoa do singular. Com “que”, concorda com o antecedente (nós pedimos / eu pedi). “Mais de um” pede singular; “Os Estados Unidos são”.",
  "Quem → 3ª singular (ou concorda com o antecedente). Que → concorda com o antecedente.");

Q(P, "q15-pt-13", "Colocação pronominal",
  "A colocação pronominal está correta em:",
  ["Nunca disseram-me a verdade.", "Me entregue o ofício, por favor.", "Entregarei-lhe o relatório amanhã.", "Ninguém me avisou do prazo.", "Tinha avisado-o do prazo."],
  3, "“Ninguém” é palavra negativa e atrai o pronome (próclise). Não se começa frase com oblíquo átono; não há ênclise com futuro nem após particípio.",
  "Fatores de próclise: palavras negativas, pronomes relativos e indefinidos, advérbios, conjunções subordinativas.");

Q(P, "q15-pt-14", "Mesóclise",
  "Respeita a norma-padrão a frase:",
  ["Far-se-á a audiência na próxima semana.", "Fará-se a audiência na próxima semana.", "Se fará a audiência na próxima semana.", "Não far-se-á a audiência.", "Faria-se a audiência se houvesse sala."],
  0, "Futuro do presente, sem palavra atrativa, em início de oração: mesóclise. Com “não”, a próclise é obrigatória: “não se fará”.",
  "Mesóclise: só com futuro do presente/pretérito e sem fator de próclise.");

Q(P, "q15-pt-15", "Pontuação",
  "A pontuação está correta em:",
  ["Os servidores do fórum, entraram em greve.", "O juiz determinou, a intimação das partes.", "Senhores advogados, a sessão está aberta.", "A necessidade, de mais servidores é evidente.", "Os processos que, chegaram ontem foram distribuídos."],
  2, "O vocativo é isolado por vírgula. Nas demais, a vírgula separa sujeito e verbo, verbo e complemento, nome e complemento nominal, ou interrompe a oração restritiva.",
  "Proibido: vírgula entre sujeito e verbo, verbo e complemento, nome e complemento nominal.");

Q(P, "q15-pt-16", "Oração explicativa × restritiva",
  "Em “Os servidores, que fizeram o curso, foram promovidos”, as vírgulas indicam que",
  ["apenas alguns servidores fizeram o curso.", "todos os servidores mencionados fizeram o curso e foram promovidos.", "nenhum servidor foi promovido.", "a oração é restritiva.", "a vírgula está empregada incorretamente."],
  1, "Entre vírgulas, a oração adjetiva é explicativa: generaliza para todos os servidores mencionados. Sem vírgulas, seria restritiva (só os que fizeram o curso).",
  "Explicativa (com vírgulas) generaliza; restritiva (sem vírgulas) delimita.");

Q(P, "q15-pt-17", "Conjunções",
  "Em “O réu não compareceu, logo a audiência foi adiada”, a conjunção “logo” estabelece relação de",
  ["concessão.", "causa.", "conclusão.", "adversidade.", "condição."],
  2, "“Logo”, “portanto”, “por isso” e “pois” (depois do verbo) introduzem conclusão.",
  "Conclusivas: logo, portanto, por conseguinte, pois (deslocado).");

Q(P, "q15-pt-18", "Conjunções – substituição",
  "Em “Embora estivesse cansado, terminou o relatório”, a conjunção destacada pode ser substituída, sem alteração de sentido, por",
  ["Porque.", "Ainda que.", "Desde que.", "Visto que.", "À medida que."],
  1, "Embora e ainda que exprimem concessão. Porque e visto que = causa; desde que = condição; à medida que = proporção.",
  "Concessivas: embora, ainda que, mesmo que, conquanto, se bem que.");

Q(P, "q15-pt-19", "Pronome relativo",
  "O pronome relativo está empregado de acordo com a norma-padrão em:",
  ["É um autor cujo o estilo admiro.", "Esse é o processo de que te falei.", "A época onde vivemos é difícil.", "O cargo que aspiro é concorrido.", "A lei que me refiro foi revogada."],
  1, "Falar DE algo → “de que”. Cujo não aceita artigo; onde é só para lugar; aspirar A → “a que aspiro”; referir-se A → “a que me refiro”.",
  "A preposição exigida pelo verbo vai antes do relativo: o cargo a que aspiro; a lei a que me refiro.");

Q(P, "q15-pt-20", "Vozes verbais",
  "Transpondo “Os peritos analisavam os documentos” para a voz passiva analítica, obtém-se:",
  ["Os documentos foram analisados pelos peritos.", "Os documentos eram analisados pelos peritos.", "Os documentos são analisados pelos peritos.", "Analisavam-se os documentos pelos peritos.", "Os documentos tinham sido analisados pelos peritos."],
  1, "Pretérito imperfeito (analisavam) → “eram analisados”. O tempo do auxiliar “ser” corresponde ao da ativa.",
  "Passiva analítica: ser (no tempo da ativa) + particípio.");

Q(P, "q15-pt-21", "Particípio",
  "Assinale a alternativa correta quanto ao particípio.",
  ["O réu foi prendido ontem.", "O juiz tinha aceito a proposta.", "A carta foi entregue pelo oficial.", "O candidato foi elegido com folga.", "O documento foi imprimido em papel timbrado."],
  2, "Com ser/estar, usa-se o particípio irregular: foi entregue, foi preso, foi eleito, foi impresso. Com ter/haver, o regular: tinha aceitado.",
  "Ter/haver + regular (aceitado, elegido, entregado). Ser/estar + irregular (aceito, eleito, entregue, preso).");

Q(P, "q15-pt-22", "Substantivo – plural",
  "O plural está correto em:",
  ["Os guardas-chuvas ficaram na entrada.", "Comprei duas couve-flores.", "Os abaixos-assinados chegaram.", "Os beija-flores pousaram no jardim.", "Os segunda-feiras são cansativos."],
  3, "Verbo + substantivo: só o substantivo varia (beija-flores, guarda-chuvas). Substantivo + substantivo: ambos variam (couves-flores). Abaixo-assinados; as segundas-feiras.",
  "Verbo + subst. → só o subst. varia. Subst. + subst./adj. → os dois variam.");

Q(P, "q15-pt-23", "Ao encontro de × de encontro a",
  "Considerando que o sindicato pediu o reajuste, a frase que indica que a decisão foi favorável ao sindicato é:",
  ["A decisão veio de encontro ao pedido.", "A decisão veio ao encontro do pedido.", "A decisão foi contra o pedido.", "A decisão chocou-se com o pedido.", "A decisão opôs-se ao pedido."],
  1, "“Ao encontro de” = em harmonia, a favor. “De encontro a” = contra, em choque.",
  "Ao encontro de = a favor; de encontro a = contra.");

Q(P, "q15-pt-24", "Interpretação – inferência",
  "Leia: “Desde que o fórum adotou o processo eletrônico, as filas no balcão praticamente desapareceram.” Pode-se inferir corretamente que",
  ["o processo eletrônico acabou com todos os problemas do fórum.", "antes do processo eletrônico, havia filas no balcão.", "os servidores do balcão foram demitidos.", "ninguém mais vai ao fórum.", "o processo eletrônico é mais caro."],
  1, "Se as filas “desapareceram” depois da mudança, conclui-se que antes elas existiam. As demais alternativas extrapolam o texto.",
  "Inferir = concluir o que o texto autoriza, sem acrescentar informações.");

Q(P, "q15-pt-25", "Advérbio – meio/bastante",
  "Assinale a alternativa correta.",
  ["Ela chegou meia atrasada.", "Eram meio-dia e meio.", "Os candidatos estavam bastantes nervosos.", "Havia bastantes candidatos na sala.", "Elas mesmo resolveram o caso."],
  3, "“Bastante” junto de substantivo é adjetivo e varia. Meio atrasada (advérbio); meio-dia e meia (hora); bastante nervosos (advérbio); elas mesmas.",
  "Bastante + substantivo → varia; bastante + adjetivo → invariável.");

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
