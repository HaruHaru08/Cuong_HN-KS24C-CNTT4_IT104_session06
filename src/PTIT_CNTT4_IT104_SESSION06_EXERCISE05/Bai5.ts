interface changeSpeed{
    speedUp():number;
    slowDown():number;
    stop():number;
}
class Vehicle implements changeSpeed{
    private speed:number;
    constructor(speed:number){
        this.speed=speed;
    }
    speedUp(): number {
        return this.speed+=5;
    }
    slowDown(): number {
        return this.speed-=5;
    }
    stop(): number {
        return this.speed=0;
    }
    getInfo(){
        return this.speed;
    }
}
let new_Vehicle=new Vehicle(50);
console.log(new_Vehicle.getInfo());
new_Vehicle.speedUp();
console.log(new_Vehicle.getInfo());
new_Vehicle.slowDown();
console.log(new_Vehicle.getInfo());
new_Vehicle.stop();
console.log(new_Vehicle.getInfo());