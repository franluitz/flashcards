// =============================================================
// TEMAS DAS QUESTÕES
// Dá a cada questão um "tema" (q.tema) e uma ordem (q.temaOrd), para a aba
// Questões poder filtrar por tema dentro da matéria.
// - Leis: o tema vem do número do artigo citado em q.ref, usando as mesmas
//   seções da leitura da lei seca.
// - Português, RLM e Informática: o tema vem das palavras da referência.
// Carregar DEPOIS de todos os questoes-dados*.js e ANTES de questoes-tela.js.
// =============================================================
(function () {
    if (typeof QUESTOES === "undefined") return;

    // [artigo máximo, tema]: o tema é o da primeira faixa cujo máximo é >= artigo
    const FAIXAS = {
        "Direito Penal": [[311, "Crimes contra a fé pública"], [327, "Crimes de funcionário público contra a Administração"], [337, "Crimes de particular contra a Administração"], [1e9, "Crimes contra a Administração da Justiça"]],
        "Direito Processual Penal": [[274, "Juiz, MP, acusado, defensor e auxiliares"], [372, "Citações e intimações"], [405, "Procedimento comum"], [497, "Tribunal do Júri"], [548, "Procedimento sumário"], [646, "Recursos"], [667, "Habeas corpus"], [1e9, "Prazos e disposições gerais"]],
        "Direito Processual Civil": [[15, "Normas fundamentais"], [143, "Partes, gratuidade e advogados"], [148, "Impedimento e suspeição"], [187, "Auxiliares da justiça, MP, Defensoria e Advocacia Pública"], [216, "Atos processuais: forma, tempo e lugar"], [235, "Prazos"], [275, "Citação e intimações"], [311, "Tutela provisória"], [332, "Petição inicial"], [346, "Audiência de conciliação, contestação e revelia"], [484, "Saneamento, instrução e provas"], [993, "Sentença e cumprimento"], [1e9, "Recursos"]],
        "Direito Constitucional": [[5, "Direitos individuais (art. 5º)"], [11, "Direitos sociais"], [13, "Nacionalidade"], [38, "Administração Pública"], [41, "Servidores públicos"], [1e9, "Poder Judiciário"]],
        "Direito Administrativo": [[8, "Improbidade – disposições gerais"], [11, "Atos de improbidade (arts. 9º a 11)"], [13, "Sanções e declaração de bens"], [22, "Procedimento e ação"], [1e9, "Prescrição"]],
        "Estatuto dos Servidores SP": [[10, "Disposições preliminares"], [22, "Provimento e nomeação"], [45, "Substituição, reintegração, readaptação e remoção"], [75, "Posse e exercício"], [86, "Tempo de serviço e vacância"], [170, "Direitos e vantagens"], [238, "Acumulação, férias e licenças"], [240, "Direito de petição"], [244, "Deveres e proibições"], [250, "Responsabilidades"], [263, "Penalidades e prescrição"], [267, "Providências preliminares e TAC"], [273, "Sindicância"], [307, "Processo administrativo"], [1e9, "Inassiduidade, recursos e revisão"]],
        "Res. 850/2021 – Teletrabalho": [[6, "Regime de teletrabalho"], [22, "Teletrabalho de servidores"], [27, "Teletrabalho de magistrados"], [37, "PcD, necessidades especiais e doença grave"], [1e9, "Disposições finais"]],
        "Res. 963/2025 – eproc": [[8, "Disposições gerais e governança"], [14, "Implantação"], [18, "Usuários"], [21, "Acesso e indisponibilidade"], [23, "Integrações"], [29, "Prática de atos processuais"], [32, "Consulta e sigilo"], [36, "Processos em 2º grau"], [1e9, "Uso inadequado e disposições finais"]],
        "LC 1.111/2010 – Carreiras TJSP": [[7, "Quadro, vencimentos e vantagens"], [11, "Ingresso e estágio probatório"], [31, "Desenvolvimento na carreira"], [37, "Comitê de RH e gratificações"], [1e9, "Disposições gerais e finais"]],
        "Estatuto da Pessoa com Deficiência": [[3, "Disposições gerais e conceitos"], [9, "Igualdade e não discriminação"], [13, "Direito à vida"], [1e9, "Direito ao trabalho"]],
        "Regimento Interno TJSP": [[7, "Composição e Tribunal Pleno"], [14, "Órgão Especial"], [16, "Conselho Superior da Magistratura"], [29, "Cargos de direção"], [45, "Seções e Câmaras"], [56, "Comissões"], [102, "Desembargadores e juízes"], [115, "Competência, prevenção e suspeição"], [166, "Sessões e julgamento"], [189, "Distribuição e prazos internos"], [270, "Incidentes, ações e recursos"], [1e9, "Atos administrativos e reforma"]],
        "Normas da Corregedoria": [[14, "Função correcional"], [26, "Apurações e procedimentos disciplinares"], [46, "Atendimento e atribuições dos ofícios"], [62, "Sistema informatizado"], [79, "Livros e classificadores"], [86, "Escrituração"], [103, "Autuação, juntada e movimentação"], [111, "Certidões"], [142, "Comunicações, precatórias e intimações"], [156, "Audiências"], [169, "Consulta e carga dos autos"], [1000, "Desentranhamento e arquivamento"], [1e9, "Processo eletrônico"]]
    };

    // [expressão, tema] na ordem de prioridade; a ordem da lista também é a ordem dos chips
    const PALAVRAS = {
        "Língua Portuguesa": [
            [/^(?!.*(regência|concord|crase|conjun|pontua|vírgula|coloca|advérb|preposi|classe|ortograf|sinôn|figura)).*(verb|modo|tempo|particíp)/i, "Verbos: modos, tempos e vozes"],
            [/coloca|mesóclise|próclise|ênclise/i, "Colocação pronominal"],
            [/pronome|este\/esse|anáfora|coes|referência/i, "Pronomes e coesão"],
            [/advérb|meio\/bastante/i, "Advérbio"],
            [/preposi/i, "Preposição"],
            [/conjun|conector/i, "Conjunção"],
            [/classe|classifica|substantiv|adjetiv|numeral|artigo|interjei/i, "Classes de palavras"],
            [/sinôn|antôn/i, "Sinônimos e antônimos"],
            [/figura|metáfora|metonímia|próprio|conota|denota/i, "Sentido próprio e figurado"],
            [/signific|semântic|parônim|homôn|polissem|contexto|encontro/i, "Significação de palavras"],
            [/pontua|vírgula|explicativa|restritiva/i, "Pontuação"],
            [/regência/i, "Regência"],
            [/crase/i, "Crase"],
            [/concord/i, "Concordância"],
            [/interpreta|inferên|tese|texto|tipolog|gênero|argumenta|reescrita/i, "Interpretação de texto"],
            [/ortograf|acentu|hífen|grafia/i, "Ortografia e acentuação"]
        ],
        "Raciocínio Lógico": [
            [/negação|equivalên|contrapositiva|disjunção e condicional|necessária|quantificador|pares/i, "Negação e equivalência"],
            [/dedução|encadeamento|silogismo|valor lógico|diagrama|argumenta|condicional falsa/i, "Dedução e valor lógico"],
            [/verdade|mentira/i, "Verdades e mentiras"],
            [/sequência/i, "Sequências"],
            [/posicionamento|mesa/i, "Posicionamento e mesa circular"],
            [/problema|combinat|conjunto|calendário/i, "Problemas, contagem e calendário"]
        ],
        "Informática": [
            [/excel/i, "Excel"],
            [/word/i, "Word"],
            [/windows/i, "Windows"],
            [/correio|e-mail|email/i, "Correio eletrônico"],
            [/navegador|internet|google|busca/i, "Internet e navegadores"],
            [/segurança|backup/i, "Segurança e backup"],
            [/nuvem|hardware|teams/i, "Nuvem, hardware e outros"]
        ]
    };

    // para referências de lei que não citam artigo
    const SEM_ARTIGO = {
        "Direito Processual Penal": [[/recurs/i, "Recursos"], [/cita|intima/i, "Citações e intimações"], [/resposta|absolvi|instru/i, "Procedimento comum"], [/júri/i, "Tribunal do Júri"]],
        "Direito Processual Civil": [[/recurs/i, "Recursos"], [/prazo/i, "Prazos"], [/cita|intima/i, "Citação e intimações"]],
        "Estatuto dos Servidores SP": [[/penalidade|prescri/i, "Penalidades e prescrição"], [/processo administrativo/i, "Processo administrativo"], [/recurso|revisão/i, "Inassiduidade, recursos e revisão"], [/sindicância/i, "Sindicância"]]
    };

    const ROMANO ={ I: 1, V: 5, X: 10, L: 50, C: 100 };
    const deRomano = s => [...s].reduce((t, c, i, a) => (ROMANO[c] < (ROMANO[a[i + 1]] || 0) ? t - ROMANO[c] : t + ROMANO[c]), 0);
    const artigo = ref => {
        const m = String(ref).match(/arts?\.\s*([\d.]+)/i);
        return m ? Number(m[1].replace(/\./g, "")) : null;
    };

    function tema(q) {
        const d = q.d, ref = q.ref || "";
        if (d === "Direito Processual Penal" && /9\.099/.test(ref)) return ["Juizados Especiais Criminais", 900];
        if (d === "Direito Processual Civil" && /9\.099/.test(ref)) return ["Juizados Especiais Cíveis", 900];
        if (d === "Direito Processual Civil" && /12\.153/.test(ref)) return ["Juizado da Fazenda Pública", 901];
        if (d === "Normas da Corregedoria" && /disciplinar/i.test(ref)) return ["Apurações e procedimentos disciplinares", 1];
        const inciso5 = d === "Direito Constitucional" && ref.match(/art\.\s*5º?,\s*([IVXLC]+)\b/);
        if (inciso5) {
            const inc = deRomano(inciso5[1]);
            if (inc >= 68 && inc <= 73) return ["Remédios constitucionais", 0.5]; // HC, MS, MI, HD e ação popular
        }
        if (FAIXAS[d]) {
            const n = artigo(ref);
            if (n !== null) {
                const k = FAIXAS[d].findIndex(([max]) => n <= max);
                return [FAIXAS[d][k][1], k];
            }
            // referência sem artigo (ex.: questões do simulado): procura o tema pelas palavras
            const alvo = (SEM_ARTIGO[d] || []).find(([re]) => re.test(ref));
            const nome = alvo ? alvo[1] : null;
            const k = nome ? FAIXAS[d].findIndex(f => f[1] === nome) : -1;
            return k >= 0 ? [nome, k] : ["Visão geral", -1];
        }
        if (PALAVRAS[d]) {
            const k = PALAVRAS[d].findIndex(([re]) => re.test(ref));
            return k >= 0 ? [PALAVRAS[d][k][1], k] : ["Outros", 999];
        }
        // Atualidades, Matemática e outras: a própria referência, sem prefixo
        return [ref.replace(/^Atualidades\s*–\s*/, "") || "Outros", 0];
    }

    QUESTOES.forEach(q => { const [t, o] = tema(q); q.tema = t; q.temaOrd = o; });
})();
