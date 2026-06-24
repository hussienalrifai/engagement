const splash=document.getElementById("splash");
const logo=document.getElementById("logo-screen");
const invite=document.getElementById("invite");

/* 🌸 صورة الورد */
const flower=document.getElementById("flower-overlay");

splash.addEventListener("click",()=>{

splash.classList.add("hidden");
logo.classList.remove("hidden");

setTimeout(()=>{
logo.classList.add("hidden");
invite.classList.remove("hidden");

/* 🌸 إظهار صورة الورد بعد فتح الدعوة */
if(flower){
  setTimeout(()=>{
    flower.classList.remove("hidden");
    flower.classList.add("show");
  },400);
}

},2500);

});