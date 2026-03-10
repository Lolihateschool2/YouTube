let historyList=JSON.parse(localStorage.getItem("watchHistory"))||[];

function saveHistory(videoId){

if(!historyList.includes(videoId)){

historyList.push(videoId);

localStorage.setItem("watchHistory",JSON.stringify(historyList));

}

}