// ==========================================
// CONFIGURAÇÃO E ESTADO
// ==========================================
const WHATSAPP_NUMBER = "5511966519396";
let currentQuestion = 0;
let answers = {};
let otherText = "";
let result = null;

// ==========================================
// VALIDAÇÃO DE DADOS (HIGH PRIORITY)
// ==========================================
function validateWhatsAppNumber(number) {
    const pattern = /^55\d{10,11}$/;
    return pattern.test(number);
}

function validateAnswers() {
    if (!answers || Object.keys(answers).length === 0) {
        console.warn("Nenhuma resposta fornecida");
        return false;
    }
    return true;
}

function sanitizeMessage(text) {
    if (!text) return "";
    return String(text)
        .trim()
        .substring(0, 1000) // Limita a 1000 caracteres
        .replace(/[<>]/g, ""); // Remove HTML perigoso
}

function validateResult(resultData) {
    if (!resultData || typeof resultData !== "object") {
        console.warn("Resultado inválido");
        return false;
    }
    if (!resultData.title || !resultData.body) {
        console.warn("Resultado sem título ou conteúdo");
        return false;
    }
    return true;
}

// ==========================================
// LAZY LOADING DE ANALYTICS (HIGH PRIORITY)
// ==========================================
function loadAnalytics() {
    // Google Analytics
    if (document.readyState === "loading") {
        window.addEventListener("DOMContentLoaded", initGoogleAnalytics);
    } else {
        initGoogleAnalytics();
    }

    // Facebook Pixel (com delay adicional)
    if (window.requestIdleCallback) {
        window.requestIdleCallback(() => initFacebookPixel());
    } else {
        setTimeout(initFacebookPixel, 2000);
    }
}

function initGoogleAnalytics() {
    try {
        if (typeof gtag !== "undefined") {
            gtag("event", "page_view", {
                page_path: window.location.pathname,
                page_title: document.title
            });
        }
    } catch (e) {
        console.warn("Google Analytics não disponível:", e.message);
    }
}

function initFacebookPixel() {
    try {
        if (typeof fbq !== "undefined") {
            fbq("track", "PageView");
        }
    } catch (e) {
        console.warn("Facebook Pixel não disponível:", e.message);
    }
}

// ==========================================
// RASTREAMENTO DE EVENTOS (HIGH PRIORITY)
// ==========================================
function trackQuizEvent(eventName, eventData = {}) {
    try {
        if (typeof fbq !== "undefined") {
            fbq("track", eventName, eventData);
        }
    } catch (e) {
        console.warn("Facebook tracking failed:", e.message);
    }

    try {
        if (typeof gtag !== "undefined") {
            gtag("event", eventName.toLowerCase(), eventData);
        }
    } catch (e) {
        console.warn("Google Analytics tracking failed:", e.message);
    }
}

function trackWhatsAppClick() {
    trackQuizEvent("Contact", {
        result_type: result ? result.type : "unknown",
        timestamp: new Date().toISOString()
    });
}

// ==========================================
// ÍCONES DE RESULTADO
// ==========================================
const RESULT_ICONS = {
    "check-circle": '<polyline points="20 6 9 17 4 12"/>',
    "search": '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    "message-circle": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    "alert-triangle": '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="16"/>'
};

function setResultIcon(iconName) {
    const el = document.getElementById("result-icon");
    if (el && RESULT_ICONS[iconName]) {
        el.innerHTML = RESULT_ICONS[iconName];
    }
}

