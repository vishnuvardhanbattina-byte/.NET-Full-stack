"use strict";
class WhatsappReleaseVersion {
    sendMessage() {
        console.log("Sending text message");
    }
    voiceCall() {
        return "voice call doing";
    }
}
let v1 = new WhatsappReleaseVersion();
v1.sendMessage();
console.log(v1.voiceCall());
let emp1;
// Unions
let skills;
skills = ["html", "css", "js"];
console.log(skills);
skills = "typescript";
console.log(skills);
let employeeDetails;
employeeDetails = {
    name: "vivek",
    companyName: "HCL Tech",
    email: "vivek@gmail.com",
    address: "vijayawada"
};
console.log(employeeDetails);
