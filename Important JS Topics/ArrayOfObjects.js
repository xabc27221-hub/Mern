const fruits = [{name : "Apple", color: "red", calories : 90},
                {name : "PineApple", color: "yellow", calories : 120},
                {name : "Grapes", color: "green", calories : 100}];

fruits.push({name : "Oranges", color: "Orange", calories : 110});
console.log(fruits);
console.log(fruits.filter((x) => x.color === "yellow"));