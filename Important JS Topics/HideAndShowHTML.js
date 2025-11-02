const btn = document.getElementById("btn");
const img = document.getElementById("img");

btn.addEventListener("click", x => {

    if(img.style.display === "none"){ // OR img.style.visibility === "hidden"
        btn.textContent = "Hide";
        img.style.display = "block";  // OR img.style.visibility === "visible"
    } else{
        img.style.display = "none"; //  OR img.style.visibility === "hidden"
        btn.textContent = "Show";
    }
});

// visibilty function reserve space for image while display can't.