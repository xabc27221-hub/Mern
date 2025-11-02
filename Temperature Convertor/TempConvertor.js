const input = document.getElementById("tb");
const choice1 = document.getElementById("k-c");
const choice2 = document.getElementById("c-k");
const choice3 = document.getElementById("k-f");
const choice4 = document.getElementById("f-k");
const choice5 = document.getElementById("c-f");
const choice6 = document.getElementById("f-c");
const btn = document.getElementById("smt");
const para = document.getElementById("res");
let res;

btn.onclick = function () {
    if(choice1.checked){
        res = Number(input.value)-273.15;
        para.textContent =  `${res} degree Celsius`;
    }
    else if(choice2.checked){
        res = Number(input.value)+273.15;
        para.textContent = `${res} Kelvin`;
    }
    else if(choice3.checked){
        res = ((Number(input.value)-273.15)*9/5)+32;
        para.textContent = `${res} degree Fahrenheit`;
    }
    else if(choice4.checked){
        res = ((Number(input.value)-32)*5/9)+273.15;
        para.textContent = `${res} Kelvin`;
    }
    else if(choice5.checked){
        res = (Number(input.value)*9/5)+32;
        para.textContent = `${res} degree Fahrenheit`;
    }
    else if(choice6.checked){
        res = (Number(input.value)-32)*5/9;
        para.textContent = `${res} degree Celsius`;
    }
    else{
        window.alert(`Please select any choice`);
    }
}