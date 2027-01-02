// 忘憂林：左上角「回總覽」，以及點體重紀錄才出現的修改／刪除視窗
(()=>{
// 看單隻寵物時，左上角先回總覽；在總覽才是回島嶼
const btn=document.querySelector(".isle button"),txt=btn.lastChild,go=btn.onclick,inPet=()=>!$("p").hidden&&!!cur;
window.petBack=()=>{if(!inPet())return false;cur=null;render();scrollTo(0,0);return true};
btn.onclick=()=>{if(!petBack())go()};
const name=()=>{btn.parentNode.classList.toggle("up",inPet());const t=inPet()?"回總覽":"島嶼";if(txt.data!==t){txt.data=t;btn.setAttribute("aria-label",inPet()?"回總覽":"回到島嶼")}};
new MutationObserver(name).observe($("p"),{attributes:true,attributeFilter:["hidden"]});
const base=render;render=function(){base();name()};name();

document.head.append(el("style",`.isle{grid-template-columns:minmax(88px,auto) minmax(0,1fr) 88px}
#pi{overflow:hidden}#pi>span{display:flex;flex-wrap:wrap;margin-left:-.65em}#pi>span>span{padding:0 .6em;position:relative}#pi>span>span::before{content:"";position:absolute;left:0;top:.35em;bottom:.35em;border-left:1.5px solid currentColor;opacity:.6}
#wl .it{display:grid;grid-template-columns:auto minmax(0,1fr) 5.1em 3.9em;gap:6px;font-variant-numeric:tabular-nums;min-height:46px;align-items:center;border-radius:0}
#wl .it span+span{text-align:right;white-space:nowrap}
@media(max-width:374px){#wl .it{font-size:15px}}
@supports(grid-template-columns:subgrid){#wl{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;column-gap:6px}#wl .it{grid-column:1/-1;grid-template-columns:subgrid;column-gap:normal}}
.isle.up{grid-template-columns:auto minmax(0,1fr) 0}
#we{width:min(420px,calc(100vw - 32px));border:0;border-top:5px solid var(--gold);border-radius:14px;padding:18px;background:var(--card);color:var(--ink)}#we::backdrop{background:#0b1f3f99}
#we h2{margin:0 0 10px;font-size:20px;color:var(--red)}#we label{display:block;margin:0 0 10px}#we input{display:block;width:100%;min-height:48px}
#we p{margin:0 0 10px;color:var(--red)}#we p:empty{display:none}#we .row button{min-height:48px;border-radius:10px}
#we .del{display:block;margin:6px auto 0;min-height:44px;border:0;background:none;color:var(--mut);text-decoration:underline;text-underline-offset:4px}#we .del.sure{color:var(--red);font-weight:700}`));

// #pi：每件事自成一塊，放不下就整塊換行；每列第一塊的直線會被裁掉

// 程式內建的舊紀錄刪不掉，改存一筆 w:0 蓋過去，recs() 會略過
window.weighEdit=(p,e)=>{
 const key=d=>"w-"+p.n+"-"+d,gone=d=>save(key(d),p.r.some(r=>r[0]===d)?{k:"w",pet:p.n,d,w:0}:null);
 const g=el("dialog",""),f=el("form",""),w=el("input",""),d=el("input",""),err=el("p",""),lw=el("label","體重 g"),ld=el("label","日期");g.id="we";g.setAttribute("aria-label","修改體重紀錄");err.setAttribute("role","alert");f.noValidate=true;
 w.type="number";w.step="0.1";w.inputMode="decimal";w.value=e.w;d.type="date";d.value=e.d;lw.append(w);ld.append(d);
 const no=el("button","取消"),ok=el("button","儲存","go"),del=el("button","刪除這筆","del"),row=el("div","","row");no.type=del.type="button";row.append(no,ok);
 no.onclick=()=>g.close();g.onclose=()=>g.remove();g.onclick=x=>{if(x.target===g){const r=g.getBoundingClientRect();if(x.clientY<r.top||x.clientY>r.bottom||x.clientX<r.left||x.clientX>r.right)g.close()}};
 const bad=t=>{err.textContent=t};
 f.onsubmit=async x=>{x.preventDefault();const n=+w.value,day=d.value;
  if(!(n>0))return bad("請填體重");if(!day)return bad("請選日期");
  if(day!==e.d&&recs(p).some(r=>r.d===day))return bad("那一天已經有紀錄了");
  if(n===e.w&&day===e.d)return g.close();
  if(!await save(key(day),{k:"w",pet:p.n,d:day,w:n})||day!==e.d&&!await gone(e.d))return bad("儲存失敗，請再試一次");g.close()};
 del.onclick=async()=>{if(!del.classList.contains("sure")){del.classList.add("sure");del.textContent="再點一次，確定刪除";return}
  if(await gone(e.d))g.close();else bad("刪除失敗，請再試一次")};
 f.append(el("h2",p.n),lw,ld,err,row,del);g.append(f);document.body.append(g);g.showModal()};
})();
