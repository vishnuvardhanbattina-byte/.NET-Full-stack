const prices = [450, 20, 45, 30, 65];

const added = prices.map(p => p + 150);
const filtered = added.filter(p => p > 50 && p < 450);
const total = filtered.reduce((sum, p) => sum + p, 0);

console.log("Updated:", added);       
console.log("Filtered:", filtered);   
console.log("Total:", total);         