var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function University(target) {
    console.log("University Decorator executed...");
    console.log("Class Name:", target);
}
let College = class College {
    constructor(name) {
        this.name = name;
        console.log("College Object created");
    }
};
College = __decorate([
    University
], College);
export { College };
let c1 = new College("Gudlavalleru Engineering College");
console.log("College Name:", c1.name);
//# sourceMappingURL=College.js.map