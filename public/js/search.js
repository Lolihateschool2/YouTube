async function searchYouTube(){

const query=document.getElementById("searchInput").value;

const res=await fetch(`/search?q=${query}`);

const data=await res.json();

const container=document.getElementById("searchResults");

container.innerHTML="";

data.items.forEach(v=>{

const id=v.id.videoId;

container.innerHTML+=`
<div class="video-card" onclick="loadVideo('${id}')">

<img src="${v.snippet.thumbnails.medium.url}">

<p>${v.snippet.title}</p>

</div>
`;

});

}