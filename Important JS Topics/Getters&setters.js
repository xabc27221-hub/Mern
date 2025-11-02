class person{
    constructor(firstName,lastName,age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(newfirstName){

        if(typeof newfirstName === "string" && newfirstName.length > 0){
            this._firstName = newfirstName;
        }else{
            console.log(`first name must be a non-empty string.`);
        }
    }

    get firstName(){
        return this._firstName;
    }
}

const p1 = new person("sdods","dfslfds",28);
console.log(p1.firstName);