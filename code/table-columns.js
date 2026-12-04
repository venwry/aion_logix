import {el} from './shared.js';

export function resizeColumns(table, columns, weights) {
  const wrap=table.parentElement, headers=[...table.tHead.rows[0].cells], cols=[...table.querySelectorAll(':scope > colgroup > col')];
  let widths=null, automatic=true;
  const reset=el('button','table-autofit','↔');reset.type='button';reset.title='Autofit all columns';reset.setAttribute('aria-label','Autofit all columns');headers.at(-1).append(reset);
    const minimum=i=>Math.ceil(headers[i].querySelector('.column-title').getBoundingClientRect().width)+24+(i===headers.length-1?28:0);
    function apply(){table.style.tableLayout='fixed';table.dataset.sizing=automatic?'auto':'manual';table.style.width=widths.reduce((a,b)=>a+b,0)+'px';cols.forEach((col,i)=>{col.style.width=widths[i]+'px';const handle=headers[i].querySelector('.column-resizer');if(handle){handle.setAttribute('aria-valuenow',String(Math.round(widths[i])));handle.setAttribute('aria-valuemin',String(minimum(i)));}});}
    function autofit(){
     if(!table.isConnected)return;automatic=true;const minima=columns.map((_,i)=>minimum(i));let remaining=Math.max(wrap.clientWidth-1,minima.reduce((a,b)=>a+b,0)),pending=columns.map((_,i)=>i);widths=[...minima];
     // Allocate by average rendered content length, pinning short columns to their headers.
     while(pending.length){const total=pending.reduce((sum,i)=>sum+weights[i],0),small=pending.filter(i=>remaining*weights[i]/total<minima[i]);
      if(!small.length){for(const i of pending)widths[i]=remaining*weights[i]/total;break;}
      for(const i of small)remaining-=minima[i];pending=pending.filter(i=>!small.includes(i));
     }apply();
    }
    function freeze(){automatic=false;if(!widths)widths=headers.map((th,i)=>Math.max(minimum(i),th.getBoundingClientRect().width));}
    reset.onclick=autofit;
    headers.forEach((th,i)=>{const handle=el('span','column-resizer');handle.tabIndex=0;handle.setAttribute('role','separator');handle.setAttribute('aria-orientation','vertical');handle.setAttribute('aria-label','Resize '+columns[i]+' column');
     function change(width){widths[i]=Math.max(minimum(i),width);handle.setAttribute('aria-valuenow',String(Math.round(widths[i])));handle.setAttribute('aria-valuemin',String(minimum(i)));apply();}
     handle.onpointerdown=event=>{if(event.button!==0)return;event.preventDefault();freeze();const start=event.clientX,initial=widths[i];handle.setPointerCapture(event.pointerId);handle.onpointermove=e=>change(initial+e.clientX-start);};
     handle.onpointerup=handle.onpointercancel=()=>{handle.onpointermove=null;};handle.onlostpointercapture=()=>{handle.onpointermove=null;};
     handle.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','Home'].includes(event.key))return;event.preventDefault();freeze();change(event.key==='Home'?minimum(i):widths[i]+(event.key==='ArrowRight'?16:-16));};th.append(handle);
    });let lastWidth=-1;
    const observer=new ResizeObserver(()=>{const available=wrap.clientWidth;if(available===lastWidth)return;lastWidth=available;if(automatic)autofit();});observer.observe(wrap);requestAnimationFrame(autofit);return ()=>observer.disconnect();
}
