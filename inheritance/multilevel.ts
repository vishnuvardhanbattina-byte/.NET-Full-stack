class Demo{
    title:string="Demo Super Class";
    display():void{
        console.log("This is Display function present in the Demo class")

    }
}
class Test extends Demo{
    testMethod():void{
        console.log("This is text method present in sub class");
    }
}
class Project extends Test{
    projectProperties():void{
        console.log("This is project method present in subclass ");
    }
}
let t1=new Project();
t1.display();
t1.testMethod()
t1.projectProperties()
console.log(t1.title);