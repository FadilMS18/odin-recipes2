const menuButton = document.querySelector("#menu")
const dropdown = document.querySelector("#menu-dropdown")
let hideTimer ;

menuButton.addEventListener("mouseenter", showMenu)
dropdown.addEventListener("mouseenter", showMenu)

menuButton.addEventListener("mouseleave", TimeHideMenu)
dropdown.addEventListener("mouseleave", TimeHideMenu)

function showMenu(){
    clearTimeout(hideTimer);
    dropdown.classList.remove("display-none");
}

function TimeHideMenu(){
    hideTimer = setTimeout(()=>{
        if(!dropdown.classList.contains("display-none")){
            dropdown.classList.add("display-none")
        }
    },70)
}
