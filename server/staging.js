// Decisions made in one save are collected in a list that always starts from
// the stored state (empty: full decision records are not kept) and is turned
// into index rows on saving. Everything else is deep-copied for staging.
export function stageFiles(original) {
 const path='data_storytelling/authorization_decision.json';
 const {[path]:history,...mutable}=original;
 const files=structuredClone(mutable);
 files[path]={...history,authorization_decision:[...(history?.authorization_decision||[])]};
 return files;
}
