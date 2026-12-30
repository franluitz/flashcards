// =============================================================
// SERVICE WORKER - permite que o app funcione OFFLINE
// =============================================================
// Ciclo de vida de um Service Worker:
//   1. install  -> baixa e guarda no cache os arquivos do app
//   2. activate -> limpa caches de versões antigas
//   3. fetch    -> intercepta cada requisição da página
//
// IMPORTANTE: sempre que alterar algum arquivo do app (HTML, CSS,
// JS...), mude a versão abaixo (v2, v3...). Assim o navegador
// percebe que existe um Service Worker novo e atualiza o cache.
const CACHE_NAME = "studyplan-v36";

// Arquivos essenciais do app ("app shell") guardados para uso offline
const arquivos = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./flashcards.html",
    "./flashcards.css",
    "./flashcards.js",
    "./flashcards-dados.js",
    "./flashcards-dados-2.js",
    "./flashcards-portugues.js",
    "./flashcards-portugues-2.js",
    "./flashcards-portugues-3.js",
    "./flashcards-portugues-4.js",
    "./flashcards-portugues-5.js",
    "./flashcards-portugues-6.js",
    "./flashcards-portugues-7.js",
    "./flashcards-normas-tjsp.js",
    "./flashcards-pdfs-tjsp.js",
    "./flashcards-mais-tjsp.js",
    "./flashcards-atualidades-2026.js",
    "./flashcards-informatica.js",
    "./questoes-dados.js",
    "./questoes-dados-2.js",
    "./questoes-dados-3.js",
    "./questoes-dados-4.js",
    "./questoes-dados-5.js",
    "./questoes-dados-6.js",
    "./questoes-dados-7.js",
    "./questoes-dados-8.js",
    "./questoes-dados-9.js",
    "./questoes-dados-10.js",
    "./questoes-dados-11.js",
    "./questoes-dados-12.js",
    "./questoes-dados-13.js",
    "./questoes-dados-14.js",
    "./questoes-dados-15.js",
    "./questoes-dados-16.js",
    "./questoes-dados-17.js",
    "./questoes-dados-18.js",
    "./questoes-dados-19.js",
    "./questoes-dados-20.js",
    "./questoes-dados-21.js",
    "./questoes-dados-22.js",
    "./questoes-dados-23.js",
    "./questoes-dados-24.js",
    "./questoes-dados-25.js",
    "./questoes-dados-26.js",
    "./questoes-revisao.js",
    "./questoes-revisao-2.js",
    "./questoes-revisao-3.js",
    "./questoes-revisao-4.js",
    "./questoes-revisao-5.js",
    "./questoes-revisao-6.js",
    "./questoes-revisao-7.js",
    "./questoes-revisao-8.js",
    "./questoes-revisao-9.js",
    "./questoes-revisao-10.js",
    "./questoes-revisao-11.js",
    "./prazos.html",
    "./questoes-temas.js",
    "./questoes-nivel.js",
    "./leitura-lei-seca.html",
    "./leitura-penal.js",
    "./leitura-processo-penal.js",
    "./leitura-processo-civil.js",
    "./leitura-constitucional.js",
    "./leitura-estatuto.js",
    "./leitura-teletrabalho.js",
    "./leitura-eproc.js",
    "./leitura-lc1111.js",
    "./leitura-pcd.js",
    "./leitura-regimento.js",
    "./leitura-normas.js",
    "./simulados/simulado-tjsp-01.html",
    "./simulados/simulado-tjsp-02.html",
    "./simulados/cards-raciocinio-logico.html",
    "./redacoes.js",
    "./redacoes-tela.js",
    "./questoes-tela.js",
    "./citacoes.js",
    "./citacoes-tela.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/icon-maskable-512.png"
];


// 1. INSTALAÇÃO: abre o cache e salva todos os arquivos da lista
self.addEventListener("install", event => {
    // waitUntil faz o navegador esperar o cache terminar antes de
    // considerar a instalação concluída
    event.waitUntil(
        caches.open(CACHE_NAME)
            // cache: "reload" ignora cópias antigas do navegador e busca
            // sempre a versão nova no servidor
            // cada arquivo é guardado separadamente: se um faltar no servidor,
            // os outros entram no cache e a atualização não trava
            .then(cache => Promise.all(arquivos.map(url =>
                cache.add(new Request(url, { cache: "reload" })).catch(() => {})
            )))
    );

    // Ativa a nova versão sem esperar outras abas fecharem
    self.skipWaiting();
});


// 2. ATIVAÇÃO: remove caches de versões anteriores
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(chaves => Promise.all(
                chaves
                    .filter(chave => chave !== CACHE_NAME)
                    .map(chave => caches.delete(chave))
            ))
            // passa a controlar as páginas já abertas imediatamente
            .then(() => self.clients.claim())
    );
});


// 3. REQUISIÇÕES: estratégia "Network First" (primeiro a internet)
//    - Com internet: busca sempre a versão do site (assim o app nunca fica
//      preso numa versão antiga) e atualiza a cópia do cache.
//    - Sem internet: usa a cópia do cache.
//    - Offline e sem cópia de uma página: entrega o index.html.
self.addEventListener("fetch", event => {

    // Trata apenas requisições GET do mesmo endereço do app
    if (
        event.request.method !== "GET" ||
        new URL(event.request.url).origin !== self.location.origin
    ) {
        return;
    }

    event.respondWith(
        // cache: "no-cache" faz o navegador conferir com o servidor em vez de
        // usar uma cópia guardada por ele mesmo
        fetch(event.request, { cache: "no-cache" })
            .then(respostaRede => {
                if (respostaRede.ok) {
                    const copia = respostaRede.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copia));
                }
                return respostaRede;
            })
            .catch(() =>
                caches.match(event.request, { ignoreSearch: true }).then(respostaCache => {
                    if (respostaCache) return respostaCache;
                    if (event.request.mode === "navigate") return caches.match("./index.html");
                })
            )
    );
});
