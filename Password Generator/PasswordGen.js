const passLh = document.getElementById("length");
const includeLC = document.getElementById("LC");
const includeUC = document.getElementById("UC");
const includeNums = document.getElementById("Num");
const includeSym = document.getElementById("sym");
const res = document.getElementById("pra");
const submit = document.getElementById("smt");
let includeLowercase;
let includeUppercase;
let includeNumbers;
let includeSymbols;
let passLength;
submit.onclick = function(){
    passLength = Number(passLh.value);
    if(includeLC.checked){ includeLowercase = true;} else{ includeLowercase = false;}
    if(includeUC.checked){ includeUppercase = true;} else{ includeUppercase = false;}
    if(includeNums.checked){ includeNumbers = true;} else{ includeNumbers = false;}
    if(includeSym.checked){ includeSymbols = true;} else{ includeSymbols = false;}

    function genPassword(length,includeLowercase,includeUppercase,includeNumbers,includeSymbols){

        const lowerCase = "abcdefghijklmnopqrstuvwxyz";
        const upperCase = lowerCase.toUpperCase();
        const numbers = "0123456789";
        const symbols = "!@#$%^&*_-;<>.?|~/";

        let allowedChars = "";
        let password = "";

        allowedChars += includeLowercase ? lowerCase : "";
        allowedChars += includeUppercase ? upperCase : "";
        allowedChars += includeNumbers ? numbers : "";
        allowedChars += includeSymbols ? symbols : "";

        if(length <= 0){
            return `(Password length must be at least 1)`;
        }  
        if(allowedChars.length === 0){
            return `(At least 1 set of character needs to be selected)`;
        }

        for(let i= 0;i<length;i++){
            const randonIndex = Math.floor(Math.random()*allowedChars.length);
            password += allowedChars[randonIndex];
        }
        return password;
    }

    const password = genPassword(passLength,includeLowercase,includeUppercase,includeNumbers,includeSymbols)
    res.textContent = `Generated Password : ${password}`;
}