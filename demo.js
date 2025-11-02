const api = new Promise((resolve,reject) => {
    const data = {
        "name" : "Mahtab",
        "age" : 56
    }

    const statusCode = 200;
    if(statusCode == 200){
        resolve(data);
    } else{
        reject("kddhfdshlf");
    }

});
api.then((x) => console.log(x))
   .catch((err) => console.error(err));
