const path = require('path');
const fs = require('fs-extra');

const { loadModel } = require('./loaders/loadModel');
const { normalizeModel } = require('./transformers/normalizeModel');
const { buildViews } = require('./transformers/buildViews');
const { renderDocusaurus } = require('./templates/docusaurus/renderDocusaurus');
const { writeFiles } = require('./writers/writeFiles');

async function generateDocs(options) {
  const { architecturePath, outputDir, dryRun = false, verbose = false } = options;

  if (verbose) {
    console.log('[calm-docgen] 🔍 Loading CALM model...');
  }

  const model = await loadModel(architecturePath);

  if (verbose) {
    console.log('[calm-docgen] ✅ Model loaded. Normalizing...');
  }

  const normalized = normalizeModel(model);

  if (verbose) {
    console.log('[calm-docgen] ✅ Model normalized. Building views...');
  }

  const views = buildViews(normalized);

  if (verbose) {
    console.log('[calm-docgen] ✅ Views built. Rendering templates...');
  }

  const files = await renderDocusaurus(views, {
    outputDir,
    verbose
  });

  if (dryRun) {
    if (verbose) {
      console.log('[calm-docgen] 💡 Dry run – files that would be written:');
      for (const f of files) {
        console.log('-', f.outputPath);
      }
    }
    return;
  }

  if (verbose) {
    console.log('[calm-docgen] 📝 Writing files...');
  }

  await writeFiles(files);

  if (verbose) {
    console.log('[calm-docgen] ✅ All files written to', outputDir);
  }
}

module.exports = {
  generateDocs
};
