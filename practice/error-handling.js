try {
    const a = 10;
    a = 20;
    console.log(a);
} catch (err) {
    if (err instanceof ReferenceError) {
        console.log("ReferenceError error handling");
    }
    if (err instanceof TypeError) {
        console.log("TypeError error handling");
    }
}

console.log("HI HELLO");