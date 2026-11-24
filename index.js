const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  let sistemaOperativo = req.rawHeaders[31];
  console.log(req.rawHeaders[31])
  //res.send('Il tuo sistema operativo è ' + sistemaOperativo)

  if(req.query.classe == "5IE"){
    res.send('Classe 5IE')
  }else if(req.query.classe == "5MD"){
    res.send('Classe 5MD')
  }else{
    res.send('Non valido')
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
console.log("Server avviato")