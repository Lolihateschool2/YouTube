async function loadRecommended(videoId){

const res=await fetch(
`https://www.googleapis.com/youtube/v3/search?part=snippet&relatedToVideoId=${videoId}&type=video&maxResults=6&key=${API_KEY}`
);

const data=await res.json();

const container=document.getElementById("recommendedVideos");

container.innerHTML="";

data.items.forEach(v=>{

const id=v.id.videoId;

container.innerHTML+=`
<div class="video-card" onclick="loadVideo('${id}')">

<img src="${v.snippet.thumbnails.medium.url">

<p>${v.snippet.title}</p>

</div>
`;

});

}