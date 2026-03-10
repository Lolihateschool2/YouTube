const API_KEY="PUT_YOUR_API_KEY_HERE";

async function searchYouTube(){

const query=document.getElementById("searchInput").value;

const res=await fetch(
`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${query}&maxResults=8&key=${API_KEY}`
);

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