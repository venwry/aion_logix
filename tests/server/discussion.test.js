import fs from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {hash,records,transact,validate} from '../../server/model.js';
import {feedbackContent,sortProposals} from '../../code/proposal-review.js';
function fixture(){
 const files=Object.fromEntries(['data_foundation','data_storytelling'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.json')).map(f=>[d+'/'+f,JSON.parse(fs.readFileSync(d+'/'+f))])));
 const record=records(files)[0],discussion={id:'change.discussion_test',category:'discussion',priority:5,created_at:'2026-01-01T00:00:00Z',title:'Unresolved question',reason:'Provide the intended scope.',elements:[],affected_record_ids:[record.id],findings:[{record_id:record.id,path:'/name',description:'The intended scope is unclear.'}]};
 files['data_storytelling/change.json']={change:[discussion]};return {files,record,discussion};
}
const entry=p=>({change_id:p.id,proposal_sha256:hash(p)});
test('discussion is valid but cannot authorize data through any approval path',()=>{
 const {files,discussion}=fixture();assert.deepEqual(validate(files).errors,[]);
 for(const request of [{action:'approve_change',...entry(discussion)},{action:'approve_changes',changes:[entry(discussion)]},{action:'save_review',approvals:[entry(discussion)]}])assert.throws(()=>transact(files,request),/Discussion entries cannot be authorized/);
});
test('discussion validation rejects hidden edits, missing records and unlisted finding targets',()=>{
 const {files,record,discussion}=fixture();discussion.elements=[{record_type:record.id.split('.')[0],record_id:record.id,before:record,after:record}];assert(validate(files).errors.length);
 discussion.elements=[];discussion.affected_record_ids=['actor.missing'];assert(validate(files).errors.some(e=>e.includes('unknown discussion record')));
 discussion.affected_record_ids=[];assert(validate(files).errors.some(e=>e.includes('finding record')));
});
test('saved discussion remarks and removal retain history without changing authorization',()=>{
 const {files,discussion}=fixture(),before=structuredClone(files);
 const feedback={id:'change_review.discussion_test',...entry(discussion),text:'Use this scope.',supersedes_id:null};
 const saved=transact(files,{action:'save_review',feedback:[feedback]});assert.deepEqual(records(saved.files),records(before));assert.deepEqual(saved.files['data_storytelling/authorization.json'],before['data_storytelling/authorization.json']);
 const removed=transact(saved.files,{action:'save_review',removals:[entry(discussion)]});assert.deepEqual(records(removed.files),records(before));assert.deepEqual(removed.files['data_storytelling/authorization.json'],before['data_storytelling/authorization.json']);assert.deepEqual(removed.files['data_storytelling/change_review.json'],saved.files['data_storytelling/change_review.json']);
 const decision=removed.files['data_storytelling/authorization_decision.json'].authorization_decision.at(-1);assert.equal(decision.action,'remove_change');assert.deepEqual(decision.target,[]);assert.deepEqual(decision.proposal,discussion);assert.deepEqual(validate(removed.files).errors,[]);
 assert.equal(transact(removed.files,{action:'save_review',removals:[entry(discussion)]}).changed,false);
});
test('discussion can become a concrete proposal under the same ID with fresh review',()=>{
 const {files,record,discussion}=fixture();const state=transact(files,{action:'save_review',feedback:[{id:'change_review.discussion_convert',...entry(discussion),text:'Clarify the display name.',supersedes_id:null}]}).files;
 const concrete={id:discussion.id,category:'foundation',created_at:'2026-01-02T00:00:00Z',title:discussion.title,reason:'Apply the reviewed naming clarification.',elements:[{record_type:record.id.split('.')[0],record_id:record.id,before:record,after:{...record,name:record.name+' clarified'}}]};state['data_storytelling/change.json'].change=[concrete];
 assert.throws(()=>transact(state,{action:'approve_change',...entry(discussion)}),/changed/);
 const result=transact(state,{action:'approve_change',...entry(concrete)});assert.equal(result.changed,true);assert.deepEqual(result.files['data_storytelling/change_review.json'],state['data_storytelling/change_review.json']);
});
test('a mixed batch containing discussion approval rolls back every change',()=>{
 const {files,record,discussion}=fixture(),concrete={id:'change.concrete_test',category:'foundation',created_at:'2026-01-02T00:00:00Z',title:'Rename',reason:'Test atomic rollback',elements:[{record_type:record.id.split('.')[0],record_id:record.id,before:record,after:{...record,name:record.name+' revised'}}]};files['data_storytelling/change.json'].change.push(concrete);const before=structuredClone(files);
 assert.throws(()=>transact(files,{action:'save_review',approvals:[entry(concrete),entry(discussion)]}),/Discussion entries/);assert.deepEqual(files,before);
});
test('priority saves preserve remarks and reject stale edits and invalid values',()=>{
 const {files,discussion}=fixture();
 const request=priority=>({action:'save_review',priorities:[{...entry(discussion),priority}]});
 const feedback={id:'change_review.priority_note',...entry(discussion),text:'Check this.',supersedes_id:null};
 const saved=transact(files,{...request(10),feedback:[feedback]}).files;
 const updated=saved['data_storytelling/change.json'].change[0];
 assert.equal(updated.priority,10);
 assert.equal(discussion.priority,5);
 assert.equal(updated.created_at,discussion.created_at);
 assert.deepEqual(saved['data_storytelling/authorization.json'],files['data_storytelling/authorization.json']);
 assert.throws(()=>transact(saved,request(1)),/changed/);
 for(const value of [0,11,1.1,'2',null])assert.throws(()=>transact(files,request(value)),/priority/);
 assert.throws(()=>transact(files,{...request(1),removals:[entry(discussion)]}),/conflicting/);
 assert.throws(()=>transact(files,{...request(1),approvals:[entry(discussion)]}),/conflicting/);
 const second=transact(saved,{action:'save_review',feedback:[{...feedback,...entry(updated),id:'change_review.next_priority',supersedes_id:feedback.id,text:'Updated.'}]}).files;
 assert.equal(second['data_storytelling/change_review.json'].change_review.at(-1).supersedes_id,feedback.id);
});
test('pending records require dates and only discussions accept priority',()=>{
 const {files,discussion}=fixture();
 discussion.created_at='invalid';assert(validate(files).errors.length);
 discussion.created_at='2026-01-01T00:00:00Z';
 discussion.category='foundation';assert(validate(files).errors.some(e=>e.includes('priority')));
 assert.throws(()=>transact(files,{action:'save_review',priorities:[{...entry(discussion),priority:4}]}),/Only pending discussions/);
 delete discussion.priority;
 discussion.category='story';assert(validate(files).errors.some(e=>e.includes('Unsupported')));
});

test('discussions sort by launch date, undated last, and the launch link is metadata',()=>{
 const rows=[['a','2',5,'Zulu'],['b',null,9,'None'],['c','1',3,'Low'],['d','1',8,'High']].map(([id,launch,priority,title])=>({id,launch,priority,title,created_at:'2026-01-01T00:00:00Z',category:'discussion'}));
 const dates={1:'1980-05-19',2:'1981-05-04'},launchDate=p=>dates[p.launch]||null,priority=p=>p.priority;
 assert.deepEqual(sortProposals(rows,'launch-asc',priority,launchDate).map(p=>p.title),['High','Low','Zulu','None']);
 assert.deepEqual(sortProposals(rows,'launch-desc',priority,launchDate).map(p=>p.title),['Zulu','High','Low','None']);
 const d={id:'change.x',category:'discussion',priority:5,created_at:'2026-01-01T00:00:00Z',title:'t',launch_event_id:'event.one'};
 assert.deepEqual(feedbackContent(d),feedbackContent({...d,launch_event_id:'event.two'}));
});
test('a discussion may name only an existing event as its launch',()=>{
 const {files}=fixture(),event=records(files).find(r=>r.id.startsWith('event.')&&r.time);
 const d={id:'change.launch_link_check',category:'discussion',priority:5,created_at:'2026-01-01T00:00:00Z',title:'Launch link',reason:'Fixture.',elements:[],affected_record_ids:[],findings:[{description:'Check.'}]};
 files['data_storytelling/change.json'].change=[{...d,launch_event_id:event.id}];
 assert(!validate(files).errors.some(e=>e.includes('Launch event')));
 files['data_storytelling/change.json'].change=[{...d,launch_event_id:'event.does_not_exist'}];
 assert(validate(files).errors.some(e=>e.includes('Launch event not found')));
});
