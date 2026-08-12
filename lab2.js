const { write } = require("fs");
const http=require("http");

const server=http.createServer((req,resp)=>{
    if(req.method=="GET"){
        resp.writeHead(200,{"content-type":"text/html"})
        resp.write(`<form method="post">`)
        resp.write(`Rollno<input type="text" name="rno"/><br/>`)
        resp.write(`Name<input type="text" name="name"/><br/>`)
        resp.write(`<button type="submit">save</button>`)
        resp.write(`</form>`)
        resp.end()
    }
    else if(req.method=="POST"){
        let body=``;
        req.on("data",(chunks)=>{
            body=body+chunks
        })
        req.on("end",()=>{
            let data=new URLSearchParams(body);
            console.log(`Rollno=${data.get("rno")}`)
            console.log(`Name=${data.get("name")}`)
        })
        resp.writeHead(200,{"content-type":"text/html"})
        resp.write(`<h1>your information has been received</>`)
        resp.end();
    }
    
});
server.listen(3000,()=>{console.log("server has been started" )})