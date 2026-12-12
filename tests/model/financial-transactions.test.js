import test from 'node:test';
import assert from 'node:assert/strict';
import {readDocuments,validateDocuments} from '../../tools/validate-model.js';
test('one balanced transaction can be linked from a process step, event outcome and agreement outcome',()=>{
 const docs=readDocuments('data_foundation');
 const event=docs.event.event.find(e=>e.id==='event.logix_separation_1984');
 const tx={id:'financial_transaction.test',title:'Test payment',owner_id:'actor.adam',time:{value:event.id,precision:'event'},description:'Payment in {market}',parameters:[{key:'market',value:'London'}],debit:[{account:'asset.cash',usd_cents:500}],credit:[{account:'income.trading_gain',usd_cents:500}]};
 docs.financial_transaction.financial_transaction.push(tx);
 for(const list of [docs.process.process[0].steps,event.outcomes,docs.agreement.agreement[0].outcomes=[]]){
  list.push({type:'financial_transaction',number:99,description:'Test payment',transaction_id:tx.id});
 }
 assert.deepEqual(validateDocuments(docs).errors,[]);
 tx.credit[0].usd_cents++;assert(validateDocuments(docs).errors.some(e=>e.includes('must balance')));
 tx.time.value='event.missing';assert(validateDocuments(docs).errors.some(e=>e.includes('unresolved transaction date')));
 docs.financial_transaction.financial_transaction=[];assert(validateDocuments(docs).errors.filter(e=>e.includes('unresolved reference financial_transaction.test')).length===3);
});

test('Changes confirm can authorize a transaction and its agreement outcome together',async()=>{
 const fs=await import('node:fs');
 const {hash,transact}=await import('../../server/model.js');
 const files={};
 for (const dir of ['data_foundation','data_storytelling']) for (const filename of fs.readdirSync(dir).filter(f=>f.endsWith('.json'))) {
  const path=dir+'/'+filename;files[path]=JSON.parse(fs.readFileSync(path));
 }
 const before=files['data_foundation/agreement.json'].agreement[0];
 const tx={id:'financial_transaction.test_dilution',title:'Dilution',owner_id:'actor.adam',time:{precision:'year',value:'1984'},description:'Issued equity changed.',parameters:[],ownership_effects:[{company_id:'actor.logix',economic_ppm:595000,sequence:1,reason:'dilution'}]};
 const proposal={id:'change.test_ledger',category:'foundation',created_at:'2026-01-02T00:00:00Z',title:'Test linkage',reason:'Exercise journal authorization',elements:[
  {record_type:'financial_transaction',record_id:tx.id,before:null,after:tx},
  {record_type:'agreement',record_id:before.id,before,after:{...before,outcomes:[{number:1,type:'financial_transaction',description:'Dilution',transaction_id:tx.id}]}}
 ]};
 files['data_storytelling/change.json'].change=[proposal];
 const result=transact(files,{action:'approve_change',change_id:proposal.id,proposal_sha256:hash(proposal)});
 assert.deepEqual(result.files['data_foundation/financial_transaction.json'].financial_transaction,[tx]);
 assert(result.files['data_storytelling/authorization.json'].authorization.some(a=>a.record_id===tx.id&&a.content_sha256===hash(tx)));
});
