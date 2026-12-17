
const { Pool } = require("pg");


const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

// Testa a conexão com o banco
pool.connect()
    .then(client => {
        console.log("Conexão com PostgreSQL estabelecida!");
        client.release();
    })
    .catch(error => {
        console.error("Erro ao conectar ao PostgreSQL:", error.message);
    });

module.exports = pool;
