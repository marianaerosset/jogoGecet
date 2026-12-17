
const pool = require("./connection");
const categories = require("./questions-data");

// Converte letras em índices numéricos
function getCorrectOption(answer, options) {
    if (typeof answer === "string") {
        const letter = answer.trim().toLowerCase();
        const letters = ["a", "b", "c", "d"];

        if (letters.includes(letter)) {
            return letters.indexOf(letter);
        }

        if (letter !== "" && !isNaN(Number(letter))) {
            answer = Number(letter);
        }
    }

    if (
        !Number.isInteger(answer) ||
        answer < 0 ||
        answer >= options.length
    ) {
        throw new Error(
            `Resposta correta inválida: "${answer}".`
        );
    }

    return answer;
}

async function seed() {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        let cadastradas = 0;
        let ignoradas = 0;

        for (const category of categories) {
            const result = await client.query(
                `INSERT INTO categories (name)
                 VALUES ($1)
                 ON CONFLICT (name) DO UPDATE
                 SET name = EXCLUDED.name
                 RETURNING id`,
                [category.name]
            );

            const categoryId = result.rows[0].id;

            for (const question of category.questions) {
                // Valida a estrutura da pergunta
                if (
                    !Array.isArray(question) ||
                    question.length < 3 ||
                    typeof question[0] !== "string" ||
                    !Array.isArray(question[1]) ||
                    question[1].length === 0
                ) {
                    console.log("Categoria:", category.name);
                    console.log(
                        "Dado encontrado:",
                        JSON.stringify(question)
                    );

                    throw new Error(
                        "Estrutura de pergunta diferente do esperado!"
                    );
                }

                const statement = question[0];
                const options = question[1];

                const correctOption = getCorrectOption(
                    question[2],
                    options
                );

                // Insere somente perguntas que ainda não existem
                const questionResult = await client.query(
                    `INSERT INTO questions
                     (category_id, statement, correct_option)
                     VALUES ($1, $2, $3)
                     ON CONFLICT (LOWER(statement)) DO NOTHING
                     RETURNING id`,
                    [categoryId, statement, correctOption]
                );

                // Se já existe, não insere novamente
                if (questionResult.rowCount === 0) {
                    ignoradas++;
                    continue;
                }

                const questionId = questionResult.rows[0].id;

                // Insere as alternativas da pergunta nova
                for (let i = 0; i < options.length; i++) {
                    await client.query(
                        `INSERT INTO question_options
                         (question_id, option_index, option_text)
                         VALUES ($1, $2, $3)`,
                        [questionId, i, options[i]]
                    );
                }

                cadastradas++;
            }
        }

        await client.query("COMMIT");

        console.log("Cadastro finalizado!");
        console.log("Perguntas cadastradas:", cadastradas);
        console.log("Perguntas ignoradas:", ignoradas);

    } catch (error) {
        await client.query("ROLLBACK");

        console.error("Erro ao cadastrar perguntas:");
        console.error(error.message);

    } finally {
        client.release();
        await pool.end();
    }
}

seed();
