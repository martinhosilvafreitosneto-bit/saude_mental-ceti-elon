
/* =====================================
   1. MENU DO DASHBOARD
===================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
    });
});


/* =====================================
   2. ESCOLHER FOTO DO DISPOSITIVO
===================================== */

const photoFile = document.getElementById("photoFile");
const photoPreview = document.getElementById("photoPreview");
const photoMessage = document.getElementById("photoMessage");

let fotoAtual = null;

photoFile.addEventListener("change", function () {

    const arquivo = this.files[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("image/")) {
        alert("Escolha um arquivo de imagem.");
        this.value = "";
        return;
    }

    if (fotoAtual) {
        URL.revokeObjectURL(fotoAtual);
    }

    fotoAtual = URL.createObjectURL(arquivo);

    photoPreview.src = fotoAtual;
    photoPreview.style.display = "block";

    photoMessage.textContent =
        "Sua foto foi selecionada com sucesso! 💚";
});


/* =====================================
   3. ESCOLHER MÚSICA DO DISPOSITIVO
===================================== */

const musicFile = document.getElementById("musicFile");
const musicPlayer = document.getElementById("musicPlayer");
const musicName = document.getElementById("musicName");
const stopMusic = document.getElementById("stopMusic");

let musicaAtual = null;

musicFile.addEventListener("change", function () {

    const arquivo = this.files[0];

    if (!arquivo) return;

    if (!arquivo.type.startsWith("audio/")) {
        alert("Escolha um arquivo de música.");
        this.value = "";
        return;
    }

    if (musicaAtual) {
        URL.revokeObjectURL(musicaAtual);
    }

    musicaAtual = URL.createObjectURL(arquivo);

    musicPlayer.src = musicaAtual;
    musicName.textContent = "🎵 " + arquivo.name;

    musicPlayer.play().catch(() => {
        musicName.textContent =
            "Música selecionada! Clique em reproduzir.";
    });
});

stopMusic.addEventListener("click", () => {
    musicPlayer.pause();
    musicPlayer.currentTime = 0;
});


/* =====================================
   4. EXERCÍCIOS
===================================== */

const exercicios = {

    alongamento: {
        titulo: "🙆 Hora de alongar!",
        texto: "Alongue suavemente os braços, movimente os ombros e relaxe as pernas. Não force os movimentos."
    },

    caminhada: {
        titulo: "🚶 Vamos caminhar!",
        texto: "Caminhe alguns minutos em um local seguro. Observe as coisas bonitas ao seu redor."
    },

    respiracao: {
        titulo: "🌬️ Momento de respirar!",
        texto: "Sente-se confortavelmente. Inspire naturalmente e solte o ar devagar. Repita sem forçar."
    },

    danca: {
        titulo: "💃 Hora de dançar!",
        texto: "Escolha uma música de que goste e movimente o corpo de maneira confortável."
    }
};

const exerciseResult = document.getElementById("exerciseResult");

