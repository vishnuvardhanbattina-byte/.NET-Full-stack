function University(target: Function) {
    console.log("University Decorator executed...");
    console.log("Class Name:", target);
}
@University
export class College {
    name: string;
    constructor(name: string) {
        this.name = name;
        console.log("College Object created");
    }
}
let c1 = new College("Gudlavalleru Engineering College");
console.log("College Name:", c1.name);