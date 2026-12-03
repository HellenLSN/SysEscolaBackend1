// {async function} função assincrona serve para controle de tempo de execução e fluxo de espera do codigo como: buscar dados na internet.
async function connect() {
    if(global.connection && global.connection.state !== 'disconnected')
        return global.connection;

    const mysql = require("mysql2/promise"); // a promisse é um pacote da biblioteca mysql2
    const connection = await mysql.createConnection("mysql://root:escola@localhost:3306/escola_backend");
    console.log("Conectou no MySQL!");
    global.connection = connection;
    return connection;
}

//connect();

// Apenas o array com os dados dos alunos. Mas limpo.
async function selectStudent() {
    const conn = await connect();
    const [rows] = await conn.query("SELECT * FROM alunos;");
    return rows;
}

module.exports = {selectStudent};


// Um array duplo: [dados_dos_alunos, metadados_das_colunas]. Poluída com informações internas das colunas do MySQL (ColumnDefinition).

/*
async function selectStudent() {
    const conn = await connect();
    return await conn.query("SELECT * FROM alunos;");
}

module.exports = {selectStudent};
*/
