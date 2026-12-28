// Keep discussion remarks attached to the same text across metadata edits.
// Authorization, removal and priority edits still use the full proposal digest.
export function feedbackContent(proposal) {
  if (proposal.category !== 'discussion') return proposal;
  const {priority, created_at, launch_event_id, year, ...content} = proposal;
  return content;
}

export function sortProposals(rows, sort, priority, launchDate = () => null) {
  const [field, direction] = sort.split('-');
  const sign = direction === 'desc' ? -1 : 1;
  // Entries without a launch always follow the dated ones.
  const launch = p => launchDate(p) || null;
  return [...rows].sort((a, b) => {
    const name = a.title.localeCompare(b.title, 'en', {numeric: true});
    if (field === 'launch') {
      const x = launch(a), y = launch(b);
      if (x !== y) return x === null ? 1 : y === null ? -1 : sign * x.localeCompare(y);
      return (priority(b) ?? 0) - (priority(a) ?? 0) || name || a.id.localeCompare(b.id);
    }
    const difference = field === 'name' ? name : field === 'priority'
      ? priority(a) - priority(b) : Date.parse(a.created_at) - Date.parse(b.created_at);
    return sign * difference || name || a.id.localeCompare(b.id);
  });
}
