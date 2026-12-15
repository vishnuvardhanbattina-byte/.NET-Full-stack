let crypto = require('crypto');

let len = 6; 
let timer = setInterval(() => {
  let otp = crypto.randomInt(0, 10 ** len);
  console.log(String(otp).padStart(len, '0'));
  if (--len === 0) clearInterval(timer);
}, 1000);