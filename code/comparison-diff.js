// A missing member uses undefined. JSON null remains an ordinary comparable value.
import {stable} from './review-log.js';
const signature=value=>JSON.stringify(stable(value));
const container=value=>value!==null&&typeof value==='object';

function arrayPartners(left,right){
 const matches=new Map(),used=new Set();
 const identity=item=>{
  if(!container(item))return null;
  for(const key of ['id','record_id','version_number','key','number']){
   if(Object.hasOwn(item,key))return JSON.stringify([key,item[key]]);
  }
  return null;
 };
 function matchBy(keyFor){
  const pool=new Map();
  right.forEach((v,i)=>{
   const key=keyFor(v);if(key===null||used.has(i))return;
   if(!pool.has(key))pool.set(key,[]);
   pool.get(key).push(i);
  });
  left.forEach((v,i)=>{
   if(matches.has(i))return;
   const queue=pool.get(keyFor(v));
   if(queue?.length){const j=queue.shift();matches.set(i,j);used.add(j);}
  });
 }
 matchBy(identity);
 matchBy(signature);
 // Pair anonymous replacements between adjacent matching anchors. A pure
 // insertion or deletion leaves the other side of that gap empty.
 let start=0,previous=-1;
 for(let end=0;end<=left.length;end++){
  if(end<left.length&&!matches.has(end))continue;
  const next=end===left.length?right.length:matches.get(end);
  let j=previous+1;
  for(let i=start;i<end;i++){
   if(identity(left[i])!==null)continue;
   while(j<next&&(used.has(j)||identity(right[j])!==null))j++;
   if(j<next){matches.set(i,j);used.add(j++);}
  }
  start=end+1;previous=next;
 }
 return matches;
}

export function compare(before,after){
 const left={value:before},right={value:after};
 if(before===undefined)right.kind='added';
 else if(after===undefined)left.kind='removed';
 else if(signature(before)!==signature(after)){
  left.kind=right.kind='modified';
  if(container(before)&&container(after)&&Array.isArray(before)===Array.isArray(after)){
   left.children=new Map();right.children=new Map();
   function pair(a,b){
    const [l,r]=compare(a===undefined?undefined:before[a],b===undefined?undefined:after[b]);
    if(a!==undefined)left.children.set(String(a),l);
    if(b!==undefined)right.children.set(String(b),r);
   }
   if(Array.isArray(before)){
    const partners=arrayPartners(before,after),used=new Set(partners.values());
    // An insertion shifts indexes without changing the order of common items.
    let furthest=-1;
    before.forEach((_,i)=>{
     const j=partners.get(i);
     pair(i,j);
     if(j===undefined)return;
     if(j<furthest){
      left.children.get(String(i)).kind='modified';
      right.children.get(String(j)).kind='modified';
     }
     furthest=Math.max(furthest,j);
    });
    after.forEach((_,j)=>{if(!used.has(j))pair(undefined,j);});
   }else{
    for(const k of new Set([...Object.keys(before),...Object.keys(after)])){
     pair(Object.hasOwn(before,k)?k:undefined,Object.hasOwn(after,k)?k:undefined);
    }
   }
  }
 }
 return [left,right];
}

export function highlight(element,kind){
 if(!kind)return;
 element.classList.add('changed-field','change-'+kind);
 element.title={added:'Added',removed:'Removed',modified:'Modified'}[kind];
}

// Keep the displayed text valid, indented JSON, including escaped user strings.
export function jsonComparison(node,onlyChanges){
 const pre=document.createElement('pre');
 function write(n,depth,prefix='',comma=''){
  const pad='  '.repeat(depth);
  if(!n.children){
   const text=prefix+JSON.stringify(n.value,null,2).replaceAll('\n','\n'+pad);
   if(n.kind){const mark=document.createElement('span');highlight(mark,n.kind);mark.textContent=text;pre.append(mark);}
   else pre.append(text);
   pre.append(comma);return;
  }
  const arr=Array.isArray(n.value);
  const keys=Object.keys(n.value).filter(k=>depth||!onlyChanges||n.children.get(k).kind);
  pre.append(prefix+(arr?'[':'{'));
  keys.forEach((k,i)=>{
   pre.append('\n'+pad+'  ');write(n.children.get(k),depth+1,arr?'':JSON.stringify(k)+': ',i+1<keys.length?',':'');
  });
  if(keys.length)pre.append('\n'+pad);
  pre.append((arr?']':'}')+comma);
 }
 if(onlyChanges&&!node.kind)pre.textContent='{}';
 else write(node,0);
 return pre;
}
