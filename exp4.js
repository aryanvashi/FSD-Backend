const http = require("http");
const server = http.createServer((req,res)=>{
    res.write("Hello, Welcome to Node.js");
    res.end();
});
server.listen(3000,()=>{
    console.log("Server is running on the port 3000");
});