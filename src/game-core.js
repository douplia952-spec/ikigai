/* Pure game rules. No network, storage or UI dependencies. */
const GameCore=(()=>{
  const awards=Object.freeze([
    Object.freeze({id:"none",label:"Без XP",xp:0}),
    Object.freeze({id:"micro",label:"Микроквест",xp:5}),
    Object.freeze({id:"regular",label:"Обычный квест",xp:15}),
    Object.freeze({id:"advanced",label:"Продвинутый квест",xp:30}),
    Object.freeze({id:"complex",label:"Сложный квест",xp:50}),
    Object.freeze({id:"weekly",label:"Недельная миссия",xp:100}),
    Object.freeze({id:"boss",label:"Босс",xp:250}),
    Object.freeze({id:"chapter",label:"Сюжетная глава",xp:500})
  ]);
  const award=id=>awards.find(a=>a.id===id)||awards[0];
  const validId=s=>typeof s==="string"&&/^[a-zA-Z0-9_-]{1,60}$/.test(s);
  function date(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+"T12:00:00Z"))&&new Date(s+"T12:00:00Z").toISOString().slice(0,10)===s}
  function fresh(){return {events:[]}}
  function validate(p){if(!p||!Array.isArray(p.events)||p.events.length>10000)throw Error("Некорректный журнал опыта");
    const seen=new Set(),events=[];
    for(const e of p.events){if(!e||!validId(e.taskId)||seen.has(e.taskId)||!date(e.day)||award(e.type).xp<=0||e.xp!==award(e.type).xp||typeof e.title!=="string"||!e.title.trim()||e.title.length>200||e.source!=="self-confirmed")throw Error("Некорректная запись опыта");
      seen.add(e.taskId);events.push({taskId:e.taskId,type:e.type,xp:e.xp,day:e.day,title:e.title,source:e.source})}
    return {events};
  }
  function credit(g,t,day){if(!t||!validId(t.id)||t.status!=="done"||!date(day)||!date(t.completed)||t.completed>day||award(t.award).xp===0||g.events.some(e=>e.taskId===t.id)||typeof t.title!=="string"||!t.title.trim()||t.title.length>200||g.events.length>=10000)return null;
    return {events:[...g.events,{taskId:t.id,type:t.award,xp:award(t.award).xp,day:t.completed,title:t.title,source:"self-confirmed"}]};
  }
  function merge(a,b){const map=new Map(a.events.map(e=>[e.taskId,e]));for(const e of b.events){const prior=map.get(e.taskId);if(prior&&["type","xp","day","source"].some(k=>prior[k]!==e[k]))throw Error("Конфликт записей опыта: "+e.taskId);if(!prior)map.set(e.taskId,e)}return validate({events:[...map.values()]})}
  const total=g=>g.events.reduce((s,e)=>s+e.xp,0);
  const level=g=>1+Math.floor(total(g)/100);
  function week(day){if(!date(day))throw Error("Некорректная дата");const d=new Date(day+"T12:00:00Z");d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);const start=d.toISOString().slice(0,10);d.setUTCDate(d.getUTCDate()+6);return {start,end:d.toISOString().slice(0,10)}}
  return Object.freeze({awards,award,fresh,validate,credit,merge,total,level,week,date});
})();
