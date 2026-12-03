(async() => {
    const db = require("./db");
    console.log("Começou!");

    const alunos = await db.selectStudent();
    console.log(alunos);
})(); // <-- Faltavam esses parênteses aqui
