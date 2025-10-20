const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  // Determina la ruta del archivo a servir. Si es '/', sirve index.html
  const filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
  
  // Obtiene la extensión del archivo para determinar el Content-Type
  const ext = path.extname(filePath).toLowerCase();
  const types = { 
    '.html': 'text/html', 
    '.css': 'text/css', 
    '.js': 'text/javascript' 
  };

  // Lectura del archivo
  fs.readFile(filePath, (err, content) => {
    if (err) {
      // 404 si el archivo no existe
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Archivo no encontrado (404)');
      return;
    }
    
    // Sirve el archivo con el Content-Type correcto
    res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' });
    res.end(content);
  });
});

server.listen(3000, () => console.log('Servidor en http://localhost:3000'));