abstract class Shape{
    name:string;
    constructor(name:string){
        this.name=name;
    }
    getName():string{
        return this.name;
    }
    abstract getSize():number;
}
class Rectangle extends Shape{
    name:string;
    width:number;
    height:number;
    constructor(name:string,width:number,height:number){
        super(name);
        this.width=width;
        this.height=height;
    }
    getSize(): number {
        return this.width*this.height;
    }
}
let new_rectangle=new Rectangle("Hinh Vuong",4,4);
console.log(new_rectangle.getName());
console.log(new_rectangle.getSize());
