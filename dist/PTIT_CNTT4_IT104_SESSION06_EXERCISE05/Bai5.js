class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp() {
        return this.speed += 5;
    }
    slowDown() {
        return this.speed -= 5;
    }
    stop() {
        return this.speed = 0;
    }
    getInfo() {
        return this.speed;
    }
}
let new_Vehicle = new Vehicle(50);
console.log(new_Vehicle.getInfo());
new_Vehicle.speedUp();
console.log(new_Vehicle.getInfo());
new_Vehicle.slowDown();
console.log(new_Vehicle.getInfo());
new_Vehicle.stop();
console.log(new_Vehicle.getInfo());
