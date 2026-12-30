// Marca como BÁSICAS as questões antigas curtas e diretas (sem caso, sem texto,
// que não caíram no TJ-SP nem são de nível difícil). Elas não são apagadas:
// ficam escondidas e voltam pelo botão "Incluir as básicas" (questoes-tela.js).
// Cada tema fica sempre com pelo menos 12 questões à vista (ou com todas, se tiver menos).
(function () {
    const MINIMO = 12;
    const temas = new Map();
    QUESTOES.forEach(q => {
        const k = q.d + "|" + (q.tema || "");
        if (!temas.has(k)) temas.set(k, []);
        temas.get(k).push(q);
    });
    const tamanho = q => q.enun.length + Math.max(...q.alt.map(a => a.length));
    const simples = q => !q.hist && !q.tj && !q.dificil && !q.texto
        && q.enun.length < 150 && Math.max(...q.alt.map(a => a.length)) < 60;
    temas.forEach(lista => {
        let sobra = lista.length - MINIMO;
        lista.filter(simples).sort((a, b) => tamanho(a) - tamanho(b)).forEach(q => {
            if (sobra-- > 0) q.basica = true;
        });
    });
})();
