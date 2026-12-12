"""Preserve review metadata when a preparation script rebuilds a proposal."""
import json
from datetime import datetime, timezone
from pathlib import Path


def apply_metadata(queue):
    path = Path(__file__).resolve().parents[1] / 'data_storytelling/change.json'
    existing = {p['id']: p for p in json.loads(path.read_text(encoding='utf-8'))['change']}
    now = datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')
    for proposal in queue:
        previous = existing.get(proposal['id'], {})
        proposal['created_at'] = previous.get('created_at', proposal.get('created_at', now))
        if proposal['category'] == 'discussion':
            proposal['priority'] = previous.get('priority', proposal.get('priority', 5))
