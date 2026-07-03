// ==============================
// ELEMANLAR
// ==============================

const yes = document.getElementById("yes");
const no = document.getElementById("no");

const welcome = document.getElementById("welcome");
const lovePage = document.getElementById("lovePage");

const bg1 = document.getElementById("background1");
const bg2 = document.getElementById("background2");

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

const typing = document.getElementById("typing");

const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");

// ==============================
// YAZI ANİMASYONU
// ==============================

const text =
"Hayatıma girdiğin günden beri her şey daha güzel... Sana tek bir sorum var... ❤️";

let i = 0;

function typeWriter(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,55);

    }

}

typeWriter();

// ==============================
// MÜZİĞİ BAŞLAT
// ==============================

window.onload = ()=>{

music1.play().catch(()=>{

document.body.addEventListener("click",()=>{

music1.play();

},{once:true});

});

}

// ==============================
// HAYIR BUTONU KAÇSIN
// ==============================

function moveButton(){

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-80);

no.style.left=x+"px";

no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);

no.addEventListener("touchstart",moveButton);

no.addEventListener("click",moveButton);

// ==============================
// SES AZALTMA
// ==============================

function fadeOut(audio){

let volume=1;

const fade=setInterval(()=>{

volume-=0.03;

if(volume<=0){

volume=0;

audio.pause();

clearInterval(fade);

}

audio.volume=volume;

},100);

}

// ==============================
// SES YÜKSELTME
// ==============================

function fadeIn(audio){

audio.volume=0;

audio.play();

let volume=0;

const fade=setInterval(()=>{

volume+=0.03;

if(volume>=1){

volume=1;

clearInterval(fade);

}

audio.volume=volume;

},100);

}

// ==============================
// EVET BUTONU
// ==============================

yes.addEventListener("click",()=>{

if(navigator.vibrate){

navigator.vibrate([150,100,150]);

}

// ilk müzik kapansın

fadeOut(music1);

// ikinci başlasın

setTimeout(()=>{

fadeIn(music2);

},1200);

// ekran kararma

welcome.style.opacity="0";

setTimeout(()=>{

welcome.style.display="none";

},1800);

// arkaplan değişsin

bg2.style.opacity="1";

bg2.classList.add("zoom");

// love ekranı açılsın

setTimeout(()=>{

lovePage.style.opacity="1";

lovePage.style.pointerEvents="all";

},2000);

// efektler

createHearts();

createPetals();

startCounter();

});
// ==============================
// ELEMANLAR
// ==============================

const yes = document.getElementById("yes");
const no = document.getElementById("no");

const welcome = document.getElementById("welcome");
const lovePage = document.getElementById("lovePage");

const bg1 = document.getElementById("background1");
const bg2 = document.getElementById("background2");

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

const typing = document.getElementById("typing");

const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");

// ==============================
// YAZI ANİMASYONU
// ==============================

const text =
"Hayatıma girdiğin günden beri her şey daha güzel... Sana tek bir sorum var... ❤️";

let i = 0;

function typeWriter(){

    if(i < text.length){

        typing.innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,55);

    }

}

typeWriter();

// ==============================
// MÜZİĞİ BAŞLAT
// ==============================

window.onload = ()=>{

music1.play().catch(()=>{

document.body.addEventListener("click",()=>{

music1.play();

},{once:true});

});

}

// ==============================
// HAYIR BUTONU KAÇSIN
// ==============================

function moveButton(){

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-80);

no.style.left=x+"px";

no.style.top=y+"px";

}

no.addEventListener("mouseover",moveButton);

no.addEventListener("touchstart",moveButton);

no.addEventListener("click",moveButton);

// ==============================
// SES AZALTMA
// ==============================

function fadeOut(audio){

let volume=1;

const fade=setInterval(()=>{

volume-=0.03;

if(volume<=0){

volume=0;

audio.pause();

clearInterval(fade);

}

audio.volume=volume;

},100);

}

