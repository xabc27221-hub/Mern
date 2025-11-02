const display = document.getElementById("display");
function appendToDisplay(input){
    if(display.value.length >= 29){
        return;
    }
    display.value += input;
    adjustFontSize();
}
function clearDisplay(){
    display.value = "";
    display.style.fontSize = "3.5rem";
}
function clearRecent(){
    display.value = display.value.slice(0,display.value.length-1);
    adjustFontSize();
}
function percent(){
    display.value = `${Number((display.value*0.01).toFixed(2))}`;
    adjustFontSize();
}
function calculate(){
    try{
        let res = Number(eval(display.value));
        if(Number.isInteger(res)){
            display.value = `= ${res}`;
        }else{
            display.value = `= ${Number(res.toFixed(9))}`;
        }
    } catch(error){
        display.value = "Error";
    }
    adjustFontSize();
}
function adjustFontSize(){
    let length = display.value.length;
    if(length <= 10){
        display.style.fontSize = "3rem";
    } else if(length <= 15){
        display.style.fontSize = "2.5rem";
    } else if(length <= 20){
        display.style.fontSize = "2rem";
    } else {
        display.style.fontSize = "1.5rem";
    } 
}
