//Dùng abstract methor khi bắt buộc lớp con phải tự viết cách làm,vì mỗi lớp con sẽ triển khai khác nhau
//Dùng method khi đẫ biết cách làm chung và muốn lớp con dùng lại hoặc tuy chọn ghi đè
abstract class Animal{
    act():void{
        console.log("Trai tim dang dap");
    }
    abstract soud():string;
}
class Dog extends Animal{
    soud(): string {
        return `A húuuuuuuuuuuuuuuuuuuuuuuuuuuuu`
    }
}
class Bird extends Animal{
    soud():string{
        return `huyt huyt`
    }
}
let new_Dog=new Dog();
let new_Bird=new Bird();
new_Dog.act();
console.log(new_Dog.soud());
new_Bird.act();
console.log(new_Bird.soud());
