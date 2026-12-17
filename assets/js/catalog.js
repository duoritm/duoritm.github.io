/* Merge shared position metadata and separate language dictionaries. */
(()=>{'use strict';
const dictionaries=['DR_POSITION_TEXT_AZ','DR_POSITION_TEXT_EN','DR_POSITION_TEXT_RU'].map(k=>globalThis[k]);
globalThis.DR_POSES=(globalThis.DR_POSITION_META||[]).map(p=>{
 const texts=dictionaries.map(d=>d?.[p.id]);
 if(texts.some(t=>!t))throw new Error('Missing localized position: '+p.id);
 return {id:p.id,legacyId:texts[0].legacyId||texts[0].name,c:p.category,group:p.group,type:p.type,variant:p.variant,image:p.image,names:texts.map(t=>t.name),desc:texts.map(t=>t.description)};
});
})();
