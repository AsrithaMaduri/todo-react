const http=require('http');
const fs=require('fs');
const querystring=require('querystring');
const server=http.createServer((req,res)=>{
    if(req.method==='GET'){
        fs.readFile("login.html",(err,data)=>{
        res.writeHead(200,{'Content-Type':'text/html'});
        res.end(data);
        });    
    }else if (req.method==='POST' && req.url==="/login"){
        let body="";
        req.on('data',chunk=>{
            body+=chunk.toString();
        });
        req.on('end',()=>{
            const parsed = querystring.parse(body);
            const username=parsed.username;
            const password=parsed.password;
            if(username==="asritha"&& password==='1234567890'){
                res.end("login succcessfull");
            }else{
                res.end("invalid credentials");
            }
        });
    }
});
server.listen(4000,()=>{
   console.log(`server running at http://localhost:4000`);

});
