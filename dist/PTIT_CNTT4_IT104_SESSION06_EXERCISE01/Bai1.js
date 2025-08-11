class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return this.width * this.height;
    }
}
let new_rectangle = new Rectangle("Hinh Vuong", 4, 4);
console.log(new_rectangle.getName());
console.log(new_rectangle.getSize());
