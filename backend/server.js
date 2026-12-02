const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const { randomUUID } = require("node:crypto");

const app = express();
const conexao = require("./db");

app.use(express.json());
app.use(cors());

// Sessões temporárias: o token identifica quem fez login.
const sessoes = new Map();

//cadastrozão
app.post("/usuarios", async (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome?.trim() || !email?.trim() || typeof senha !== "string" || !senha) {
        return res.status(400).json({ erro: "Preencha nome, email e senha" });
    }

    try {
        const senhaHash = await bcrypt.hash(senha, 12);

        await conexao.execute(
            "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
            [nome.trim(), email.trim().toLowerCase(), senhaHash]
        );

        res.status(201).json({
            mensagem: "Usuário cadastrado"
        });

    } catch (erro) {
        if (erro.code === "ER_DUP_ENTRY") {
            return res.status(409).json({ erro: "Email já cadastrado" });
        }
        console.log(erro);

        res.status(500).json({
            erro: "Erro ao cadastrar usuário"
        });
    }
});

//loginzão
app.post("/login", async (req, res) => {
    const { email, senha } = req.body;

    if (!email?.trim() || typeof senha !== "string" || !senha) {
        return res.status(400).json({ erro: "Informe email e senha" });
    }

    try {
        const [usuarios] = await conexao.execute(
            "SELECT * FROM usuarios WHERE email = ?",
            [email.trim().toLowerCase()]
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

        const token = randomUUID();
        sessoes.set(token, usuario.id);

        res.status(200).json({
            token,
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


// As rotas abaixo exigem login.
app.use((req, res, next) => {
    const token = req.headers.authorization;
    if (!sessoes.has(token)) {
        return res.status(401).json({ erro: "Faça login novamente" });
    }
    req.id_usuario = sessoes.get(token);
    next();
});

app.post("/logout", (req, res) => {
    sessoes.delete(req.headers.authorization);
    res.status(204).send();
});

//jogos

// adiciona
app.post("/jogos", async (req, res) => {
    const { titulo, descricao, thumbnail, game_url, plataforma,
        desenvolvedora, publicadora, data_lancamento, categorias = [] } = req.body;

    if (!titulo?.trim() || !Array.isArray(categorias)) {
        return res.status(400).json({ erro: "Informe o título e categorias válidas" });
    }

    let db;
    try {
        db = await conexao.getConnection();
        await db.beginTransaction();
        const [resultado] = await db.execute(
            `INSERT INTO jogos
            (titulo, descricao, thumbnail, game_url, plataforma,
            desenvolvedora, publicadora, data_lancamento, id_usuario)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [titulo.trim(), descricao || null, thumbnail || null, game_url || null,
            plataforma || null, desenvolvedora || null, publicadora || null,
            data_lancamento || null, req.id_usuario]
        );

        for (const id_categoria of categorias) {
            await db.execute(
                "INSERT INTO jogos_categorias (id_jogo, id_categoria) VALUES (?, ?)",
                [resultado.insertId, id_categoria]
            );
        }
        await db.commit();
        res.status(201).json({ mensagem: "Jogo cadastrado", id: resultado.insertId });
    } catch (erro) {
        if (db) await db.rollback();
        console.log(erro);
        res.status(500).json({ erro: "Erro ao cadastrar jogo" });
    } finally {
        if (db) db.release();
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

    const { titulo, descricao, thumbnail, game_url, plataforma,
        desenvolvedora, publicadora, data_lancamento, categorias } = req.body;

    if (!titulo?.trim() || (categorias !== undefined && !Array.isArray(categorias))) {
        return res.status(400).json({ erro: "Informe o título e categorias válidas" });
    }

    let db;
    try {
        db = await conexao.getConnection();
        await db.beginTransaction();
        const [resultado] = await db.execute(
            `UPDATE jogos SET titulo = ?, descricao = ?, thumbnail = ?,
            game_url = ?, plataforma = ?, desenvolvedora = ?, publicadora = ?,
            data_lancamento = ? WHERE id = ?`,
            [titulo.trim(), descricao || null, thumbnail || null, game_url || null,
            plataforma || null, desenvolvedora || null, publicadora || null,
            data_lancamento || null, id]
        );

        if (resultado.affectedRows === 0) {
            await db.rollback();
            return res.status(404).json({ erro: "Jogo não encontrado" });
        }

        if (categorias !== undefined) {
            await db.execute("DELETE FROM jogos_categorias WHERE id_jogo = ?", [id]);
            for (const id_categoria of categorias) {
                await db.execute(
                    "INSERT INTO jogos_categorias (id_jogo, id_categoria) VALUES (?, ?)",
                    [id, id_categoria]
                );
            }
        }
        await db.commit();
        res.status(200).json({ mensagem: "Jogo atualizado" });
    } catch (erro) {
        if (db) await db.rollback();
        console.log(erro);
        res.status(500).json({ erro: "Erro ao atualizar jogo" });
    } finally {
        if (db) db.release();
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
    if (!nome?.trim()) {
        return res.status(400).json({ erro: "Informe o nome da categoria" });
    }

    try {
        await conexao.execute(
            "INSERT INTO categorias (nome) VALUES (?)",
            [nome.trim()]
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

app.get("/categorias", async (req, res) => {
    try {
        const [categorias] = await conexao.query("SELECT * FROM categorias ORDER BY nome");
        res.json(categorias);
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao listar categorias" });
    }
});

app.put("/categorias/:id", async (req, res) => {
    const { id } = req.params;
    const { nome } = req.body;
    if (!nome?.trim()) {
        return res.status(400).json({ erro: "Informe o nome da categoria" });
    }
    try {
        const [resultado] = await conexao.execute(
            "UPDATE categorias SET nome = ? WHERE id = ?", [nome.trim(), id]
        );
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: "Categoria não encontrada" });
        }
        res.json({ mensagem: "Categoria atualizada" });
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao atualizar categoria" });
    }
});

app.delete("/categorias/:id", async (req, res) => {
    try {
        const [resultado] = await conexao.execute(
            "DELETE FROM categorias WHERE id = ?", [req.params.id]
        );
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: "Categoria não encontrada" });
        }
        res.status(204).send();
    } catch (erro) {
        console.log(erro);
        res.status(500).json({ erro: "Erro ao excluir categoria" });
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
                categorias.id AS id_categoria,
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