//import modules
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

//global variables
const port = 3003;
const fileName = fileURLToPath(import.meta.url);
const dirName = path.dirname(fileName);
const dataUrl = path.join(dirName, '/data.json');
const idUrl=path.join(dirName,'/id.json');

//set up the server
const serverFunction = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');
    if (req.url === '/records') {
        switch (req.method) {
            case 'GET':
                const readStream=fs.createReadStream(dataUrl);
                readStream.pipe(res);
                res.writeHead(200);
                break;
            case 'POST':
                const writeStream=fs.createWriteStream(dataUrl);
                req.pipe(writeStream);
                writeStream.on('finish',()=>{
                    res.writeHead(200);
                    res.end('set records up okay');
                });
                break;
            case 'OPTIONS':
                res.writeHead(204);
                break;
            default:
                res.writeHead(404);
                res.end('not found');
        }
    }else if(req.url==='/id'){
        switch(req.method){
            case 'GET':
                const read=fs.createReadStream(idUrl);
                read.pipe(res);
                res.writeHead(200);
                break;
            case "POST":
                const write=fs.createWriteStream(idUrl);
                req.pipe(write);
                write.on('finish',()=>{
                    res.writeHead(200);
                    res.end('id num transmitted');
                });
                break;
            case "OPTIONS":
                res.writeHead(204);
                break;
            default:
                res.writeHead(404);
                res.end('id not found');
                break;
        }
    }

};
const server = http.createServer(serverFunction);
server.listen(port,()=>{
    console.log('there we go');
});