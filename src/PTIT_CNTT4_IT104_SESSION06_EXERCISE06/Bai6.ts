class student{
    private id:number;
    private name:string;
    constructor(id:number,name:string){
        this.id=id;
        this.name=name;
    }
    getId(){
        return this.id
    }
    getName(){
        return this.name
    }
}
let studentAll:student[]=[];
class Classroom{
    students:student[];
    constructor(){
        this.students=[];
    }
    showStudents():void{
        for (const i in this.students) {
            let student=this.students[i];
            console.log(`ID: ${student.getId()},Name: ${student.getName()}`);
        }
    }
    addStudent(student:student):void{
        this.students.push(student);
    }
    filterStudent(id:number):student[]{
        return this.students.filter(studentt=>studentt.getId()===id)
    }
    addStudentInClass(id:number):boolean{
        for (const i in studentAll) {
            if(studentAll[i].getId()===id){
                this.students.push(studentAll[i]);
                studentAll.splice(Number(i),1);
                return true;
            }
        }
        return false;
    }
}
studentAll.push(
    new student(1,"Dat"),
    new student(2,"Doan"),
    new student(3,"Duy"),
    new student(4,"Huy"),
    new student(5,"V.Anh"),
    new student(6,"Son"),
);
let class1=new Classroom();
let class2=new Classroom();
let student1=new student(101,"Xuan");
let student2=new student(102,"Ha");
let student3=new student(103,"Thu");
let student4=new student(104,"Dong");
let student5=new student(105,"Tuyet");
let student6=new student(106,"Hoa");
let student7=new student(107,"Tien");
class1.addStudent(student1);
class1.addStudent(student2);
class1.addStudent(student3);
console.log("Lop 1:");
class1.showStudents();
class2.addStudent(student4);
class2.addStudent(student5);
class2.addStudent(student6);
console.log("Lop 2:");
class2.showStudents();
console.log("tim kiem:");
console.log(class1.filterStudent(102));
console.log("Tat ca hoc sinh luc ban dau");
console.log(studentAll);
if(class1.addStudentInClass(1)){
    class1.showStudents();
    console.log("Tat ca hoc sinh luc sau");
    console.log(studentAll);
}else{
    console.log("Khong tim thay hoc sinh can them");
}
