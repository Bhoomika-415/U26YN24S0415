const http=require("http");

const server=http.createServer((req,resp)=>{
 resp.writeHead(200,{"conect-type":"text/html"});
 resp.write(`<h1>BLDEA's Commerce BHS Arts& TGP Science college</h1>`);
 resp.write(`<h2>Started year 1963</h2>`);
 resp.write(`<h3>located in Jamakhandi</h3>`);
 resp.end();
});
server.listen(3000,()=>{console.log("server has been started")})