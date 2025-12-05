import http from 'http';
const server =http.createServer((req,res)=>{
    console.log(req.method);
    if(req.url==='/'){
    res.writeHead(200,{'Content-Type':'text/plain'});
    res.end("hello this is from backend");
    }
    if(req.url==="/users"){
        res.writeHead(200,{'Content-Type':'application/json'});
        res.end(JSON.stringify({message:"Welcome to the homepage"}));
    }
    else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end("404 Not Found");
    }
    
});

server.listen(3000,()=>{
    console.log(`Server is listening on port ${3000}`);
});

