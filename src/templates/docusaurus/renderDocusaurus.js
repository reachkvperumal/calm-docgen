const fs = require('fs-extra');
const path = require('path');
const Handlebars = require('handlebars');

async function renderTemplate(templatePath, data) {
  const source = await fs.readFile(templatePath, 'utf8');
  const template = Handlebars.compile(source);
  return template(data);
}

async function renderDocusaurus(views, { outputDir, verbose }) {
  const templateDir = path.join(__dirname);

  const files = [];

  // Overview
  files.push({
    outputPath: path.join(outputDir, 'docs', 'overview.md'),
    content: await renderTemplate(
      path.join(templateDir, 'overview.md.hbs'),
      views.overview
    )
  });

  // Components
  for (const c of views.components) {
    files.push({
      outputPath: path.join(outputDir, 'docs', 'components', `${c.id}.md`),
      content: await renderTemplate(
        path.join(templateDir, 'component.md.hbs'),
        c
      )
    });
  }

  // Relationships
  files.push({
    outputPath: path.join(outputDir, 'docs', 'relationships.md'),
    content: await renderTemplate(
      path.join(templateDir, 'relationships.md.hbs'),
      { relationships: views.relationships }
    )
  });

  // Mermaid: sequence diagram
  files.push({
    outputPath: path.join(outputDir, 'docs', 'diagrams', 'sequence.mmd'),
    content: await renderTemplate(
      path.join(templateDir, 'sequence.mmd.hbs'),
      { diagram: views.sequenceDiagram }
    )
  });

  // Mermaid: component diagram
  files.push({
    outputPath: path.join(outputDir, 'docs', 'diagrams', 'components.mmd'),
    content: await renderTemplate(
      path.join(templateDir, 'components.mmd.hbs'),
      { diagram: views.componentDiagram }
    )
  });

  // Sidebar
  files.push({
    outputPath: path.join(outputDir, 'sidebars.js'),
    content: await renderTemplate(
      path.join(templateDir, 'sidebar.js.hbs'),
      {
        components: views.components.map((c) => ({
          id: c.id,
          name: c.name
        }))
      }
    )
  });

  if (verbose) {
    console.log('[calm-docgen] 🧩 Rendered', files.length, 'files');
  }

  return files;
}

module.exports = {
  renderDocusaurus
};
