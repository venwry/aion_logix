import {pointBounds} from './temporal.js';
import {specificationSegments, renderTechnologySpecification} from './technology-specification.js';
import {datasets} from './model-contract.js';

// Only contracts are authorization targets. Keep the two embedded namespaces
// separate from the record index so a subject link cannot point into a revision.
export function validateStandardContracts(records) {
  const errors = [], revisions = new Map();
  const fail = (id, message) => errors.push(id + ': ' + message);
  function period(id, row) {
    if (row.valid_from && row.valid_to && pointBounds(row.valid_from).start > pointBounds(row.valid_to).end)
      fail(id, 'reversed validity period');
  }
  function section(id, item) {
    const keys = new Set();
    if (!(item.chapter_name ?? item.name).trim() || !item.description.trim()) fail(id, 'blank heading or description');
    for (const {key, value} of item.parameters) {
      if (!key.trim() || keys.has(key) || !value.trim()) fail(id, 'blank or duplicate parameter ' + key);
      keys.add(key);
      if (!item.description.includes('{' + key + '}')) fail(id, 'unused parameter ' + key);
      if (/^[a-z_]+\.[a-z0-9_.-]+$/.test(value) && datasets.includes(value.split('.')[0]) && !records.has(value))
        fail(id, 'unknown record parameter ' + value);
    }
    for (const part of specificationSegments(item.description, item.parameters))
      if (part.missing) fail(id, 'unresolved parameter ' + part.missing);
  }
  for (const contract of records.values()) {
    if (!contract.id.startsWith('standard_contract.')) continue;
    const versions = new Set();
    for (const manager of contract.managed_by) {
      period(contract.id, manager);
      if (records.get(manager.actor_id)?.kind !== 'organisation') fail(contract.id, 'manager must be an organisation');
    }
    for (const revision of contract.revision_history) {
      const {id, version} = revision;
      if (!id.startsWith(contract.id + '.') || revisions.has(id) || versions.has(version))
        fail(id, 'misplaced or duplicate revision or version');
      versions.add(version);
      period(id, revision);
      const modes = new Set();
      revisions.set(id, modes);
      for (const mode of revision.mode_specification) {
        if (!mode.id.startsWith(id + '.') || modes.has(mode.id)) fail(id, 'misplaced or duplicate mode ' + mode.id);
        modes.add(mode.id);
        section(mode.id, mode);
      }
      for (const chapters of [revision.publication_specification, revision.conformance_specification]) {
        const numbers = new Set();
        for (const chapter of chapters) {
          if (numbers.has(chapter.number)) fail(id, 'duplicate chapter number ' + chapter.number);
          numbers.add(chapter.number);
          section(id, chapter);
        }
      }
    }
  }
  for (const record of records.values()) {
    const seen = new Set();
    for (const {revision_id, mode_ids} of record.standard_compatibility || []) {
      if (!revisions.has(revision_id) || seen.has(revision_id)) fail(record.id, 'unknown or duplicate revision ' + revision_id);
      seen.add(revision_id);
      for (const mode of mode_ids)
        if (!revisions.get(revision_id)?.has(mode)) fail(record.id, 'mode outside declared revision ' + mode);
    }
  }
  return errors;
}

export function renderRevisions(revisions, renderValue) {
  const container = document.createElement('section');
  for (const revision of revisions) {
    const {publication_specification, mode_specification, conformance_specification, ...identity} = revision;
    const heading = document.createElement('h3');
    heading.textContent = [identity.publication_name, identity.version, identity.standard_designation].filter(Boolean).join(' · ');
    const validity = document.createElement('p');
    validity.textContent = identity.id + ' · From ' + identity.valid_from.value +
      (identity.valid_to ? ' through ' + identity.valid_to.value : '');
    container.append(heading, validity);
    const modes = mode_specification.map(({name, id, ...mode}, i) =>
      ({...mode, number:i + 1, chapter_name:name + ' (' + id + ')'}));
    for (const [label, rows] of [['Publication', publication_specification], ['Modes', modes], ['Conformance', conformance_specification]]) {
      if (!rows.length) continue;
      const title = document.createElement('h4');
      title.textContent = label;
      const chapters = renderTechnologySpecification(rows, renderValue);
      chapters.setAttribute('aria-label', label);
      container.append(title, chapters);
    }
  }
  return container;
}

// Navigate from a claim to the complete contract, retaining the exact claim as link text.
export function contractFor(value, index) {
  if (typeof value !== 'string' || !value.startsWith('standard_contract.')) return;
  const [type, name, revision] = value.split('.');
  const id = type + '.' + name;
  if (revision && index.has(id)) return id;
}
