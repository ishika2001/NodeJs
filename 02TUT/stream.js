const fs = require('fs');

const rs = fs.createReadStream('./files/lorem.txt', { encoding: 'utf8'});

const ws = fs.createWriteStream('./files/write_lorem.txt');

rs.pipe(ws);

