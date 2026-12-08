function*generator(){
    yield a=20;
    yield b=20;
    console.log("This is generator function");
    yield c=90;
}
let result=generator()
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next());