// ==========================================
// PERGUNTAS DO QUIZ
// ==========================================
const questions = [
    {
        id: 1,
        title: "O que você sente? (Marque tudo que se aplica a você)",
        type: "multiple",
        groups: [
            {
                title: "DOR EM:",
                options: [
                    { value: "dor_coluna", label: "Coluna (lombar, cervical, torácica)", points: 2 },
                    { value: "dor_mmss", label: "Ombro, braço, punho ou mão", points: 2 },
                    { value: "dor_mmii", label: "Quadril, joelho, tornozelo ou pé", points: 2 }
                ]
            },
            {
                title: "SENSAÇÕES:",
                options: [
                    { value: "formigamento", label: "Formigamento, dormência ou 'choque'", points: 2, flag: "formigamento" },
                    { value: "rigidez", label: "Rigidez ou travamento (dificuldade de movimento)", points: 2 }
                ]
            },
            {
                title: "FUNCIONALIDADE:",
                options: [
                    { value: "fraqueza", label: "Fraqueza ou cansaço muscular", points: 1 },
                    { value: "equilibrio", label: "Desequilíbrio ou dificuldade de coordenação", points: 1 },
                    { value: "postura", label: "Má postura (sinto que meu corpo está 'torto')", points: 2 }
                ]
            },
            {
                title: "SITUAÇÕES ESPECIAIS:",
                options: [
                    { value: "sedentarismo", label: "Sedentarismo (quero voltar a me movimentar)", points: 2 },
                    { value: "recuperacao", label: "Recuperação de lesão ou cirurgia", points: 1, flag: "recuperacao" },
                    { value: "neuro", label: "Sequela neurológica (AVC, Parkinson, paralisia)", points: 1, flag: "neuro" },
                    { value: "fibromialgia", label: "Dor no corpo todo (tipo fibromialgia)", points: 1 }
                ]
            }
        ],
        hasOther: true
    },
    {
        id: 2,
        title: "Há quanto tempo você convive com essa dor ou incômodo?",
        type: "single",
        options: [
            { value: "menos_1mes", label: "Menos de 1 mês (começou há pouco)", points: 1, flag: "agudo" },
            { value: "1a3meses", label: "1 a 3 meses", points: 2 },
            { value: "3a6meses", label: "3 a 6 meses", points: 3 },
            { value: "mais_6meses", label: "Mais de 6 meses (já virou rotina)", points: 3 },
            { value: "anos", label: "Anos (convivo com essa dor/limitação há muito tempo)", points: 3 }
        ]
    },
    {
        id: 3,
        title: "O que essa dor ou desconforto mais atrapalha no seu dia? (Pode marcar mais de uma)",
        type: "multiple",
        options: [
            { value: "trabalho", label: "Trabalhar (sentar, digitar, reuniões)", points: 1 },
            { value: "sono", label: "Dormir (não consigo uma posição confortável)", points: 1 },
            { value: "exercicios", label: "Exercícios ou atividades que gosto", points: 1 },
            { value: "domesticas", label: "Tarefas domésticas (lavar, limpar, cozinhar)", points: 1 },
            { value: "filhos", label: "Cuidar dos filhos ou de alguém", points: 1 },
            { value: "escadas", label: "Subir/descer escadas", points: 1 },
            { value: "pe", label: "Ficar em pé por muito tempo", points: 1 },
            { value: "peso", label: "Carregar peso (compras, mochila)", points: 1 },
            { value: "consigo_levar", label: "Por enquanto consigo levar, mas incomoda", points: 0, flag: "baixa_motivacao" }
        ]
    },
    {
        id: 4,
        title: "Você já tentou tratar esse problema antes?",
        type: "single",
        options: [
            { value: "nunca", label: "Nunca tratei (é a primeira vez que busco ajuda)", points: 2, flag: "primeira_vez" },
            { value: "fisio_bom", label: "Já fiz fisioterapia e tive bons resultados", points: 2 },
            { value: "fisio_sem_resultado", label: "Já fiz fisioterapia mas ainda sinto desconforto", points: 3 },
            { value: "outros", label: "Tentei outros profissionais ou tratamentos", points: 2 },
            { value: "sem_evolucao", label: "Estou em tratamento agora, mas sem evolução", points: 3 },
            { value: "sozinho", label: "Me viro sozinho (exercícios, alongamentos, apps)", points: 2 }
        ]
    },
    {
        id: 5,
        title: "Como é sua rotina no dia a dia?",
        type: "single",
        options: [
            { value: "home_office", label: "Trabalho de casa (home office ou híbrido)", points: 3 },
            { value: "presencial", label: "Trabalho presencial com deslocamento longo", points: 2 },
            { value: "corrida", label: "Rotina muito corrida, sem tempo para compromissos extras", points: 2 },
            { value: "longe", label: "Moro longe de bons profissionais de saúde", points: 2 },
            { value: "imprevisivel", label: "Agenda imprevisível (viagens, plantões, horários variados)", points: 2 },
            { value: "praticidade", label: "Tenho flexibilidade, mas valorizo praticidade", points: 2 }
        ]
    },
    {
        id: 6,
        title: "O quanto você está comprometido com seu tratamento?",
        type: "single",
        options: [
            { value: "resolver_rapido", label: "Quero voltar a me sentir bem o quanto antes!", points: 5 },
            { value: "pesquisando", label: "Estou pesquisando minhas opções", points: 2 },
            { value: "duvida", label: "Só quero tirar uma dúvida", points: 1 }
        ]
    }
];

