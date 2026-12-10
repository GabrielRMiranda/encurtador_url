export function listarLinks(req, res){
  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8'
  });

  res.end(JSON.stringify(
    [
      {
        id: 0,
        link: "https://www.google.com.br"
      }
    ]
  ))
}
