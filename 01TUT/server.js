const os = require('os');
const path = require('path');
// const math = require('./math');
const {add, sub, mult, div} = require('./math');

console.log(os.type());
console.log(os.version());
console.log(os.homedir());

console.log("Hello world!");

console.log(__dirname);
console.log(__filename);

console.log(path.dirname(__filename));
console.log(path.basename(__filename));
console.log(path.extname(__filename));


console.log(path.parse(__filename));

// console.log(math.add(4,2));
// console.log(math.sub(4,2));
// console.log(math.mult(4,2));
// console.log(math.div(4,2));

console.log(add(4,2));
console.log(sub(4,2));
console.log(mult(4,2));
console.log(div(4,2));
