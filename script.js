// Auto Dark Mode
if(window.matchMedia('(prefers-color-scheme: dark)').matches){
document.body.classList.add("dark-mode");
}

// Cursor
const cursor=document.getElementById("cursor");
document.addEventListener("mousemove",e=>{
cursor.style.top=e.clientY+"px";
cursor.style.left=e.clientX+"px";
});

// Scroll Progress
window.addEventListener("scroll",()=>{
let scrollTop=document.documentElement.scrollTop;
let scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;
let progress=(scrollTop/scrollHeight)*100;
document.getElementById("progress-bar").style.width=progress+"%";
});

// Reveal
window.addEventListener("scroll",()=>{
document.querySelectorAll(".reveal").forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-100){
el.classList.add("active");
}
});
});

// Typing
const text=["Full Stack Developer","BSIT Student","System Designer"];
let i=0,j=0,current="",isDeleting=false;
function type(){
current=text[i];
if(!isDeleting){
document.getElementById("typing").textContent=current.substring(0,j++);
if(j>current.length){isDeleting=true;setTimeout(type,1000);return;}
}else{
document.getElementById("typing").textContent=current.substring(0,j--);
if(j==0){isDeleting=false;i=(i+1)%text.length;}
}
setTimeout(type,100);
}
type();

// 3D Tilt
document.querySelectorAll(".tilt").forEach(card=>{
card.addEventListener("mousemove",e=>{
let rect=card.getBoundingClientRect();
let x=e.clientX-rect.left;
let y=e.clientY-rect.top;
let centerX=rect.width/2;
let centerY=rect.height/2;
let rotateX=((y-centerY)/15);
let rotateY=((centerX-x)/15);
card.style.transform=`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
card.addEventListener("mouseleave",()=>{
card.style.transform="rotateX(0) rotateY(0)";
});
});

// Particles
tsParticles.load("particles-js",{
particles:{
number:{value:70},
size:{value:3},
move:{speed:2},
links:{enable:true,color:"#00f2fe"}
}
});