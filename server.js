// =============================================
//   IMPORTAÇÕES
// =============================================

const express = require("express");
const cors    = require("cors");
require("dotenv").config();

// =============================================
//   CONFIGURAÇÃO DO SERVIDOR
// =============================================

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("."));

// =============================================
//   ROTA: SUGESTÃO DE ROUPA COM IA
// =============================================

app.post("/sugestao", async (req, res) => {

    const { temp, sensacao, descricao, umidade, vento, cidade } = req.body;

    const prompt = `
        Clima atual em ${cidade}:
        - Temperatura: ${temp}°C (sensação: ${sensacao}°C)
        - Condição: ${descricao}
        - Umidade: ${umidade}%
        - Vento: ${vento} km/h

        Dê uma sugestão prática e simpática de roupa para hoje.
        Responda em 2 ou 3 frases curtas e diretas, sem introdução.
    `;

    try {
        const resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                max_tokens: 200
            })
        });

        const dados = await resposta.json();

        // Log para debug
        console.log("Resposta do Groq:", JSON.stringify(dados, null, 2));

        // Extrai o texto da resposta
        const textoIA = dados.choices[0].message.content;

        res.json({ sugestao: textoIA });

    } catch (erro) {
        console.error("Erro ao chamar o Groq:", erro);
        res.status(500).json({ erro: "Erro ao conectar com a IA." });
    }

});

// =============================================
//   INICIA O SERVIDOR
// =============================================

app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});