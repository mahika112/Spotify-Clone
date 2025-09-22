console.log("Lets write Javascript")
let currentSong= new Audio()
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
async function getSongs(){ 
   let a = await fetch("http://127.0.0.1:5500/songs1/")
   let response = await a.text();
   let div= document.createElement("div")
   div.innerHTML= response;
   let as = div.getElementsByTagName("a")
   let songs1 = []
   for(let index= 0; index<as.length; index++){
      const element= as[index];
      if(element.href.endsWith(".mp3")){
         songs1.push(element.href.split("/songs1/")[1])
      }
   }
   return songs1 

}
const playMusic = (track,pause= false)=>{
   // let audio= new Audio("/songs1/" + track)
   currentSong.src= "/songs1/" + track
   if(!pause){
      currentSong.play()
      play.src= "img/pause.svg"
   }
   
   document.querySelector(".songInfo").innerHTML= decodeURI(track)
   document.querySelector(".songtime").innerHTML= "00:00/00:00"
}
async function main(){

   //Get the list of all the songs
   let songs1=  await getSongs()
   console.log(songs1) 
   playMusic(songs1[0],true)     
//Show all the songs in the playlist
let songUL= document.querySelector(".songlist").getElementsByTagName("ul")[0]
for (const song of songs1){
   songUL.innerHTML= songUL.innerHTML + `<li><img class="invert" src="img/music.svg" alt="">
                  <div class="info">
                     <div>${song.replaceAll("%20"," ")}</div>
                     <div>Haarry</div>
                  </div>
                  <div class="playnow">
                    <span>Play Now</span>
                    <img  class="invert" src="img/play.svg" alt="">
                  </div></li>`;
}
//Attach event listener to each song
Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
   e.addEventListener("click", element=>{
      console.log(e.querySelector(".info").firstElementChild.innerHTML)
      playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
  })
  
});

//Attach an event listener to play, next abd previous

play.addEventListener("click", ()=>{
   if(currentSong.paused){
      currentSong.play()
      play.src = "img/pause.svg" 
   }
   else{
      currentSong.pause()
      play.src= "img/play.svg"
   }
})


//Listem for time update event
  currentSong.addEventListener("timeupdate", ()=>{
   console.log(currentSong.currentTime, currentSong.duration);
   document.querySelector(".songtime").innerHTML= `${secondsToMinutesSeconds(currentSong.currentTime)}
    /${secondsToMinutesSeconds(currentSong.duration)}`
    document.querySelector(".circle").style.left =(currentSong.currentTime/ currentSong.duration)* 100 + "%"
  })


  //Add a event listner to the seekbaar
  document.querySelector(".seekbar").addEventListener("click", e=>{
   console.log(e.offsetX/e.target.getBoundingClientRect().width) * 100
  })
} 
    
 
    
main() 