document.querySelectorAll("[data-exercise]").forEach(botao => {

    botao.addEventListener("click", () => {

        const tipo = botao.dataset.exercise;
        const atividade = exercicios[tipo];

        exerciseResult.innerHTML = "";

        const titulo = document.createElement("h3");
        titulo.textContent = atividade.titulo;

        const texto = document.createElement("p");
        texto.textContent = atividade.texto;

        exerciseResult.append(titulo, texto);

        exerciseResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});


/* =====================================
   5. EXERCÍCIO DE RESPIRAÇÃO
===================================== */

const breathButton = document.getElementById("breathButton");
const breathingCircle = document.getElementById("breathingCircle");
const breathText = document.getElementById("breathText");
const breathCount = document.getElementById("breathCount");

let breathTimer = null;
let breathStep = 0;
let breathSeconds = 4;
let breathRunning = false;

function pararRespiracao() {

    clearInterval(breathTimer);

    breathTimer = null;
    breathRunning = false;

    breathingCircle.classList.remove("inhale", "exhale");

    breathButton.textContent = "Fazer novamente";
}

function atualizarRespiracao() {

    if (breathStep >= 6) {
        pararRespiracao();

        breathText.textContent = "Muito bem!";
        breathCount.textContent =
            "Exercício finalizado. Continue no seu ritmo.";

        return;
    }

    const inspirar = breathStep % 2 === 0;

    breathingCircle.classList.toggle("inhale", inspirar);
    breathingCircle.classList.toggle("exhale", !inspirar);

    breathText.textContent = inspirar ? "Inspire" : "Solte o ar";

    breathCount.textContent = breathSeconds + " segundos";

    breathSeconds--;

    if (breathSeconds < 0) {
        breathStep++;
        breathSeconds = 4;
    }
}

breathButton.addEventListener("click", () => {

    if (breathRunning) {
        pararRespiracao();

        breathText.textContent = "Pausa";
        breathCount.textContent = "Respire normalmente.";

        return;
    }

    breathRunning = true;
    breathStep = 0;
    breathSeconds = 4;

    breathButton.textContent = "Parar exercício";

    atualizarRespiracao();

    breathTimer = setInterval(atualizarRespiracao, 1000);
});


/* =====================================
   6. LEMBRANÇAS FELIZES
===================================== */

const MEMORY_KEY = "lembrancasBemEstar";

const memoryForm = document.getElementById("memoryForm");
const memoryList = document.getElementById("memoryList");

let lembrancas = [];

try {
    lembrancas = JSON.parse(
        localStorage.getItem(MEMORY_KEY) || "[]"
    );

    if (!Array.isArray(lembrancas)) {
        lembrancas = [];
    }
} catch (erro) {
    lembrancas = [];
}

function salvarLembrancas() {
    try {
        localStorage.setItem(
            MEMORY_KEY,
            JSON.stringify(lembrancas)
        );
    } catch (erro) {
        alert("Não foi possível salvar. Verifique o espaço disponível.");
    }
}

function mostrarLembrancas() {

    memoryList.innerHTML = "";

    if (lembrancas.length === 0) {

        memoryList.textContent =
            "Suas lembranças especiais aparecerão aqui. 🌻";

        return;
    }

    lembrancas.forEach(lembranca => {

        const card = document.createElement("article");
        card.className = "memory-card";

        const titulo = document.createElement("strong");
        titulo.textContent = "🌻 Momento especial";

        const texto = document.createElement("p");
        texto.textContent = lembranca.texto;

        const data = document.createElement("small");
        data.textContent = "Data: " + lembranca.data;

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir lembrança";

        excluir.addEventListener("click", () => {

            lembrancas = lembrancas.filter(item =>
                item.id !== lembranca.id
            );

            salvarLembrancas();
            mostrarLembrancas();
        });

        card.append(titulo, texto, data, excluir);

        memoryList.appendChild(card);
    });
}

memoryForm.addEventListener("submit", event => {

    event.preventDefault();

    const texto = document.getElementById("memoryText")
        .value.trim();

    const data = document.getElementById("memoryDate")
        .value;

    if (!texto || !data) {
        alert("Preencha a lembrança e a data.");
        return;
    }

    lembrancas.unshift({
        id: Date.now(),
        texto: texto,
        data: data
    });

    salvarLembrancas();
    mostrarLembrancas();

    memoryForm.reset();
});

mostrarLembrancas();


/* =====================================
   7. AGENDA DE ESTUDOS
===================================== */

const STORAGE_KEY = "agendaBemEstarEscolar";

const agendaForm = document.getElementById("agendaForm");
const taskList = document.getElementById("taskList");
const taskTotal = document.getElementById("taskTotal");

let atividades = [];

try {
    atividades = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(atividades)) {
        atividades = [];
    }
} catch (erro) {
    atividades = [];
}

function salvarAtividades() {

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(atividades)
        );
    } catch (erro) {
        alert("Não foi possível salvar a agenda.");
    }
}

function mostrarAtividades() {

    taskList.innerHTML = "";

    const organizadas = [...atividades].sort((a, b) => {
        return (a.data + a.horario).localeCompare(
            b.data + b.horario
        );
    });

    taskTotal.textContent =
        atividades.length +
        (atividades.length === 1 ? " atividade" : " atividades");

    if (organizadas.length === 0) {

        const vazio = document.createElement("li");
        vazio.className = "empty-state";
        vazio.textContent = "Sua agenda está vazia. 🌿";

        taskList.appendChild(vazio);
        return;
    }

    organizadas.forEach(atividade => {

        const item = document.createElement("li");
        item.className = "task-item";

        if (atividade.concluida) {
            item.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = atividade.concluida;
        checkbox.setAttribute("aria-label", "Concluir atividade");

        checkbox.addEventListener("change", () => {

            atividade.concluida = checkbox.checked;

            salvarAtividades();
            mostrarAtividades();
        });

        const detalhes = document.createElement("div");
        detalhes.className = "task-details";

        const titulo = document.createElement("strong");
        titulo.textContent = atividade.nome;

        const informacao = document.createElement("small");

        const partes = atividade.data.split("-");

        informacao.textContent =
            partes[2] + "/" + partes[1] + "/" + partes[0] +
            " às " + atividade.horario +
            " • " + atividade.categoria;

        detalhes.append(titulo, informacao);

        const excluir = document.createElement("button");
        excluir.className = "delete-task";
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", () => {

            atividades = atividades.filter(item => {
                return item.id !== atividade.id;
            });

            salvarAtividades();
            mostrarAtividades();
        });

        item.append(checkbox, detalhes, excluir);

        taskList.appendChild(item);
    });
}

