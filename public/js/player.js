let player;

function onYouTubeIframeAPIReady(){

player=new YT.Player("player",{

height:"100%",
width:"100%",
videoId:"dQw4w9WgXcQ"

});

}

function loadVideo(videoId){

player.loadVideoById(videoId);

saveHistory(videoId);

loadRecommended(videoId);

}

function downloadVideo(){

const url = player.getVideoUrl();

window.open(`/download?url=${encodeURIComponent(url)}&format=mp4`);

}

function downloadMP3(){

const url = player.getVideoUrl();

window.open(`/download?url=${encodeURIComponent(url)}&format=mp3`);

}