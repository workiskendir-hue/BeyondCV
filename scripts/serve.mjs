import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
import '../build.mjs'
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.xml':'application/xml','.txt':'text/plain'}
const port=Number(process.env.PORT||4173)
createServer(async(req,res)=>{
 try{
  const path=req.url.split('?')[0].replace(/\/$/,'/index.html')
  if(!/^\/[a-z0-9/-]+\.(html|js|css|xml|txt)$/.test(path))throw Error()
  const body=await readFile('dist'+path)
  res.writeHead(200,{'Content-Type':types[extname(path)]+'; charset=utf-8'})
  res.end(body)
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
