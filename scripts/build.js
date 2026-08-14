const fs = require('fs');
const yaml = require('js-yaml');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
const themeDir = path.join(__dirname, '..', 'theme');

if (!fs.existsSync(themeDir)) {
  fs.mkdirSync(themeDir, { recursive: true });
}

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.yml') || f.endsWith('.yaml'));

files.forEach(file => {
  const srcPath = path.join(srcDir, file);
  const outPath = path.join(themeDir, file.replace(/\.(yml|yaml)$/, '.json'));

  try {
    const fileContents = fs.readFileSync(srcPath, 'utf8');
    const theme = yaml.load(fileContents);

    fs.writeFileSync(outPath, JSON.stringify(theme, null, 2));
    console.log(`Built ${outPath}`);
  } catch (e) {
    console.error(`Error building ${srcPath}:`, e.message);
  }
});