// ==========================================
// FLUXO DO QUIZ
// ==========================================
function startQuiz() {
    trackQuizEvent("QuizStarted");
    document.getElementById("screen-intro").classList.add("hidden");
    document.getElementById("screen-questions").classList.remove("hidden");
    showQuestion(0);
}

function showQuestion(index) {
    currentQuestion = index;
    const question = questions[index];
    const progress = ((index + 1) / 6) * 100;

    document.getElementById("progress-fill").style.width = progress + "%";
    document.getElementById("question-number").textContent = `${index + 1} / 6`;
    document.getElementById("question-title").textContent = question.title;

    const subtitleEl = document.getElementById("question-subtitle");
    if (question.subtitle) {
        subtitleEl.textContent = question.subtitle;
        subtitleEl.style.display = "block";
    } else {
        subtitleEl.style.display = "none";
    }

    const content = document.getElementById("question-content");
    content.innerHTML = "";

    if (question.groups) {
        question.groups.forEach(group => {
            const groupDiv = document.createElement("div");
            groupDiv.className = "options-group";
            groupDiv.innerHTML = `<div class="options-group-title">${group.title}</div>`;

            group.options.forEach(option => {
                groupDiv.appendChild(createOption(option, question.id, question.type));
            });

            content.appendChild(groupDiv);
        });

        if (question.hasOther) {
            const otherOption = createOption({ value: "outro", label: "Outro sintoma" }, question.id, question.type);
            content.appendChild(otherOption);

            const textDiv = document.createElement("div");
            textDiv.id = "other-text-container";
            textDiv.className = "hidden";
            textDiv.style.marginTop = "16px";
            textDiv.innerHTML = '<textarea id="other-text-input" class="text-input" placeholder="Qual outro sintoma você sente:"></textarea>';
            content.appendChild(textDiv);
        }
    } else {
        const groupDiv = document.createElement("div");
        groupDiv.className = "options-group";

        question.options.forEach(option => {
            groupDiv.appendChild(createOption(option, question.id, question.type));
        });

        content.appendChild(groupDiv);
    }

    updateNextButton();
}

function createOption(option, questionId, type) {
    const div = document.createElement("div");
    div.className = "option";
    div.setAttribute("data-value", option.value);
    div.setAttribute("data-question", questionId);
    div.innerHTML = `
        <div class="option-checkbox"></div>
        <div class="option-text">${option.label}</div>
    `;

    div.onclick = function () {
        selectOption(questionId, option.value, type, div);
    };

    if (type === "multiple") {
        if (answers[questionId] && answers[questionId].includes(option.value)) {
            div.classList.add("selected");
        }
    } else {
        if (answers[questionId] === option.value) {
            div.classList.add("selected");
        }
    }

    return div;
}

