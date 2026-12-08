interface Whatsapp{

}
class WhatsappReleaseVersion implements Whatsapp{
    sendMessage():void{
        console.log("Sending text message")
    }

    voiceCall():string{
        return"voice call doing"
    
    }


}
let v1:WhatsappReleaseVersion =new WhatsappReleaseVersion();
v1.sendMessage()
console.log(v1.voiceCall());

type empDetails={
    empName:string,
    role:string,
    skills:string[],
    address:{city:string,pincode:number},
    salary:number

}
let emp1:empDetails;

// Unions
let skills: string | string[] | null;
skills = ["html", "css", "js"];
console.log(skills);
skills = "typescript";
console.log(skills);

// Interfaces & Intersection Types
interface PersonalDetails {
    name: string;
    email: string;
}

interface officeDetails {
    companyName: string;
    address: string;
}

let employeeDetails: PersonalDetails & officeDetails;
employeeDetails = {
    name: "vivek",
    companyName: "HCL Tech",
    email: "vivek@gmail.com",
    address: "vijayawada"
};

console.log(employeeDetails);