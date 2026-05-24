let hours = document.getElementById("hrs")
let minut = document.getElementById("min")
let sec = document.getElementById("sec")


function pad(n){
    return String(n).padStart(2,"0")
}


let isrunning = true

let intervel ;

let totalsecond = 2 * 3600 + 30 * 60 ;



function updatescreen(){

if(totalsecond <= 0){
    clearInterval(intervel)
    hours.textContent = "00"
    minut.textContent = "00"
    sec.textContent = "00"
    return
}



let h = Math.floor( totalsecond /  3600)
let m =  Math.floor((totalsecond % 3600) / 60)
let s  = totalsecond % 60

document.getElementById("hrs").textContent = pad(h)
document.getElementById("min").textContent = pad(m)
document.getElementById("sec").textContent = pad(s)



}


function resetbtn(){
    totalsecond = 2 * 3600 + 30 * 60
    document.getElementById("puase").textContent = "puase"
    updatescreen()

}

function Pause(){
    isrunning = !isrunning
    document.getElementById("Pause").textContent = isrunning ? "puase" : "resume"
}




intervel = setInterval(()=>{

   if(isrunning){
     totalsecond -- 
     updatescreen()
   }

},1000)

// -------- timer end-----------------------------------------------------


function show(){
document.getElementById('hamburger_show').classList.add('open')
document.getElementById('overlay').classList.add('open')
}


function closebtn(){
  document.getElementById("hamburger_show").classList.remove('open')
  document.getElementById('overlay').classList.remove('open')
}


function moveLeft() {
    document.querySelector('.scroll-img').scrollBy(-300, 0);
}
function moveRight() {
    document.querySelector('.scroll-img').scrollBy(300, 0);
}


function moveLeft2() {
    document.querySelector('.scroll-img2').scrollBy(-300, 0);
}
function moveRight2() {
    document.querySelector('.scroll-img2').scrollBy(300, 0);
}


function moveLeft3() {
    document.querySelector('.scroll-img3').scrollBy(-300, 0);
}
function moveRight3() {
    document.querySelector('.scroll-img3').scrollBy(300, 0);
}

function moveLeft4() {
    document.querySelector('.scroll-img4').scrollBy(-300, 0);
}
function moveRight4() {
    document.querySelector('.scroll-img4').scrollBy(300, 0);
}
