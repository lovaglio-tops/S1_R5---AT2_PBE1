const express = require("express");
const { fstat } = require("fs");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

// Rota para criar novo boletim
app.post("/boletim", (req, res) => {
    try {
        const { boletim: { nome, notas } } = req.body; // desestrutura direto

        if (!nome || !notas) {
            return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
        }

        // Validação do nome
        if (!isNaN(nome) || nome.length < 3) {
            return res.status(400).json({ erro: "Nome inválido (mínimo 3 caracteres e não pode ser número)" });
        }

        for (let i = 0; i < notas.length; i++) {            
            if (isNaN(notas[i]) || notas[i] < 0 && notas[i] > 10) {
                return res.status(400).json({ erro: "notas invalida (numero entre 0 e 10 e não pode ser letras)" });
            }
        }


        // Cálculo da média
        let soma = 0;
        for (let i = 0; i < notas.length; i++) {
            soma += notas[i];
        }
        let media = soma / notas.length;
        let situacao;
        if (media >= 7) {
            situacao = "aprovado"
        } else {
            situacao = "reprovado"
        }


        res.status(201).json({
            nome,
            notas,
            media,
            situacao
        });

    } catch (error) {
        console.error("Erro ao processar requisição", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});