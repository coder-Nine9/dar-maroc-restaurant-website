const buttons = document.querySelectorAll(".buttons");
const section = document.querySelectorAll("section");
function hideAll(){
    section.forEach(sec =>{  sec.style.display = "none"; 
    })
}
function menuDefault(){
    section.forEach(sec =>{  sec.style.display = "none";
        document.querySelector("#Tagin").style.display = "block";
    })
}
menuDefault()
buttons.forEach(button =>{
    button.addEventListener("click", (e) =>{
        const targetId = e.target.innerHTML.trim();
        const sec = document.querySelector(`#${targetId}`);
        if(sec){
            hideAll();
            sec.style.display = "block";
        }
    })

})