import { createServer } from 'node:http';
import dotenv from 'dotenv';
// import link from './rotas/links/links.js';
import rotas from './rotas/index.js';

dotenv.config();

const server = createServer((req, res) => {
  const servidor_url = new URL(req.url, `http://${req.headers.host}`);
  const endpoint = `${req.method}:${servidor_url.pathname}`;
  const map_rotas = rotas[endpoint];

  if(map_rotas){
    map_rotas(req, res);
  } else {
    res.writeHead(404, {
      'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
      status: 404,
      erro: "Rota não encontrada."
    }))
  }
})

if(process.env.PORTA != "" && process.env.URL_SERVER != ""){
  server.listen(process.env.PORTA, process.env.URL_SERVER, () => {
    console.log("Servidor Iniciado");
  })
} else {
  console.error('Variáveis de ambiente vazias, verifique.');
}