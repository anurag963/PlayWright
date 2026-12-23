
// 

class Student {
    readonly studentId: number; // Read only property
    name: string; // Regular property
    email?: string; // Optional property (Can be undefined)
    static schoolName: string = "abcSchool"; // Can't use this for static

    constructor(sid: number, sname: string, email?: string) {
        this.studentId = sid;
        this.name = sname;
        this.email = email;
    }

    // Method
    displayInfo(): void {
        console.log("Student ID: ", this.studentId)
        console.log("Student Name: ", this.name)
        if (this.email) {
            console.log("Student email: ", this.email)
        }
        else {
            console.log("Email not provided");
        }
        console.log("School Name: ", Student.schoolName)
    }

    static changeSchoolName(newName: string): void {
        this.schoolName = newName;
    }

}


let s1 = new Student(11, "John", "asd@test.com");
let s2 = new Student(11, "aaa");
s1.displayInfo()

console.log(s1.name)
console.log(Student.schoolName)
//console.log(s1.schoolName) // Can't access like this. This is possible in Java

Student.changeSchoolName("asd");

s2.displayInfo()


// Method overloading and Constructor overloading

class Calculator {

    constructor(); // default
    constructor(a: number, b: number) // parameterized

    constructor(a?: number, b?: number) // parameterized
    {
        if (a != undefined && b != undefined) {
            console.log("Sum of a and b: ", a + b)
        } else {
            console.log("Default constructor is called")
        }

    }

    // methos overloading
    add(a: number, b: number): number
    add(a: number, b: number, c: number): number

    add(a: number, b: number, c?: number): number {
        if (c != undefined) {
            return a + b + c;
        }
        return a + b
    }


}

let calc1 = new Calculator(2, 3);
let calc2 = new Calculator();

console.log(calc1.add(1,2))
console.log(calc1.add(1,2,3))


