const http = require('http');

const port = 8000;

const server = http.createServer((req, res)=>{
    console.log(req);
    res.end("Hello Our First Node.js App 😊")
});

server.listen(port, ()=>{
    console.log(`Server is running at http://localhost:${port}`);
});