import http from 'http';

const handleRequest = (req, res) => {
  if(req.url === '/user'){
  if(req.method === 'GET')
  {
    res.end('user GET DATA is called')
  }
  else if(req.method === 'POST')
  {
    res.end('user POSTED DATA is called');
  }
  return;
}
  else if(req.url === '/admin')
  {
  if(req.method === 'GET')
  {
    res.end(' USER get DATA admin is called')
  }
  else if(req.method == 'POST')
  {
    res.end('user POSTED DATA is called');
  }
  return;
}}

const server = http.createServer(handleRequest);

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
