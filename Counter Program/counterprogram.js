const dec = document.getElementById("bt1");
const reset = document.getElementById("bt2");
const inc = document.getElementById("bt3");
const label = document.getElementById("lb");
let count = 0;

dec.onclick= function(){
    count--;
    label.textContent = count;
}
reset.onclick= function(){
    count = 0;
    label.textContent = count;
}
inc.onclick= function(){
    count++;
    label.textContent = count;
}