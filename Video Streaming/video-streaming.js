import http from 'node:http'
import fs from 'node:fs'


const VIDEO_PATH="Cristiano-Ronaldo.mp4"
const CHUNK_SIZE=1_000_000

const server = http.createServer((request, response)=>{
    console.log("Request Coming...", request.url);
    if(request.url==='/'){
        return response.end(`<html>
            <body style="background-color:black; color:red; font-family:sans-serif; text-align:center; justify-content:center">
            <h1>
            Here is your Video
            </h1>
            <video src="/stream" controls autoplay width="800" style="border-radius:8px"></video>
            </body></html>`);
    }
    if(request.url==='/stream'){
        const videoSize = fs.statSync(VIDEO_PATH).size
        const range = request.headers.range || 'bytes=0-'
        const start=Number(range.replace("bytes=", "").split("-")[0])
        const end=Math.min(start + CHUNK_SIZE - 1, videoSize - 1)
        const contentLength= end - start + 1
        response.writeHead(206, {
            'content-range': `bytes ${start}-${end}/${videoSize}`,
            'accept-ranges': 'bytes',
            'content-length': contentLength,
            'content-type': 'video/mp4'
        })

        const videoSlicing=fs.createReadStream(VIDEO_PATH, {start, end})
        videoSlicing.pipe(response)

    }
    
})

server.listen(3000, (err)=>{
    if(err){
        console.log("Server Crashed", err)
    }
    else{
        console.log("Server is up and running");
    }
})