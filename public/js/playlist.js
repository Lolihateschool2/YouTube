let playlist=[];

function addToPlaylist(videoId,title){

playlist.push({videoId,title});

renderPlaylist();

}

function renderPlaylist(){

const container=document.getElementById("playlistItems");

container.innerHTML="";

playlist.forEach(v=>{

container.innerHTML+=`
<div onclick="loadVideo('${v.videoId}')">

${v.title}

</div>
`;

});

}