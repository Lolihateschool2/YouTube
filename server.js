const express = require("express");
const ytdlp = require("yt-dlp-exec");
const axios = require("axios");

const app = express();
const PORT = 3000;

const API_KEY = process.env.YT_KEY;

app.use(express.static("public"));

/* SEARCH */
app.get("/search", async (req, res) => {

const q = req.query.q;

try{

const r = await axios.get(
"https://www.googleapis.com/youtube/v3/search",
{
params:{
part:"snippet",
type:"video",
maxResults:8,
q,
key:API_KEY
}
}
);

res.json(r.data);

}catch(e){
res.status(500).send("Search error");
}

});

/* RELATED VIDEOS */
app.get("/related", async (req, res) => {

const id = req.query.id;

try{

const r = await axios.get(
"https://www.googleapis.com/youtube/v3/search",
{
params:{
part:"snippet",
type:"video",
relatedToVideoId:id,
maxResults:6,
key:API_KEY
}
}
);

res.json(r.data);

}catch(e){
res.status(500).send("Recommendation error");
}

});

/* DOWNLOAD */
app.get("/download", async (req,res)=>{

const {url,format}=req.query;

if(!url) return res.send("No URL");

let args=[];

if(format==="mp3"){
args=["-x","--audio-format","mp3","-o","-"];
}else{
args=["-f","best","-o","-"];
}

res.setHeader(
"Content-Disposition",
`attachment; filename=video.${format==="mp3"?"mp3":"mp4"}`
);

const stream=ytdlp.exec(url,args);

stream.stdout.pipe(res);

});

app.listen(PORT,()=>{

console.log("Server running on port "+PORT);

});