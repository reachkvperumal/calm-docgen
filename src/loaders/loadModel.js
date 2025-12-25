const fs = require('fs-extra');

async function loadModel(architecturePath) {
  try {
    const content = await fs.readFile(architecturePath, 'utf8');
    const json = JSON.parse(content);

    if (typeof json !== 'object' || json === null) {
      throw new Error('CALM model must be a JSON object');
    }

    // Minimal sanity checks – we can expand this later
    if (!json.name && !json.system && !json.architecture) {
      console.warn('[calm-docgen] ⚠️ CALM model does not have a top-level name/system/architecture field.');
    }

    return json;
  } catch (err) {
    throw new Error(`Failed to load CALM model from "${architecturePath}": ${err.message}`);
  }
}

module.exports = {
  loadModel
};
