abstract class Job{
    type:string;
    constructor(type:string){
        this.type=type;
    }
    printType():string{
        return this.type;
    }
    abstract calculateSalary():number;
}
class PartimeJob extends Job{
    type:string;
    workingHour:number;
    constructor(type:string,workingHour:number){
        super(type);
        this.workingHour=workingHour;
    }
    calculateSalary(): number {
        return 30000*this.workingHour;
    }
}
class FulltimeJob extends Job{
    type:string;
    calculateSalary(): number {
        return 10000000;
    }
}
let new_partimejob=new PartimeJob("Nhan vien bung be",4);
let new_Fulltimejob=new FulltimeJob("Nhan vien quay le tan")
console.log(new_partimejob.printType());
console.log("Luong: ",new_partimejob.calculateSalary()+ " VND");
console.log(new_Fulltimejob.printType());
console.log("Luong: ",new_Fulltimejob.calculateSalary()+ " VND");
