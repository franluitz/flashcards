// =============================================================
// ABA "QUESTÕES": múltipla escolha estilo VUNESP (A a E)
// Depois de responder, mostra gabarito, explicação e o artigo da lei.
// =============================================================
(function () {
    const tela = document.getElementById("telaQuestoes");
    if (!tela || typeof QUESTOES === "undefined") return;

    const CHAVE = "studyplan-questoes";
    let TAM = 10; // 0 = sem limite
    try { const t = localStorage.getItem("studyplan-tamanho-questoes"); if (t !== null) TAM = Number(t); } catch (e) {}
    const cortar = lista => TAM > 0 ? lista.slice(0, TAM) : lista;
    const LETRAS = ["A", "B", "C", "D", "E"];
    const ICONE = d => (typeof ICONES !== "undefined" && ICONES[d]) || "📝";
    let prog = {};
    try { prog = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch (e) {}
    const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(prog)); } catch (e) {} };

    const TODOS = "Todos os temas";
    let materia = "Todas as matérias";
    let tema = TODOS;
    let sessao = null;
    const MATERIAS = ["Todas as matérias", ...new Set(QUESTOES.map(q => q.d))];
    let basicas = false;
    try { basicas = localStorage.getItem("studyplan-questoes-basicas") === "1"; } catch (e) {}
    const ativas = () => basicas ? QUESTOES : QUESTOES.filter(q => !q.basica);
    const daMateria = m => ativas().filter(q => m === "Todas as matérias" || q.d === m);
    // temas da matéria escolhida, na ordem da lei / do conteúdo (q.tema vem de questoes-temas.js)
    function temasDe(m) {
        const mapa = new Map();
        daMateria(m).forEach(q => {
            if (!q.tema) return;
            const t = mapa.get(q.tema) || { nome: q.tema, ord: q.temaOrd ?? 0, n: 0 };
            t.n++;
            mapa.set(q.tema, t);
        });
        return [...mapa.values()].sort((a, b) => a.ord - b.ord || a.nome.localeCompare(b.nome));
    }
    const daSelecao = () => daMateria(materia).filter(q => tema === TODOS || q.tema === tema);

    function el(tag, classe, texto) {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto !== undefined) e.textContent = texto;
        return e;
    }
    function embaralhar(a) {
        a = [...a];
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        return a;
    }

    // ---------------- TELA INICIAL DAS QUESTÕES ----------------
    function inicio() {
        tela.innerHTML = "";
        const resp = ativas().filter(q => prog[q.id]);
        const ac = resp.reduce((s, q) => s + prog[q.id].a, 0);
        const tot = resp.reduce((s, q) => s + prog[q.id].a + prog[q.id].e, 0);
        const resumo = el("div", "resumo-geral");
        [[`${resp.length}/${ativas().length}`, "questões feitas"],
         [tot ? Math.round(ac / tot * 100) + "%" : "–", "de acerto"],
         [QUESTOES.filter(q => prog[q.id] && prog[q.id].ult === false).length, "para refazer"]]
            .forEach(([n, t]) => { const d = el("div"); d.append(el("strong", "", n), el("span", "", t)); resumo.appendChild(d); });
        tela.appendChild(resumo);

        tela.appendChild(el("p", "q-intro", "Questões inéditas de múltipla escolha no estilo VUNESP, feitas a partir dos PDFs de legislação. Depois de responder, você vê o gabarito comentado e o artigo da lei."));
        tela.appendChild(el("h2", "titulo-secao", "1. Escolha a matéria"));
        const chips = el("div", "chips chips-quebra");
        MATERIAS.forEach(m => {
            const b = el("button", "chip" + (m === materia ? " ativa" : ""), `${ICONE(m)} ${m} (${daMateria(m).length})`);
            b.type = "button";
            b.addEventListener("click", () => { if (m !== materia) tema = TODOS; materia = m; inicio(); });
            chips.appendChild(b);
        });
        tela.appendChild(chips);

        // escolha do tema (só quando há uma matéria escolhida com mais de um tema)
        const temas = materia === "Todas as matérias" ? [] : temasDe(materia);
        if (!temas.some(t => t.nome === tema)) tema = TODOS;
        let passo = 2;
        if (temas.length > 1) {
            tela.appendChild(el("h2", "titulo-secao", `${passo++}. Escolha o tema`));
            const chipsT = el("div", "chips chips-quebra");
            [{ nome: TODOS, n: daMateria(materia).length }, ...temas].forEach(t => {
                const feitas = daMateria(materia).filter(q => (t.nome === TODOS || q.tema === t.nome) && prog[q.id]).length;
                const b = el("button", "chip" + (t.nome === tema ? " ativa" : ""), `${t.nome === TODOS ? "🗂️ " : ""}${t.nome} (${feitas ? feitas + "/" : ""}${t.n})`);
                b.type = "button";
                b.title = feitas ? `${feitas} de ${t.n} já feitas` : `${t.n} questões`;
                b.addEventListener("click", () => { tema = t.nome; inicio(); });
                chipsT.appendChild(b);
            });
            tela.appendChild(chipsT);
        }

        tela.appendChild(el("h2", "titulo-secao", `${passo++}. Quantas questões?`));
        const tamanhos = el("div", "chips chips-quebra tamanho-sessao");
        [10, 20, 30, 50, 100, 0].forEach(n => {
            const b = el("button", "chip" + (n === TAM ? " ativa" : ""), n === 0 ? "♾️ Sem limite" : n + " questões");
            b.type = "button";
            b.addEventListener("click", () => {
                TAM = n;
                try { localStorage.setItem("studyplan-tamanho-questoes", String(n)); } catch (e) {}
                inicio();
            });
            tamanhos.appendChild(b);
        });
        tela.appendChild(tamanhos);

        tela.appendChild(el("h2", "titulo-secao", `${passo}. Comece`));
        const nBasicas = QUESTOES.filter(q => q.basica).length;
        const bBas = el("button", "chip" + (basicas ? " ativa" : ""), basicas ? "🌱 Básicas incluídas (toque para esconder)" : `🌱 Incluir as básicas (${nBasicas})`);
        bBas.type = "button";
        bBas.title = "Questões curtas e diretas, para aquecer";
        bBas.addEventListener("click", () => {
            basicas = !basicas;
            try { localStorage.setItem("studyplan-questoes-basicas", basicas ? "1" : "0"); } catch (e) {}
            inicio();
        });
        const linhaBas = el("div", "chips chips-quebra");
        linhaBas.appendChild(bBas);
        tela.appendChild(linhaBas);

        const base = daSelecao();
        const qtd = TAM > 0 ? Math.min(TAM, base.length) : base.length;
        const b1 = el("button", "botao grande", `▶ Fazer ${qtd} questões`);
        b1.type = "button";
        b1.addEventListener("click", () => {
            // prioriza as que errei, depois os casos novos e as que nunca fiz
            const peso = q => !prog[q.id] ? (q.hist ? 0.5 : 1) : prog[q.id].ult === false ? 0 : 2 + Math.random();
            iniciar(cortar(embaralhar(base).sort((a, b) => peso(a) - peso(b))));
        });
        tela.appendChild(b1);
        const casos = base.filter(q => q.hist);
        if (casos.length) {
            const qtdCasos = TAM > 0 ? Math.min(TAM, casos.length) : casos.length;
            const b5 = el("button", "botao secundario grande", `📖 Casos no estilo da prova atual (${qtdCasos} de ${casos.length})`);
            b5.type = "button";
            b5.addEventListener("click", () => {
                const peso = q => !prog[q.id] ? 1 : prog[q.id].ult === false ? 0 : 2 + Math.random();
                iniciar(cortar(embaralhar(casos).sort((a, b) => peso(a) - peso(b))));
            });
            tela.appendChild(b5);
        }
        const doTJ = base.filter(q => q.tj);
        if (doTJ.length) {
            const qtdTJ = TAM > 0 ? Math.min(TAM, doTJ.length) : doTJ.length;
            const b3 = el("button", "botao secundario grande", `⭐ Só o que já caiu no TJ-SP (${qtdTJ} de ${doTJ.length})`);
            b3.type = "button";
            b3.addEventListener("click", () => {
                const peso = q => !prog[q.id] ? 1 : prog[q.id].ult === false ? 0 : 2 + Math.random();
                iniciar(cortar(embaralhar(doTJ).sort((a, b) => peso(a) - peso(b))));
            });
            tela.appendChild(b3);
        }
        const dificeis = base.filter(q => q.dificil);
        if (dificeis.length) {
            const qtdDif = TAM > 0 ? Math.min(TAM, dificeis.length) : dificeis.length;
            const b4 = el("button", "botao secundario grande", `🔥 Só as de nível difícil (${qtdDif} de ${dificeis.length})`);
            b4.type = "button";
            b4.addEventListener("click", () => {
                const peso = q => !prog[q.id] ? 1 : prog[q.id].ult === false ? 0 : 2 + Math.random();
                iniciar(cortar(embaralhar(dificeis).sort((a, b) => peso(a) - peso(b))));
            });
            tela.appendChild(b4);
        }
        const erradas = base.filter(q => prog[q.id] && prog[q.id].ult === false);
        if (erradas.length) {
            const qtdErr = TAM > 0 ? Math.min(TAM, erradas.length) : erradas.length;
            const b2 = el("button", "botao secundario grande", `❌ Refazer as que errei (${qtdErr} de ${erradas.length})`);
            b2.type = "button";
            b2.addEventListener("click", () => iniciar(cortar(embaralhar(erradas))));
            tela.appendChild(b2);
        }
        const zerar = el("button", "botao-link", "Zerar progresso das questões");
        zerar.type = "button";
        let armado = null;
        zerar.addEventListener("click", () => {
            if (!armado) { zerar.textContent = "Toque de novo para apagar"; armado = setTimeout(() => { armado = null; zerar.textContent = "Zerar progresso das questões"; }, 4000); return; }
            clearTimeout(armado); prog = {}; salvar(); inicio();
        });
        tela.appendChild(zerar);
    }

    // ---------------- SESSÃO ----------------
    function iniciar(fila) {
        sessao = { fila, i: 0, acertos: 0, erradas: [] };
        questao();
    }

    function questao() {
        const q = sessao.fila[sessao.i];
        tela.innerHTML = "";
        window.scrollTo(0, 0);

        const barra = el("div", "barra-sessao");
        const sair = el("button", "botao-link", "✕ Sair");
        sair.type = "button";
        sair.addEventListener("click", inicio);
        barra.append(sair, el("span", "", `${sessao.i + 1} / ${sessao.fila.length}`), el("span", "", `✅ ${sessao.acertos} · ❌ ${sessao.erradas.length}`));
        tela.appendChild(barra);
        const trilho = el("div", "trilho");
        const pre = el("div", "trilho-preenchido");
        pre.style.width = (sessao.i / sessao.fila.length * 100) + "%";
        trilho.appendChild(pre);
        tela.appendChild(trilho);

        const card = el("article", "cartao");
        card.appendChild(el("span", "etiqueta", `${ICONE(q.d)} ${q.d}`));
        if (q.tema) card.appendChild(el("span", "etiqueta q-tema", `🏷️ ${q.tema}`));
        if (q.tj) card.appendChild(el("span", "etiqueta q-tj", "⭐ Já caiu no TJ-SP"));
        if (q.hist) card.appendChild(el("span", "etiqueta q-tema", "📖 Estilo da prova atual"));
        if (q.dificil) card.appendChild(el("span", "etiqueta q-dificil", "🔥 Nível difícil"));
        if (q.texto) {
            // texto-base das questões de interpretação (conteúdo fixo, escrito no próprio app)
            const det = el("details", "q-texto-base");
            det.open = true;
            det.appendChild(el("summary", "", "📄 Texto para a questão"));
            const corpo = el("div");
            corpo.innerHTML = q.texto;
            det.appendChild(corpo);
            card.appendChild(det);
        }
        card.appendChild(el("p", "q-enunciado", q.enun));
        const alts = el("div", "q-alternativas");
        const botoes = q.alt.map((txt, k) => {
            const b = el("button", "q-alt");
            b.type = "button";
            b.append(el("span", "q-letra", LETRAS[k]), el("span", "q-texto", txt));
            b.addEventListener("click", () => responder(k, botoes, card));
            alts.appendChild(b);
            return b;
        });
        card.appendChild(alts);
        tela.appendChild(card);
    }

    function responder(k, botoes, card) {
        const q = sessao.fila[sessao.i];
        const certo = k === q.resp;
        botoes.forEach((b, j) => {
            b.disabled = true;
            if (j === q.resp) b.classList.add("correta");
            else if (j === k) b.classList.add("errada");
        });
        const p = prog[q.id] || { a: 0, e: 0 };
        if (certo) { p.a++; sessao.acertos++; } else { p.e++; sessao.erradas.push(q); }
        p.ult = certo;
        prog[q.id] = p;
        salvar();

        const verso = el("div", "verso");
        verso.appendChild(el("div", "resultado " + (certo ? "acertou" : "errou"), certo ? "🎉 Você acertou!" : `😬 Você marcou ${LETRAS[k]}.`));
        const gab = el("p", "gabarito", "Gabarito: ");
        gab.appendChild(el("strong", "", LETRAS[q.resp]));
        verso.appendChild(gab);
        verso.appendChild(el("h3", "", certo ? "💡 Comentário" : "❗ Por que a resposta é " + LETRAS[q.resp]));
        verso.appendChild(el("p", "explicacao", q.exp));
        const icone = q.d === "Língua Portuguesa" ? "📘 Regra –" : q.d === "Atualidades 2026" ? "📰" : q.d === "Informática" ? "🖥️" : (q.d === "Matemática" || q.d === "Raciocínio Lógico") ? "🧮" : "📜";
        verso.appendChild(el("h3", "", `${icone} ${q.ref}`));
        verso.appendChild(el("blockquote", "texto-lei", q.lei));
        const prox = el("button", "botao grande", sessao.i + 1 < sessao.fila.length ? "Próxima →" : "Ver resultado");
        prox.type = "button";
        prox.addEventListener("click", () => { sessao.i++; sessao.i < sessao.fila.length ? questao() : fim(); });
        verso.appendChild(prox);
        card.appendChild(verso);
        prox.focus({ preventScroll: true });
    }

    function fim() {
        tela.innerHTML = "";
        window.scrollTo(0, 0);
        const total = sessao.fila.length;
        const pct = Math.round(sessao.acertos / total * 100);
        const card = el("div", "cartao fim");
        card.appendChild(el("span", "fim-icone", pct >= 80 ? "🏆" : pct >= 50 ? "💪" : "📖"));
        card.appendChild(el("h2", "", `${sessao.acertos} de ${total} (${pct}%)`));
        card.appendChild(el("p", "", pct >= 80 ? "Excelente! Ritmo de aprovação." : pct >= 50 ? "Bom caminho! Revise os erros abaixo." : "Releia os artigos abaixo e tente de novo."));
        const lista = el("div", "fim-erros");
        sessao.erradas.forEach(q => {
            const d = el("div");
            d.append(el("strong", "", `${q.ref} — resposta ${LETRAS[q.resp]}`), document.createTextNode(q.exp));
            lista.appendChild(d);
        });
        card.appendChild(lista);
        if (sessao.erradas.length) {
            const b = el("button", "botao grande", "Refazer as que errei");
            b.type = "button";
            const erradas = sessao.erradas;
            b.addEventListener("click", () => iniciar(embaralhar(erradas)));
            card.appendChild(b);
        }
        const v = el("button", "botao secundario grande", "Voltar às questões");
        v.type = "button";
        v.addEventListener("click", inicio);
        card.appendChild(v);
        tela.appendChild(card);
    }

    // Embaralha a ordem das alternativas? Não: a VUNESP mantém a ordem; mantemos a original.
    inicio();
})();
