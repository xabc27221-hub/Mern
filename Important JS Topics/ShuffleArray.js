const arr = [`A`,2,3,4,5,6,7,8,9,10,`J`,`K`,`Q`];
function shuffle(arr){
    for(let i = arr.length-1;i>0;i--){
        const random = Math.floor(Math.random()*(i+1));

        //swap the position
        [arr[i],arr[random]] = [arr[random],arr[i]];
    }
}
shuffle(arr);
console.log(arr);