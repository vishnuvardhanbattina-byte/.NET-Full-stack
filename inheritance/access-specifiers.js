"use strict";
class College {
    name;
    location;
    static c2;
    static count = 0;
    constructor(name, location) {
        this.name = name;
        this.location = location;
    }
    static getCreateObject(name, loc) {
        if (this.count < 1) {
            this.c2 = new College(name, loc);
            this.count++;
            return this.c2;
        }
        else {
            console.log("Failed to create object limit reached");
            return undefined;
        }
    }
    display() {
        console.log(`College Name: ${this.name}, Location: ${this.location}`);
    }
}
let c1 = College.getCreateObject("RVIT", "Guntur");
c1?.display();
let c2 = College.getCreateObject("Vignan", "Guntur");
console.log(c2);
