
const express = require("express");
const router = express.Router();
const pool = require("../database/connection");

// Busca os 10 melhores jogadores
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                u.username,
                MAX(s.score) AS score
             FROM scores s
             JOIN users u ON u.id = s.user_id
             GROUP BY u.id, u.username
             ORDER BY MAX(s.score) DESC
             LIMIT 10`
        );

        res.json(result.rows);

    } catch (error) {
        console.error("Erro ao buscar ranking:", error.message);
        res.status(500).json({
            erro: "Erro ao buscar ranking."
        });
    }
});

module.exports = router;
