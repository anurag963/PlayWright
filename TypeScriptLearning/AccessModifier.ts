// public
// protected
// private

class Person {
    public name: string; // everywhere
    protected age: number; // within class and subclasses
    private ssn: number; // only in class

    constructor(name: string, age: number, ssn: number) {
        this.name = name
        this.age = age
        this.ssn = ssn
    }

    displayInfo() {
        console.log(this.name, this.age, this.ssn)
    }

}

class Employee extends Person {

    private employeeId: number;

    constructor(name: string, age: number, ssn: number, employeeId: number) {
        super(name, age, ssn)
        this.employeeId = employeeId;
    }

    showEmpDetails() {
        console.log(this.name, this.age, this.employeeId)
        //console.log(this.ssn) // private
    }
}


let emp1= new Employee("acd", 32, 23233, 101)
emp1.displayInfo()
emp1.showEmpDetails()


