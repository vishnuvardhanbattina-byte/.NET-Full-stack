function outerFun(){
    console.log("This is Outer Function");
    function InnerFun(){
        console.log("This is inner function");

    }
    function InnerFun()

}
outerFun();

//Function login()
function login(){
    console.log("User login successfully");

}
function register(){
    console.log("User register successfully");
}
function homePage(signup,signin){
    console.log("This is Home Page");
}
homePage(register(),login())

function display(getEmpDetails){
    console.log(getEmpDetails);
    return getEmpDetails;

}
let result=display(function(){
        console.log {name:"vishnu",role:"Developer",salary:"0",email:"vishnuvardhan"
}
}
result()




