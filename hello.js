//carrega e modula http e node 
var http= require("http");

//cria um servidor HTTP e uma escuta  de requisoções para port 

http.createServer (function (requeset, response)  {
    //configura o cabeçalho da resposta com um  status http e um,
response.write (200 , {"Content-Type": "text/plain"});

//Manda o corpo da resposta "Olá Mundo"
response.end("Olá mundo\n");
})
listen(8000,"127.0.0.1");

//Imprime no console a Url de um acesso no Servdor
console.log ("Servidor executando em http://127.0.0.1:8000/");