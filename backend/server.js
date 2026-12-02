const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
const conexao = require("./db");

app.use(express.json());
app.use(cors());

//cadastrozão
app.post("/usuarios", async (req, res) => {
    const { nome, email, senha } = req.body;

    try {
        const senhaHash = await bcrypt.hash(senha, 12);

        await conexao.execute(
            "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
            [nome, email, senhaHash]
        );

        res.status(201).json({
            mensagem: "Usuário cadastrado"
        });

    } catch (erro) {
        console.log(erro);

        res.status(500).json({
            erro: "Erro ao cadastrar usuário"
        });
    }
});

//loginzão
app.post("/login", async (req, res) => {
    const { email, senha } = req.body;

    try {
        const [usuarios] = await conexao.execute(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                erro: "Email ou senha incorretos"
            });
        }

        const usuario = usuarios[0];

        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                erro: "Email ou senha incorretos"
            });
        }

        res.status(200).json({
            mensagem: "Login realizado",
            id: usuario.id,
            nome: usuario.nome
        });

    } catch (erro) {
        console.log(erro);

        res.status(500).json({
            erro: "Erro ao realizar login"
        });
    }
});


//jogos

// adiciona
app.post("/jogos", async (req, res) => {
    const {
        id,
        titulo,
        descricao,
        thumbnail,
        game_url,
        plataforma,
        desenvolvedora,
        publicadora,
        data_lancamento
    } = req.body;

    try {
        await conexao.execute(
            `INSERT INTO jogos
            (id, titulo, descricao, thumbnail, game_url,
            plataforma, desenvolvedora, publicadora, data_lancamento)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                id, titulo, descricao, thumbnail, game_url,
                plataforma, desenvolvedora, publicadora,
                data_lancamento
            ]
        );

        res.status(201).json({
            mensagem: "Jogo cadastrado"
        });

    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao cadastrar jogo" });
    }
});

// get
app.get("/jogos", async (req, res) => {
    try {
        const [jogos] = await conexao.query(
            "SELECT * FROM jogos ORDER BY titulo"
        );

        res.status(200).json(jogos);

    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao listar jogos" });
    }
});

// get por id
app.get("/jogos/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [jogos] = await conexao.execute(
            "SELECT * FROM jogos WHERE id = ?",
            [id]
        );

        if (jogos.length === 0) {
            return res.status(404).json({
                erro: "Jogo não encontrado"
            });
        }

        res.json(jogos[0]);

    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao buscar jogo" });
    }
});

// editar
app.put("/jogos/:id", async (req, res) => {
    const { id } = req.params;

    const {
        titulo,
        descricao,
        thumbnail,
        game_url,
        plataforma,
        desenvolvedora,
        publicadora,
        data_lancamento
    } = req.body;

    try {
        const [resultado] = await conexao.execute(
            `UPDATE jogos SET
            titulo = ?,
            descricao = ?,
            thumbnail = ?,
            game_url = ?,
            plataforma = ?,
            desenvolvedora = ?,
            publicadora = ?,
            data_lancamento = ?
            WHERE id = ?`,
            [
                titulo, descricao, thumbnail, game_url,
                plataforma, desenvolvedora, publicadora,
                data_lancamento, id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: "Jogo não encontrado"
            });
        }

        res.status(200).json({
            mensagem: "Jogo atualizado"
        });

    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao atualizar jogo" });
    }
});

// deletar
app.delete("/jogos/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const [resultado] = await conexao.execute(
            "DELETE FROM jogos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                erro: "Jogo não encontrado"
            });
        }

        res.status(204).send();

    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao excluir jogo" });
    }
});

app.post("/categorias", async (req, res) => {
    const { nome } = req.body;

    try {
        await conexao.execute(
            "INSERT INTO categorias (nome) VALUES (?)",
            [nome]
        );

        res.status(201).json({
            mensagem: "Categoria cadastrada"
        });

    } catch (erro) {
        console.log(erro);
        res.status(500).json({
            erro: "Erro ao cadastrar categoria"
        });
    }
});

// associação n:n (jogo e categoria)
app.post("/jogos/:id/categorias", async (req, res) => {
    const { id } = req.params;
    const { id_categoria } = req.body;

    try {
        await conexao.execute(
            `INSERT INTO jogos_categorias
            (id_jogo, id_categoria)
            VALUES (?, ?)`,
            [id, id_categoria]
        );

        res.status(201).json({
            mensagem: "Categoria associada ao jogo"
        });

    } catch (erro) {
        console.log(erro);
        res.status(500).json({
            erro: "Erro ao associar categoria"
        });
    }
});

 // litar o jogo com suas categorias
app.get("/jogos-categorias", async (req, res) => {
    try {
        const [jogos] = await conexao.query(
            `SELECT
                jogos.id,
                jogos.titulo,
                categorias.nome AS categoria
            FROM jogos
            INNER JOIN jogos_categorias
                ON jogos.id = jogos_categorias.id_jogo
            INNER JOIN categorias
                ON categorias.id = jogos_categorias.id_categoria
            ORDER BY jogos.titulo`
        );

        res.status(200).json(jogos);

    } catch (erro) {
        console.log(erro);

        res.status(500).json({
            erro: "Erro ao consultar jogos e categorias"
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});