// ==============================
// SES YÜKSELTME
// ==============================

function fadeIn(audio){

audio.volume=0;

audio.play();

let volume=0;

const fade=setInterval(()=>{

volume+=0.03;

if(volume>=1){

volume=1;

clearInterval(fade);

}

audio.volume=volume;

},100);

}

// ==============================
// EVET BUTONU
// ==============================

yes.addEventListener("click",()=>{

if(navigator.vibrate){

navigator.vibrate([150,100,150]);

}

// ilk müzik kapansın

fadeOut(music1);

// ikinci başlasın

setTimeout(()=>{

fadeIn(music2);

},1200);

// ekran kararma

welcome.style.opacity="0";

setTimeout(()=>{

welcome.style.display="none";

},1800);

// arkaplan değişsin

bg2.style.opacity="1";

bg2.classList.add("zoom");

// love ekranı açılsın

setTimeout(()=>{

lovePage.style.opacity="1";

lovePage.style.pointerEvents="all";

},2000);

// efektler

createHearts();

createPetals();

startCounter();

});
// =======================
// 25.06.2026'DAN BERİ SAYAÇ
// =======================

function startCounter(){

const startDate = new Date("2026-06-25T00:00:00");

function update(){

const now = new Date();

let diff = now - startDate;

if(diff < 0) diff = 0;

const days = Math.floor(diff / (1000*60*60*24));

const hours = Math.floor((diff/(1000*60*60))%24);

const minutes = Math.floor((diff/(1000*60))%60);

const seconds = Math.floor((diff/1000)%60);

document.getElementById("days").innerHTML =
`❤️<br>${days}<br>Gün`;

document.getElementById("hours").innerHTML =
`🕒<br>${hours}<br>Saat`;

document.getElementById("minutes").innerHTML =
`💖<br>${minutes}<br>Dakika`;

document.getElementById("seconds").innerHTML =
`⏳<br>${seconds}<br>Saniye`;

}

update();

setInterval(update,1000);

}

// =======================
// SENİ ÇOK SEVİYORUM YAZISI
// =======================

function showLoveMessage(){

const text = document.createElement("div");

text.innerHTML = "💍 Seni Sonsuza Kadar Seveceğim Hilal ❤️";

text.style.position="fixed";
text.style.left="50%";
text.style.top="50%";
text.style.transform="translate(-50%,-50%)";
text.style.fontSize="50px";
text.style.fontFamily="'Great Vibes',cursive";
text.style.color="white";
text.style.textShadow="0 0 40px #ff4d88";
text.style.opacity="0";
text.style.transition="2s";
text.style.textAlign="center";
text.style.zIndex="9999";

document.body.appendChild(text);

setTimeout(()=>{

text.style.opacity="1";
text.style.transform="translate(-50%,-50%) scale(1.15)";

},200);

}

// =======================
// HAVAİ FİŞEK
// =======================

function fireworks(){

setInterval(()=>{

for(let i=0;i<30;i++){

const spark=document.createElement("div");

spark.innerHTML="✨";

spark.style.position="fixed";
spark.style.left=(40+Math.random()*20)+"vw";
spark.style.top=(15+Math.random()*20)+"vh";

spark.style.fontSize=(18+Math.random()*25)+"px";

spark.style.transition="2s";

document.body.appendChild(spark);

const x=(Math.random()-0.5)*500;
const y=(Math.random()-0.5)*500;

setTimeout(()=>{

spark.style.transform=`translate(${x}px,${y}px)`;
spark.style.opacity="0";

},50);

setTimeout(()=>{

spark.remove();

},2200);

}

},5000);

}

// =======================
// EVET'E BASINCA EKSTRA EFEKTLER
// =======================

yes.addEventListener("click",()=>{

setTimeout(showLoveMessage,3000);

setTimeout(fireworks,4000);

});