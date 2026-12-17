
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const rankingRoutes = require("./routes/ranking");
const authRoutes = require("./routes/auth");

const pool = require("./database/connection");
const questionsRoutes = require("./routes/questions");
const gamesRoutes = require("./routes/games");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/questions", questionsRoutes);
app.use("/api/games", gamesRoutes);
app.use("/api/ranking", rankingRoutes);
app.use("/api/auth", authRoutes);

// Rota inicial para testar o servidor
app.get("/", (req, res) => {
    res.json({
        mensagem: "Servidor do Jogo GECET funcionando!"
    });
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
