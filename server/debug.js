const path = require('path');
const fs = require('fs');

const routesPath = path.join(__dirname, 'src', 'routes');
console.log('Checking:', routesPath);
console.log('Exists:', fs.existsSync(routesPath));

if (fs.existsSync(routesPath)) {
  const files = fs.readdirSync(routesPath);
  console.log('Files in routes:', files);
  
  // Try to read qaRoutes.js
  const qaPath = path.join(routesPath, 'qaRoutes.js');
  if (fs.existsSync(qaPath)) {
    const content = fs.readFileSync(qaPath, 'utf8');
    const lines = content.split('\n');
    lines.slice(0, 20).forEach((line, i) => {
      console.log(`${i+1}: ${line}`);
    });
  }
}
