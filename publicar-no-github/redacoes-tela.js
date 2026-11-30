// =============================================================
// ABA "REDAÇÕES": textos-modelo para possíveis temas do TJ-SP
// =============================================================
(function () {
    const tela = document.getElementById("telaRedacoes");
    if (!tela || typeof REDACOES === "undefined") return;

    let eixo = "Todos";
    function el(tag, classe, texto) {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto !== undefined) e.textContent = texto;
        return e;
    }
    const ROTULOS = ["Introdução", "Desenvolvimento 1", "Desenvolvimento 2", "Conclusão"];

    function montar() {
        tela.innerHTML = "";

        const dica = el("div", "dica-redacao");
        dica.appendChild(el("strong", "", "Como a redação do TJ-SP costuma ser"));
        const ol = el("ol");
        DICAS_REDACAO.forEach(d => ol.appendChild(el("li", "", d)));
        dica.appendChild(ol);
        dica.appendChild(el("small", "", "Os temas abaixo são prováveis (atuais e ligados ao serviço público), não temas oficiais. Leia o modelo, observe a estrutura e treine escrevendo o seu."));
        tela.appendChild(dica);

        const eixos = ["Todos", ...new Set(REDACOES.map(r => r.eixo))];
        const chips = el("div", "chips chips-quebra");
        eixos.forEach(e => {
            const n = e === "Todos" ? REDACOES.length : REDACOES.filter(r => r.eixo === e).length;
            const b = el("button", "chip" + (e === eixo ? " ativa" : ""), `${e} (${n})`);
            b.type = "button";
            b.addEventListener("click", () => { eixo = e; montar(); });
            chips.appendChild(b);
        });
        tela.appendChild(chips);

        REDACOES.filter(r => eixo === "Todos" || r.eixo === eixo).forEach(r => {
            const card = el("article", "citacao redacao");
            const tags = el("div", "citacao-tags");
            tags.appendChild(el("span", "etiqueta", `${r.icone} ${r.eixo}`));
            card.appendChild(tags);
            card.appendChild(el("h3", "redacao-tema", r.tema));
            card.appendChild(el("p", "redacao-proposta", r.proposta));

            const rep = el("details", "citacao-uso");
            rep.appendChild(el("summary", "", "📚 Repertório que você pode usar"));
            const ul = el("ul", "redacao-repertorio");
            r.repertorio.forEach(x => ul.appendChild(el("li", "", x)));
            rep.appendChild(ul);
            card.appendChild(rep);

            const txt = el("details", "citacao-uso");
            txt.appendChild(el("summary", "", "✍️ Ler a redação-modelo"));
            r.paragrafos.forEach((p, i) => {
                txt.appendChild(el("span", "redacao-rotulo", ROTULOS[i] || ""));
                txt.appendChild(el("p", "redacao-paragrafo", p));
            });
            card.appendChild(txt);
            tela.appendChild(card);
        });
    }
    montar();
})();
