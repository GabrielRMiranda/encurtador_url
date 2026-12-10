import { listarLinks } from './links/links.js';

const rotas = {
  "GET:/": (req, res) => {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8'
    })

    res.end(JSON.stringify({
      mensagem: "Página Inicial"
    }))
  },

  "GET:/links": listarLinks
}

export default rotas;