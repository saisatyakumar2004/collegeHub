const fs = require('fs');
const path = require('path');

function listDir(dir, depth = 0) {
  if (depth > 3) return;
  try {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      const indent = '  '.repeat(depth);
      if (stat.isDirectory() && !file.startsWith('.')) {
        console.log(`${indent}📁 ${file}/`);
        listDir(fullPath, depth + 1);
      } else if (file.endsWith('.js')) {
        console.log(`${indent}📄 ${file}`);
      }
    });
  } catch (e) {
    console.log(`Error reading ${dir}: ${e.message}`);
  }
}

console.log('Server directory structure:\n');
listDir(__dirname);
