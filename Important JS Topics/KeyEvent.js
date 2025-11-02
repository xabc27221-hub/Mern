const box = document.getElementById("Box");
const movecount = 10;
let x = 0;
let y=0; 

document.addEventListener("keydown",e => {
    if(e.key.startsWith("Arrow")){

        switch(e.key){
            case "ArrowUp": y-=movecount;
            break;
            case "ArrowDown": y+=movecount;
            break;
            case "ArrowLeft": x-=movecount;
            break;
            case "ArrowRight": x+=movecount;
            break;
        }

        // box.style.translate = `${x}% ${y}%`;

        box.style.top = `${y}px`;
        box.style.left = `${x}px`;
    }
});