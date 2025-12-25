function buildViews(normalized) {
  const views = {};

  // Overview page
  views.overview = {
    name: normalized.name,
    description: normalized.description,
    componentCount: normalized.components.length,
    relationshipCount: normalized.relationships.length
  };

  // Component pages
  views.components = normalized.components.map((c) => ({
    id: c.id,
    name: c.name,
    type: c.type,
    description: c.description,
    tags: c.tags,
    inputs: c.inputs,
    outputs: c.outputs,
    metadata: c.metadata,

    // Relationships involving this component
    inbound: normalized.relationships.filter((r) => r.target === c.id),
    outbound: normalized.relationships.filter((r) => r.source === c.id)
  }));

  // Relationship table
  views.relationships = normalized.relationships;

  // Mermaid: Component diagram
  views.componentDiagram = buildComponentDiagram(normalized);

  // Mermaid: Sequence diagram
  views.sequenceDiagram = buildSequenceDiagram(normalized);

  // ADRs
  views.adrs = normalized.adrs;

  return views;
}

function buildComponentDiagram(normalized) {
  const lines = ['flowchart LR'];

  normalized.components.forEach((c) => {
    lines.push(`  ${c.id}["${c.name}"]`);
  });

  normalized.relationships.forEach((r) => {
    lines.push(`  ${r.source} -->|${r.type}| ${r.target}`);
  });

  return lines.join('\n');
}

function buildSequenceDiagram(normalized) {
  if (!normalized.sequence.length) {
    return 'sequenceDiagram\n  Note over System: No sequence defined';
  }

  const lines = ['sequenceDiagram'];

  normalized.sequence.forEach((s) => {
    lines.push(`  ${s.from} ->> ${s.to}: ${s.message}`);
  });

  return lines.join('\n');
}

module.exports = {
  buildViews
};