agendaForm.addEventListener("submit", event => {

    event.preventDefault();

    const nome = document.getElementById("taskName")
        .value.trim();

    const data = document.getElementById("taskDate").value;
    const horario = document.getElementById("taskTime").value;

    const categoria = document.getElementById("taskSubject").value;

    if (!nome || !data || !horario) {
        alert("Preencha todos os campos!");
        return;
    }

    atividades.push({
        id: Date.now(),
        nome: nome,
        data: data,
        horario: horario,
        categoria: categoria,
        concluida: false
    });

    salvarAtividades();
    mostrarAtividades();

    agendaForm.reset();
    definirDataAtual();
});

function definirDataAtual() {

    const campoData = document.getElementById("taskDate");

    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    campoData.value = `${ano}-${mes}-${dia}`;
}

definirDataAtual();
mostrarAtividades();


/* =====================================
   8. EMOÇÕES INTERATIVAS
===================================== */

const informacoesEmocoes = {

    alegria: {
        emoji: "😊",
        nome: "Alegria",
        funcao: "A alegria aparece quando vivemos momentos agradáveis, conquistas e experiências especiais. Ela favorece a aproximação com outras pessoas e o compartilhamento de coisas boas.",
        dicas: [
            "Compartilhe seus momentos felizes.",
            "Agradeça pelas pequenas coisas boas do dia.",
            "Faça atividades de que você gosta.",
            "Guarde lembranças de momentos especiais."
        ]
    },

    tristeza: {
        emoji: "😢",
        nome: "Tristeza",
        funcao: "A tristeza pode aparecer diante de perdas, saudades e frustrações. Ela nos ajuda a perceber que precisamos de acolhimento, atenção e apoio.",
        dicas: [
            "Reconheça e respeite o que está sentindo.",
            "Converse com alguém de sua confiança.",
            "Faça uma atividade tranquila de que goste.",
            "Não tenha vergonha de pedir ajuda."
        ]
    },

    medo: {
        emoji: "😨",
        nome: "Medo",
        funcao: "O medo é uma emoção de proteção. Ele nos alerta sobre possíveis perigos e nos ajuda a procurar segurança.",
        dicas: [
            "Identifique o que está causando o medo.",
            "Procure um lugar seguro.",
            "Converse com um adulto de confiança.",
            "Enfrente situações difíceis aos poucos, com apoio."
        ]
    },

    raiva: {
        emoji: "😠",
        nome: "Raiva",
        funcao: "A raiva pode surgir quando sentimos injustiça, frustração ou quando nossos limites são desrespeitados. Ela sinaliza que algo precisa de atenção.",
        dicas: [
            "Faça uma pausa antes de responder.",
            "Respire de maneira confortável.",
            "Explique o que incomodou usando palavras.",
            "Procure resolver o conflito sem machucar ninguém."
        ]
    },

    ansiedade: {
        emoji: "😟",
        nome: "Ansiedade",
        funcao: "A ansiedade pode surgir diante de preocupações e incertezas. Em alguns momentos prepara nosso corpo para agir, mas quando é intensa ou persistente pode causar sofrimento.",
        dicas: [
            "Organize suas tarefas uma de cada vez.",
            "Faça pausas durante os estudos.",
            "Experimente uma respiração tranquila, sem forçar.",
            "Converse com alguém de confiança sobre suas preocupações."
        ]
    }
};

const emotionDetails = document.getElementById("emotionDetails");

document.querySelectorAll("[data-emotion]").forEach(botao => {

    botao.addEventListener("click", () => {

        const tipo = botao.dataset.emotion;
        const emocao = informacoesEmocoes[tipo];

        emotionDetails.innerHTML = "";

        const emoji = document.createElement("div");
        emoji.className = "emotion-animation";
        emoji.textContent = emocao.emoji;

        const titulo = document.createElement("h3");
        titulo.textContent = emocao.nome;

        const descricao = document.createElement("p");
        descricao.textContent = emocao.funcao;

        const painel = document.createElement("div");
        painel.className = "emotion-tip";

        const subtitulo = document.createElement("h4");
        subtitulo.textContent = "💚 Como posso lidar com essa emoção?";

        const lista = document.createElement("ul");

        emocao.dicas.forEach(dica => {

            const item = document.createElement("li");
            item.textContent = dica;

            lista.appendChild(item);
        });

        painel.append(subtitulo, lista);

        const mensagem = document.createElement("p");
        mensagem.textContent =
            "Todas as emoções têm sua importância. Você merece ser acolhido e respeitado.";

        emotionDetails.append(
            emoji,
            titulo,
            descricao,
            painel,
            mensagem
        );

        emotionDetails.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
});
