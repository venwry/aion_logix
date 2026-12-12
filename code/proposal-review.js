// Keep discussion remarks attached to the same text across metadata edits.
// Authorization, removal and priority edits still use the full proposal digest.
export function feedbackContent(proposal) {
  if (proposal.category !== 'discussion') return proposal;
  const {priority, created_at, ...content} = proposal;
  return content;
}

export function sortProposals(rows, sort, priority) {
  const [field, direction] = sort.split('-');
  const sign = direction === 'desc' ? -1 : 1;
  return [...rows].sort((a, b) => {
    const name = a.title.localeCompare(b.title, 'en', {numeric: true});
    const difference = field === 'name' ? name : field === 'priority'
      ? priority(a) - priority(b) : Date.parse(a.created_at) - Date.parse(b.created_at);
    return sign * difference || name || a.id.localeCompare(b.id);
  });
}
