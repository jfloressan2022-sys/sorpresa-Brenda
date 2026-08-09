const photos = [
  {src:"assets/01-iglesia.jpg", title:"Donde empezó otro recuerdo bonito", text:"Porque contigo hasta una noche cualquiera se vuelve especial. ❤️"},
  {src:"assets/02-selfie.jpg", title:"Una sonrisa que quiero seguir viendo", text:"Me encanta esa versión de nosotros: juntos, felices y sin complicarnos la vida."},
  {src:"assets/03-festival.jpg", title:"Risas, música y nosotros", text:"Que nunca nos falten aventuras que después podamos recordar riéndonos."},
  {src:"assets/04-hoguera.jpg", title:"Momentos que se quedan", text:"Hay fotos que guardan un instante; esta guarda un pedacito de lo que siento por ti."},
  {src:"assets/05-cristo.jpg", title:"Y que vengan muchos lugares más", text:"Este es solo uno de tantos paisajes que quiero descubrir contigo."}
];

let current=0;
const modal=document.getElementById("modal");
const modalImg=document.getElementById("modalImg");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");

function openPhoto(i){
  current=(i+photos.length)%photos.length;
  const p=photos[current];
  modalImg.src=p.src; modalImg.alt=p.title; modalTitle.textContent=p.title; modalText.textContent=p.text;
  modal.classList.add("open"); modal.setAttribute("aria-hidden","false");
}
function closePhoto(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.querySelectorAll(".photo-card").forEach(card=>card.addEventListener("click",()=>openPhoto(+card.dataset.index)));
document.getElementById("closeModal").addEventListener("click",closePhoto);
document.getElementById("prev").addEventListener("click",()=>openPhoto(current-1));
document.getElementById("next").addEventListener("click",()=>openPhoto(current+1));
modal.addEventListener("click",e=>{if(e.target===modal)closePhoto()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePhoto(); if(e.key==="ArrowLeft")openPhoto(current-1); if(e.key==="ArrowRight")openPhoto(current+1)});

function hearts(x,y){
  for(let i=0;i<7;i++){
    const el=document.createElement("div"); el.className="heart-pop"; el.textContent=Math.random()>.35?"♥":"♡";
    el.style.left=x+"px";el.style.top=y+"px";el.style.setProperty("--x",(Math.random()*180-90)+"px");
    el.style.animationDelay=(Math.random()*.2)+"s";document.body.appendChild(el);
    setTimeout(()=>el.remove(),1500);
  }
}
document.getElementById("giftBtn").addEventListener("click",e=>{
  hearts(e.clientX,e.clientY);
  document.getElementById("toast").classList.add("show");
  setTimeout(()=>document.getElementById("toast").classList.remove("show"),2200);
  document.getElementById("music").scrollIntoView({behavior:"smooth",block:"center"});
});

const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
