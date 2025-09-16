const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

// Rota para criar novo usuário
app.post("/usuarios/novo", (req, res) => {
    try {
        const { usuarios: { nome, gmail, senha } } = req.body;

        if (!nome || !gmail || !senha) {
            return res.status(400).json({ erro: "Todos os campos são obrigatórios" });
        }

        // Validações
        if (!isNaN(nome) || nome.length < 3) {
            return res.status(400).json({ erro: "Nome inválido (mínimo 3 caracteres e não pode ser número)" });
        }

        if (!gmail.includes("@")) {
            return res.status(400).json({ erro: "Email inválido" });
        }

        if (senha.length < 4) {
            return res.status(400).json({ erro: "Senha deve ter pelo menos 4 caracteres" });
        }
        // Se passar por todas as validações:
        let usuarios = [];
        const arquivoJson = './usuarios.json';
        const novoUser = { nome, gmail, senha };
        
        if (fs.existsSync(arquivoJson)) {
            usuarios = JSON.parse(fs.readFileSync(arquivoJson, 'utf-8')); // verificação se o arquivo ta vazio
            usuarios.push(novoUser);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios,null,2), 'utf8');
        } else {
            usuarios.push(novoUser);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios,null,2), 'utf8');
            // Se o arquivo não existe, ele cria como se fosse um valor vazio e o salva
        }

        res.status(201).json({
            mensagem: "você foi cadastrado no sistema",
            usuario:  novoUser
        });
    } catch (error) {
        console.error("Erro ao processar requisição", error);
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`);
});