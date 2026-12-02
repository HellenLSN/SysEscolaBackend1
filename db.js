// {async function} função assincrona serve para controle de tempo de execução e fluxo de espera do codigo como: buscar dados na internet.
async function connect() {
    if(global.connection && global.connection.state !== 'disconnected')
        return global.connection;

    const mysql = require("mysql2/promise"); // a promisse é um pacote da biblioteca mysql2
    const connection = await mysql.createConnection("mysql://root:escola@localhost:3306/escola_Backend");
    console.log("Conectou no MySQL!");
    global.connection = connection;
    return connection;
}

//connect();

async function selectCustomers() {
    const conn = await connect();
    return await conn.query("SELECT * FROM alunos;");
}

module.exports = {selectCustomers};