class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return 3.14 * this.radius * this.radius;
    }
    calculatePerineter() {
        return 2 * 3.14 * this.radius;
    }
}
class Rectangles {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerineter() {
        return 2 * (this.width + this.height);
    }
}
let new_Circle = new Circle(5);
console.log(new_Circle.calculateArea());
console.log(new_Circle.calculatePerineter().toFixed(2));
let new_rectangles = new Rectangles(6, 3);
console.log(new_rectangles.calculateArea());
console.log(new_rectangles.calculatePerineter());
