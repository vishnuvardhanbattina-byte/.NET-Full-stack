"use strict";
class Demo {
    title = "Demo Super Class";
    display() {
        console.log("This is Display function present in the Demo class");
    }
}
class Test extends Demo {
    testMethod() {
        console.log("This is text method present in sub class");
    }
}

let t1 = new Test();
t1.display();
t1.testMethod();
console.log(t1.title);
