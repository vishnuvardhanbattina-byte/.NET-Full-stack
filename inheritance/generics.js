"use strict";
//Generics in functions
function addition(a, b, c) {
    return [a, b, c];
}
console.log(addition(50, "akshaymonika", "sai@gmail.com"));
console.log(addition(false, null, undefined));
//Generics in Arrays
function Arrays(arr) {
    return arr;
}
console.log(Arrays([10, 20, 30, 40, 50]));
console.log(Arrays([10, true, { name: "akshaymonikaa" }, "typescript"]));
//generic in class
class List {
    data;
    list;
    constructor(data) {
        this.list = [];
        this.data = data;
    }
    pushElement(data) {
        this.list.push(data);
    }
    getElements() {
        return this.list;
    }
}
