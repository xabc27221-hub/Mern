// class Rectangle{
//     constructor(length,width){
//         this.length = length;
//         this.width = width;
//     }
//     area(){
//         return this.length*this.width;
//     }
// }
// class cuboid extends Rectangle{
//     constructor(length,width,height){
//         super(length,width);
//         this.height = height;
//     }

//     volume(){
//         return this.area()*this.height;
//     }
// }
// const rec1 = new cuboid(12,13,12);
// console.log(rec1.volume());

class Animal{
    constructor(name,age){
        this.age = age;
        this.name = name;
    }

    move(speed){
        console.log(`${this.name} is moving at the speed of ${speed}km/hr. ` )
    }
}
class Rabbit extends Animal{
    constructor(name,age,runSpeed){
        super(name,age);
        this.runSpeed= runSpeed;
    }

    run(){
        console.log(`${this.name} is running`);
        this.move(this.runSpeed);
    }
}
class fish extends Animal{
    constructor(name,age,swimSpeed){
        super(name,age);
        this.swimSpeed= swimSpeed;
    }

    swim(){
        console.log(`${this.name} is swimming`);
        this.move(this.swimSpeed);
    }
}
class hawk extends Animal{
    constructor(name,age,flySpeed){
        super(name,age);
        this.flySpeed= flySpeed;
    }

    fly(){
        console.log(`${this.name} is flying`);
        this.move(this.flySpeed);
    }
}

const rab = new Rabbit("Rabbit",12,50);
rab.run();