// Runs every pending proposal (entries with elements in data_storytelling/change.json)
// through the server's real approval code in memory: in file order, each alone, and all together.
// Writes nothing and calls no authorization endpoint.
// Usage: node tools/review/approve-proposals.mjs [repository root]
// Without the ajv packages a local stand-in under node_modules is needed; see the handover note.
import fs from 'node:fs';
import path from 'node:path';
const R=path.resolve(process.argv[2]||'.');
const {transact,hash,validate}=await import(R+'/server/model.js');
const load=()=>{const files={};for(const dir of ['data_foundation','data_storytelling'])for(const name of fs.readdirSync(R+'/'+dir).filter(n=>n.endsWith('.json')))files[dir+'/'+name]=JSON.parse(fs.readFileSync(R+'/'+dir+'/'+name,'utf8'));return files;};
const pending=load()['data_storytelling/change.json'].change.filter(c=>c.elements.length);
let files=load();
console.log('baseline errors',validate(files).errors.length);
for(const p of pending){
  try{const r=transact(files,{action:'approve_change',change_id:p.id,proposal_sha256:hash(p)});files=r.files;console.log('OK in order  ',p.id);}
  catch(e){console.log('FAIL in order',p.id,e.message);process.exitCode=1;}
}
console.log('final errors',validate(files).errors.length);
for(const p of pending){
  try{transact(load(),{action:'approve_change',change_id:p.id,proposal_sha256:hash(p)});console.log('OK alone     ',p.id);}
  catch(e){console.log('alone refused',p.id,'|',e.message.slice(0,160));}
}
if(pending.length>1){
  try{transact(load(),{action:'approve_changes',changes:pending.map(p=>({change_id:p.id,proposal_sha256:hash(p)}))});console.log('OK all together');}
  catch(e){console.log('together refused |',e.message.slice(0,200));}
}
