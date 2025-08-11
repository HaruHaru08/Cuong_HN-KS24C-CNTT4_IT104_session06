class _Students{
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
    setName(newName:string){
        this.name=newName;
    }
}
let studentAlls:_Students[]=[];
class _Classroom{
    students:_Students[];
    constructor(){
        this.students=[];
    }
    _showStudents():void{
        for (const i in this.students) {
            let student=this.students[i];
            console.log(`ID: ${student.getId()},Name: ${student.getName()}`);
        }
    }
    _addStudent(student:_Students):void{
        this.students.push(student);
    }
    _filterStudent(id:number):_Students[]{
        return this.students.filter(student=>student.getId()===id)
    }
    _addStudentInClass(id:number):boolean{
        for (const i in studentAlls) {
            if(studentAlls[i].getId()===id){
                this.students.push(studentAlls[i]);
                studentAlls.splice(Number(i),1);
                return true;
            }
        }
        return false;
    }
    removeStudent(id:number):boolean{
        for(const i in this.students){
            if(this.students[i].getId()===id){
                studentAlls.push(this.students[i]);
                this.students.splice(Number(i),1);
                return true;
            }
        }
        return false;
    }
    editStudent(id:number,newName:string):boolean{
        for (const i in this.students) {
            if(this.students[i].getId()===id){
                this.students[i].setName(newName);
            }
        }
        return false;
    }
}
studentAlls.push(
    new _Students(1,"Dat"),
    new _Students(2,"Doan"),
    new _Students(3,"Duy"),
    new _Students(4,"Huy"),
    new _Students(5,"V.Anh"),
    new _Students(6,"Son"),
);
let _class1=new _Classroom();
let _class2=new _Classroom();
let _student1=new _Students(101,"Xuan");
let _student2=new _Students(102,"Ha");
let _student3=new _Students(103,"Thu");
let _student4=new _Students(104,"Dong");
let _student5=new _Students(105,"Tuyet");
let _student6=new _Students(106,"Hoa");
_class1._addStudent(_student1);
_class1._addStudent(_student2);
_class1._addStudent(_student3);
console.log("Lop 1:");
_class1._showStudents();
_class2._addStudent(_student4);
_class2._addStudent(_student5);
_class2._addStudent(_student6);
console.log("Lop 2:");
_class2._showStudents();
console.log("------------");
_class1.removeStudent(102)
_class1._showStudents()
console.log("-------------");
_class2.editStudent(106,"Minh Thu")
_class2._showStudents();
