// =============================================
//   CONFIGURAÇÃO
// =============================================

// Sua chave da API do OpenWeatherMap
const CHAVE_CLIMA = "5d62f5c09c72bcf51a8f8e47ac098867";


// =============================================
//   BUSCAR CLIMA
// =============================================

async function buscar() {
    const cidade = document.getElementById("input-cidade").value.trim();

    if (!cidade) {
        document.getElementById("input-cidade").focus();
        return;
    }

    mostrarEstado("loading");

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${CHAVE_CLIMA}&units=metric&lang=pt_br`;

        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.cod !== 200) {
            mostrarEstado("error");
            return;
        }

        mostrarClima(dados);

    } catch (erro) {
        console.error("Erro ao buscar clima:", erro);
        mostrarEstado("error");
    }
}


// =============================================
//   EXIBIR DADOS DO CLIMA
// =============================================

function mostrarClima(dados) {
    // Salva os dados no localStorage para usar na sugestão de roupa
    localStorage.setItem("dadosClima", JSON.stringify(dados));

    document.getElementById("cidade-nome").textContent = dados.name;
    document.getElementById("cidade-pais").textContent = dados.sys.country;
    document.getElementById("data-texto").textContent  = formatarData();
    document.getElementById("temp").textContent        = Math.round(dados.main.temp) + "°";
    document.getElementById("sensacao").textContent    = Math.round(dados.main.feels_like) + "°C";
    document.getElementById("umidade").textContent     = dados.main.humidity + "%";
    document.getElementById("vento").textContent       = Math.round(dados.wind.speed * 3.6) + " km/h";
    document.getElementById("descricao").textContent   = dados.weather[0].description;
    document.getElementById("icone").src               = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`;

    document.getElementById("ia-response").style.display = "none";
    document.getElementById("ia-response").textContent   = "";

    mostrarEstado("weather");
}


// =============================================
//   GERENCIAR ESTADOS DA TELA
// =============================================

function mostrarEstado(estado) {
    document.getElementById("loading").style.display      = estado === "loading" ? "block" : "none";
    document.getElementById("error-msg").style.display    = estado === "error"   ? "block" : "none";
    document.getElementById("weather-main").style.display = estado === "weather" ? "block" : "none";
}


// =============================================
//   FORMATAR DATA EM PORTUGUÊS
// =============================================

function formatarData() {
    return new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
}


// =============================================
//   RECONHECIMENTO DE VOZ
// =============================================

function usarVoz() {
    const SpeechAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechAPI) {
        alert("Seu navegador não suporta reconhecimento de voz. Tente no Chrome.");
        return;
    }

    const reconhecimento = new SpeechAPI();
    reconhecimento.lang = "pt-BR";

    const btnMic = document.getElementById("btn-mic");

    reconhecimento.start();
    btnMic.classList.add("listening");

    reconhecimento.onresult = function (evento) {
        const textoFalado = evento.results[0][0].transcript;
        document.getElementById("input-cidade").value = textoFalado;
        buscar();
    };

    reconhecimento.onend   = () => btnMic.classList.remove("listening");
    reconhecimento.onerror = () => btnMic.classList.remove("listening");
}


// =============================================
//   SUGESTÃO DE ROUPA COM IA (GEMINI)
// =============================================

async function pedirSugestaoRoupa() {
    const dados = JSON.parse(localStorage.getItem("dadosClima"));

    if (!dados) return;

    // Usando getElementById igual ao resto do código
    const btnIA    = document.getElementById("btn-ia");
    const respostaEl = document.getElementById("ia-response");

    respostaEl.style.display = "block";
    respostaEl.textContent   = "Consultando IA...";
    btnIA.disabled = true;

    try {
        const resposta = await fetch("http://localhost:3000/sugestao", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                temp:      Math.round(dados.main.temp),
                sensacao:  Math.round(dados.main.feels_like),
                descricao: dados.weather[0].description,
                umidade:   dados.main.humidity,
                vento:     Math.round(dados.wind.speed * 3.6),
                cidade:    dados.name
            })
        });

        const resultado = await resposta.json();
        respostaEl.textContent = resultado.sugestao;

    } catch (erro) {
        console.error("Erro na IA:", erro);
        respostaEl.textContent = "Erro ao conectar com a IA. O servidor está rodando?";
    }

    btnIA.disabled = false;
}