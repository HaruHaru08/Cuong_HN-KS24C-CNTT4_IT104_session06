class Job {
    constructor(type) {
        this.type = type;
    }
    printType() {
        return this.type;
    }
}
class PartimeJob extends Job {
    constructor(type, workingHour) {
        super(type);
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    calculateSalary() {
        return 10000000;
    }
}
let new_partimejob = new PartimeJob("Nhan vien bung be", 4);
let new_Fulltimejob = new FulltimeJob("Nhan vien quay le tan");
console.log(new_partimejob.printType());
console.log("Luong: ", new_partimejob.calculateSalary() + " VND");
console.log(new_Fulltimejob.printType());
console.log("Luong: ", new_Fulltimejob.calculateSalary() + " VND");
