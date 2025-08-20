var menuBtn=document.getElementById("menu-btn");
var aside=document.querySelector("aside");
var close=document.querySelector(".close i");
var themeToggler=document.querySelector(".theme-toggler");
menuBtn.addEventListener("click",()=>{
    aside.style.display="block";
})
close.addEventListener("click",()=>{
    aside.style.display="none";
})
themeToggler.addEventListener("click",()=>{
    document.body.classList.toggle("dark-theme-variables");
    themeToggler.querySelector('span:nth.child(1)').classList.toggle("active");
    themeToggler.querySelector('span:nth.child(2)').classList.toggle("active");
})