// Local-first persistent workspace planner with no network dependency.
export class SpatialPlanner{
 constructor(storage,now=()=>Date.now()){this.storage=storage;this.now=now;this.items=[];try{const rows=JSON.parse(storage?.getItem('skv9.planner')||'[]');if(Array.isArray(rows))this.items=rows.filter(x=>typeof x.id==='string'&&typeof x.text==='string'&&typeof x.done==='boolean').slice(0,100)}catch{}}
 save(){try{this.storage?.setItem('skv9.planner',JSON.stringify(this.items))}catch{}}
 add(value){const text=String(value||'').trim().slice(0,100);if(!text||this.items.length>=100)return false;this.items.unshift({id:this.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),text,done:false});this.save();return true}
 toggle(id){const task=this.items.find(x=>x.id===id);if(task){task.done=!task.done;this.save();return true}return false}
 remove(id){this.items=this.items.filter(x=>x.id!==id);this.save()}
 clearDone(){this.items=this.items.filter(x=>!x.done);this.save()}
}