function selectOption(questionId, value, type, element) {
    if (type === "multiple") {
        if (!answers[questionId]) answers[questionId] = [];

        if (answers[questionId].includes(value)) {
            answers[questionId] = answers[questionId].filter(v => v !== value);
            element.classList.remove("selected");
        } else {
            answers[questionId].push(value);
            element.classList.add("selected");
        }

        if (value === "outro" && questionId === 1) {
            const tc = document.getElementById("other-text-container");
            answers[questionId].includes("outro")
                ? tc.classList.remove("hidden")
                : tc.classList.add("hidden");
        }
    } else {
        document.querySelectorAll(`[data-question="${questionId}"]`).forEach(opt => opt.classList.remove("selected"));
        element.classList.add("selected");
        answers[questionId] = value;
    }
    updateNextButton();
}

function updateNextButton() {
    const question = questions[currentQuestion];
    const answer = answers[question.id];
    const btn = document.getElementById("next-btn");

    btn.disabled = question.type === "multiple" ? (!answer || answer.length === 0) : !answer;
    btn.innerHTML =
        currentQuestion === 5
            ? 'Analisar resultados do meu caso <i data-lucide="check-circle"></i>'
            : 'Próxima <i data-lucide="chevron-right"></i>';

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function nextQuestion() {
    const otherInput = document.getElementById("other-text-input");
    if (otherInput) otherText = sanitizeMessage(otherInput.value);

    if (currentQuestion < 5) {
        showQuestion(currentQuestion + 1);
    } else {
        trackQuizEvent("QuizCompleted", { answers_count: Object.keys(answers).length });

        document.getElementById("screen-questions").classList.add("hidden");
        document.getElementById("screen-loading").classList.remove("hidden");

        result = calculateResult();

        if (!validateResult(result)) {
            console.error("Resultado inválido gerado");
            return;
        }

        setTimeout(() => {
            showResult();
        }, 7000);
    }
}

// ==========================================
// CÁLCULO E RESULTADO
// ==========================================
function calculateResult() {
    if (!validateAnswers()) {
        return {
            type: "error",
            title: "Erro ao processar",
            body: "Por favor, responda todas as perguntas",
            icon: "alert-circle",
            theme: "theme-red"
        };
    }

    let totalPoints = 0;
    let flags = [];

    questions.forEach(q => {
        const answer = answers[q.id];
        if (!answer) return;

        if (Array.isArray(answer)) {
            answer.forEach(val => {
                const option = q.options?.find(o => o.value === val) || 
                               q.groups?.flatMap(g => g.options).find(o => o.value === val);
                if (option) {
                    totalPoints += option.points || 0;
                    if (option.flag) flags.push(option.flag);
                }
            });
        } else {
            const option = q.options?.find(o => o.value === answer) ||
                          q.groups?.flatMap(g => g.options).find(o => o.value === answer);
            if (option) {
                totalPoints += option.points || 0;
                if (option.flag) flags.push(option.flag);
            }
        }
    });

    // RESULTADO: Baseado em pontuação
    if (totalPoints >= 16) {
        return {
            type: "green",
            title: "Ótimo! Você é um(a) candidato(a) excelente para fisioterapia online.",
            body: `
                <p>Seu perfil indica que <strong>a fisioterapia online é altamente indicada para seu caso</strong>. Você tem:</p>
                <ul style="margin: 16px 0; padding-left: 20px;">
                    <li>Sintomas bem definidos e avaliáveis remotamente</li>
                    <li>Alta motivação para o tratamento</li>
                    <li>Disponibilidade compatível com consultas online</li>
                </ul>
                <p>O formato online oferece a mesma qualidade de um consultório, com a praticidade de ficar em casa. Vamos conversar sobre seu caso específico?</p>
            `,
            icon: "check-circle",
            theme: "theme-green"
        };
    } else if (totalPoints >= 10) {
        return {
            type: "yellow",
            title: "Você pode se beneficiar com fisioterapia online!",
            body: `
                <p>Seu caso é <strong>candidato para tratamento online</strong>, mas vamos conversar para entender melhor:</p>
                <ul style="margin: 16px 0; padding-left: 20px;">
                    <li>Se há alguma complexidade que precise de avaliação presencial inicial</li>
                    <li>Como estruturar seu ambiente em casa para melhor resultado</li>
                    <li>Qual frequência de sessões é ideal para você</li>
                </ul>
                <p>A maioria dos casos se resolve muito bem com online. Vamos explorar?</p>
            `,
            icon: "search",
            theme: "theme-yellow"
        };
    } else {
        return {
            type: "red",
            title: "Você pode precisar de avaliação presencial primeiro.",
            body: `
                <p>Baseado em suas respostas, recomendo:</p>
                <ul style="margin: 16px 0; padding-left: 20px;">
                    <li><strong>Uma consulta inicial presencial</strong> para avaliação completa</li>
                    <li>Depois, podemos continuar com sessões online conforme necessário</li>
                    <li>Alguns casos precisam de toque manual, mas não é impossível!</li>
                </ul>
                <p>Vamos conversar? Posso orientar melhor sobre o caminho ideal para você.</p>
            `,
            icon: "alert-triangle",
            theme: "theme-red"
        };
    }
}

function showResult() {
    if (!validateResult(result)) {
        console.error("Resultado não passou na validação");
        return;
    }

    document.getElementById("screen-loading").classList.add("hidden");
    document.getElementById("screen-result").classList.remove("hidden");
    document.getElementById("screen-result").className = `quiz-card ${result.theme}`;

    setResultIcon(result.icon);
    document.getElementById("result-title").textContent = result.title;
    document.getElementById("result-body").innerHTML = result.body;

    // Configurar links WhatsApp
    const message = buildWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    document.getElementById("whatsapp-link").href = whatsappUrl;
    document.getElementById("whatsapp-link").onclick = trackWhatsAppClick;

    // Confete para resultado positivo
    if (result.type === "green") {
        createConfetti();
    }
}

function buildWhatsAppMessage() {
    const resultText = result ? result.title : "Não consegui processar";
    const baseMessage = `Oi Dra. Janaína! 👋\n\nFiz o teste de compatibilidade com fisioterapia online e o resultado foi:\n\n"${resultText}"\n\nGostaria de conversar mais sobre meu caso.`;

    if (otherText) {
        return `${baseMessage}\n\nDetalhes adicionais: ${otherText}`;
    }

    return baseMessage;
}

function showOptional() {
    document.getElementById("screen-result").classList.add("hidden");
    document.getElementById("screen-optional").classList.remove("hidden");
}

function openWhatsAppWithOptional() {
    const optionalText = document.getElementById("optional-text").value;
    otherText = sanitizeMessage(optionalText);

    const message = buildWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    trackWhatsAppClick();
    window.open(whatsappUrl, "_blank");
}

// ==========================================
// EFEITOS VISUAIS
// ==========================================
function createConfetti() {
    const container = document.getElementById("confetti-container");
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.style.position = "absolute";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.backgroundColor = [
            "#10b981",
            "#eab308",
            "#a85939"
        ][Math.floor(Math.random() * 3)];
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.top = "-10px";
        confetti.style.borderRadius = "50%";
        confetti.style.opacity = "1";
        confetti.style.animation = `fall ${2 + Math.random() * 1}s linear forwards`;

        container.appendChild(confetti);

        setTimeout(() => confetti.remove(), 3000);
    }
}

// Adicionar CSS para animação de confete
if (!document.getElementById("confetti-styles")) {
    const style = document.createElement("style");
    style.id = "confetti-styles";
    style.innerHTML = `
        @keyframes fall {
            to {
                transform: translateY(600px) rotateZ(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    // Carregar analytics com delay (não bloqueia página)
    loadAnalytics();

    // Validar que WHATSAPP_NUMBER está correto
    if (!validateWhatsAppNumber(WHATSAPP_NUMBER)) {
        console.error("Número WhatsApp inválido configurado");
    }

    console.log("Quiz carregado com sucesso");
});
