const express = require("express") //Retorna uma função para variável que cria o express
const app = express() //Cria uma copia completa do framework express dentro do app

app.get("/", function(req, res){
    res.send("Seja bem-vindo ao meu app!")
})

app.get("/sobre", function(req, res){
    res.send("Minha pagina sobre")
})

app.get("/blog", function(req, res){
    res.send("Bem-vindo ao meu blog!")
})


app.listen(8081, function(){
    console.log("Servidor rodando na url http://localhost:8081")
})

