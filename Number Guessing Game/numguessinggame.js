const min = 50;
const max = 100;
const num = Math.floor(Math.random()*(max-min+1))+min;

let attempts = 0;

let guess;
let running = true;

while(running){
    guess = Number(window.prompt(`Guess the number between ${min} to ${max}`));

    if(isNaN(guess)){
        window.alert(`Please enter a valid number`);
    }
    if(guess <min || guess> max){
        window.alert(`Please enter a valid number`);
    } else{
        attempts++;

        if(guess < num){
            window.alert(`Too low! try again`);
        } else if(guess > num){
            window.alert(`Too high! try again`);
        } else{
            window.alert(`Correct! The answer was ${num}.  It tooks you ${attempts} attempts.`);
            running = false;
        }
    } 
}