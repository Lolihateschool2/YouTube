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

loadRecommended(videoId);

}