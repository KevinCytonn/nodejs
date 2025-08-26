const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Welcome to the Home Page!" }));

  } else if (req.url === "/about" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "This is the About Page." }));

  } else if (req.url === "/contact" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Contact us at support@example.com" }));
  }
  
    else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not Found" }));
  
  }
})


server.listen(3000,()=>{
    console.log('server is listening on port 3000')
})