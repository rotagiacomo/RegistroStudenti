const express = require('express');
const app = express()
const port = 3000
const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(
  path.join(__dirname, "database/database.db"),
  {fileMustExist: true}
)

app.get('/', (req, res) => {
  let sistemaOperativo = req.rawHeaders[31];
  console.log(req.rawHeaders[31])
  //res.send('Il tuo sistema operativo è ' + sistemaOperativo)

  const classe = req.query.classe

  /*if(classe == "5IE"){
    res.send('Classe 5IE')
  }else if(classe == "5MD"){
    res.send('Classe 5MD')
  }else{
    res.send('Non valido')
  }*/

  const studenti = db.prepare(
    "SELECT * FROM Studenti WHERE Classe = ?"
  ).all(classe)
  res.send(studenti)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
console.log("Server avviato")