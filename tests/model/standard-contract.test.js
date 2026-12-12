import test from 'node:test';
import assert from 'node:assert/strict';
import {validateDocuments} from '../../tools/validate-model.js';
import {validateStandardContracts} from '../../code/standard-contract.js';

const id = 'standard_contract.example';
const date = value => ({value, precision:'year'});
const chapter = {number:1, chapter_name:'Example', description:'Use {bits} bits.', parameters:[{key:'bits', value:'8'}]};
const manager = {actor_id:'actor.example', role:'Maintainer'};
const revision = {id:id+'.v1',version:'1',valid_from:date('1980'),publication_specification:[chapter],
  mode_specification:[{id:id+'.v1.text',name:'Text',description:'Display text.',parameters:[]}],conformance_specification:[chapter]};
const contract = {id,name:'Example',description:'Example for validation.',managed_by:[manager,{...manager,role:'Chair',valid_from:date('1981')}],
  related_technology_ids:[],revision_history:[revision,{...revision,id:id+'.v2',version:'2',valid_from:date('1981'),mode_specification:[]}]};
const actor = {id:manager.actor_id,name:'Example',kind:'organisation'};
const validate = row => validateDocuments({actor:{actor:[actor]},standard_contract:{standard_contract:[row]}});
test('overlapping editions and repeated organisations are allowed',()=>{
  assert.deepEqual(validate(contract),{errors:[],count:2});
});
test('invalid manager, calendar, mode, period, section or parameter fails',()=>{
  for (const change of [
    c=>c.managed_by[0].actor_id='actor.missing',
    c=>c.revision_history[0].valid_from={value:'1981-02-29',precision:'day'},
    c=>c.revision_history[0].valid_to=date('1979'),
    c=>c.revision_history[1].mode_specification=revision.mode_specification,
    c=>c.revision_history[0].publication_specification.push(chapter),
    c=>c.revision_history[0].mode_specification[0].description='{missing}',
    c=>c.revision_history[0].mode_specification[0].specification=[]
  ]) {
    const row=structuredClone(contract);
    change(row);
    assert.ok(validate(row).errors.length, String(change));
  }
});
test('implementation claims resolve inside the stated revision',()=>{
  const claim={revision_id:revision.id, mode_ids:[id+'.v1.text'], description:'Implements text.'};
  const device={id:'device.example',standard_compatibility:[claim]};
  const records=new Map([device,contract,actor].map(row=>[row.id,row]));
  assert.deepEqual(validateStandardContracts(records),[]);
  claim.revision_id=id+'.v2';
  assert.match(validateStandardContracts(records).join(),/mode outside/);
  claim.mode_ids=[];
  assert.deepEqual(validateStandardContracts(records),[]);
  claim.revision_id=id+'.v3';
  assert.match(validateStandardContracts(records).join(),/unknown or duplicate revision/);
});

test('guide examples validate together with a real device in memory', async()=>{
  const {readFileSync}=await import('node:fs');
  const {readDocuments}=await import('../../tools/validate-model.js');
  const guide=readFileSync('data_storytelling/STANDARD_CONTRACT.md','utf8');
  const [example,claim]=Array.from(guide.matchAll(/```json\n([\s\S]*?)\n```/g),m=>JSON.parse(m[1]));
  const docs=readDocuments('data_foundation');
  docs.standard_contract.standard_contract.push(example);
  Object.assign(docs.device.device[0],claim);
  assert.deepEqual(validateDocuments(docs).errors,[]);
});
