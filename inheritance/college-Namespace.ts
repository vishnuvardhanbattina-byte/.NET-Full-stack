namespace CollegeManagementSystem {

    interface StudentType {
        name: string;
        age: number;
        branch: string;
        email: string;
        roleNo: string;
    }

    interface TeacherType {
        name: string;
        phone: number;
        email: string;
        salary: number;
        role: string;
        address: string;
    }

    export class Student {
        studentDetails: StudentType;
        constructor(studentDetails: StudentType) {
            this.studentDetails = studentDetails;
        }
        public getStudentDetails(): StudentType {
            return this.studentDetails;
        }
    }

    export class Teacher {
        teacherDetails: TeacherType;
        constructor(teacherDetails: TeacherType) {
            this.teacherDetails = teacherDetails;
        }
        getTeacherDetails(): TeacherType {
            return this.teacherDetails;
        }
    }

    export function collegeDetails() {
        console.log("...Welcome to VVIT...");
    }
}

let std1 = new CollegeManagementSystem.Student({
    name: "anusha",
    age: 25,
    branch: "CSE",
    email: "anusha@gmail.com",
    roleNo: "VVIT2026"
});
console.log(std1.getStudentDetails());

let te1 = new CollegeManagementSystem.Teacher({
    name: "anusha",
    phone: 9874562001,
    address: "guntur",
    salary: 56120,
    email: "anusha@gmail.com",
    role: "ast Proffisor"
});
console.log(te1.getTeacherDetails());

CollegeManagementSystem.collegeDetails();
