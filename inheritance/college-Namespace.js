"use strict";
var CollegeManagementSystem;
(function (CollegeManagementSystem) {
    class Student {
        studentDetails;
        constructor(studentDetails) {
            this.studentDetails = studentDetails;
        }
        getStudentDetails() {
            return this.studentDetails;
        }
    }
    CollegeManagementSystem.Student = Student;
    class Teacher {
        teacherDetails;
        constructor(teacherDetails) {
            this.teacherDetails = teacherDetails;
        }
        getTeacherDetails() {
            return this.teacherDetails;
        }
    }
    CollegeManagementSystem.Teacher = Teacher;
    function collegeDetails() {
        console.log("...Welcome to VVIT...");
    }
    CollegeManagementSystem.collegeDetails = collegeDetails;
})(CollegeManagementSystem || (CollegeManagementSystem = {}));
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
