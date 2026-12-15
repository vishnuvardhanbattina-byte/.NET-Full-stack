// let count=0;

// let intervalId=setInterval(()=> {
//     count++
//     console.log("set Interval Executing");
//     console.log("Count:", count);
//     if(count===15){
//         clearInterval(intervalId);
//     }

// }, 1000);   

let id=setTimeout(()=>{
    console.log("set Timeout Executing");
}, 5000);
clearTimeout(id);