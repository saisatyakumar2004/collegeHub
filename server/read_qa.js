// Temporary reader
const fs = require('fs');
const content = fs.readFileSync('D:\\internship\\server\\src\\routes\\qaRoutes.js', 'utf8');
console.log(content.split('\n').slice(0, 25).map((l, i) => `${i+1}: ${l}`).join('\n'));
