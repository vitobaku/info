const D={"🚇 Bütün metro":["m:20 Yanvar","m:28 May","m:8 Noyabr","m:Avtovağzal","m:Azadlıq prospekti","m:Bakmil","m:Cəfər Cabbarlı","m:Dərnəgül","m:Elmlər Akademiyası","m:Əhmədli","m:Gənclik","m:Həzi Aslanov","m:Xalqlar Dostluğu","m:Xətai","m:Xocəsən","m:İçərişəhər","m:İnşaatçılar","m:Koroğlu","m:Qara Qarayev","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Neftçilər","m:Nəriman Nərimanov","m:Nəsimi","m:Nizami","m:Sahil","m:Ulduz"],
"Abşeron":["s:Xırdalan","Masazır","Saray","Digah","Mehdiabad","Güzdək"],
"Binəqədi":["m:8 Noyabr","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Avtovağzal","m:Xocəsən","m:Dərnəgül","m:Azadlıq prospekti","m:Nəsimi","m:20 Yanvar","Xocəsən","Biləcəri","Sulutəpə","Rəsulzadə","a:9-cu mikrorayon"],
"Xətai":["m:Əhmədli","m:Həzi Aslanov","m:Xalqlar Dostluğu","m:Neftçilər","m:Xətai","a:Ağ şəhər"],
"Xəzər":["Şüvəlan","Buzovna","Mərdəkan","Zirə","Qala","Dübəndi","Şağan"],
"Qaradağ":["Lökbatan","Puta","Sahil","Ələt","Səngəçal"],
"Nərimanov":["m:Nəriman Nərimanov","m:Ulduz","m:Bakmil","Təzəpir"],
"Nəsimi":["m:28 May","m:Cəfər Cabbarlı","m:Gənclik","m:Memar Əcəmi","m:Memar Əcəmi-2","m:Nəsimi","m:20 Yanvar","m:Koroğlu","a:Nəsimi bazarı"],
"Nizami":["m:Nizami","m:Neftçilər","m:Qara Qarayev","m:Gənclik","m:Koroğlu"],
"Pirallahı":["Pirallahı"],
"Sabunçu":["Sabunçu","Bakıxanov","Maştağa","Bilgəh","Nardaran","Zabrat","Ramana","Savalan","Kürdəxanı","Pirşağı"],
"Səbail":["m:İçərişəhər","m:Sahil","Bayıl","Badamdar"],
"Suraxanı":["Günəşli","Razin","Qaraçuxur","Suraxanı","Hövsan"],
"Yasamal":["m:İnşaatçılar","m:Elmlər Akademiyası","a:Yeni Yasamal"]};
const CORE=["Xırdalan","Masazır","Neftçilər","Həzi Aslanov","Günəşli","Razin","Əhmədli","Qaraçuxur"];
const T={q:["qəsəbəsi","qəsəbəsindən","qəsəbəsinə"],m:["metro stansiyası","metro stansiyasından","metro stansiyasına"],s:["şəhəri","şəhərindən","şəhərinə"],a:["ərazisi","ərazisindən","ərazisinə"]};
const I={m:"🚇",s:"🏙️",q:"🏘️",a:"📍"};
const MN=["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
const WN=["bazar","bazar ertəsi","çərşənbə axşamı","çərşənbə","cümə axşamı","cümə","şənbə"];
const WS=["Baz","B.e","Ç.a","Çər","C.a","Cümə","Şən"];
const $=i=>document.getElementById(i);
const P=x=>{const m=x.match(/^([mas]):(.*)/);return m?{n:m[2],t:m[1]}:{n:x,t:"q"}};
let sv={p:false,d:false},dir="g2b",bkR="Suraxanı",bk=P("Günəşli"),gy=null,cnt=1,pc=1,opened=false,pick=null;
const today=new Date();today.setHours(0,0,0,0);
let vm=new Date(today.getFullYear(),today.getMonth(),1);
const same=(a,b)=>!!b&&a.getTime()===b.getTime();
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2200)}
function chip(box,label,on,fn){const b=document.createElement("button");b.className="chip";b.textContent=label;b.setAttribute("aria-pressed",on);b.onclick=()=>{[...box.children].forEach(c=>c.setAttribute("aria-pressed",c===b));fn()};box.appendChild(b)}
const rb=$("rayons"),pb=$("points");
function drawR(){rb.innerHTML="";Object.keys(D).forEach(r=>chip(rb,r,r===bkR,()=>{bkR=r;bk=null;drawB();upd()}))}
function drawB(){pb.innerHTML="";D[bkR].forEach(x=>{const p=P(x);chip(pb,I[p.t]+" "+p.n+(CORE.includes(p.n)?" ★":""),!!bk&&bk.n===p.n&&bk.t===p.t,()=>{bk=p;upd()})})}
function cal(){
 const w=$("week");w.innerHTML="";
 const mon=new Date(today);mon.setDate(today.getDate()-((today.getDay()+6)%7));
 for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const b=document.createElement("button");b.className="wd";b.innerHTML="<small>"+WS[d.getDay()]+"</small><b>"+d.getDate()+"</b>";b.disabled=d<today;b.setAttribute("aria-pressed",same(d,pick));b.onclick=()=>{pick=d;vm=new Date(d.getFullYear(),d.getMonth(),1);cal();upd()};w.appendChild(b)}
 const mt=MN[vm.getMonth()];$("mt").textContent=mt.charAt(0).toUpperCase()+mt.slice(1)+" "+vm.getFullYear();
 const g=$("mg");g.innerHTML="";["B.e","Ç.a","Çər","C.a","Cümə","Şən","Baz"].forEach(s=>{const i=document.createElement("i");i.textContent=s;g.appendChild(i)});
 const off=(new Date(vm.getFullYear(),vm.getMonth(),1).getDay()+6)%7;
 for(let i=0;i<off;i++)g.appendChild(document.createElement("span"));
 const n=new Date(vm.getFullYear(),vm.getMonth()+1,0).getDate();
 for(let k=1;k<=n;k++){const d=new Date(vm.getFullYear(),vm.getMonth(),k);const b=document.createElement("button");b.className="dy"+(same(d,today)?" td":"");b.textContent=k;b.disabled=d<today;b.setAttribute("aria-pressed",same(d,pick));b.onclick=()=>{pick=d;cal();upd()};g.appendChild(b)}
 $("pv").disabled=vm<=new Date(today.getFullYear(),today.getMonth(),1);
 $("nx").disabled=vm>=new Date(today.getFullYear(),today.getMonth()+3,1);
}
$("pv").onclick=()=>{vm=new Date(vm.getFullYear(),vm.getMonth()-1,1);cal()};
$("nx").onclick=()=>{vm=new Date(vm.getFullYear(),vm.getMonth()+1,1);cal()};
[...$("seg").children].forEach(b=>b.onclick=()=>{dir=b.dataset.d;upd()});
document.querySelectorAll("#svc button").forEach(b=>b.onclick=()=>{
 const k=b.dataset.s,was=opened;
 if(!opened){sv={p:k==="p",d:k==="d"};opened=true;$("fold").classList.add("open")}
 else{const nv={...sv,[k]:!sv[k]};if(!nv.p&&!nv.d){toast("Zəhmət olmasa bir xidməti seçin");return}sv=nv}
 upd();
 if(sv[k]){const el=k==="p"?$("st1"):$("dstep");setTimeout(()=>el.scrollIntoView({behavior:"smooth",block:"start"}),was?40:700)}
});
$("hwa").onclick=()=>{$("svc").classList.add("hl");setTimeout(()=>$("svc").classList.remove("hl"),2200)};
$("bsf").onclick=e=>{
 e.preventDefault();
 const was=opened;
 if(!opened){sv={p:true,d:false};opened=true;$("fold").classList.add("open");upd()}
 setTimeout(()=>$("st1").scrollIntoView({behavior:"smooth",block:"start"}),was?40:700);
};
$("gi").oninput=e=>{const v=e.target.value.trim();gy=v?{n:v}:null;upd()};
$("it").oninput=()=>upd();
function upd(){
 const b2g=dir==="b2g",dl=sv.p&&sv.d?"with":sv.d?"only":"no";
 [...$("seg").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===dir));
 document.querySelectorAll("#svc button").forEach(b=>b.setAttribute("aria-pressed",sv[b.dataset.s]));
 $("n").textContent=cnt;$("kn").textContent=pc;$("pn").textContent=pc;
 $("prow").style.display=sv.p?"":"none";$("krow").style.display=sv.d?"":"none";$("dstep").hidden=!sv.d;
 const bn=bk?bk.n:"Bakı ünvanı",gn=gy?gy.n:"Göyçay ünvanı";
 $("from").textContent=b2g?bn:gn;$("to").textContent=b2g?gn:bn;
 $("tm").textContent=b2g?"13:00 (günorta)":"07:00 (səhər)";
 const ds=pick?pick.getDate()+" "+MN[pick.getMonth()]+" "+WN[pick.getDay()]:null;
 $("note").textContent=(ds||"Tarixi seçin")+" · "+(dl==="only"?pc+" bağlama":cnt+" sərnişin"+(dl==="with"?" + "+pc+" bağlama":""));
 const done=(gy?1:0)+(bk?1:0)+(pick?1:0);
 $("pbar").style.width=done/3*100+"%";$("ptxt").textContent="Hazırlıq: "+done+"/3 (Göyçay ünvanı, Bakı ünvanı, tarix)";
 const s=$("send");
 if(done===3){
  const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
  const bS={m:" m/st",s:" şəhəri",q:" qəsəbəsi",a:" ərazisi"}[bk.t];
  const bB=(bkR==="Abşeron"?"Abşeron rayonu, ":"Bakı şəhəri, ")+bk.n+bS;
  const gG="Göyçay şəhəri, "+gy.n;
  const it=$("it").value.trim(),itx=it?" ("+it+")":"";
  const dt=pick.getDate()+" "+cap(MN[pick.getMonth()])+", "+WS[pick.getDay()];
  const head=b2g?"Bakı ➔ Göyçay":"Göyçay ➔ Bakı";
  const pu="• Götürülmə ünvanı: "+(b2g?bB:gG),dr="• Çatdırılma ünvanı: "+(b2g?gG:bB);
  let msg;
  if(dl==="only")msg="📦 "+head+" (Bağlama sifarişi)\n• Gün: "+dt+"\n"+pu+"\n"+dr+"\n• Bağlama sayı: "+pc+itx+"\nZəhmət olmasa, çatdırılma şərtləri barədə məlumat verərdiniz.";
  else msg="🚐 "+head+" (Sifariş)\n• Gün: "+dt+"\n"+pu+"\n"+dr+"\n• Sərnişin sayı: "+cnt+(dl==="with"?"\n• Bağlama sayı: "+pc+itx:"")+"\nZəhmət olmasa, yer varsa gedişi təsdiqləyərdiniz.";
  $("prev").textContent=msg;s.href="https://wa.me/994556505060?text="+encodeURIComponent(msg);s.classList.add("ready");
 }else{$("prev").textContent="Zəhmət olmasa, Göyçay ünvanını yazın, Bakı ünvanını və tarixi seçin.";s.href="#";s.classList.remove("ready")}
}
$("send").onclick=e=>{if(!(bk&&gy&&pick)){e.preventDefault();toast("Zəhmət olmasa, ünvanları və tarixi tamamlayın")}};
$("m").onclick=()=>{if(cnt>1){cnt--;upd()}};
$("p").onclick=()=>{if(cnt<8){cnt++;upd()}else toast("Bir müraciətdə ən çox 8 sərnişin")};
$("km").onclick=()=>{if(pc>1){pc--;upd()}};
$("kp").onclick=()=>{if(pc<20){pc++;upd()}else toast("Bir müraciətdə ən çox 20 bağlama")};
document.querySelectorAll(".card").forEach(c=>c.onclick=()=>c.setAttribute("aria-expanded",c.getAttribute("aria-expanded")!=="true"));
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText("055 650 50 60");toast("Nömrə kopyalandı")}catch(e){toast("055 650 50 60")}};
function setT(t){document.documentElement.dataset.theme=t;const b=$("theme");b.textContent=t==="dark"?"☀️":"🌙";b.setAttribute("aria-label",t==="dark"?"Gündüz rejimi":"Gecə rejimi");try{localStorage.setItem("t",t)}catch(e){}}
let t0=null;try{t0=localStorage.getItem("t")}catch(e){}
setT(t0||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
$("theme").onclick=()=>setT(document.documentElement.dataset.theme==="dark"?"light":"dark");
function nx(){
 const n=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Baku"}));
 const cur=n.getHours()*3600+n.getMinutes()*60+n.getSeconds();
 const sch=[[25200,"Göyçaydan Bakıya","07:00"],[46800,"Bakıdan Göyçaya","13:00"]];
 let t=sch.find(x=>x[0]>cur),add=0;if(!t){t=sch[0];add=86400}
 const left=t[0]+add-cur,h=Math.floor(left/3600),mi=Math.floor(left%3600/60);
 $("next").innerHTML='<span class="dot"></span><span>Növbəti reys: <b>'+t[1]+', '+(add?"sabah ":"")+t[2]+'</b> · '+(h?h+" saat ":"")+mi+" dəq qalıb</span>";
}
nx();setInterval(nx,30000);
const rv=document.querySelectorAll(".sch,.steps li,details,.note");
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});rv.forEach(e=>{e.classList.add("rv");io.observe(e)})}
drawR();drawB();cal();upd();