const fs = require('fs-extra');
const path = require('path');

async function writeFiles(files) {
  for (const file of files) {
    const dir = path.dirname(file.outputPath);
    await fs.ensureDir(dir);
    await fs.writeFile(file.outputPath, file.content, 'utf8');
  }
}

module.exports = {
  writeFiles
};
