// This entry is assembled together with this project's fixed modules.
(()=>{
 'use strict';
 const host='codex';
 const root=document.documentElement;
 const slot='__modelPassSession';
 const marker='[data-app-shell-frame]';
 if(window!==top || !document.body || !document.querySelector(marker))return 'unsupported';
 if(window[slot])window[slot].dispose();
 if(typeof window.__cdxSelfClean==='function')return 'conflict';
 const unmount=[];
 const ctx={config:{},modules:{customCss:true,customJs:true},onCleanup(fn){if(typeof fn==='function')unmount.push(fn)}};
 const oldAttrs=new Map([...root.attributes].map(a=>[a.name,a.value]));
 const style=document.createElement('style');
 style.id='modelpass-codex-style';
 style.textContent=/*CSS_TEXT*/'';
 const previous=new Set(document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'));
 let disposed=false;
 function dispose(){
   if(disposed)return;
   disposed=true;
   while(unmount.length){try{unmount.pop()()}catch{}}
   try{window.__cdxPrebootClean?.()}catch{}
   style.remove();
   for(const n of document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'))if(!previous.has(n))n.remove();
   for(const attr of [...root.attributes]){
     if(/^(data-cd-|data-mp-|data-ag-(?:theme-mode|window-hidden|os)$)/.test(attr.name)){
       if(oldAttrs.has(attr.name))root.setAttribute(attr.name,oldAttrs.get(attr.name));
       else root.removeAttribute(attr.name);
     }
   }
   for(const name of ['__cdSelOpt','__cdxPerfStats','__cdDots'])try{delete window[name]}catch{}
   delete window[slot];
 }
 try{
   root.setAttribute('data-mp-engine',host);
   document.head.append(style);
   // Statements from src/marks.js and src/panel.js
   /*HELPERS*/
   // Modules are ordered by the engine manifest. ctx is private to this window.
   /*ENGINE*/
   modelPassPanel(host,ctx);
   if(!style.sheet || !document.querySelector('#modelpass-tools'))throw Error('Mount failed');
   window[slot]={dispose,report(){
     return {host,version:'0.2.0',panel:!!document.getElementById('modelpass-tools'),css:!!style.sheet,active:!disposed,
     perf:!!window.__cdSelOpt,frames:window.__cdDots?.sheetCount??window.__cdDots?.sheets?.()??0,
     core:typeof window.__cdxSelfClean==='function'};
   }};
   return 'modelpass-ok';
 }catch(error){dispose();throw error}
})()
