function normalizeModel(model) {
  const normalized = {};

  // System name
  normalized.name =
    model.name ||
    model.system?.name ||
    model.architecture?.name ||
    'Unnamed System';

  // Description
  normalized.description =
    model.description ||
    model.system?.description ||
    model.architecture?.description ||
    '';

  // Components (CALM 1.x)
  normalized.components = Array.isArray(model.components)
    ? model.components.map((c) => ({
        id: c.id || c.name,
        name: c.name,
        type: c.type || 'component',
        description: c.description || '',
        tags: c.tags || [],
        inputs: c.inputs || [],
        outputs: c.outputs || [],
        metadata: c.metadata || {}
      }))
    : [];

  // Relationships (CALM 1.x)
  normalized.relationships = Array.isArray(model.relationships)
    ? model.relationships.map((r) => ({
        source: r.source,
        target: r.target,
        type: r.type || 'relates-to',
        description: r.description || '',
        metadata: r.metadata || {}
      }))
    : [];

  // Sequence flows (optional)
  normalized.sequence = Array.isArray(model.sequence)
    ? model.sequence.map((s) => ({
        from: s.from,
        to: s.to,
        message: s.message || '',
        metadata: s.metadata || {}
      }))
    : [];

  // ADRs (optional)
  normalized.adrs = Array.isArray(model.adrs)
    ? model.adrs.map((a) => ({
        id: a.id,
        title: a.title,
        status: a.status,
        context: a.context,
        decision: a.decision,
        consequences: a.consequences
      }))
    : [];

  return normalized;
}

module.exports = {
  normalizeModel
};
