document.addEventListener("DOMContentLoaded",()=>{

let fungsi=1, index=0;
const sections=document.querySelectorAll("section");
const audio=document.getElementById("linkmp3");

window.tes=function(){
  if(fungsi===0){
    document.getElementById("iniakhir")
    .scrollIntoView({behavior:"smooth"});
    return;
  }
  index++;
  if(index<sections.length){
    sections[index].scrollIntoView({behavior:"smooth"});
  }
};

document.body.addEventListener("click",()=>{
  audio.play().catch(()=>{});
},{once:true});

ScrollReveal().reveal(".scale0",{
  duration:700,
  interval:120,
  reset:false
});

});