
const express = require("express");
const router = express.Router();
const pool = require("../database/connection");

// Busca todas as categorias
router.get("/categories", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, name FROM categories ORDER BY name"
        );

        res.json(result.rows);

    } catch (error) {
        console.error("Erro ao buscar categorias:", error.message);
        res.status(500).json({
            erro: "Erro ao buscar categorias."
        });
    }
});

// Busca perguntas de uma categoria
router.get("/:categoryId", async (req, res) => {
    try {
        const { categoryId } = req.params;

        const result = await pool.query(
            `SELECT
                q.id,
                q.statement,
                qo.option_index,
                qo.option_text
             FROM questions q
             JOIN question_options qo
                ON qo.question_id = q.id
             WHERE q.category_id = $1
             ORDER BY q.id, qo.option_index`,
            [categoryId]
        );

        const questionsMap = new Map();

        for (const row of result.rows) {
            if (!questionsMap.has(row.id)) {
                questionsMap.set(row.id, {
                    id: row.id,
                    statement: row.statement,
                    options: []
                });
            }

            questionsMap.get(row.id).options.push(row.option_text);
        }

        res.json(Array.from(questionsMap.values()));

    } catch (error) {
        console.error("Erro ao buscar perguntas:", error.message);
        res.status(500).json({
            erro: "Erro ao buscar perguntas."
        });
    }
});

module.exports = router;
