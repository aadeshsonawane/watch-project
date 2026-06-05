const themeToggle = document.getElementById("themeToggle");

if(themeToggle){

    if(localStorage.getItem("theme") === "light"){
        document.body.classList.add("light-theme");
        themeToggle.innerHTML =
        '<i class="bi bi-sun-fill"></i>';
    }

    themeToggle.addEventListener("click",()=>{

        document.body.classList.toggle("light-theme");

        if(document.body.classList.contains("light-theme")){
            localStorage.setItem("theme","light");
            themeToggle.innerHTML =
            '<i class="bi bi-sun-fill"></i>';
        }else{
            localStorage.setItem("theme","dark");
            themeToggle.innerHTML =
            '<i class="bi bi-moon-fill"></i>';
        }

    });
}

window.addEventListener("load", () => {
    document.body.classList.add("page-loaded");
});