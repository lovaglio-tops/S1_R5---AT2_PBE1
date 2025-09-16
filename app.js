const express = require("express");   // Importa o framework Express para criar a API
const { fstat } = require("fs");      // Importa 'fstat' do módulo 'fs' (mas não está sendo usado)
const app = express();                // Cria a aplicação Express
const PORT = 8081;                    // Define a porta que o servidor vai rodar
const fs = require("fs");             // Importa 'fs' inteiro (também não está sendo usado)

app.use(express.json());              // Middleware para interpretar JSON no corpo da requisição

// Rota para criar soma
app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body; // Desestrutura o array 'numeros' enviado no corpo da requisição
        
        // Verifica se o campo está vazio
        if (numeros == "") {
            return res.status(400).json({ erro: "numero vazio(tem que ser digitado um valor numerico)" });
        }

        // Cálculo da soma
        let soma = 0;
        soma = numeros.reduce((valorAcumlado, numeroAtual) => {
            // Se algum valor não for numérico, retorna erro
            if (isNaN(numeroAtual)) {
                return res.status(400).json({ erro: "Não numérico" });
            }
            return valorAcumlado + numeroAtual; // Acumula os valores
        });

        // Retorna a soma calculada em JSON
        res.status(201).json({ soma });

    } catch (error) {
        console.error("Erro ao processar requisição", error);
        res.status(500).send("Erro interno no servidor"); // Caso ocorra algum erro inesperado
    }
});

// Inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});