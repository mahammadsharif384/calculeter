let m=document.querySelectorAll(".m");
let n=document.querySelectorAll("#n");
let r=document.querySelector("#r");
let sharif="";
n.forEach(el => {
   el.addEventListener("click",(e)=>{
   sharif=e.target.innerText;
   if(sharif==='='){
      r.value=eval(r.value);
   }
   else if(sharif==="D"){
      r.value=r.value.slice(0,-1);
   }
   else {
       r.value+=e.target.innerText;

   }
}
); 
});


