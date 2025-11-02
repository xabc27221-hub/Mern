function task1(){
    return new Promise((resolve,reject) => {
        setTimeout(()=> {
            const task1Comp = true;
            if(task1Comp){
                resolve("task 1 is completed");
            }else{
                reject("task 1 is not completed");
            }
        },3000);
    });
}   
function task2(){
    return new Promise((resolve,reject) => {
        setTimeout(()=> {
            const task2Comp = true;
            if(task2Comp){
                resolve("task 2 is completed");
            }else{
                reject("task 2 is not completed");
            }
        },2000);
    });
}   
function task3(){
    return  new Promise((resolve,reject) =>{
        setTimeout(()=> {
            const task3Comp = false;
            if(task3Comp){
                resolve("task 3 is completed");
            }else{
                reject("task 3 is not completed");
            }
        },1500);
    })
}   
function task4(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=> {
            const task4Comp = true;
            if(task4Comp){
                resolve("task 4 is completed");
            }else{
                reject("task 4 is not completed");
            }
        },2500);
    })
}   
(async function () {  // IIFE function
    try{
        const task1res = await task1();
        console.log(task1res);

        const task2res = await task2();
        console.log(task2res);

        const task3res = await task3();
        console.log(task3res);

        const task4res = await task4();
        console.log(task4res);
    
        console.log("All tasks are completed");
    } catch(x){
        console.error(x);
    }
    
})(); 
