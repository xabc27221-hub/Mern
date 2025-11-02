// Sorting  => in JavaScript Sorting based on lexiographic order.
// Ascending Order:
const nums = [1,2,4,3,6,10,8];
console.log(nums.sort((a,b) => a-b));
// Descending Order:
console.log(nums.sort((a,b) => b-a));

//Example:
const obj = [{name : "Adnan", age:18, gpa: 8.73},
            {name : "Mahtab", age:19, gpa: 8.95},
            {name : "Sameem", age:17, gpa: 9.05},
            {name : "Danish", age:20, gpa: 8.65}];

console.log(obj.sort((x,y) => x.gpa-y.gpa));