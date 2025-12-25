#!/usr/bin/env node

const { Command } = require('commander');
const path = require('path');
const { generateDocs } = require('./index');

const program = new Command();

program
  .name('calm-docgen')
  .description('CALM 1.x documentation generator for Docusaurus')
  .requiredOption(
    '-a, --architecture <file>',
    'Path to CALM 1.x architecture JSON file'
  )
  .requiredOption(
    '-o, --output <dir>',
    'Output directory for generated Docusaurus docs'
  )
  .option(
    '--dry-run',
    'Parse and normalize the model but do not write any files',
    false
  )
  .option(
    '--verbose',
    'Enable verbose logging',
    false
  )
  .action(async (options) => {
    try {
      const architecturePath = path.resolve(options.architecture);
      const outputDir = path.resolve(options.output);

      if (options.verbose) {
        console.log('[calm-docgen] Architecture file:', architecturePath);
        console.log('[calm-docgen] Output directory:', outputDir);
        console.log('[calm-docgen] Dry run:', options.dryRun);
      }

      await generateDocs({
        architecturePath,
        outputDir,
        dryRun: options.dryRun,
        verbose: options.verbose
      });

      if (!options.dryRun) {
        console.log('[calm-docgen] ✅ Documentation generated successfully.');
      } else {
        console.log('[calm-docgen] ✅ Dry run completed successfully.');
      }
    } catch (err) {
      console.error('[calm-docgen] ❌ Error:', err.message);
      if (options.verbose) {
        console.error(err);
      }
      process.exit(1);
    }
  });

program.parse(process.argv);
