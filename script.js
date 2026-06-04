const music =
document.getElementById("music");

window.onload = () => {


// Mulai dari lirik:
// "But to show you the shape of my heart"

music.currentTime = 142;

music.play().catch(() => {

    document.body.addEventListener(
        "click",
        () => music.play(),
        { once:true }
    );

});


};

gsap.from(".gift-box",{
scale:0,
duration:1.5,
ease:"back.out(1.7)"
});

gsap.from(".intro-text",{
y:-50,
opacity:0,
duration:1
});

let opened = false;

setInterval(() => {


// Auto buka saat lagu masuk:
// "I've been looking back on things I've done"

if(
    music.currentTime >= 155 &&
    opened === false
){

    opened = true;

    openGift();

}


},200);

function openGift(){


gsap.to(".gift-box",{

    scale:6,
    opacity:0,
    rotation:90,
    duration:2

});

gsap.to(".intro-text",{

    opacity:0,
    duration:1

});

setTimeout(()=>{

    document.getElementById(
    "gift-page"
    ).style.display="none";

    document.getElementById(
    "main-page"
    ).style.display="block";

    gsap.from(".hero",{

        y:100,
        opacity:0,
        duration:2

    });

},2000);    

}

function createFlower(){

const items = [

"🌹",
"🌺",
"🌸",
"🌷",
"💐",
"❤️",
"💖",
"💕",
"💘",
"💝"

];

const flower =
document.createElement("div");

flower.classList.add("rose");

flower.innerHTML =
items[
Math.floor(
Math.random()*items.length
)
];

flower.style.left =
Math.random()*100+"vw";

flower.style.fontSize =
(Math.random()*25+15)+"px";

flower.style.animationDuration =
(Math.random()*5+4)+"s";

flower.style.opacity =
Math.random()*0.5+0.5;

document.body.appendChild(flower);

setTimeout(()=>{
flower.remove();
},10000);

}

setInterval(createFlower,80);
