const mysql = require("mysql2/promise");

const conexao = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    database: "jogos",
    dateStrings: true
});

module.exports = conexao;
