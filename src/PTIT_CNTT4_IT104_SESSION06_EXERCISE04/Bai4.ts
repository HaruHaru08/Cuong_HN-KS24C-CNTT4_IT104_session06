interface Geometry{
    calculateArea():number;
    calculatePerineter():number;
}
class Circle implements Geometry{
    private radius:number;
    constructor(radius:number){
        this.radius=radius;
    }
    calculateArea(): number {
        return 3.14*this.radius*this.radius;
    }
    calculatePerineter(): number {
        return 2*3.14*this.radius;
    }
}
class Rectangles implements Geometry{
    private width:number;
    private height:number;
    constructor(width:number,height:number){
        this.width=width;
        this.height=height;
    }
    calculateArea(): number {
        return this.width*this.height
    }
    calculatePerineter(): number {
        return 2*(this.width+this.height);
    }
}
let new_Circle=new Circle(5);
console.log(new_Circle.calculateArea());
console.log(new_Circle.calculatePerineter().toFixed(2));
let new_rectangles=new Rectangles(6,3);
console.log(new_rectangles.calculateArea());
console.log(new_rectangles.calculatePerineter());
