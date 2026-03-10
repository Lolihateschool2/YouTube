setInterval(()=>{

if(!player) return;

const current=player.getCurrentTime();
const duration=player.getDuration();

const percent=(current/duration)*100;

document.getElementById("timelineBar").style.width=percent+"%";

},500);