const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
   
    if (req.url === '/') {
        res.end(JSON.stringify({ message: "Welcome to the Hello Server!" }));
    } else if (req.url === '/about') {
        res.end(JSON.stringify({ name: "Benny", role: "Backend Contributor" }));
    } else if (req.url === '/api/time') {
        res.end(JSON.stringify({ time: new Date().toISOString() }));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Route not found" }));
    }
});

server.listen(3001, () => console.log("Day 1 Server running on port 3001"));