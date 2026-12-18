
const express = require("express");
const router = express.Router();
const pool = require("../database/connection");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Cadastro de usuário
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                erro: "Preencha o nome de usuário, e-mail e senha."
            });
        }

        if (username.trim().length < 3 || username.trim().length > 20) {
            return res.status(400).json({
                erro: "O nome de usuário deve ter entre 3 e 20 caracteres."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({
                erro: "Informe um e-mail válido."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                erro: "A senha deve ter pelo menos 6 caracteres."
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, username, email`,
            [
                username.trim(),
                email.trim().toLowerCase(),
                passwordHash
            ]
        );

     const user = result.rows[0];

const token = jwt.sign(
    {
        id: user.id,
        username: user.username
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);

res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso!",
    token,
    user: {
        id: user.id,
        username: user.username
    }
});

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                erro: "Esse nome de usuário ou e-mail já está cadastrado."
            });
        }

        console.error("Erro ao cadastrar usuário:", error.message);
        res.status(500).json({
            erro: "Erro ao cadastrar usuário."
        });
    }
});

// Login de usuário com e-mail e senha
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                erro: "Preencha o e-mail e a senha."
            });
        }

        const result = await pool.query(
            `SELECT id, username, email, password_hash
             FROM users
             WHERE LOWER(email) = LOWER($1)`,
            [email.trim()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        const user = result.rows[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            mensagem: "Login realizado com sucesso!",
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });

    } catch (error) {
        console.error("Erro ao realizar login:", error.message);
        res.status(500).json({
            erro: "Erro ao realizar login."
        });
    }
});

module.exports = router;
