import { createServer } from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

const server = createServer((req, res) => {
  res.writeHead(200, {
    'Content-type': 'application/json'
  })

  res.end(JSON.stringify({
    data: 'Servidor Funcionando!'
  }));
})

server.listen(process.env.PORTA, process.env.URL_SERVER, () => {
  console.log("Servidor Iniciado");
})