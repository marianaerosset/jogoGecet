
const express = require("express");
const router = express.Router();
const pool = require("../database/connection");
const authenticateToken = require("../middleware/auth");

// Inicia uma nova partida
router.post("/start", authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            `INSERT INTO game_sessions (user_id)
             VALUES ($1)
             RETURNING id, score, errors, started_at`,
            [req.user.id]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error("Erro ao iniciar partida:", error.message);
        res.status(500).json({
            erro: "Erro ao iniciar partida."
        });
    }
});

// Registra e verifica uma resposta
router.post("/answer", authenticateToken, async (req, res) => {
    const { sessionId, questionId, selectedOption } = req.body;

    if (
        !sessionId ||
        !Number.isInteger(questionId) ||
        !Number.isInteger(selectedOption) ||
        selectedOption < -1
    ) {
        return res.status(400).json({
            erro: "Dados da resposta inválidos."
        });
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Verifica se a partida pertence ao usuário autenticado
        const sessionResult = await client.query(
            `SELECT id, score, errors, finished_at
             FROM game_sessions
             WHERE id = $1 AND user_id = $2
             FOR UPDATE`,
            [sessionId, req.user.id]
        );

        if (sessionResult.rows.length === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({
                erro: "Partida não encontrada."
            });
        }

        const session = sessionResult.rows[0];

        if (session.finished_at) {
            await client.query("ROLLBACK");
            return res.status(400).json({
                erro: "Esta partida já foi encerrada."
            });
        }

        if (session.errors >= 2) {
            await client.query(
                `UPDATE game_sessions
                 SET finished_at = CURRENT_TIMESTAMP
                 WHERE id = $1`,
                [sessionId]
            );

            await client.query("COMMIT");

            return res.status(400).json({
                erro: "Limite de erros atingido. Partida encerrada."
            });
        }

        // Busca a resposta correta no banco
        const questionResult = await client.query(
            `SELECT correct_option
             FROM questions
             WHERE id = $1`,
            [questionId]
        );

        if (questionResult.rows.length === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({
                erro: "Pergunta não encontrada."
            });
        }

        // Verifica se a alternativa existe
        const optionsResult = await client.query(
            `SELECT COUNT(*) AS total
             FROM question_options
             WHERE question_id = $1`,
            [questionId]
        );

        const totalOptions = Number(optionsResult.rows[0].total);

        if (
            selectedOption !== -1 &&
            selectedOption >= totalOptions
        ) {
            await client.query("ROLLBACK");
            return res.status(400).json({
                erro: "Alternativa inválida."
            });
        }

        // Compara a alternativa escolhida com a correta
        const correct =
            selectedOption === questionResult.rows[0].correct_option;

        await client.query(
            `INSERT INTO game_session_answers
             (session_id, question_id, selected_option, is_correct)
             VALUES ($1, $2, $3, $4)`,
            [sessionId, questionId, selectedOption, correct]
        );

        const newScore = correct
            ? session.score + 10
            : session.score;

        const newErrors = correct
            ? session.errors
            : session.errors + 1;

        const finished = newErrors >= 2;

        // Atualiza os dados da partida
        await client.query(
            `UPDATE game_sessions
             SET score = $1,
                 errors = $2,
                 finished_at = CASE
                    WHEN $3 THEN CURRENT_TIMESTAMP
                    ELSE finished_at
                 END
             WHERE id = $4`,
            [newScore, newErrors, finished, sessionId]
        );

        // Salva a pontuação quando a partida termina
        if (finished) {
            await client.query(
                `INSERT INTO scores (user_id, score)
                 VALUES ($1, $2)`,
                [req.user.id, newScore]
            );
        }

        await client.query("COMMIT");

        res.json({
            correct,
            score: newScore,
            errors: newErrors,
            finished
        });

    } catch (error) {
        await client.query("ROLLBACK");

        if (error.code === "23505") {
            return res.status(409).json({
                erro: "Esta pergunta já foi respondida nesta partida."
            });
        }

        console.error("Erro ao registrar resposta:", error.message);

        res.status(500).json({
            erro: "Erro ao registrar resposta."
        });

    } finally {
        client.release();
    }
});

// Finaliza uma partida manualmente
router.post("/finish", authenticateToken, async (req, res) => {
    const { sessionId } = req.body;

    if (!sessionId) {
        return res.status(400).json({
            erro: "ID da partida não informado."
        });
    }

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        // Busca e bloqueia a partida
        const result = await client.query(
            `SELECT id, score, errors, finished_at
             FROM game_sessions
             WHERE id = $1 AND user_id = $2
             FOR UPDATE`,
            [sessionId, req.user.id]
        );

        if (result.rows.length === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({
                erro: "Partida não encontrada."
            });
        }

        const session = result.rows[0];

        if (session.finished_at) {
            await client.query("ROLLBACK");
            return res.status(400).json({
                erro: "Esta partida já foi encerrada."
            });
        }

        // Encerra a partida
        await client.query(
            `UPDATE game_sessions
             SET finished_at = CURRENT_TIMESTAMP
             WHERE id = $1`,
            [sessionId]
        );

        // Salva a pontuação somente se houver pontos
        if (session.score > 0) {
            await client.query(
                `INSERT INTO scores (user_id, score)
                 VALUES ($1, $2)`,
                [req.user.id, session.score]
            );
        }

        await client.query("COMMIT");

        res.json({
            mensagem: "Partida finalizada com sucesso!",
            score: session.score,
            errors: session.errors
        });

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Erro ao finalizar partida:", error.message);

        res.status(500).json({
            erro: "Erro ao finalizar partida."
        });

    } finally {
        client.release();
    }
});

module.exports = router;
