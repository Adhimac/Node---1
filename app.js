// const fs = require('fs');
// fs.writeFileSync("./Files/output.txt" , "Hello, World!");

const http = require('http');
const fs = require('fs')
//server created
const server = http.createServer((req,res) => {
    console.log("Server request received");
   
    if (req.url === '/') {
        res.end("Home page")
    }
    else if(req.url === '/about'){
        res.end("About page")
    }
    else{
        res.end("404 page not found")
    }
});
//server on

const PORT = 4000;
server.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`); 
});