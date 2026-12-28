(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const go=[{id:"gwanghwamun",name:"광화문",region:"서울 종로",lat:37.5759,lon:126.9768,radius:300,blurb:"궁궐과 대로가 맞닿은 서울의 중심"},{id:"myeongdong",name:"명동",region:"서울 중구",lat:37.5636,lon:126.985,radius:300,blurb:"상점과 골목이 빽빽한 번화가"},{id:"gangnam",name:"강남역",region:"서울 강남",lat:37.4979,lon:127.0276,radius:320,blurb:"높은 빌딩과 넓은 교차로"},{id:"hongdae",name:"홍대입구",region:"서울 마포",lat:37.5572,lon:126.9245,radius:300,blurb:"젊은 가게와 공연장이 모인 거리"},{id:"haeundae",name:"해운대 해변",region:"부산 해운대",lat:35.1587,lon:129.1604,radius:350,blurb:"바다와 고층 아파트가 마주한 해변"},{id:"jeonju",name:"전주 한옥마을",region:"전북 전주",lat:35.8159,lon:127.153,radius:300,blurb:"낮은 기와지붕이 이어지는 골목"},{id:"gamcheon",name:"감천문화마을",region:"부산 사하",lat:35.0975,lon:129.0105,radius:280,blurb:"계단과 언덕을 따라 붙은 집들"}],cd=["https://overpass-api.de/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],ud="https://nominatim.openstreetmap.org/search",ql=300,fd=110540,hd=111320;function dd(i,e){const t=Math.cos(i*Math.PI/180),n=hd*t,r=fd;return{lat0:i,lon0:e,toXY(s,o){return[(o-e)*n,(s-i)*r]},toLatLon(s,o){return[i+o/r,e+s/n]}}}function Nr(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[r][0],a=t[r][1],c=t[s][0],l=t[s][1];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function pd(i){const e=i?.buildings||[],t=[];for(const l of e){const u=l?.outline;if(!u||u.length<3)continue;let f=1/0,h=-1/0,d=1/0,g=-1/0,v=!0;for(const m of u){const p=m?.[0],y=m?.[1];if(!Number.isFinite(p)||!Number.isFinite(y)){v=!1;break}p<f&&(f=p),p>h&&(h=p),y<d&&(d=y),y>g&&(g=y)}v&&t.push({minE:f,maxE:h,minN:d,maxN:g,outline:u})}const n=(l,u)=>{for(const f of t)if(!(l<f.minE||l>f.maxE||u<f.minN||u>f.maxN)&&Nr(l,u,f.outline))return!0;return!1},r=(l,u,f=3.2)=>{if(n(l,u))return!1;for(let h=0;h<8;h++){const d=h*Math.PI/4;if(n(l+Math.cos(d)*f,u+Math.sin(d)*f))return!1}return!0},s=(l,u,f)=>{const h=-Math.sin(f),d=Math.cos(f);for(const g of[4,8,14,24])if(n(l+h*g,u+d*g))return!1;return!0},o=[];for(const l of e){const u=l?.outline;if(!u||!u.length)continue;let f=0,h=0;for(const[d,g]of u)f+=d,h+=g;f/=u.length,h/=u.length,Number.isFinite(f)&&Number.isFinite(h)&&o.push({cx:f,cy:h,height:Number(l.height)||8})}const a=new Set(["footway","steps","path","cycleway"]);let c=null;for(const l of i?.roads||[]){if(!l?.points||l.points.length<2||a.has(l.type))continue;const u=l.type||"",f=u==="motorway"||u==="trunk"?45:u==="primary"?12:0;for(let h=0;h<l.points.length;h++){const[d,g]=l.points[h];if(!Number.isFinite(d)||!Number.isFinite(g))continue;const v=Math.hypot(d,g);if(v>230||!r(d,g))continue;const m=l.points[Math.max(0,h-1)],p=l.points[Math.min(l.points.length-1,h+1)],y=p[0]-m[0],x=p[1]-m[1],_=Math.hypot(y,x);if(!(_>.5))continue;const A=Math.atan2(-y/_,x/_),b=s(d,g,A),T=s(d,g,A+Math.PI);if(!b&&!T)continue;const R=b?A:A+Math.PI;let S=0,M=0;const D=-Math.sin(R),L=Math.cos(R);for(const O of o){const k=O.cx-d,ee=O.cy-g,J=Math.hypot(k,ee);if(J<7||J>85)continue;const pe=(k*D+ee*L)/Math.max(J,.001)>.2?1.15:1;S+=pe,M+=Math.min(O.height,34)*pe}const F=u==="residential"||u==="pedestrian"||u==="tertiary"?18:0,z=S*13+M*.4-v*.14-f+F;(!c||z>c.score)&&(c={score:z,e:d,n:g,yaw:R})}}return c?{x:c.e,z:-c.n,yaw:c.yaw}:{x:0,z:0,yaw:0}}const md="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",gd=400,vd=3.2,_d=100,xd={apartments:"apartments",apartment:"apartments",residential:"house",house:"house",detached:"house",semidetached_house:"house",terrace:"house",bungalow:"house",hut:"house",cabin:"house",commercial:"commercial",retail:"retail",shop:"retail",kiosk:"retail",office:"office",hotel:"hotel",motel:"hotel",hostel:"hotel",guest_house:"hotel",school:"school",university:"school",college:"school",kindergarten:"school",hospital:"hospital",clinic:"hospital",church:"church",chapel:"church",cathedral:"church",mosque:"church",temple:"church",buddhist_temple:"church",place_of_worship:"church",religious:"church",industrial:"industrial",warehouse:"industrial",factory:"industrial",manufacture:"industrial",roof:"roof",garage:"industrial",garages:"industrial"},fu={apartments:28,house:6,commercial:12,retail:9,office:18,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4,unknown:9},yd={motorway:16,trunk:14,primary:12,secondary:10,tertiary:9,residential:7,living_street:5,service:5,pedestrian:5,footway:2.5,path:2,steps:2,cycleway:2.5},Md=6,Sd=new Set(["park","garden","pitch"]),bd=new Set(["grass","forest","meadow","recreation_ground"]),Ed=new Set(["riverbank","dock"]),Td=new Set(["river","stream","canal","drain"]),wd={river:12,canal:8,stream:4,drain:2},Yl=["place","amenity","tourism","historic","shop","office","craft","leisure","healthcare"],Ad=new Set(["both","left","right","no","none","separate","yes"]);function Za(i,e,t){return Math.min(t,Math.max(e,i))}function ti(i,e=2){const t=10**e;return Math.round(i*t)/t}function Os(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^(\d+(?:\.\d+)?)/);if(!e)return null;const t=Number(e[1]);return Number.isFinite(t)?t:null}function Ir(i){return i==null?"":String(i).trim()}function $o(i={}){const e=Ir(i.name);if(e)return e;for(const t of["ko","en","ja","zh"]){const n=Ir(i[`name:${t}`]);if(n)return n}for(const t of Object.keys(i))if(t.startsWith("name:")){const n=Ir(i[t]);if(n)return n}return""}function Rd(i){const e=Os(i);if(e==null)return null;const t=Math.round(e);return!Number.isFinite(t)||t<1||t>8?null:t}function Cd(i={},e){const t=Os(i.width);return t!=null&&t>0&&t<=_d?ti(t):e!=null&&e>0?ti(e*vd):null}function Pd(i){const e=Ir(i).toLowerCase();return Ad.has(e)?e:null}function uh(i){const e=String(i??"").trim().toLowerCase();return!e||e==="yes"||e==="default"?"unknown":xd[e]||"unknown"}function Dd(i={},e="unknown"){const t=Os(i.height);if(t!=null&&t>0)return ti(Za(t,3,180));const n=Os(i["building:levels"]);if(n!=null&&n>0)return ti(Za(n*3.3,3,180));const r=uh(e),s=fu[r]??fu.unknown;return ti(Za(s,3,180))}function Ld(i={},e=1/0){let t=Os(i.min_height);if(t==null){const n=Os(i["building:min_level"]);n!=null&&n>0&&(t=n*3.3)}return t==null||t<0?0:ti(Math.min(t,Number.isFinite(e)?e:t))}function hu(i){const e=[];for(const t of i)!t||!Number.isFinite(t[0])||!Number.isFinite(t[1])||e.push([t[0],t[1]]);return e}function Id(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function Ja(i,e){const t=i.map(([o,a])=>e.toXY(o,a));if(t.length<3)return null;const n=t[0],r=t[t.length-1];Math.hypot(n[0]-r[0],n[1]-r[1])<1e-6&&t.pop();const s=[];for(const[o,a]of t){const c=ti(o),l=ti(a),u=s[s.length-1];u&&Math.abs(u[0]-c)<1e-6&&Math.abs(u[1]-l)<1e-6||s.push([c,l])}if(s.length>=2){const o=s[0],a=s[s.length-1];Math.abs(o[0]-a[0])<1e-6&&Math.abs(o[1]-a[1])<1e-6&&s.pop()}return s.length<3||Id(s)<1?null:s}function du(i,e){const t=[];for(const[n,r]of i){const[s,o]=e.toXY(n,r),a=ti(s),c=ti(o),l=t[t.length-1];l&&Math.abs(l[0]-a)<1e-6&&Math.abs(l[1]-c)<1e-6||t.push([a,c])}return t.length>=2?t:null}function Nd(i,e){if(Array.isArray(i.geometry)&&i.geometry.length)return hu(i.geometry.map(t=>[t&&t.lat,t&&t.lon]));if(Array.isArray(i.nodes)&&i.nodes.length){const t=[];for(const n of i.nodes){const r=e.get(n);r&&t.push([r.lat,r.lon])}return hu(t)}return[]}function pu(i){return i.type!=="node"}function Qa(i){for(const e of Yl){const t=i[e];if(t!=null&&String(t).trim())return String(t).trim().toLowerCase()}return null}function to(i){return i.id!=null?i.id:null}function Ud(i,e,t){const n=Array.isArray(i)?i:[],r=dd(e.lat,e.lon),s=new Map;for(const v of n)v&&v.type==="node"&&v.id!=null&&s.set(v.id,v);const o=[],a=[],c=[],l=[],u=[],f=[],h=[],d=new Set,g=(v,m,p,y)=>{if(h.length>=gd)return;const x=String(v??"").trim();if(!x)return;const _=x.toLowerCase();d.has(_)||(d.add(_),h.push({name:x,kind:m||"unknown",x:ti(p),y:ti(y)}))};for(const v of n){if(!v)continue;const m=v.tags||{};if(v.type==="node"){const A=Number(v.lat),b=Number(v.lon);if(!Number.isFinite(A)||!Number.isFinite(b))continue;const[T,R]=r.toXY(A,b);m.natural==="tree"&&f.push({x:ti(T),y:ti(R)});const S=$o(m),M=Qa(m);S&&M&&g(S,M,T,R);continue}if(v.type!=="way"&&v.type!=="relation")continue;const p=Nd(v,s);if(!p.length)continue;if(m.building){const A=Ja(p,r);if(A){const b=uh(m.building),T=Dd(m,b),R={id:to(v),outline:A,height:T,minHeight:Ld(m,T),kind:b},S=$o(m);S&&(R.name=S);const M=Ir(m["building:colour"]||m.colour).toLowerCase();M&&(R.color=M);const D=Ir(m["building:material"]).toLowerCase();D&&(R.material=D);const L=Ir(m["roof:shape"]).toLowerCase();if(L&&(R.roofShape=L),o.push(R),S){let F=0,z=0;for(const[k,ee]of A)F+=k,z+=ee;const O=Qa(m)||(b!=="unknown"?b:"building");g(S,O,F/A.length,z/A.length)}}}if(m.highway){const A=String(m.highway).trim().toLowerCase();if(A!=="proposed"&&A!=="construction"){const b=du(p,r);if(b){const T=Rd(m.lanes),R=Cd(m,T),S={id:to(v),name:$o(m),type:A,width:R??yd[A]??Md,points:b};T!=null&&(S.lanes=T);const M=Pd(m.sidewalk);M&&(S.sidewalk=M);const D=Ir(m.surface).toLowerCase();D&&(S.surface=D),a.push(S)}}}if(m.waterway&&Td.has(m.waterway)){const A=du(p,r);if(A){const b=String(m.waterway).trim().toLowerCase();c.push({id:to(v),points:A,width:wd[b]??4})}}if((m.leisure&&Sd.has(m.leisure)||m.landuse&&bd.has(m.landuse))&&pu(v)){const A=Ja(p,r);A&&l.push({id:to(v),outline:A})}if((m.natural==="water"||m.waterway&&Ed.has(m.waterway)||m.leisure==="swimming_pool")&&pu(v)){const A=Ja(p,r);A&&u.push({id:to(v),outline:A})}const _=$o(m);if(_){const A=Qa(m);if(A){let b=0,T=0,R=0;const S=p.slice();if(S.length>1){const M=S[0],D=S[S.length-1];Math.abs(M[0]-D[0])<1e-9&&Math.abs(M[1]-D[1])<1e-9&&S.pop()}for(const[M,D]of S){const[L,F]=r.toXY(M,D);b+=L,T+=F,R++}R&&g(_,A,b/R,T/R)}}}return{version:1,center:{lat:e.lat,lon:e.lon},radius:t,fetchedAt:new Date().toISOString(),source:"OpenStreetMap",buildings:o,roads:a,waterways:c,parks:l,water:u,trees:f,labels:h}}function Fd(i,e,t){return`(around:${Math.max(1,Math.round(t))},${Number(i).toFixed(6)},${Number(e).toFixed(6)})`}function Od(i,e,t){const n=Fd(i,e,t),r=Yl.map(a=>`  node["${a}"]${n};`).join(`
`),s=Yl.map(a=>`  way["${a}"]${n};`).join(`
`);return`[out:json][timeout:30];
(
${[`  way["building"]${n};`,`  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|living_street|service|pedestrian|footway|path|steps|cycleway|unclassified|road|track|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${n};`,`  way["waterway"~"^(river|stream|canal|drain)$"]${n};`,`  way["waterway"~"^(riverbank|dock)$"]${n};`,`  way["natural"="water"]${n};`,`  way["leisure"~"^(park|garden|pitch|swimming_pool)$"]${n};`,`  way["landuse"~"^(grass|forest|meadow|recreation_ground)$"]${n};`,`  node["natural"="tree"]${n};`,r,s].join(`
`)}
);
out geom;`}function Ur(i){if(i&&i.name==="AbortError")return i;const e=new Error("요청이 취소되었어요.");return e.name="AbortError",e}async function Bd(i,e,t,n,r){const s=new AbortController;let o=!1;const a=()=>s.abort();if(n){if(n.aborted)throw Ur(n.reason);n.addEventListener("abort",a,{once:!0})}const c=setTimeout(()=>{o=!0,s.abort()},r);try{const l=await i(e,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json","User-Agent":md},body:`data=${encodeURIComponent(t)}`,signal:s.signal});if(!l||!l.ok){const f=l?l.status:"network";let h="";try{l&&typeof l.text=="function"&&(h=(await l.text()).replace(/\s+/g," ").trim().slice(0,160))}catch{}const d=new Error(`HTTP ${f}${l?.statusText?` ${l.statusText}`:""}${h?` · ${h}`:""}`);throw d.status=f,d}return await l.text()}catch(l){throw n?.aborted?Ur(n.reason):o?new Error(`요청 시간이 초과됐어요 (${Math.round(r/1e3)}초)`):l}finally{clearTimeout(c),n&&n.removeEventListener("abort",a)}}function kd(i){try{return new URL(i).host}catch{return String(i)}}async function zd({lat:i,lon:e,radius:t,signal:n,fetchImpl:r,endpoints:s=cd,timeoutMs:o=3e4}){const a=r||globalThis.fetch;if(typeof a!="function")throw new Error("fetch를 사용할 수 없어요.");if(!Number.isFinite(Number(i))||!Number.isFinite(Number(e)))throw new Error("좌표가 올바르지 않아요.");if(n?.aborted)throw Ur(n.reason);const c=Od(i,e,t),l=[];for(const u of s){if(n?.aborted)throw Ur(n.reason);try{const f=await Bd(a,u,c,n,o);let h;try{h=JSON.parse(f)}catch{throw new Error("응답이 JSON 형식이 아니에요.")}if(!h||!Array.isArray(h.elements))throw new Error("응답에 elements 배열이 없어요.");if(h.elements.length===0&&h.remark&&/error|timeout/i.test(h.remark))throw new Error(`Overpass: ${h.remark}`);return h.elements}catch(f){if(n?.aborted)throw Ur(n?.reason);l.push(`${kd(u)}: ${f?.message||f}`)}}throw new Error(`Overpass 데이터를 가져오지 못했어요. (${l.join(" / ")})`)}async function Hd(i,{fetchImpl:e,baseUrl:t,signal:n}){const r=e||globalThis.fetch;if(typeof r!="function")throw new Error("fetch를 사용할 수 없어요.");if(n?.aborted)throw Ur(n.reason);const s=t||typeof document<"u"&&document.baseURI||typeof location<"u"&&location.href||"http://localhost/",o=new URL(`data/${encodeURIComponent(i)}.json`,s).href,a=await r(o,{method:"GET",headers:{Accept:"application/json"},signal:n});if(!a||!a.ok)throw new Error(`번들 데이터 HTTP ${a?a.status:"network"}`);const c=await a.json();if(!c||typeof c!="object"||!Array.isArray(c.buildings))throw new Error("번들 데이터 형식이 올바르지 않아요.");return{...c,live:!1}}async function Vd({lat:i,lon:e,radius:t=300,signal:n,file:r,fetchImpl:s,baseUrl:o}={}){if(r){if(n?.aborted)throw Ur(n.reason);try{return await Hd(r,{fetchImpl:s,baseUrl:o,signal:n})}catch(l){if(n?.aborted||l?.name==="AbortError")throw Ur(n?.reason)}}const a=await zd({lat:i,lon:e,radius:t,signal:n,fetchImpl:s}),c=Ud(a,{lat:i,lon:e},t);return c.live=!0,c}const Xc="180",Gd=0,mu=1,Wd=2,fh=1,hh=2,ir=3,Gi=0,jn=1,Cn=2,Mn=0,ur=1,jl=2,gu=3,vu=4,Xd=5,or=100,$d=101,qd=102,Yd=103,jd=104,Kd=200,Zd=201,Jd=202,Qd=203,Ro=204,Co=205,ep=206,tp=207,np=208,ip=209,rp=210,sp=211,op=212,ap=213,lp=214,Kl=0,Zl=1,Jl=2,Bs=3,Ql=4,ec=5,tc=6,nc=7,dh=0,cp=1,up=2,Fr=0,ph=1,mh=2,gh=3,Wa=4,vh=5,_h=6,xh=7,yh=300,ks=301,zs=302,Oa=303,ic=304,Xa=306,Po=1e3,Ni=1001,rc=1002,ln=1003,fp=1004,qo=1005,Pn=1006,el=1007,cr=1008,Yn=1009,Mh=1010,Sh=1011,Hs=1012,$c=1013,Or=1014,di=1015,gn=1016,qc=1017,Yc=1018,Do=1020,bh=35902,Eh=35899,Th=1021,wh=1022,Ui=1023,Lo=1026,Io=1027,jc=1028,Kc=1029,Ah=1030,Zc=1031,Jc=1033,Ca=33776,Pa=33777,Da=33778,La=33779,sc=35840,oc=35841,ac=35842,lc=35843,cc=36196,uc=37492,fc=37496,hc=37808,dc=37809,pc=37810,mc=37811,gc=37812,vc=37813,_c=37814,xc=37815,yc=37816,Mc=37817,Sc=37818,bc=37819,Ec=37820,Tc=37821,wc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Dc=36285,Lc=36286,hp=3200,dp=3201,Qc=0,pp=1,Dr="",ei="srgb",Br="srgb-linear",Ba="linear",rn="srgb",fs=7680,_u=519,mp=512,gp=513,vp=514,Rh=515,_p=516,xp=517,yp=518,Mp=519,xu=35044,yu="300 es",Vi=2e3,ka=2001;class qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mu=1234567;const bo=Math.PI/180,No=180/Math.PI;function ts(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function Sp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function bp(i,e,t){return i!==e?(t-i)/(e-i):0}function Eo(i,e,t){return(1-t)*i+t*e}function Ep(i,e,t,n){return Eo(i,e,1-Math.exp(-t*n))}function Tp(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ap(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cp(i,e){return i+Math.random()*(e-i)}function Pp(i){return i*(.5-Math.random())}function Dp(i){i!==void 0&&(Mu=i);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lp(i){return i*bo}function Ip(i){return i*No}function Np(i){return(i&i-1)===0&&i!==0}function Up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Op(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ds(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const za={DEG2RAD:bo,RAD2DEG:No,generateUUID:ts,clamp:Ot,euclideanModulo:eu,mapLinear:Sp,inverseLerp:bp,lerp:Eo,damp:Ep,pingpong:Tp,smoothstep:wp,smootherstep:Ap,randInt:Rp,randFloat:Cp,randFloatSpread:Pp,seededRandom:Dp,degToRad:Lp,radToDeg:Ip,isPowerOfTwo:Np,ceilPowerOfTwo:Up,floorPowerOfTwo:Fp,setQuaternionFromProperEuler:Op,normalize:$n,denormalize:Ds};class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ys{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==h||l!==d||u!==g){let m=1-a;const p=c*h+l*d+u*g+f*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,p*y);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const _=a*y;if(c=c*m+h*_,l=l*m+d*_,u=u*m+g*_,f=f*m+v*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-a*d,e[t+2]=l*g+u*d+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,t=0,n=0){Y.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tl=new Y,Su=new Ys;class Nt{constructor(e,t,n,r,s,o,a,c,l){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],x=r[4],_=r[7],A=r[2],b=r[5],T=r[8];return s[0]=o*v+a*y+c*A,s[3]=o*m+a*x+c*b,s[6]=o*p+a*_+c*T,s[1]=l*v+u*y+f*A,s[4]=l*m+u*x+f*b,s[7]=l*p+u*_+f*T,s[2]=h*v+d*y+g*A,s[5]=h*m+d*x+g*b,s[8]=h*p+d*_+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=t*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new Nt;function Ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){const i=Ha("canvas");return i.style.display="block",i}const bu={};function Uo(i){i in bu||(bu[i]=!0,console.warn(i))}function kp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Eu=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){const i={enabled:!0,workingColorSpace:Br,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rn&&(r.r=fr(r.r),r.g=fr(r.g),r.b=fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(r.r=Us(r.r),r.g=Us(r.g),r.b=Us(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dr?Ba:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Br]:{primaries:e,whitePoint:n,transfer:Ba,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),i}const jt=zp();function fr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class Hp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=Ha("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ha("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fr(t[n]/255)*255):t[n]=fr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vp=0;class tu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(il(r[o].image)):s.push(il(r[o]))}else s=il(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gp=0;const rl=new Y;class Gn extends qs{constructor(e=Gn.DEFAULT_IMAGE,t=Gn.DEFAULT_MAPPING,n=Ni,r=Ni,s=Pn,o=cr,a=Ui,c=Yn,l=Gn.DEFAULT_ANISOTROPY,u=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ts(),this.name="",this.source=new tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Po:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Po:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=yh;Gn.DEFAULT_ANISOTROPY=1;class vn{constructor(e=0,t=0,n=0,r=1){vn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,A=(p+1)/2,b=(u+h)/4,T=(f+v)/4,R=(g+m)/4;return x>_&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=b/n,s=T/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=R/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=T/s,r=R/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this.w=Ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this.w=Ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wp extends qs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vn(0,0,e,t),this.scissorTest=!1,this.viewport=new vn(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Gn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new tu(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends Wp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ph extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xp extends Gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(no),jo.subVectors(this.max,no),ds.subVectors(e.a,no),ps.subVectors(e.b,no),ms.subVectors(e.c,no),_r.subVectors(ps,ds),xr.subVectors(ms,ps),Gr.subVectors(ds,ms);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Gr.z,Gr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Gr.z,0,-Gr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Gr.y,Gr.x,0];return!sl(t,ds,ps,ms,jo)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,ds,ps,ms,jo))?!1:(Ko.crossVectors(_r,xr),t=[Ko.x,Ko.y,Ko.z],sl(t,ds,ps,ms,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ri=new Y,Yo=new ns,ds=new Y,ps=new Y,ms=new Y,_r=new Y,xr=new Y,Gr=new Y,no=new Y,jo=new Y,Ko=new Y,Wr=new Y;function sl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Wr.fromArray(i,s);const a=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),c=e.dot(Wr),l=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const $p=new ns,io=new Y,ol=new Y;class Ho{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);const t=io.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(io,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ol)),this.expandByPoint(io.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ji=new Y,al=new Y,Zo=new Y,yr=new Y,ll=new Y,Jo=new Y,cl=new Y;class qp{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){al.copy(e).add(t).multiplyScalar(.5),Zo.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(al);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Zo),a=yr.dot(this.direction),c=-yr.dot(Zo),l=yr.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(al).addScaledVector(Zo,h),d}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),r=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,r,s){ll.subVectors(t,e),Jo.subVectors(n,e),cl.crossVectors(ll,Jo);let o=this.direction.dot(cl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yr.subVectors(this.origin,e);const c=a*this.direction.dot(Jo.crossVectors(yr,Jo));if(c<0)return null;const l=a*this.direction.dot(ll.cross(yr));if(l<0||c+l>o)return null;const u=-a*yr.dot(cl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,jp)}lookAt(e,t,n){const r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Mr.crossVectors(n,ci),Mr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Mr.crossVectors(n,ci)),Mr.normalize(),Qo.crossVectors(ci,Mr),r[0]=Mr.x,r[4]=Qo.x,r[8]=ci.x,r[1]=Mr.y,r[5]=Qo.y,r[9]=ci.y,r[2]=Mr.z,r[6]=Qo.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],A=n[15],b=r[0],T=r[4],R=r[8],S=r[12],M=r[1],D=r[5],L=r[9],F=r[13],z=r[2],O=r[6],k=r[10],ee=r[14],J=r[3],ge=r[7],pe=r[11],He=r[15];return s[0]=o*b+a*M+c*z+l*J,s[4]=o*T+a*D+c*O+l*ge,s[8]=o*R+a*L+c*k+l*pe,s[12]=o*S+a*F+c*ee+l*He,s[1]=u*b+f*M+h*z+d*J,s[5]=u*T+f*D+h*O+d*ge,s[9]=u*R+f*L+h*k+d*pe,s[13]=u*S+f*F+h*ee+d*He,s[2]=g*b+v*M+m*z+p*J,s[6]=g*T+v*D+m*O+p*ge,s[10]=g*R+v*L+m*k+p*pe,s[14]=g*S+v*F+m*ee+p*He,s[3]=y*b+x*M+_*z+A*J,s[7]=y*T+x*D+_*O+A*ge,s[11]=y*R+x*L+_*k+A*pe,s[15]=y*S+x*F+_*ee+A*He,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*d-n*c*d)+v*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+m*(+t*l*f-t*a*d-s*o*f+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*f+t*a*h+r*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=f*m*l-v*h*l+v*c*d-a*m*d-f*c*p+a*h*p,x=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,_=u*v*l-g*f*l+g*a*d-o*v*d-u*a*p+o*f*p,A=g*f*c-u*v*c-g*a*h+o*v*h+u*a*m-o*f*m,b=t*y+n*x+r*_+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=y*T,e[1]=(v*h*s-f*m*s-v*r*d+n*m*d+f*r*p-n*h*p)*T,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*T,e[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*d-n*c*d)*T,e[4]=x*T,e[5]=(u*m*s-g*h*s+g*r*d-t*m*d-u*r*p+t*h*p)*T,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*T,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*d+t*c*d)*T,e[8]=_*T,e[9]=(g*f*s-u*v*s-g*n*d+t*v*d+u*n*p-t*f*p)*T,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*f*s-u*n*l+t*f*l+o*n*d-t*a*d)*T,e[12]=A*T,e[13]=(u*v*r-g*f*r+g*n*h-t*v*h-u*n*m+t*f*m)*T,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*T,e[15]=(o*f*r-u*a*r+u*n*c-t*f*c-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,v=o*u,m=o*f,p=a*f,y=c*l,x=c*u,_=c*f,A=n.x,b=n.y,T=n.z;return r[0]=(1-(v+p))*A,r[1]=(d+_)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(d-_)*b,r[5]=(1-(h+p))*b,r[6]=(m+y)*b,r[7]=0,r[8]=(g+x)*T,r[9]=(m-y)*T,r[10]=(1-(h+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=gs.set(r[0],r[1],r[2]).length();const o=gs.set(r[4],r[5],r[6]).length(),a=gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ci.copy(this);const l=1/s,u=1/o,f=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,t.setFromRotationMatrix(Ci),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Vi,c=!1){const l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Vi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ka)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Vi,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Vi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ka)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new Y,Ci=new At,Yp=new Y(0,0,0),jp=new Y(1,1,1),Mr=new Y,Qo=new Y,ci=new Y,wu=new At,Au=new Ys;class Wi{constructor(e=0,t=0,n=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kp=0;const Ru=new Y,vs=new Ys,Qi=new At,ea=new Y,ro=new Y,Zp=new Y,Jp=new Ys,Cu=new Y(1,0,0),Pu=new Y(0,1,0),Du=new Y(0,0,1),Lu={type:"added"},Qp={type:"removed"},_s={type:"childadded",child:null},ul={type:"childremoved",child:null};class Ln extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new Y,t=new Wi,n=new Ys,r=new Y(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Nt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(ro,ea,this.up):Qi.lookAt(ea,ro,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(Qi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),_s.child=e,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qp),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ln.DEFAULT_UP=new Y(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new Y,er=new Y,fl=new Y,tr=new Y,xs=new Y,ys=new Y,Iu=new Y,hl=new Y,dl=new Y,pl=new Y,ml=new vn,gl=new vn,vl=new vn;class Li{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pi.subVectors(e,t),r.cross(Pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pi.subVectors(r,t),er.subVectors(n,t),fl.subVectors(e,t);const o=Pi.dot(Pi),a=Pi.dot(er),c=Pi.dot(fl),l=er.dot(er),u=er.dot(fl),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,tr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,tr.x),c.addScaledVector(o,tr.y),c.addScaledVector(a,tr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ml,s.x),o.addScaledVector(gl,s.y),o.addScaledVector(vl,s.z),o}static isFrontFacing(e,t,n,r){return Pi.subVectors(n,t),er.subVectors(e,t),Pi.cross(er).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),er.subVectors(this.a,this.b),Pi.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Li.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;xs.subVectors(r,n),ys.subVectors(s,n),hl.subVectors(e,n);const c=xs.dot(hl),l=ys.dot(hl);if(c<=0&&l<=0)return t.copy(n);dl.subVectors(e,r);const u=xs.dot(dl),f=ys.dot(dl);if(u>=0&&f<=u)return t.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(xs,o);pl.subVectors(e,s);const d=xs.dot(pl),g=ys.dot(pl);if(g>=0&&d<=g)return t.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ys,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Iu.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Iu,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},ta={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=jt.workingColorSpace){if(e=eu(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_l(o,s,e+1/3),this.g=_l(o,s,e),this.b=_l(o,s,e-1/3)}return jt.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const n=Lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return jt.workingToColorSpace(Vn.copy(this),e),Math.round(Ot(Vn.r*255,0,255))*65536+Math.round(Ot(Vn.g*255,0,255))*256+Math.round(Ot(Vn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(Vn.copy(this),t);const n=Vn.r,r=Vn.g,s=Vn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=ei){jt.workingToColorSpace(Vn.copy(this),e);const t=Vn.r,n=Vn.g,r=Vn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(ta);const n=Eo(Sr.h,ta.h,t),r=Eo(Sr.s,ta.s,t),s=Eo(Sr.l,ta.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new it;it.NAMES=Lh;let em=0;class js extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=ur,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ro&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_u&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fo extends js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ar=tm();function tm(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function nm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ot(i,-65504,65504),ar.floatView[0]=i;const e=ar.uint32View[0],t=e>>23&511;return ar.baseTable[t]+((e&8388607)>>ar.shiftTable[t])}function im(i){const e=i>>10;return ar.uint32View[0]=ar.mantissaTable[ar.offsetTable[e]+(i&1023)]+ar.exponentTable[e],ar.floatView[0]}class na{static toHalfFloat(e){return nm(e)}static fromHalfFloat(e){return im(e)}}const Sn=new Y,ia=new Fe;let rm=0;class Bn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),r=$n(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),n=$n(n,this.array),r=$n(r,this.array),s=$n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xu&&(e.usage=this.usage),e}}class Ih extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nh extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ct extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sm=0;const _i=new At,xl=new Ln,Ms=new Y,ui=new ns,so=new ns,Rn=new Y;class fn extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ch(e)?Nh:Ih)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ui.min,so.min),ui.expandByPoint(Rn),Rn.addVectors(ui.max,so.max),ui.expandByPoint(Rn)):(ui.expandByPoint(so.min),ui.expandByPoint(so.max))}ui.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Rn.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(e,l),Rn.add(Ms)),r=Math.max(r,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new Y,c[R]=new Y;const l=new Y,u=new Y,f=new Y,h=new Fe,d=new Fe,g=new Fe,v=new Y,m=new Y;function p(R,S,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),h.fromBufferAttribute(s,R),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[R].add(v),a[S].add(v),a[M].add(v),c[R].add(m),c[S].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,S=y.length;R<S;++R){const M=y[R],D=M.start,L=M.count;for(let F=D,z=D+L;F<z;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new Y,_=new Y,A=new Y,b=new Y;function T(R){A.fromBufferAttribute(r,R),b.copy(A);const S=a[R];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);const D=_.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,S=y.length;R<S;++R){const M=y[R],D=M.start,L=M.count;for(let F=D,z=D+L;F<z;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,f=new Y;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new Bn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new At,Xr=new qp,ra=new Ho,Uu=new Y,sa=new Y,oa=new Y,aa=new Y,yl=new Y,la=new Y,Fu=new Y,ca=new Y;class dn extends Ln{constructor(e=new fn,t=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){la.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(yl.fromBufferAttribute(f,e),o?la.addScaledVector(yl,u):la.addScaledVector(yl.sub(t),u))}t.add(la)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),Xr.copy(e.ray).recast(e.near),!(ra.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(ra,Uu)===null||Xr.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Nu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,A=x;_<A;_+=3){const b=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);r=ua(this,p,e,n,l,u,f,b,T,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=ua(this,o,e,n,l,u,f,y,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,A=x;_<A;_+=3){const b=_,T=_+1,R=_+2;r=ua(this,p,e,n,l,u,f,b,T,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;r=ua(this,o,e,n,l,u,f,y,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function om(i,e,t,n,r,s,o,a){let c;if(e.side===jn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Gi,a),c===null)return null;ca.copy(a),ca.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ca);return l<t.near||l>t.far?null:{distance:l,point:ca.clone(),object:i}}function ua(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,sa),i.getVertexPosition(c,oa),i.getVertexPosition(l,aa);const u=om(i,e,t,n,sa,oa,aa,Fu);if(u){const f=new Y;Li.getBarycoord(Fu,sa,oa,aa,f),r&&(u.uv=Li.getInterpolatedAttribute(r,a,c,l,f,new Fe)),s&&(u.uv1=Li.getInterpolatedAttribute(s,a,c,l,f,new Fe)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,c,l,f,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new Y,materialIndex:0};Li.getNormal(sa,oa,aa,h.normal),u.face=h,u.barycoord=f}return u}class is extends fn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function g(v,m,p,y,x,_,A,b,T,R,S){const M=_/T,D=A/R,L=_/2,F=A/2,z=b/2,O=T+1,k=R+1;let ee=0,J=0;const ge=new Y;for(let pe=0;pe<k;pe++){const He=pe*D-F;for(let We=0;We<O;We++){const rt=We*M-L;ge[v]=rt*y,ge[m]=He*x,ge[p]=z,l.push(ge.x,ge.y,ge.z),ge[v]=0,ge[m]=0,ge[p]=b>0?1:-1,u.push(ge.x,ge.y,ge.z),f.push(We/T),f.push(1-pe/R),ee+=1}}for(let pe=0;pe<R;pe++)for(let He=0;He<T;He++){const We=h+He+O*pe,rt=h+He+O*(pe+1),mt=h+(He+1)+O*(pe+1),bt=h+(He+1)+O*pe;c.push(We,rt,bt),c.push(rt,mt,bt),J+=6}a.addGroup(d,J,S),d+=J,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function qn(i){const e={};for(let t=0;t<i.length;t++){const n=Vs(i[t]);for(const r in n)e[r]=n[r]}return e}function am(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}const zi={clone:Vs,merge:qn};var lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Fh extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new Y,Ou=new Fe,Bu=new Fe;class Mi extends Fh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ss=-90,bs=1;class um extends Ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Mi(Ss,bs,e,t);r.layers=this.layers,this.add(r);const s=new Mi(Ss,bs,e,t);s.layers=this.layers,this.add(s);const o=new Mi(Ss,bs,e,t);o.layers=this.layers,this.add(o);const a=new Mi(Ss,bs,e,t);a.layers=this.layers,this.add(a);const c=new Mi(Ss,bs,e,t);c.layers=this.layers,this.add(c);const l=new Mi(Ss,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oh extends Gn{constructor(e=[],t=ks,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fm extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Oh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new is(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Mn});s.uniforms.tEquirect.value=t;const o=new dn(r,s),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=Pn),new um(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class vo extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hm={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class dm extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Bh extends Gn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=ln,u=ln,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ku extends Bn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Es=new At,zu=new At,fa=[],Hu=new ns,pm=new At,oo=new dn,ao=new Ho;class Vu extends dn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ku(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,pm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Hu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Hu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),ao.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Es),zu.multiplyMatrices(n,Es),oo.matrixWorld=zu,oo.raycast(e,fa);for(let o=0,a=fa.length;o<a;o++){const c=fa[o];c.instanceId=s,c.object=this,t.push(c)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ku(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bh(new Float32Array(r*this.count),r,this.count,jc,di));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sl=new Y,mm=new Y,gm=new Nt;class Kr{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Sl.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Sl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gm.getNormalMatrix(e),r=this.coplanarPoint(Sl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new Ho,vm=new Fe(.5,.5),ha=new Y;class nu{constructor(e=new Kr,t=new Kr,n=new Kr,r=new Kr,s=new Kr,o=new Kr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vi,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],x=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,d-u,p-g,A-y).normalize(),r[1].setComponents(l+o,d+u,p+g,A+y).normalize(),r[2].setComponents(l+a,d+f,p+v,A+x).normalize(),r[3].setComponents(l-a,d-f,p-v,A-x).normalize(),n)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,d-h,p-m,A-_).normalize();else if(r[4].setComponents(l-c,d-h,p-m,A-_).normalize(),t===Vi)r[5].setComponents(l+c,d+h,p+m,A+_).normalize();else if(t===ka)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);const t=vm.distanceTo(e.center);return $r.radius=.7071067811865476+t,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ha.x=r.normal.x>0?e.max.x:e.min.x,ha.y=r.normal.y>0?e.max.y:e.min.y,ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _m extends Gn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $a extends Gn{constructor(e,t,n=Or,r,s,o,a=ln,c=ln,l,u=Lo,f=1){if(u!==Lo&&u!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kh extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qa extends fn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function y(){const _=new Y,A=new Y;let b=0;const T=(t-e)/n;for(let R=0;R<=s;R++){const S=[],M=R/s,D=M*(t-e)+e;for(let L=0;L<=r;L++){const F=L/r,z=F*c+a,O=Math.sin(z),k=Math.cos(z);A.x=D*O,A.y=-M*n+m,A.z=D*k,f.push(A.x,A.y,A.z),_.set(O,T,k).normalize(),h.push(_.x,_.y,_.z),d.push(F,1-M),S.push(g++)}v.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){const M=v[S][R],D=v[S+1][R],L=v[S+1][R+1],F=v[S][R+1];(e>0||S!==0)&&(u.push(M,D,F),b+=3),(t>0||S!==s-1)&&(u.push(D,L,F),b+=3)}l.addGroup(p,b,0),p+=b}function x(_){const A=g,b=new Fe,T=new Y;let R=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,m*M,0),h.push(0,M,0),d.push(.5,.5),g++;const D=g;for(let L=0;L<=r;L++){const z=L/r*c+a,O=Math.cos(z),k=Math.sin(z);T.x=S*k,T.y=m*M,T.z=S*O,f.push(T.x,T.y,T.z),h.push(0,M,0),b.x=O*.5+.5,b.y=k*.5*M+.5,d.push(b.x,b.y),g++}for(let L=0;L<r;L++){const F=A+L,z=D+L;_===!0?u.push(z,z+1,F):u.push(z+1,z,F),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class iu extends fn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(s.slice(),3)),this.setAttribute("uv",new ct(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new Y,_=new Y,A=new Y;for(let b=0;b<t.length;b+=3)d(t[b+0],x),d(t[b+1],_),d(t[b+2],A),c(x,_,A,y)}function c(y,x,_,A){const b=A+1,T=[];for(let R=0;R<=b;R++){T[R]=[];const S=y.clone().lerp(_,R/b),M=x.clone().lerp(_,R/b),D=b-R;for(let L=0;L<=D;L++)L===0&&R===b?T[R][L]=S:T[R][L]=S.clone().lerp(M,L/D)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const M=Math.floor(S/2);S%2===0?(h(T[R][M+1]),h(T[R+1][M]),h(T[R][M])):(h(T[R][M+1]),h(T[R+1][M+1]),h(T[R+1][M]))}}function l(y){const x=new Y;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){const y=new Y;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const _=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],A=o[y+4],b=Math.max(x,_,A),T=Math.min(x,_,A);b>.9&&T<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const y=new Y,x=new Y,_=new Y,A=new Y,b=new Fe,T=new Fe,R=new Fe;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),A.copy(y).add(x).add(_).divideScalar(3);const D=m(A);v(b,M+0,y,D),v(T,M+2,x,D),v(R,M+4,_,D)}}function v(y,x,_,A){A<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.vertices,e.indices,e.radius,e.details)}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Fe:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new Y,r=[],s=[],o=[],a=new Y,c=new At;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new Y)}s[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ot(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ot(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ru extends Xi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Fe){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xm extends ru{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function su(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const da=new Y,bl=new su,El=new su,Tl=new su;class ym extends Xi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(da.subVectors(r[0],r[1]).add(r[0]),l=da);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(da.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),bl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,m),El.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,m),Tl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),El.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Tl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(bl.calc(c),El.calc(c),Tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Y().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gu(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Mm(i,e){const t=1-i;return t*t*e}function Sm(i,e){return 2*(1-i)*i*e}function bm(i,e){return i*i*e}function To(i,e,t,n){return Mm(i,e)+Sm(i,t)+bm(i,n)}function Em(i,e){const t=1-i;return t*t*t*e}function Tm(i,e){const t=1-i;return 3*t*t*i*e}function wm(i,e){return 3*(1-i)*i*i*e}function Am(i,e){return i*i*i*e}function wo(i,e,t,n,r){return Em(i,e)+Tm(i,t)+wm(i,n)+Am(i,r)}class zh extends Xi{constructor(e=new Fe,t=new Fe,n=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Fe){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,r.x,s.x,o.x,a.x),wo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rm extends Xi{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wo(e,r.x,s.x,o.x,a.x),wo(e,r.y,s.y,o.y,a.y),wo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hh extends Xi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cm extends Xi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vh extends Xi{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pm extends Xi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(To(e,r.x,s.x,o.x),To(e,r.y,s.y,o.y),To(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gh extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Gu(a,c.x,l.x,u.x,f.x),Gu(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}}var Wu=Object.freeze({__proto__:null,ArcCurve:xm,CatmullRomCurve3:ym,CubicBezierCurve:zh,CubicBezierCurve3:Rm,EllipseCurve:ru,LineCurve:Hh,LineCurve3:Cm,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Pm,SplineCurve:Gh});class Dm extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Wu[r.type]().fromJSON(r))}return this}}class Ic extends Dm{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hh(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Vh(this.currentPoint.clone(),new Fe(e,t),new Fe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new zh(this.currentPoint.clone(),new Fe(e,t),new Fe(n,r),new Fe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Gh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new ru(e,t,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _o extends Ic{constructor(e){super(e),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Ic().fromJSON(r))}return this}}function Lm(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Wh(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Om(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const d=i[h],g=i[h+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Oo(s,o,t,a,c,l,0),o}function Wh(i,e,t,n,r){let s;if(r===Ym(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Xu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Xu(o/n|0,i[o],i[o+1],s);return s&&Gs(s,s.next)&&(ko(s),s=s.next),s}function es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||pn(t.prev,t,t.next)===0)){if(ko(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Vm(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Nm(i,n,r,s):Im(i)){e.push(c.i,i.i,l.i),ko(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Um(es(i),e),Oo(i,e,t,n,r,s,2)):o===2&&Fm(i,e,t,n,r,s):Oo(es(i),e,t,n,r,s,1);break}}}function Im(i){const e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&xo(r,a,s,c,o,l,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nm(i,e,t,n){const r=i.prev,s=i,o=i.next;if(pn(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,c,l),g=Math.min(u,f,h),v=Math.max(a,c,l),m=Math.max(u,f,h),p=Nc(d,g,e,t,n),y=Nc(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&xo(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xo(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&xo(a,u,c,f,l,h,x.x,x.y)&&pn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xo(a,u,c,f,l,h,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Um(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Gs(n,r)&&$h(n,t,t.next,r)&&Bo(n,r)&&Bo(r,n)&&(e.push(n.i,t.i,r.i),ko(t),ko(t.next),t=i=r),t=t.next}while(t!==i);return es(t)}function Fm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let c=qh(o,a);o=es(o,o.next),c=es(c,c.next),Oo(o,e,t,n,r,s,0),Oo(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Om(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Wh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Wm(l))}r.sort(Bm);for(let s=0;s<r.length;s++)t=km(r[s],t);return t}function Bm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function km(i,e){const t=zm(i,e);if(!t)return e;const n=qh(t,i);return es(n,n.next),es(t,t.next)}function zm(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Gs(i,t))return t;do{if(Gs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Xh(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Bo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Hm(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Hm(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function Vm(i,e,t,n){let r=i;do r.z===0&&(r.z=Nc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Gm(r)}function Gm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Nc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xh(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function xo(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Xh(i,e,t,n,r,s,o,a)}function Xm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$m(i,e)&&(Bo(i,e)&&Bo(e,i)&&qm(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||Gs(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gs(i,e){return i.x===e.x&&i.y===e.y}function $h(i,e,t,n){const r=ma(pn(i,e,t)),s=ma(pn(i,e,n)),o=ma(pn(t,n,i)),a=ma(pn(t,n,e));return!!(r!==s&&o!==a||r===0&&pa(i,t,e)||s===0&&pa(i,n,e)||o===0&&pa(t,i,n)||a===0&&pa(t,e,n))}function pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ma(i){return i>0?1:i<0?-1:0}function $m(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$h(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bo(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function qm(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qh(i,e){const t=Uc(i.i,i.x,i.y),n=Uc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Xu(i,e,t,n){const r=Uc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ym(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class jm{static triangulate(e,t,n=2){return Lm(e,t,n)}}class Ao{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Ao.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];$u(e),qu(n,e);let o=e.length;t.forEach($u);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,qu(n,t[c]);const a=jm.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function $u(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Va extends iu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Va(e.radius,e.detail)}}class Vo extends fn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*h-o;for(let x=0;x<l;x++){const _=x*f-s;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),A=y+1+l*(p+1),b=y+1+l*p;d.push(x,_,b),d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Is extends fn{constructor(e=new _o([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(o,2));function l(u){const f=r.length/3,h=u.extractPoints(t);let d=h.shape;const g=h.holes;Ao.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Ao.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=Ao.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],x=y[0]+f,_=y[1]+f,A=y[2]+f;n.push(x,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Km(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Is(n,e.curveSegments)}}function Km(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class ou extends fn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new Y,h=new Y,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const b=A/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(b+_,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],_=u[p][y],A=u[p+1][y],b=u[p+1][y+1];(p!==0||o>0)&&d.push(x,_,b),(p!==n-1||c<Math.PI)&&d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ou(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zm extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cr extends js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jm extends Cr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qm extends js{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class e0 extends js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class t0 extends js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yh{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const n0=new Yh;class au{constructor(e){this.manager=e!==void 0?e:n0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}au.DEFAULT_MATERIAL_NAME="__DEFAULT";const nr={};class i0 extends Error{constructor(e,t){super(e),this.response=t}}class r0 extends au{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Yu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(nr[e]!==void 0){nr[e].push({onLoad:t,onProgress:n,onError:r});return}nr[e]=[],nr[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=nr[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){f.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let b=0,T=u.length;b<T;b++){const R=u[b];R.onProgress&&R.onProgress(A)}p.enqueue(_),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new i0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Yu.add(`file:${e}`,l);const u=nr[e];delete nr[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=nr[e];if(u===void 0)throw this.manager.itemError(e),l;delete nr[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class s0 extends au{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Bh,a=new r0(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Ni,o.wrapT=l.wrapT!==void 0?l.wrapT:Ni,o.magFilter=l.magFilter!==void 0?l.magFilter:Pn,o.minFilter=l.minFilter!==void 0?l.minFilter:Pn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=cr),l.mipmapCount===1&&(o.minFilter=Pn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}}class jh extends Ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class o0 extends jh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wl=new At,ju=new Y,Ku=new Y;class a0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nu,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new vn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lu extends Fh{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class l0 extends a0{constructor(){super(new lu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zu extends jh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new l0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class c0 extends Mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class u0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ju(i,e,t,n){const r=f0(n);switch(t){case Th:return i*e;case jc:return i*e/r.components*r.byteLength;case Kc:return i*e/r.components*r.byteLength;case Ah:return i*e*2/r.components*r.byteLength;case Zc:return i*e*2/r.components*r.byteLength;case wh:return i*e*3/r.components*r.byteLength;case Ui:return i*e*4/r.components*r.byteLength;case Jc:return i*e*4/r.components*r.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:case lc:return Math.max(i,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case cc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wc:case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dc:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(i){switch(i){case Yn:case Mh:return{byteLength:1,components:1};case Hs:case Sh:case gn:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Or:case $c:case di:return{byteLength:4,components:1};case bh:case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xc);function Kh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function h0(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,F0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,B0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ev=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,av=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Iv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Nv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Uv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ov=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:v0,alphatest_pars_fragment:_0,aomap_fragment:x0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:S0,begin_vertex:b0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:w0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:D0,color_fragment:L0,color_pars_fragment:I0,color_pars_vertex:N0,color_vertex:U0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:$0,envmap_pars_fragment:q0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:sg,envmap_vertex:j0,fog_vertex:K0,fog_pars_vertex:Z0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:rg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:hg,lights_fragment_maps:dg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:_g,map_fragment:xg,map_pars_fragment:yg,map_particle_fragment:Mg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:wg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Dg,normal_pars_fragment:Lg,normal_pars_vertex:Ig,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:kg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:jg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:Qg,skinning_vertex:ev,skinnormal_vertex:tv,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:rv,tonemapping_pars_fragment:sv,transmission_fragment:ov,transmission_pars_fragment:av,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:uv,worldpos_vertex:fv,background_vert:hv,background_frag:dv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:vv,depth_vert:_v,depth_frag:xv,distanceRGBA_vert:yv,distanceRGBA_frag:Mv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:Ev,linedashed_frag:Tv,meshbasic_vert:wv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Dv,meshnormal_vert:Lv,meshnormal_frag:Iv,meshphong_vert:Nv,meshphong_frag:Uv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:kv,points_vert:zv,points_frag:Hv,shadow_vert:Vv,shadow_frag:Gv,sprite_vert:Wv,sprite_frag:Xv},Xe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Bi={basic:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:qn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:qn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new it(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:qn([Xe.points,Xe.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:qn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:qn([Xe.common,Xe.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:qn([Xe.sprite,Xe.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:qn([Xe.common,Xe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:qn([Xe.lights,Xe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Bi.physical={uniforms:qn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const ga={r:0,b:0,g:0},qr=new Wi,$v=new At;function qv(i,e,t,n,r,s,o){const a=new it(0);let c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const A=g(x);A===null?p(a,c):A&&A.isColor&&(p(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===Xa)?(u===void 0&&(u=new dn(new is(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Vs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),qr.copy(_.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(qr)),u.material.toneMapped=jt.getTransfer(A.colorSpace)!==rn,(f!==A||h!==A.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new dn(new Vo(2,2),new _n({name:"BackgroundMaterial",uniforms:Vs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=jt.getTransfer(A.colorSpace)!==rn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(ga,Uh(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:y}}function Yv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(M,D,L,F,z){let O=!1;const k=f(F,L,D);s!==k&&(s=k,l(s.object)),O=d(M,F,L,z),O&&g(M,F,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(M,D,L,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,D,L){const F=L.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let O=z[D.id];O===void 0&&(O={},z[D.id]=O);let k=O[F];return k===void 0&&(k=h(c()),O[F]=k),k}function h(M){const D=[],L=[],F=[];for(let z=0;z<t;z++)D[z]=0,L[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function d(M,D,L,F){const z=s.attributes,O=D.attributes;let k=0;const ee=L.getAttributes();for(const J in ee)if(ee[J].location>=0){const pe=z[J];let He=O[J];if(He===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(He=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(He=M.instanceColor)),pe===void 0||pe.attribute!==He||He&&pe.data!==He.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function g(M,D,L,F){const z={},O=D.attributes;let k=0;const ee=L.getAttributes();for(const J in ee)if(ee[J].location>=0){let pe=O[J];pe===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));const He={};He.attribute=pe,pe&&pe.data&&(He.data=pe.data),z[J]=He,k++}s.attributes=z,s.attributesNum=k,s.index=F}function v(){const M=s.newAttributes;for(let D=0,L=M.length;D<L;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){const L=s.newAttributes,F=s.enabledAttributes,z=s.attributeDivisors;L[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),z[M]!==D&&(i.vertexAttribDivisor(M,D),z[M]=D)}function y(){const M=s.newAttributes,D=s.enabledAttributes;for(let L=0,F=D.length;L<F;L++)D[L]!==M[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function x(M,D,L,F,z,O,k){k===!0?i.vertexAttribIPointer(M,D,L,z,O):i.vertexAttribPointer(M,D,L,F,z,O)}function _(M,D,L,F){v();const z=F.attributes,O=L.getAttributes(),k=D.defaultAttributeValues;for(const ee in O){const J=O[ee];if(J.location>=0){let ge=z[ee];if(ge===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ge!==void 0){const pe=ge.normalized,He=ge.itemSize,We=e.get(ge);if(We===void 0)continue;const rt=We.buffer,mt=We.type,bt=We.bytesPerElement,se=mt===i.INT||mt===i.UNSIGNED_INT||ge.gpuType===$c;if(ge.isInterleavedBufferAttribute){const fe=ge.data,ke=fe.stride,qe=ge.offset;if(fe.isInstancedInterleavedBuffer){for(let De=0;De<J.locationSize;De++)p(J.location+De,fe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let De=0;De<J.locationSize;De++)m(J.location+De);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let De=0;De<J.locationSize;De++)x(J.location+De,He/J.locationSize,mt,pe,ke*bt,(qe+He/J.locationSize*De)*bt,se)}else{if(ge.isInstancedBufferAttribute){for(let fe=0;fe<J.locationSize;fe++)p(J.location+fe,ge.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let fe=0;fe<J.locationSize;fe++)m(J.location+fe);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let fe=0;fe<J.locationSize;fe++)x(J.location+fe,He/J.locationSize,mt,pe,He*bt,He/J.locationSize*fe*bt,se)}}else if(k!==void 0){const pe=k[ee];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(J.location,pe);break;case 3:i.vertexAttrib3fv(J.location,pe);break;case 4:i.vertexAttrib4fv(J.location,pe);break;default:i.vertexAttrib1fv(J.location,pe)}}}}y()}function A(){R();for(const M in n){const D=n[M];for(const L in D){const F=D[L];for(const z in F)u(F[z].object),delete F[z];delete D[L]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const D=n[M.id];for(const L in D){const F=D[L];for(const z in F)u(F[z].object),delete F[z];delete D[L]}delete n[M.id]}function T(M){for(const D in n){const L=n[D];if(L[M.id]===void 0)continue;const F=L[M.id];for(const z in F)u(F[z].object),delete F[z];delete L[M.id]}}function R(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function jv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Ui&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Yn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==di&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function Zv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Kr,a=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=u(g,h,x,d);for(let A=0;A!==x;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(f[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Jv(i){let e=new WeakMap;function t(o,a){return a===Oa?o.mapping=ks:a===ic&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oa||a===ic)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fm(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ns=4,Qu=[.125,.215,.35,.446,.526,.582],Jr=20,Al=new lu,ef=new it;let Rl=null,Cl=0,Pl=0,Dl=!1;const Zr=(1+Math.sqrt(5))/2,Ts=1/Zr,tf=[new Y(-Zr,Ts,0),new Y(Zr,Ts,0),new Y(-Ts,0,Zr),new Y(Ts,0,Zr),new Y(0,Zr,-Ts),new Y(0,Zr,Ts),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],Qv=new Y;class Fc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Qv}=s;Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rl,Cl,Pl),this._renderer.xr.enabled=Dl,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:gn,format:Ui,colorSpace:Br,depthBuffer:!1},r=nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e_(s)),this._blurMaterial=t_(s,e,t)}return r}_compileMaterial(e){const t=new dn(this._lodPlanes[0],e);this._renderer.compile(t,Al)}_sceneToCubeUV(e,t,n,r,s){const c=new Mi(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(ef),f.toneMapping=Fr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new Fo({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),m=new dn(new is,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(ef),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const A=this._cubeSize;va(r,_*A,x>2?A:0,A,A),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ks||e.mapping===zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new dn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;va(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Al)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tf[(r-s-1)%tf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new dn(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Jr-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Jr;m>Jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jr}`);const p=[];let y=0;for(let T=0;T<Jr;++T){const R=T/v,S=Math.exp(-R*R/2);p.push(S),T===0?y+=S:T<m&&(y+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const _=this._sizeLods[r],A=3*_*(r>x-Ns?r-x+Ns:0),b=4*(this._cubeSize-_);va(t,A,b,3*_,2*_),c.setRenderTarget(t),c.render(f,Al)}}function e_(i){const e=[],t=[],n=[];let r=i;const s=i-Ns+1+Qu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ns?c=Qu[o-i+Ns-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let b=0;b<d;b++){const T=b%3*2/3-1,R=b>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(S,v*g*b),x.set(h,m*g*b);const M=[b,b,b,b,b,b];_.set(M,p*g*b)}const A=new fn;A.setAttribute("position",new Bn(y,v)),A.setAttribute("uv",new Bn(x,m)),A.setAttribute("faceIndex",new Bn(_,p)),e.push(A),r>Ns&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nf(i,e,t){const n=new bn(i,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function t_(i,e,t){const n=new Float32Array(Jr),r=new Y(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function rf(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function sf(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function cu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function n_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Oa||c===ic,u=c===ks||c===zs;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Fc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Fc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Uo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function r_(i,e,t,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const A=y[x+0],b=y[x+1],T=y[x+2];h.push(A,b,b,T,T,A)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const A=x+0,b=x+1,T=x+2;h.push(A,b,b,T,T,A)}}else return;const m=new(Ch(h)?Nh:Ih)(h,1);m.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function s_(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function o_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function a_(i,e,t){const n=new WeakMap,r=new vn;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const T=new Float32Array(A*b*4*f),R=new Ph(T,A,b,f);R.type=di,R.needsUpdate=!0;const S=_*4;for(let D=0;D<f;D++){const L=p[D],F=y[D],z=x[D],O=A*b*4*D;for(let k=0;k<L.count;k++){const ee=k*S;g===!0&&(r.fromBufferAttribute(L,k),T[O+ee+0]=r.x,T[O+ee+1]=r.y,T[O+ee+2]=r.z,T[O+ee+3]=0),v===!0&&(r.fromBufferAttribute(F,k),T[O+ee+4]=r.x,T[O+ee+5]=r.y,T[O+ee+6]=r.z,T[O+ee+7]=0),m===!0&&(r.fromBufferAttribute(z,k),T[O+ee+8]=r.x,T[O+ee+9]=r.y,T[O+ee+10]=r.z,T[O+ee+11]=z.itemSize===4?r.w:1)}}h={count:f,texture:R,size:new Fe(A,b)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function l_(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Zh=new Gn,of=new $a(1,1),Jh=new Ph,Qh=new Xp,ed=new Oh,af=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Ks(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=af[r];if(s===void 0&&(s=new Float32Array(r),af[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ya(i,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function f_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function d_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),wn(t,n)}}function p_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),wn(t,n)}}function m_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),wn(t,n)}}function g_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function __(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function x_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function y_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function M_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function S_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function b_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function E_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=Rh,s=of):s=Zh,t.setTexture2D(e||s,r)}function T_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qh,r)}function w_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ed,r)}function A_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jh,r)}function R_(i){switch(i){case 5126:return c_;case 35664:return u_;case 35665:return f_;case 35666:return h_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}function C_(i,e){i.uniform1fv(this.addr,e)}function P_(i,e){const t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function D_(i,e){const t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function L_(i,e){const t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function I_(i,e){const t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function N_(i,e){const t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function U_(i,e){const t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F_(i,e){i.uniform1iv(this.addr,e)}function O_(i,e){i.uniform2iv(this.addr,e)}function B_(i,e){i.uniform3iv(this.addr,e)}function k_(i,e){i.uniform4iv(this.addr,e)}function z_(i,e){i.uniform1uiv(this.addr,e)}function H_(i,e){i.uniform2uiv(this.addr,e)}function V_(i,e){i.uniform3uiv(this.addr,e)}function G_(i,e){i.uniform4uiv(this.addr,e)}function W_(i,e,t){const n=this.cache,r=e.length,s=Ya(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zh,s[o])}function X_(i,e,t){const n=this.cache,r=e.length,s=Ya(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qh,s[o])}function $_(i,e,t){const n=this.cache,r=e.length,s=Ya(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ed,s[o])}function q_(i,e,t){const n=this.cache,r=e.length,s=Ya(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jh,s[o])}function Y_(i){switch(i){case 5126:return C_;case 35664:return P_;case 35665:return D_;case 35666:return L_;case 35674:return I_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return H_;case 36295:return V_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return q_}}class j_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R_(t.type)}}class K_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}}class Z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function J_(i,e,t){const n=i.name,r=n.length;for(Ll.lastIndex=0;;){const s=Ll.exec(n),o=Ll.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hf(t,l===void 0?new j_(a,i,e):new K_(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Z_(a),hf(t,f)),t=f}}}class Ia{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);J_(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function df(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Q_=37297;let ex=0;function tx(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const pf=new Nt;function nx(i){jt._getMatrix(pf,jt.workingColorSpace,i);const e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(jt.getTransfer(i)){case Ba:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+tx(i.getShaderSource(e),a)}else return s}function ix(i,e){const t=nx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rx(i,e){let t;switch(e){case ph:t="Linear";break;case mh:t="Reinhard";break;case gh:t="Cineon";break;case Wa:t="ACESFilmic";break;case _h:t="AgX";break;case xh:t="Neutral";break;case vh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new Y;function sx(){jt.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function ax(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function yo(i){return i!==""}function gf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(cx,fx)}const ux=new Map;function fx(i,e){let t=Ft[e];if(t===void 0){const n=ux.get(e);if(n!==void 0)t=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oc(t)}const hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(hx,dx)}function dx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function mx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case zs:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zs&&(e="ENVMAP_MODE_REFRACTION"),e}function vx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case cp:e="ENVMAP_BLENDING_MIX";break;case up:e="ENVMAP_BLENDING_ADD";break}return e}function _x(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xx(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=px(t),l=mx(t),u=gx(t),f=vx(t),h=_x(t),d=ox(t),g=ax(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(yo).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),p=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?Ft.tonemapping_pars_fragment:"",t.toneMapping!==Fr?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),o=Oc(o),o=gf(o,t),o=vf(o,t),a=Oc(a),a=gf(a,t),a=vf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,_=y+p+a,A=df(r,r.VERTEX_SHADER,x),b=df(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(A)||"",z=r.getShaderInfoLog(b)||"",O=L.trim(),k=F.trim(),ee=z.trim();let J=!0,ge=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,b);else{const pe=mf(r,A,"vertex"),He=mf(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+pe+`
`+He)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(k===""||ee==="")&&(ge=!1);ge&&(D.diagnostics={runnable:J,programLog:O,vertexShader:{log:k,prefix:m},fragmentShader:{log:ee,prefix:p}})}r.deleteShader(A),r.deleteShader(b),R=new Ia(r,v),S=lx(r,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,Q_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let yx=0;class Mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Sx(e),t.set(e,n)),n}}class Sx{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}}function bx(i,e,t,n,r,s,o){const a=new Dh,c=new Mx,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,D,L,F){const z=L.fog,O=F.geometry,k=S.isMeshStandardMaterial?L.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||k),J=ee&&ee.mapping===Xa?ee.image.height:null,ge=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const pe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,He=pe!==void 0?pe.length:0;let We=0;O.morphAttributes.position!==void 0&&(We=1),O.morphAttributes.normal!==void 0&&(We=2),O.morphAttributes.color!==void 0&&(We=3);let rt,mt,bt,se;if(ge){const Ut=Bi[ge];rt=Ut.vertexShader,mt=Ut.fragmentShader}else rt=S.vertexShader,mt=S.fragmentShader,c.update(S),bt=c.getVertexShaderID(S),se=c.getFragmentShaderID(S);const fe=i.getRenderTarget(),ke=i.state.buffers.depth.getReversed(),qe=F.isInstancedMesh===!0,De=F.isBatchedMesh===!0,Me=!!S.map,j=!!S.matcap,P=!!ee,be=!!S.aoMap,le=!!S.lightMap,Oe=!!S.bumpMap,Ue=!!S.normalMap,Et=!!S.displacementMap,$e=!!S.emissiveMap,ht=!!S.metalnessMap,en=!!S.roughnessMap,Ht=S.anisotropy>0,U=S.clearcoat>0,E=S.dispersion>0,K=S.iridescence>0,ne=S.sheen>0,ye=S.transmission>0,ie=Ht&&!!S.anisotropyMap,nt=U&&!!S.clearcoatMap,Ae=U&&!!S.clearcoatNormalMap,je=U&&!!S.clearcoatRoughnessMap,st=K&&!!S.iridescenceMap,we=K&&!!S.iridescenceThicknessMap,Ge=ne&&!!S.sheenColorMap,ut=ne&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Be=!!S.specularColorMap,_t=!!S.specularIntensityMap,W=ye&&!!S.transmissionMap,Pe=ye&&!!S.thicknessMap,Ie=!!S.gradientMap,Ye=!!S.alphaMap,Re=S.alphaTest>0,me=!!S.alphaHash,Te=!!S.extensions;let St=Fr;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(St=i.toneMapping);const Vt={shaderID:ge,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:mt,defines:S.defines,customVertexShaderID:bt,customFragmentShaderID:se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:De,batchingColor:De&&F._colorsTexture!==null,instancing:qe,instancingColor:qe&&F.instanceColor!==null,instancingMorph:qe&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Br,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:j,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:J,aoMap:be,lightMap:le,bumpMap:Oe,normalMap:Ue,displacementMap:h&&Et,emissiveMap:$e,normalMapObjectSpace:Ue&&S.normalMapType===pp,normalMapTangentSpace:Ue&&S.normalMapType===Qc,metalnessMap:ht,roughnessMap:en,anisotropy:Ht,anisotropyMap:ie,clearcoat:U,clearcoatMap:nt,clearcoatNormalMap:Ae,clearcoatRoughnessMap:je,dispersion:E,iridescence:K,iridescenceMap:st,iridescenceThicknessMap:we,sheen:ne,sheenColorMap:Ge,sheenRoughnessMap:ut,specularMap:Ke,specularColorMap:Be,specularIntensityMap:_t,transmission:ye,transmissionMap:W,thicknessMap:Pe,gradientMap:Ie,opaque:S.transparent===!1&&S.blending===ur&&S.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Re,alphaHash:me,combine:S.combine,mapUv:Me&&v(S.map.channel),aoMapUv:be&&v(S.aoMap.channel),lightMapUv:le&&v(S.lightMap.channel),bumpMapUv:Oe&&v(S.bumpMap.channel),normalMapUv:Ue&&v(S.normalMap.channel),displacementMapUv:Et&&v(S.displacementMap.channel),emissiveMapUv:$e&&v(S.emissiveMap.channel),metalnessMapUv:ht&&v(S.metalnessMap.channel),roughnessMapUv:en&&v(S.roughnessMap.channel),anisotropyMapUv:ie&&v(S.anisotropyMap.channel),clearcoatMapUv:nt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:we&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(S.sheenRoughnessMap.channel),specularMapUv:Ke&&v(S.specularMap.channel),specularColorMapUv:Be&&v(S.specularColorMap.channel),specularIntensityMapUv:_t&&v(S.specularIntensityMap.channel),transmissionMapUv:W&&v(S.transmissionMap.channel),thicknessMapUv:Pe&&v(S.thicknessMap.channel),alphaMapUv:Ye&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ue||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(Me||Ye),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ke,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:He,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&jt.getTransfer(S.map.colorSpace)===rn,decodeVideoTextureEmissive:$e&&S.emissiveMap.isVideoTexture===!0&&jt.getTransfer(S.emissiveMap.colorSpace)===rn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===jn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)M.push(D),M.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=g[S.type];let D;if(M){const L=Bi[M];D=zi.clone(L.uniforms)}else D=S.uniforms;return D}function A(S,M){let D;for(let L=0,F=u.length;L<F;L++){const z=u[L];if(z.cacheKey===M){D=z,++D.usedTimes;break}}return D===void 0&&(D=new xx(i,M,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function T(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:R}}function Ex(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Tx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mf(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,h,d,g,v,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function a(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||Tx),n.length>1&&n.sort(h||yf),r.length>1&&r.sort(h||yf)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function wx(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Mf,i.set(n,[o])):r>=s.length?(o=new Mf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ax(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new it};break;case"SpotLight":t={position:new Y,direction:new Y,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Rx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Cx=0;function Px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dx(i){const e=new Ax,t=Rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);const r=new Y,s=new At,o=new At;function a(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,A=0,b=0,T=0;l.sort(Px);for(let S=0,M=l.length;S<M;S++){const D=l[S],L=D.color,F=D.intensity,z=D.distance,O=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=L.r*F,f+=L.g*F,h+=L.b*F;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],F);T++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,J=t.get(D);J.shadowIntensity=ee.intensity,J.shadowBias=ee.bias,J.shadowNormalBias=ee.normalBias,J.shadowRadius=ee.radius,J.shadowMapSize=ee.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=k,d++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(L).multiplyScalar(F),k.distance=z,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[v]=k;const ee=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,ee.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[v]=ee.matrix,D.castShadow){const J=t.get(D);J.shadowIntensity=ee.intensity,J.shadowBias=ee.bias,J.shadowNormalBias=ee.normalBias,J.shadowRadius=ee.radius,J.shadowMapSize=ee.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=O,_++}v++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(L).multiplyScalar(F),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const ee=D.shadow,J=t.get(D);J.shadowIntensity=ee.intensity,J.shadowBias=ee.bias,J.shadowNormalBias=ee.normalBias,J.shadowRadius=ee.radius,J.shadowMapSize=ee.mapSize,J.shadowCameraNear=ee.camera.near,J.shadowCameraFar=ee.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=k,g++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(F),k.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=T,n.version=Cx++)}function c(l,u){let f=0,h=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Sf(i){const e=new Dx(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Lx(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Sf(i),e.set(r,[a])):s>=o.length?(a=new Sf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ux(i,e,t){let n=new nu;const r=new Fe,s=new Fe,o=new vn,a=new e0({depthPacking:dp}),c=new t0,l={},u=t.maxTextureSize,f={[Gi]:jn,[jn]:Gi,[Cn]:Cn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Ix,fragmentShader:Nx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Mn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=p!==ir&&this.type===ir,z=p===ir&&this.type!==ir;for(let O=0,k=b.length;O<k;O++){const ee=b[O],J=ee.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);const ge=J.getFrameExtents();if(r.multiply(ge),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ge.x),r.x=s.x*ge.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ge.y),r.y=s.y*ge.y,J.mapSize.y=s.y)),J.map===null||F===!0||z===!0){const He=this.type!==ir?{minFilter:ln,magFilter:ln}:{};J.map!==null&&J.map.dispose(),J.map=new bn(r.x,r.y,He),J.map.texture.name=ee.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();const pe=J.getViewportCount();for(let He=0;He<pe;He++){const We=J.getViewport(He);o.set(s.x*We.x,s.y*We.y,s.x*We.z,s.y*We.w),L.viewport(o),J.updateMatrices(ee,He),n=J.getFrustum(),_(T,R,J.camera,ee,this.type)}J.isPointLightShadow!==!0&&this.type===ir&&y(J,R),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,D)};function y(b,T){const R=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new bn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,R,h,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,R,d,v,null)}function x(b,T,R,S){let M=null;const D=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const L=M.uuid,F=T.uuid;let z=l[L];z===void 0&&(z={},l[L]=z);let O=z[F];O===void 0&&(O=M.clone(),z[F]=O,T.addEventListener("dispose",A)),M=O}if(M.visible=T.visible,M.wireframe=T.wireframe,S===ir?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=i.properties.get(M);L.light=R}return M}function _(b,T,R,S,M){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===ir)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const F=e.update(b),z=b.material;if(Array.isArray(z)){const O=F.groups;for(let k=0,ee=O.length;k<ee;k++){const J=O[k],ge=z[J.materialIndex];if(ge&&ge.visible){const pe=x(b,ge,S,M);b.onBeforeShadow(i,b,T,R,F,pe,J),i.renderBufferDirect(R,null,F,pe,b,J),b.onAfterShadow(i,b,T,R,F,pe,J)}}}else if(z.visible){const O=x(b,z,S,M);b.onBeforeShadow(i,b,T,R,F,O,null),i.renderBufferDirect(R,null,F,O,b,null),b.onAfterShadow(i,b,T,R,F,O,null)}}const L=b.children;for(let F=0,z=L.length;F<z;F++)_(L[F],T,R,S,M)}function A(b){b.target.removeEventListener("dispose",A);for(const R in l){const S=l[R],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Fx={[Kl]:Zl,[Jl]:tc,[Ql]:nc,[Bs]:ec,[Zl]:Kl,[tc]:Jl,[nc]:Ql,[ec]:Bs};function Ox(i,e){function t(){let W=!1;const Pe=new vn;let Ie=null;const Ye=new vn(0,0,0,0);return{setMask:function(Re){Ie!==Re&&!W&&(i.colorMask(Re,Re,Re,Re),Ie=Re)},setLocked:function(Re){W=Re},setClear:function(Re,me,Te,St,Vt){Vt===!0&&(Re*=St,me*=St,Te*=St),Pe.set(Re,me,Te,St),Ye.equals(Pe)===!1&&(i.clearColor(Re,me,Te,St),Ye.copy(Pe))},reset:function(){W=!1,Ie=null,Ye.set(-1,0,0,0)}}}function n(){let W=!1,Pe=!1,Ie=null,Ye=null,Re=null;return{setReversed:function(me){if(Pe!==me){const Te=e.get("EXT_clip_control");me?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Pe=me;const St=Re;Re=null,this.setClear(St)}},getReversed:function(){return Pe},setTest:function(me){me?fe(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(me){Ie!==me&&!W&&(i.depthMask(me),Ie=me)},setFunc:function(me){if(Pe&&(me=Fx[me]),Ye!==me){switch(me){case Kl:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case Jl:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Ql:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=me}},setLocked:function(me){W=me},setClear:function(me){Re!==me&&(Pe&&(me=1-me),i.clearDepth(me),Re=me)},reset:function(){W=!1,Ie=null,Ye=null,Re=null,Pe=!1}}}function r(){let W=!1,Pe=null,Ie=null,Ye=null,Re=null,me=null,Te=null,St=null,Vt=null;return{setTest:function(Ut){W||(Ut?fe(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ut){Pe!==Ut&&!W&&(i.stencilMask(Ut),Pe=Ut)},setFunc:function(Ut,kn,In){(Ie!==Ut||Ye!==kn||Re!==In)&&(i.stencilFunc(Ut,kn,In),Ie=Ut,Ye=kn,Re=In)},setOp:function(Ut,kn,In){(me!==Ut||Te!==kn||St!==In)&&(i.stencilOp(Ut,kn,In),me=Ut,Te=kn,St=In)},setLocked:function(Ut){W=Ut},setClear:function(Ut){Vt!==Ut&&(i.clearStencil(Ut),Vt=Ut)},reset:function(){W=!1,Pe=null,Ie=null,Ye=null,Re=null,me=null,Te=null,St=null,Vt=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,A=null,b=null,T=new it(0,0,0),R=0,S=!1,M=null,D=null,L=null,F=null,z=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ee=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=ee>=1):J.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=ee>=2);let ge=null,pe={};const He=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),rt=new vn().fromArray(He),mt=new vn().fromArray(We);function bt(W,Pe,Ie,Ye){const Re=new Uint8Array(4),me=i.createTexture();i.bindTexture(W,me),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<Ie;Te++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Pe,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Pe+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return me}const se={};se[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Bs),Oe(!1),Ue(mu),fe(i.CULL_FACE),be(Mn);function fe(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ke(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function qe(W,Pe){return f[W]!==Pe?(i.bindFramebuffer(W,Pe),f[W]=Pe,W===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pe),W===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pe),!0):!1}function De(W,Pe){let Ie=d,Ye=!1;if(W){Ie=h.get(Pe),Ie===void 0&&(Ie=[],h.set(Pe,Ie));const Re=W.textures;if(Ie.length!==Re.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Te=Re.length;me<Te;me++)Ie[me]=i.COLOR_ATTACHMENT0+me;Ie.length=Re.length,Ye=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(Ie)}function Me(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const j={[or]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[qd]:i.FUNC_REVERSE_SUBTRACT};j[Yd]=i.MIN,j[jd]=i.MAX;const P={[Kd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[Ro]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[ep]:i.DST_ALPHA,[Qd]:i.ONE_MINUS_SRC_COLOR,[Co]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function be(W,Pe,Ie,Ye,Re,me,Te,St,Vt,Ut){if(W===Mn){v===!0&&(ke(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),W!==Xd){if(W!==m||Ut!==S){if((p!==or||_!==or)&&(i.blendEquation(i.FUNC_ADD),p=or,_=or),Ut)switch(W){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,x=null,A=null,b=null,T.set(0,0,0),R=0,m=W,S=Ut}return}Re=Re||Pe,me=me||Ie,Te=Te||Ye,(Pe!==p||Re!==_)&&(i.blendEquationSeparate(j[Pe],j[Re]),p=Pe,_=Re),(Ie!==y||Ye!==x||me!==A||Te!==b)&&(i.blendFuncSeparate(P[Ie],P[Ye],P[me],P[Te]),y=Ie,x=Ye,A=me,b=Te),(St.equals(T)===!1||Vt!==R)&&(i.blendColor(St.r,St.g,St.b,Vt),T.copy(St),R=Vt),m=W,S=!1}function le(W,Pe){W.side===Cn?ke(i.CULL_FACE):fe(i.CULL_FACE);let Ie=W.side===jn;Pe&&(Ie=!Ie),Oe(Ie),W.blending===ur&&W.transparent===!1?be(Mn):be(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const Ye=W.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),$e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(W){M!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),M=W)}function Ue(W){W!==Gd?(fe(i.CULL_FACE),W!==D&&(W===mu?i.cullFace(i.BACK):W===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),D=W}function Et(W){W!==L&&(k&&i.lineWidth(W),L=W)}function $e(W,Pe,Ie){W?(fe(i.POLYGON_OFFSET_FILL),(F!==Pe||z!==Ie)&&(i.polygonOffset(Pe,Ie),F=Pe,z=Ie)):ke(i.POLYGON_OFFSET_FILL)}function ht(W){W?fe(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function en(W){W===void 0&&(W=i.TEXTURE0+O-1),ge!==W&&(i.activeTexture(W),ge=W)}function Ht(W,Pe,Ie){Ie===void 0&&(ge===null?Ie=i.TEXTURE0+O-1:Ie=ge);let Ye=pe[Ie];Ye===void 0&&(Ye={type:void 0,texture:void 0},pe[Ie]=Ye),(Ye.type!==W||Ye.texture!==Pe)&&(ge!==Ie&&(i.activeTexture(Ie),ge=Ie),i.bindTexture(W,Pe||se[W]),Ye.type=W,Ye.texture=Pe)}function U(){const W=pe[ge];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ne(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(W){rt.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),rt.copy(W))}function ut(W){mt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),mt.copy(W))}function Ke(W,Pe){let Ie=l.get(Pe);Ie===void 0&&(Ie=new WeakMap,l.set(Pe,Ie));let Ye=Ie.get(W);Ye===void 0&&(Ye=i.getUniformBlockIndex(Pe,W.name),Ie.set(W,Ye))}function Be(W,Pe){const Ye=l.get(Pe).get(W);c.get(Pe)!==Ye&&(i.uniformBlockBinding(Pe,Ye,W.__bindingPointIndex),c.set(Pe,Ye))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ge=null,pe={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,A=null,b=null,T=new it(0,0,0),R=0,S=!1,M=null,D=null,L=null,F=null,z=null,rt.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:ke,bindFramebuffer:qe,drawBuffers:De,useProgram:Me,setBlending:be,setMaterial:le,setFlipSided:Oe,setCullFace:Ue,setLineWidth:Et,setPolygonOffset:$e,setScissorTest:ht,activeTexture:en,bindTexture:Ht,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:K,texImage2D:st,texImage3D:we,updateUBOMapping:Ke,uniformBlockBinding:Be,texStorage2D:Ae,texStorage3D:je,texSubImage2D:ne,texSubImage3D:ye,compressedTexSubImage2D:ie,compressedTexSubImage3D:nt,scissor:Ge,viewport:ut,reset:_t}}function Bx(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,E){return d?new OffscreenCanvas(U,E):Ha("canvas")}function v(U,E,K){let ne=1;const ye=Ht(U);if((ye.width>K||ye.height>K)&&(ne=K/Math.max(ye.width,ye.height)),ne<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ie=Math.floor(ne*ye.width),nt=Math.floor(ne*ye.height);f===void 0&&(f=g(ie,nt));const Ae=E?g(ie,nt):f;return Ae.width=ie,Ae.height=nt,Ae.getContext("2d").drawImage(U,0,0,ie,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ie+"x"+nt+")."),Ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(U,E,K,ne,ye=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ie=E;if(E===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),E===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){const nt=ye?Ba:jt.getTransfer(ne);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=nt===rn?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(U,E){let K;return U?E===null||E===Or||E===Do?K=i.DEPTH24_STENCIL8:E===di?K=i.DEPTH32F_STENCIL8:E===Hs&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Or||E===Do?K=i.DEPTH_COMPONENT24:E===di?K=i.DEPTH_COMPONENT32F:E===Hs&&(K=i.DEPTH_COMPONENT16),K}function A(U,E){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==ln&&U.minFilter!==Pn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function b(U){const E=U.target;E.removeEventListener("dispose",b),R(E),E.isVideoTexture&&u.delete(E)}function T(U){const E=U.target;E.removeEventListener("dispose",T),M(E)}function R(U){const E=n.get(U);if(E.__webglInit===void 0)return;const K=U.source,ne=h.get(K);if(ne){const ye=ne[E.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&S(U),Object.keys(ne).length===0&&h.delete(K)}n.remove(U)}function S(U){const E=n.get(U);i.deleteTexture(E.__webglTexture);const K=U.source,ne=h.get(K);delete ne[E.__cacheKey],o.memory.textures--}function M(U){const E=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let ye=0;ye<E.__webglFramebuffer[ne].length;ye++)i.deleteFramebuffer(E.__webglFramebuffer[ne][ye]);else i.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[ne]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const K=U.textures;for(let ne=0,ye=K.length;ne<ye;ne++){const ie=n.get(K[ne]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(K[ne])}n.remove(U)}let D=0;function L(){D=0}function F(){const U=D;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),D+=1,U}function z(U){const E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function O(U,E){const K=n.get(U);if(U.isVideoTexture&&ht(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){const ne=U.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(K,U,E);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function k(U,E){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){se(K,U,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function ee(U,E){const K=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){se(K,U,E);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function J(U,E){const K=n.get(U);if(U.version>0&&K.__version!==U.version){fe(K,U,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}const ge={[Po]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},pe={[ln]:i.NEAREST,[fp]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},He={[mp]:i.NEVER,[Mp]:i.ALWAYS,[gp]:i.LESS,[Rh]:i.LEQUAL,[vp]:i.EQUAL,[yp]:i.GEQUAL,[_p]:i.GREATER,[xp]:i.NOTEQUAL};function We(U,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Pn||E.magFilter===el||E.magFilter===qo||E.magFilter===cr||E.minFilter===Pn||E.minFilter===el||E.minFilter===qo||E.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ge[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ge[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ge[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,pe[E.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,He[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==qo&&E.minFilter!==cr||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function rt(U,E){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",b));const ne=E.source;let ye=h.get(ne);ye===void 0&&(ye={},h.set(ne,ye));const ie=z(E);if(ie!==U.__cacheKey){ye[ie]===void 0&&(ye[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ye[ie].usedTimes++;const nt=ye[U.__cacheKey];nt!==void 0&&(ye[U.__cacheKey].usedTimes--,nt.usedTimes===0&&S(E)),U.__cacheKey=ie,U.__webglTexture=ye[ie].texture}return K}function mt(U,E,K){return Math.floor(Math.floor(U/K)/E)}function bt(U,E,K,ne){const ie=U.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,ne,E.data);else{ie.sort((we,Ge)=>we.start-Ge.start);let nt=0;for(let we=1;we<ie.length;we++){const Ge=ie[nt],ut=ie[we],Ke=Ge.start+Ge.count,Be=mt(ut.start,E.width,4),_t=mt(Ge.start,E.width,4);ut.start<=Ke+1&&Be===_t&&mt(ut.start+ut.count-1,E.width,4)===Be?Ge.count=Math.max(Ge.count,ut.start+ut.count-Ge.start):(++nt,ie[nt]=ut)}ie.length=nt+1;const Ae=i.getParameter(i.UNPACK_ROW_LENGTH),je=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let we=0,Ge=ie.length;we<Ge;we++){const ut=ie[we],Ke=Math.floor(ut.start/4),Be=Math.ceil(ut.count/4),_t=Ke%E.width,W=Math.floor(Ke/E.width),Pe=Be,Ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),t.texSubImage2D(i.TEXTURE_2D,0,_t,W,Pe,Ie,K,ne,E.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function se(U,E,K){let ne=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=i.TEXTURE_3D);const ye=rt(U,E),ie=E.source;t.bindTexture(ne,U.__webglTexture,i.TEXTURE0+K);const nt=n.get(ie);if(ie.version!==nt.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);const Ae=jt.getPrimaries(jt.workingColorSpace),je=E.colorSpace===Dr?null:jt.getPrimaries(E.colorSpace),st=E.colorSpace===Dr||Ae===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let we=v(E.image,!1,r.maxTextureSize);we=en(E,we);const Ge=s.convert(E.format,E.colorSpace),ut=s.convert(E.type);let Ke=x(E.internalFormat,Ge,ut,E.colorSpace,E.isVideoTexture);We(ne,E);let Be;const _t=E.mipmaps,W=E.isVideoTexture!==!0,Pe=nt.__version===void 0||ye===!0,Ie=ie.dataReady,Ye=A(E,we);if(E.isDepthTexture)Ke=_(E.format===Io,E.type),Pe&&(W?t.texStorage2D(i.TEXTURE_2D,1,Ke,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Ke,we.width,we.height,0,Ge,ut,null));else if(E.isDataTexture)if(_t.length>0){W&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,_t[0].width,_t[0].height);for(let Re=0,me=_t.length;Re<me;Re++)Be=_t[Re],W?Ie&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Be.width,Be.height,Ge,ut,Be.data):t.texImage2D(i.TEXTURE_2D,Re,Ke,Be.width,Be.height,0,Ge,ut,Be.data);E.generateMipmaps=!1}else W?(Pe&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,we.width,we.height),Ie&&bt(E,we,Ge,ut)):t.texImage2D(i.TEXTURE_2D,0,Ke,we.width,we.height,0,Ge,ut,we.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){W&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Ke,_t[0].width,_t[0].height,we.depth);for(let Re=0,me=_t.length;Re<me;Re++)if(Be=_t[Re],E.format!==Ui)if(Ge!==null)if(W){if(Ie)if(E.layerUpdates.size>0){const Te=Ju(Be.width,Be.height,E.format,E.type);for(const St of E.layerUpdates){const Vt=Be.data.subarray(St*Te/Be.data.BYTES_PER_ELEMENT,(St+1)*Te/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,St,Be.width,Be.height,1,Ge,Vt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,Be.width,Be.height,we.depth,Ge,Be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,Ke,Be.width,Be.height,we.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,Be.width,Be.height,we.depth,Ge,ut,Be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,Ke,Be.width,Be.height,we.depth,0,Ge,ut,Be.data)}else{W&&Pe&&t.texStorage2D(i.TEXTURE_2D,Ye,Ke,_t[0].width,_t[0].height);for(let Re=0,me=_t.length;Re<me;Re++)Be=_t[Re],E.format!==Ui?Ge!==null?W?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,Be.width,Be.height,Ge,Be.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,Ke,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ie&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Be.width,Be.height,Ge,ut,Be.data):t.texImage2D(i.TEXTURE_2D,Re,Ke,Be.width,Be.height,0,Ge,ut,Be.data)}else if(E.isDataArrayTexture)if(W){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Ke,we.width,we.height,we.depth),Ie)if(E.layerUpdates.size>0){const Re=Ju(we.width,we.height,E.format,E.type);for(const me of E.layerUpdates){const Te=we.data.subarray(me*Re/we.data.BYTES_PER_ELEMENT,(me+1)*Re/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,we.width,we.height,1,Ge,ut,Te)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ge,ut,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,we.width,we.height,we.depth,0,Ge,ut,we.data);else if(E.isData3DTexture)W?(Pe&&t.texStorage3D(i.TEXTURE_3D,Ye,Ke,we.width,we.height,we.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ge,ut,we.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,we.width,we.height,we.depth,0,Ge,ut,we.data);else if(E.isFramebufferTexture){if(Pe)if(W)t.texStorage2D(i.TEXTURE_2D,Ye,Ke,we.width,we.height);else{let Re=we.width,me=we.height;for(let Te=0;Te<Ye;Te++)t.texImage2D(i.TEXTURE_2D,Te,Ke,Re,me,0,Ge,ut,null),Re>>=1,me>>=1}}else if(_t.length>0){if(W&&Pe){const Re=Ht(_t[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Ke,Re.width,Re.height)}for(let Re=0,me=_t.length;Re<me;Re++)Be=_t[Re],W?Ie&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Ge,ut,Be):t.texImage2D(i.TEXTURE_2D,Re,Ke,Ge,ut,Be);E.generateMipmaps=!1}else if(W){if(Pe){const Re=Ht(we);t.texStorage2D(i.TEXTURE_2D,Ye,Ke,Re.width,Re.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,ut,we)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Ge,ut,we);m(E)&&p(ne),nt.__version=ie.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function fe(U,E,K){if(E.image.length!==6)return;const ne=rt(U,E),ye=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+K);const ie=n.get(ye);if(ye.version!==ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+K);const nt=jt.getPrimaries(jt.workingColorSpace),Ae=E.colorSpace===Dr?null:jt.getPrimaries(E.colorSpace),je=E.colorSpace===Dr||nt===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,Ge=[];for(let me=0;me<6;me++)!st&&!we?Ge[me]=v(E.image[me],!0,r.maxCubemapSize):Ge[me]=we?E.image[me].image:E.image[me],Ge[me]=en(E,Ge[me]);const ut=Ge[0],Ke=s.convert(E.format,E.colorSpace),Be=s.convert(E.type),_t=x(E.internalFormat,Ke,Be,E.colorSpace),W=E.isVideoTexture!==!0,Pe=ie.__version===void 0||ne===!0,Ie=ye.dataReady;let Ye=A(E,ut);We(i.TEXTURE_CUBE_MAP,E);let Re;if(st){W&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_t,ut.width,ut.height);for(let me=0;me<6;me++){Re=Ge[me].mipmaps;for(let Te=0;Te<Re.length;Te++){const St=Re[Te];E.format!==Ui?Ke!==null?W?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te,0,0,St.width,St.height,Ke,St.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te,_t,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te,0,0,St.width,St.height,Ke,Be,St.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te,_t,St.width,St.height,0,Ke,Be,St.data)}}}else{if(Re=E.mipmaps,W&&Pe){Re.length>0&&Ye++;const me=Ht(Ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,_t,me.width,me.height)}for(let me=0;me<6;me++)if(we){W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge[me].width,Ge[me].height,Ke,Be,Ge[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,_t,Ge[me].width,Ge[me].height,0,Ke,Be,Ge[me].data);for(let Te=0;Te<Re.length;Te++){const Vt=Re[Te].image[me].image;W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te+1,0,0,Vt.width,Vt.height,Ke,Be,Vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te+1,_t,Vt.width,Vt.height,0,Ke,Be,Vt.data)}}else{W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ke,Be,Ge[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,_t,Ke,Be,Ge[me]);for(let Te=0;Te<Re.length;Te++){const St=Re[Te];W?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te+1,0,0,Ke,Be,St.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te+1,_t,Ke,Be,St.image[me])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ie.__version=ye.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function ke(U,E,K,ne,ye,ie){const nt=s.convert(K.format,K.colorSpace),Ae=s.convert(K.type),je=x(K.internalFormat,nt,Ae,K.colorSpace),st=n.get(E),we=n.get(K);if(we.__renderTarget=E,!st.__hasExternalTextures){const Ge=Math.max(1,E.width>>ie),ut=Math.max(1,E.height>>ie);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,ie,je,Ge,ut,E.depth,0,nt,Ae,null):t.texImage2D(ye,ie,je,Ge,ut,0,nt,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),$e(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ye,we.__webglTexture,0,Et(E)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ye,we.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(U,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){const ne=E.depthTexture,ye=ne&&ne.isDepthTexture?ne.type:null,ie=_(E.stencilBuffer,ye),nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Et(E);$e(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ie,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ie,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,U)}else{const ne=E.textures;for(let ye=0;ye<ne.length;ye++){const ie=ne[ye],nt=s.convert(ie.format,ie.colorSpace),Ae=s.convert(ie.type),je=x(ie.internalFormat,nt,Ae,ie.colorSpace),st=Et(E);K&&$e(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,je,E.width,E.height):$e(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,je,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,je,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(E.depthTexture);ne.__renderTarget=E,(!ne.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const ye=ne.__webglTexture,ie=Et(E);if(E.depthTexture.format===Lo)$e(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0);else if(E.depthTexture.format===Io)$e(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Me(U){const E=n.get(U),K=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){const ne=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){const ye=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ye)};ne.addEventListener("dispose",ye),E.__depthDisposeCallback=ye}E.__boundDepthTexture=ne}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");const ne=U.texture.mipmaps;ne&&ne.length>0?De(E.__webglFramebuffer[0],U):De(E.__webglFramebuffer,U)}else if(K){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=i.createRenderbuffer(),qe(E.__webglDepthbuffer[ne],U,!1);else{const ye=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,ie)}}else{const ne=U.texture.mipmaps;if(ne&&ne.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),qe(E.__webglDepthbuffer,U,!1);else{const ye=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(U,E,K){const ne=n.get(U);E!==void 0&&ke(ne.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Me(U)}function P(U){const E=U.texture,K=n.get(U),ne=n.get(E);U.addEventListener("dispose",T);const ye=U.textures,ie=U.isWebGLCubeRenderTarget===!0,nt=ye.length>1;if(nt||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=E.version,o.memory.textures++),ie){K.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[Ae]=[];for(let je=0;je<E.mipmaps.length;je++)K.__webglFramebuffer[Ae][je]=i.createFramebuffer()}else K.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ae=0;Ae<E.mipmaps.length;Ae++)K.__webglFramebuffer[Ae]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(nt)for(let Ae=0,je=ye.length;Ae<je;Ae++){const st=n.get(ye[Ae]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&$e(U)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ye.length;Ae++){const je=ye[Ae];K.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ae]);const st=s.convert(je.format,je.colorSpace),we=s.convert(je.type),Ge=x(je.internalFormat,st,we,je.colorSpace,U.isXRRenderTarget===!0),ut=Et(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Ge,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),We(i.TEXTURE_CUBE_MAP,E);for(let Ae=0;Ae<6;Ae++)if(E.mipmaps&&E.mipmaps.length>0)for(let je=0;je<E.mipmaps.length;je++)ke(K.__webglFramebuffer[Ae][je],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je);else ke(K.__webglFramebuffer[Ae],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(nt){for(let Ae=0,je=ye.length;Ae<je;Ae++){const st=ye[Ae],we=n.get(st);let Ge=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ge=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ge,we.__webglTexture),We(Ge,st),ke(K.__webglFramebuffer,U,st,i.COLOR_ATTACHMENT0+Ae,Ge,0),m(st)&&p(Ge)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ne.__webglTexture),We(Ae,E),E.mipmaps&&E.mipmaps.length>0)for(let je=0;je<E.mipmaps.length;je++)ke(K.__webglFramebuffer[je],U,E,i.COLOR_ATTACHMENT0,Ae,je);else ke(K.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,Ae,0);m(E)&&p(Ae),t.unbindTexture()}U.depthBuffer&&Me(U)}function be(U){const E=U.textures;for(let K=0,ne=E.length;K<ne;K++){const ye=E[K];if(m(ye)){const ie=y(U),nt=n.get(ye).__webglTexture;t.bindTexture(ie,nt),p(ie),t.unbindTexture()}}}const le=[],Oe=[];function Ue(U){if(U.samples>0){if($e(U)===!1){const E=U.textures,K=U.width,ne=U.height;let ye=i.COLOR_BUFFER_BIT;const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=n.get(U),Ae=E.length>1;if(Ae)for(let st=0;st<E.length;st++)t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);const je=U.texture.mipmaps;je&&je.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let st=0;st<E.length;st++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,nt.__webglColorRenderbuffer[st]);const we=n.get(E[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,K,ne,0,0,K,ne,ye,i.NEAREST),c===!0&&(le.length=0,Oe.length=0,le.push(i.COLOR_ATTACHMENT0+st),U.depthBuffer&&U.resolveDepthBuffer===!1&&(le.push(ie),Oe.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Oe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let st=0;st<E.length;st++){t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,nt.__webglColorRenderbuffer[st]);const we=n.get(E[st]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(U){return Math.min(r.maxSamples,U.samples)}function $e(U){const E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(U){const E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function en(U,E){const K=U.colorSpace,ne=U.format,ye=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Br&&K!==Dr&&(jt.getTransfer(K)===rn?(ne!==Ui||ye!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),E}function Ht(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=ee,this.setTextureCube=J,this.rebindTextures=j,this.setupRenderTarget=P,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=$e}function kx(i,e){function t(n,r=Dr){let s;const o=jt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===Or)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===wh)return i.RGB;if(n===Ui)return i.RGBA;if(n===Lo)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Kc)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Da||n===La)if(o===rn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===oc||n===ac||n===lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===uc||n===fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cc||n===uc)return o===rn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===dc||n===pc||n===mc||n===gc||n===vc||n===_c||n===xc||n===yc||n===Mc||n===Sc||n===bc||n===Ec||n===Tc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===rn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Ac||n===Rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wc)return o===rn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===Dc||n===Lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Cc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new kh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:zx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dn(new Vo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gx extends qs{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Vx,p={},y=t.getContextAttributes();let x=null,_=null;const A=[],b=[],T=new Fe;let R=null;const S=new Mi;S.viewport=new vn;const M=new Mi;M.viewport=new vn;const D=[S,M],L=new c0;let F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=A[se];return fe===void 0&&(fe=new Ml,A[se]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=A[se];return fe===void 0&&(fe=new Ml,A[se]=fe),fe.getGripSpace()},this.getHand=function(se){let fe=A[se];return fe===void 0&&(fe=new Ml,A[se]=fe),fe.getHandSpace()};function O(se){const fe=b.indexOf(se.inputSource);if(fe===-1)return;const ke=A[fe];ke!==void 0&&(ke.update(se.inputSource,se.frame,l||o),ke.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",ee);for(let se=0;se<A.length;se++){const fe=b[se];fe!==null&&(b[se]=null,A[se].disconnect(fe))}F=null,z=null,m.reset();for(const se in p)delete p[se];e.setRenderTarget(x),d=null,h=null,f=null,r=null,_=null,bt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",k),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,qe=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=y.stencil?Io:Lo,qe=y.stencil?Do:Or);const Me={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Me),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new bn(h.textureWidth,h.textureHeight,{format:Ui,type:Yn,depthTexture:new $a(h.textureWidth,h.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ke={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bn(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),bt.setContext(r),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(se){for(let fe=0;fe<se.removed.length;fe++){const ke=se.removed[fe],qe=b.indexOf(ke);qe>=0&&(b[qe]=null,A[qe].disconnect(ke))}for(let fe=0;fe<se.added.length;fe++){const ke=se.added[fe];let qe=b.indexOf(ke);if(qe===-1){for(let Me=0;Me<A.length;Me++)if(Me>=b.length){b.push(ke),qe=Me;break}else if(b[Me]===null){b[Me]=ke,qe=Me;break}if(qe===-1)break}const De=A[qe];De&&De.connect(ke)}}const J=new Y,ge=new Y;function pe(se,fe,ke){J.setFromMatrixPosition(fe.matrixWorld),ge.setFromMatrixPosition(ke.matrixWorld);const qe=J.distanceTo(ge),De=fe.projectionMatrix.elements,Me=ke.projectionMatrix.elements,j=De[14]/(De[10]-1),P=De[14]/(De[10]+1),be=(De[9]+1)/De[5],le=(De[9]-1)/De[5],Oe=(De[8]-1)/De[0],Ue=(Me[8]+1)/Me[0],Et=j*Oe,$e=j*Ue,ht=qe/(-Oe+Ue),en=ht*-Oe;if(fe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(en),se.translateZ(ht),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),De[10]===-1)se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ht=j+ht,U=P+ht,E=Et-en,K=$e+(qe-en),ne=be*P/U*Ht,ye=le*P/U*Ht;se.projectionMatrix.makePerspective(E,K,ne,ye,Ht,U),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function He(se,fe){fe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let fe=se.near,ke=se.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(ke=m.depthFar)),L.near=M.near=S.near=fe,L.far=M.far=S.far=ke,(F!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,z=L.far),L.layers.mask=se.layers.mask|6,S.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;const qe=se.parent,De=L.cameras;He(L,qe);for(let Me=0;Me<De.length;Me++)He(De[Me],qe);De.length===2?pe(L,S,M):L.projectionMatrix.copy(S.projectionMatrix),We(se,L,qe)};function We(se,fe,ke){ke===null?se.matrix.copy(fe.matrixWorld):(se.matrix.copy(ke.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=No*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(se){return p[se]};let rt=null;function mt(se,fe){if(u=fe.getViewerPose(l||o),g=fe,u!==null){const ke=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let qe=!1;ke.length!==L.cameras.length&&(L.cameras.length=0,qe=!0);for(let P=0;P<ke.length;P++){const be=ke[P];let le=null;if(d!==null)le=d.getViewport(be);else{const Ue=f.getViewSubImage(h,be);le=Ue.viewport,P===0&&(e.setRenderTargetTextures(_,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(_))}let Oe=D[P];Oe===void 0&&(Oe=new Mi,Oe.layers.enable(P),Oe.viewport=new vn,D[P]=Oe),Oe.matrix.fromArray(be.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(be.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(le.x,le.y,le.width,le.height),P===0&&(L.matrix.copy(Oe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),qe===!0&&L.cameras.push(Oe)}const De=r.enabledFeatures;if(De&&De.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const P=f.getDepthInformation(ke[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(De&&De.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<ke.length;P++){const be=ke[P].camera;if(be){let le=p[be];le||(le=new kh,p[be]=le);const Oe=f.getCameraImage(be);le.sourceTexture=Oe}}}}for(let ke=0;ke<A.length;ke++){const qe=b[ke],De=A[ke];qe!==null&&De!==void 0&&De.update(qe,fe,l||o)}rt&&rt(se,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}const bt=new Kh;bt.setAnimationLoop(mt),this.setAnimationLoop=function(se){rt=se},this.dispose=function(){}}}const Yr=new Wi,Wx=new At;function Xx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Yr.copy(_),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),m.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(Yr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $x(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(y,A);const b=e.render.frame;s[y.id]!==b&&(h(y),s[y.id]=b)}function u(y){const x=f();y.__bindingPointIndex=x;const _=i.createBuffer(),A=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const x=r[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,T=_.length;b<T;b++){const R=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,M=R.length;S<M;S++){const D=R[S];if(d(D,b,S,A)===!0){const L=D.__offset,F=Array.isArray(D.value)?D.value:[D.value];let z=0;for(let O=0;O<F.length;O++){const k=F[O],ee=v(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+z,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,z),z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,_,A){const b=y.value,T=x+"_"+_;if(A[T]===void 0)return typeof b=="number"||typeof b=="boolean"?A[T]=b:A[T]=b.clone(),!0;{const R=A[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(y){const x=y.uniforms;let _=0;const A=16;for(let T=0,R=x.length;T<R;T++){const S=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,D=S.length;M<D;M++){const L=S[M],F=Array.isArray(L.value)?L.value:[L.value];for(let z=0,O=F.length;z<O;z++){const k=F[z],ee=v(k),J=_%A,ge=J%ee.boundary,pe=J+ge;_+=ge,pe!==0&&A-pe<ee.storage&&(_+=A-pe),L.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=ee.storage}}}const b=_%A;return b>0&&(_+=A-b),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class qx{constructor(e={}){const{canvas:t=Bp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=ei;let b=0,T=0,R=null,S=-1,M=null;const D=new vn,L=new vn;let F=null;const z=new it(0);let O=0,k=t.width,ee=t.height,J=1,ge=null,pe=null;const He=new vn(0,0,k,ee),We=new vn(0,0,k,ee);let rt=!1;const mt=new nu;let bt=!1,se=!1;const fe=new At,ke=new Y,qe=new vn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function j(){return R===null?J:1}let P=n;function be(w,V){return t.getContext(w,V)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xc}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Re,!1),P===null){const V="webgl2";if(P=be(V,w),P===null)throw be(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,Oe,Ue,Et,$e,ht,en,Ht,U,E,K,ne,ye,ie,nt,Ae,je,st,we,Ge,ut,Ke,Be,_t;function W(){le=new i_(P),le.init(),Ke=new kx(P,le),Oe=new Kv(P,le,e,Ke),Ue=new Ox(P,le),Oe.reversedDepthBuffer&&h&&Ue.buffers.depth.setReversed(!0),Et=new o_(P),$e=new Ex,ht=new Bx(P,le,Ue,$e,Oe,Ke,Et),en=new Jv(_),Ht=new n_(_),U=new h0(P),Be=new Yv(P,U),E=new r_(P,U,Et,Be),K=new l_(P,E,U,Et),we=new a_(P,Oe,ht),Ae=new Zv($e),ne=new bx(_,en,Ht,le,Oe,Be,Ae),ye=new Xx(_,$e),ie=new wx,nt=new Lx(le),st=new qv(_,en,Ht,Ue,K,d,c),je=new Ux(_,K,Oe),_t=new $x(P,Et,Oe,Ue),Ge=new jv(P,le,Et),ut=new s_(P,le,Et),Et.programs=ne.programs,_.capabilities=Oe,_.extensions=le,_.properties=$e,_.renderLists=ie,_.shadowMap=je,_.state=Ue,_.info=Et}W();const Pe=new Gx(_,P);this.xr=Pe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(k,ee,!1))},this.getSize=function(w){return w.set(k,ee)},this.setSize=function(w,V,Z=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,ee=V,t.width=Math.floor(w*J),t.height=Math.floor(V*J),Z===!0&&(t.style.width=w+"px",t.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(k*J,ee*J).floor()},this.setDrawingBufferSize=function(w,V,Z){k=w,ee=V,J=Z,t.width=Math.floor(w*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(He)},this.setViewport=function(w,V,Z,H){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,V,Z,H),Ue.viewport(D.copy(He).multiplyScalar(J).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,V,Z,H){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,V,Z,H),Ue.scissor(L.copy(We).multiplyScalar(J).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){Ue.setScissorTest(rt=w)},this.setOpaqueSort=function(w){ge=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,Z=!0){let H=0;if(w){let B=!1;if(R!==null){const N=R.texture.format;B=N===Jc||N===Zc||N===Kc}if(B){const N=R.texture.type,I=N===Yn||N===Or||N===Hs||N===Do||N===qc||N===Yc,Q=st.getClearColor(),ae=st.getClearAlpha(),q=Q.r,ve=Q.g,Ce=Q.b;I?(g[0]=q,g[1]=ve,g[2]=Ce,g[3]=ae,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=q,v[1]=ve,v[2]=Ce,v[3]=ae,P.clearBufferiv(P.COLOR,0,v))}else H|=P.COLOR_BUFFER_BIT}V&&(H|=P.DEPTH_BUFFER_BIT),Z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),st.dispose(),ie.dispose(),nt.dispose(),$e.dispose(),en.dispose(),Ht.dispose(),K.dispose(),Be.dispose(),_t.dispose(),ne.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",In),Pe.removeEventListener("sessionend",rs),Si.stop()};function Ie(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=Et.autoReset,V=je.enabled,Z=je.autoUpdate,H=je.needsUpdate,B=je.type;W(),Et.autoReset=w,je.enabled=V,je.autoUpdate=Z,je.needsUpdate=H,je.type=B}function Re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function me(w){const V=w.target;V.removeEventListener("dispose",me),Te(V)}function Te(w){St(w),$e.remove(w)}function St(w){const V=$e.get(w).programs;V!==void 0&&(V.forEach(function(Z){ne.releaseProgram(Z)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,Z,H,B,N){V===null&&(V=De);const I=B.isMesh&&B.matrixWorld.determinant()<0,Q=Ze(w,V,Z,H,B);Ue.setMaterial(H,I);let ae=Z.index,q=1;if(H.wireframe===!0){if(ae=E.getWireframeAttribute(Z),ae===void 0)return;q=2}const ve=Z.drawRange,Ce=Z.attributes.position;let Je=ve.start*q,xt=(ve.start+ve.count)*q;N!==null&&(Je=Math.max(Je,N.start*q),xt=Math.min(xt,(N.start+N.count)*q)),ae!==null?(Je=Math.max(Je,0),xt=Math.min(xt,ae.count)):Ce!=null&&(Je=Math.max(Je,0),xt=Math.min(xt,Ce.count));const dt=xt-Je;if(dt<0||dt===1/0)return;Be.setup(B,H,Q,Z,ae);let yt,ot=Ge;if(ae!==null&&(yt=U.get(ae),ot=ut,ot.setIndex(yt)),B.isMesh)H.wireframe===!0?(Ue.setLineWidth(H.wireframeLinewidth*j()),ot.setMode(P.LINES)):ot.setMode(P.TRIANGLES);else if(B.isLine){let Ve=H.linewidth;Ve===void 0&&(Ve=1),Ue.setLineWidth(Ve*j()),B.isLineSegments?ot.setMode(P.LINES):B.isLineLoop?ot.setMode(P.LINE_LOOP):ot.setMode(P.LINE_STRIP)}else B.isPoints?ot.setMode(P.POINTS):B.isSprite&&ot.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))ot.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ve=B._multiDrawStarts,pt=B._multiDrawCounts,Mt=B._multiDrawCount,Rt=ae?U.get(ae).bytesPerElement:1,Gt=$e.get(H).currentProgram.getUniforms();for(let Jt=0;Jt<Mt;Jt++)Gt.setValue(P,"_gl_DrawID",Jt),ot.render(Ve[Jt]/Rt,pt[Jt])}else if(B.isInstancedMesh)ot.renderInstances(Je,dt,B.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pt=Math.min(Z.instanceCount,Ve);ot.renderInstances(Je,dt,pt)}else ot.render(Je,dt)};function Vt(w,V,Z){w.transparent===!0&&w.side===Cn&&w.forceSinglePass===!1?(w.side=jn,w.needsUpdate=!0,mr(w,V,Z),w.side=Gi,w.needsUpdate=!0,mr(w,V,Z),w.side=Cn):mr(w,V,Z)}this.compile=function(w,V,Z=null){Z===null&&(Z=w),p=nt.get(Z),p.init(V),x.push(p),Z.traverseVisible(function(B){B.isLight&&B.layers.test(V.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),w!==Z&&w.traverseVisible(function(B){B.isLight&&B.layers.test(V.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const H=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const N=B.material;if(N)if(Array.isArray(N))for(let I=0;I<N.length;I++){const Q=N[I];Vt(Q,Z,B),H.add(Q)}else Vt(N,Z,B),H.add(N)}),p=x.pop(),H},this.compileAsync=function(w,V,Z=null){const H=this.compile(w,V,Z);return new Promise(B=>{function N(){if(H.forEach(function(I){$e.get(I).currentProgram.isReady()&&H.delete(I)}),H.size===0){B(w);return}setTimeout(N,10)}le.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let Ut=null;function kn(w){Ut&&Ut(w)}function In(){Si.stop()}function rs(){Si.start()}const Si=new Kh;Si.setAnimationLoop(kn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(w){Ut=w,Pe.setAnimationLoop(w),w===null?Si.stop():Si.start()},Pe.addEventListener("sessionstart",In),Pe.addEventListener("sessionend",rs),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(V),V=Pe.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,V,R),p=nt.get(w,x.length),p.init(V),x.push(p),fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),mt.setFromProjectionMatrix(fe,Vi,V.reversedDepth),se=this.localClippingEnabled,bt=Ae.init(this.clippingPlanes,se),m=ie.get(w,y.length),m.init(),y.push(m),Pe.enabled===!0&&Pe.isPresenting===!0){const N=_.xr.getDepthSensingMesh();N!==null&&bi(N,V,-1/0,_.sortObjects)}bi(w,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ge,pe),Me=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Me&&st.addToRenderList(m,w),this.info.render.frame++,bt===!0&&Ae.beginShadows();const Z=p.state.shadowsArray;je.render(Z,w,V),bt===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,B=m.transmissive;if(p.setupLights(),V.isArrayCamera){const N=V.cameras;if(B.length>0)for(let I=0,Q=N.length;I<Q;I++){const ae=N[I];pi(H,B,w,ae)}Me&&st.render(w);for(let I=0,Q=N.length;I<Q;I++){const ae=N[I];kr(m,w,ae,ae.viewport)}}else B.length>0&&pi(H,B,w,V),Me&&st.render(w),kr(m,w,V);R!==null&&T===0&&(ht.updateMultisampleRenderTarget(R),ht.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,V),Be.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],bt===!0&&Ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function bi(w,V,Z,H){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||mt.intersectsSprite(w)){H&&qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const I=K.update(w),Q=w.material;Q.visible&&m.push(w,I,Q,Z,qe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||mt.intersectsObject(w))){const I=K.update(w),Q=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qe.copy(w.boundingSphere.center)):(I.boundingSphere===null&&I.computeBoundingSphere(),qe.copy(I.boundingSphere.center)),qe.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(Q)){const ae=I.groups;for(let q=0,ve=ae.length;q<ve;q++){const Ce=ae[q],Je=Q[Ce.materialIndex];Je&&Je.visible&&m.push(w,I,Je,Z,qe.z,Ce)}}else Q.visible&&m.push(w,I,Q,Z,qe.z,null)}}const N=w.children;for(let I=0,Q=N.length;I<Q;I++)bi(N[I],V,Z,H)}function kr(w,V,Z,H){const B=w.opaque,N=w.transmissive,I=w.transparent;p.setupLightsView(Z),bt===!0&&Ae.setGlobalState(_.clippingPlanes,Z),H&&Ue.viewport(D.copy(H)),B.length>0&&dr(B,V,Z),N.length>0&&dr(N,V,Z),I.length>0&&dr(I,V,Z),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function pi(w,V,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?gn:Yn,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const N=p.state.transmissionRenderTarget[H.id],I=H.viewport||D;N.setSize(I.z*_.transmissionResolutionScale,I.w*_.transmissionResolutionScale);const Q=_.getRenderTarget(),ae=_.getActiveCubeFace(),q=_.getActiveMipmapLevel();_.setRenderTarget(N),_.getClearColor(z),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Me&&st.render(Z);const ve=_.toneMapping;_.toneMapping=Fr;const Ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),bt===!0&&Ae.setGlobalState(_.clippingPlanes,H),dr(w,Z,H),ht.updateMultisampleRenderTarget(N),ht.updateRenderTargetMipmap(N),le.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let xt=0,dt=V.length;xt<dt;xt++){const yt=V[xt],ot=yt.object,Ve=yt.geometry,pt=yt.material,Mt=yt.group;if(pt.side===Cn&&ot.layers.test(H.layers)){const Rt=pt.side;pt.side=jn,pt.needsUpdate=!0,pr(ot,Z,H,Ve,pt,Mt),pt.side=Rt,pt.needsUpdate=!0,Je=!0}}Je===!0&&(ht.updateMultisampleRenderTarget(N),ht.updateRenderTargetMipmap(N))}_.setRenderTarget(Q,ae,q),_.setClearColor(z,O),Ce!==void 0&&(H.viewport=Ce),_.toneMapping=ve}function dr(w,V,Z){const H=V.isScene===!0?V.overrideMaterial:null;for(let B=0,N=w.length;B<N;B++){const I=w[B],Q=I.object,ae=I.geometry,q=I.group;let ve=I.material;ve.allowOverride===!0&&H!==null&&(ve=H),Q.layers.test(Z.layers)&&pr(Q,V,Z,ae,ve,q)}}function pr(w,V,Z,H,B,N){w.onBeforeRender(_,V,Z,H,B,N),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,V,Z,H,w,N),B.transparent===!0&&B.side===Cn&&B.forceSinglePass===!1?(B.side=jn,B.needsUpdate=!0,_.renderBufferDirect(Z,V,H,B,w,N),B.side=Gi,B.needsUpdate=!0,_.renderBufferDirect(Z,V,H,B,w,N),B.side=Cn):_.renderBufferDirect(Z,V,H,B,w,N),w.onAfterRender(_,V,Z,H,B,N)}function mr(w,V,Z){V.isScene!==!0&&(V=De);const H=$e.get(w),B=p.state.lights,N=p.state.shadowsArray,I=B.state.version,Q=ne.getParameters(w,B.state,N,V,Z),ae=ne.getProgramCacheKey(Q);let q=H.programs;H.environment=w.isMeshStandardMaterial?V.environment:null,H.fog=V.fog,H.envMap=(w.isMeshStandardMaterial?Ht:en).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,q===void 0&&(w.addEventListener("dispose",me),q=new Map,H.programs=q);let ve=q.get(ae);if(ve!==void 0){if(H.currentProgram===ve&&H.lightsStateVersion===I)return _e(w,Q),ve}else Q.uniforms=ne.getUniforms(w),w.onBeforeCompile(Q,_),ve=ne.acquireProgram(Q,ae),q.set(ae,ve),H.uniforms=Q.uniforms;const Ce=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ce.clippingPlanes=Ae.uniform),_e(w,Q),H.needsLights=et(w),H.lightsStateVersion=I,H.needsLights&&(Ce.ambientLightColor.value=B.state.ambient,Ce.lightProbe.value=B.state.probe,Ce.directionalLights.value=B.state.directional,Ce.directionalLightShadows.value=B.state.directionalShadow,Ce.spotLights.value=B.state.spot,Ce.spotLightShadows.value=B.state.spotShadow,Ce.rectAreaLights.value=B.state.rectArea,Ce.ltc_1.value=B.state.rectAreaLTC1,Ce.ltc_2.value=B.state.rectAreaLTC2,Ce.pointLights.value=B.state.point,Ce.pointLightShadows.value=B.state.pointShadow,Ce.hemisphereLights.value=B.state.hemi,Ce.directionalShadowMap.value=B.state.directionalShadowMap,Ce.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ce.spotShadowMap.value=B.state.spotShadowMap,Ce.spotLightMatrix.value=B.state.spotLightMatrix,Ce.spotLightMap.value=B.state.spotLightMap,Ce.pointShadowMap.value=B.state.pointShadowMap,Ce.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=ve,H.uniformsList=null,ve}function ce(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Ia.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function _e(w,V){const Z=$e.get(w);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Ze(w,V,Z,H,B){V.isScene!==!0&&(V=De),ht.resetTextureUnits();const N=V.fog,I=H.isMeshStandardMaterial?V.environment:null,Q=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Br,ae=(H.isMeshStandardMaterial?Ht:en).get(H.envMap||I),q=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ve=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ce=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color;let dt=Fr;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(dt=_.toneMapping);const yt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ot=yt!==void 0?yt.length:0,Ve=$e.get(H),pt=p.state.lights;if(bt===!0&&(se===!0||w!==M)){const Kt=w===M&&H.id===S;Ae.setState(H,w,Kt)}let Mt=!1;H.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==pt.state.version||Ve.outputColorSpace!==Q||B.isBatchedMesh&&Ve.batching===!1||!B.isBatchedMesh&&Ve.batching===!0||B.isBatchedMesh&&Ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ve.instancing===!1||!B.isInstancedMesh&&Ve.instancing===!0||B.isSkinnedMesh&&Ve.skinning===!1||!B.isSkinnedMesh&&Ve.skinning===!0||B.isInstancedMesh&&Ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ve.instancingMorph===!1&&B.morphTexture!==null||Ve.envMap!==ae||H.fog===!0&&Ve.fog!==N||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ae.numPlanes||Ve.numIntersection!==Ae.numIntersection)||Ve.vertexAlphas!==q||Ve.vertexTangents!==ve||Ve.morphTargets!==Ce||Ve.morphNormals!==Je||Ve.morphColors!==xt||Ve.toneMapping!==dt||Ve.morphTargetsCount!==ot)&&(Mt=!0):(Mt=!0,Ve.__version=H.version);let Rt=Ve.currentProgram;Mt===!0&&(Rt=mr(H,V,B));let Gt=!1,Jt=!1,xn=!1;const Bt=Rt.getUniforms(),on=Ve.uniforms;if(Ue.useProgram(Rt.program)&&(Gt=!0,Jt=!0,xn=!0),H.id!==S&&(S=H.id,Jt=!0),Gt||M!==w){Ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Bt.setValue(P,"projectionMatrix",w.projectionMatrix),Bt.setValue(P,"viewMatrix",w.matrixWorldInverse);const Qt=Bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(P,ke.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&Bt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Bt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Jt=!0,xn=!0)}if(B.isSkinnedMesh){Bt.setOptional(P,B,"bindMatrix"),Bt.setOptional(P,B,"bindMatrixInverse");const Kt=B.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Bt.setValue(P,"boneTexture",Kt.boneTexture,ht))}B.isBatchedMesh&&(Bt.setOptional(P,B,"batchingTexture"),Bt.setValue(P,"batchingTexture",B._matricesTexture,ht),Bt.setOptional(P,B,"batchingIdTexture"),Bt.setValue(P,"batchingIdTexture",B._indirectTexture,ht),Bt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Bt.setValue(P,"batchingColorTexture",B._colorsTexture,ht));const tn=Z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&we.update(B,Z,Rt),(Jt||Ve.receiveShadow!==B.receiveShadow)&&(Ve.receiveShadow=B.receiveShadow,Bt.setValue(P,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(on.envMap.value=ae,on.flipEnvMap.value=ae.isCubeTexture&&ae.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),Jt&&(Bt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&gt(on,xn),N&&H.fog===!0&&ye.refreshFogUniforms(on,N),ye.refreshMaterialUniforms(on,H,J,ee,p.state.transmissionRenderTarget[w.id]),Ia.upload(P,ce(Ve),on,ht)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ia.upload(P,ce(Ve),on,ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Bt.setValue(P,"center",B.center),Bt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Bt.setValue(P,"normalMatrix",B.normalMatrix),Bt.setValue(P,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Kt=H.uniformsGroups;for(let Qt=0,un=Kt.length;Qt<un;Qt++){const An=Kt[Qt];_t.update(An,Rt),_t.bind(An,Rt)}}return Rt}function gt(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function et(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,V,Z){const H=$e.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=V,$e.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const Z=$e.get(w);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};const at=P.createFramebuffer();this.setRenderTarget=function(w,V=0,Z=0){R=w,b=V,T=Z;let H=!0,B=null,N=!1,I=!1;if(w){const ae=$e.get(w);if(ae.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ae.__webglFramebuffer===void 0)ht.setupRenderTarget(w);else if(ae.__hasExternalTextures)ht.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ce=w.depthTexture;if(ae.__boundDepthTexture!==Ce){if(Ce!==null&&$e.has(Ce)&&(w.width!==Ce.image.width||w.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(w)}}const q=w.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(I=!0);const ve=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ve[V])?B=ve[V][Z]:B=ve[V],N=!0):w.samples>0&&ht.useMultisampledRTT(w)===!1?B=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(ve)?B=ve[Z]:B=ve,D.copy(w.viewport),L.copy(w.scissor),F=w.scissorTest}else D.copy(He).multiplyScalar(J).floor(),L.copy(We).multiplyScalar(J).floor(),F=rt;if(Z!==0&&(B=at),Ue.bindFramebuffer(P.FRAMEBUFFER,B)&&H&&Ue.drawBuffers(w,B),Ue.viewport(D),Ue.scissor(L),Ue.setScissorTest(F),N){const ae=$e.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,ae.__webglTexture,Z)}else if(I){const ae=V;for(let q=0;q<w.textures.length;q++){const ve=$e.get(w.textures[q]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+q,ve.__webglTexture,Z,ae)}}else if(w!==null&&Z!==0){const ae=$e.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ae.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(w,V,Z,H,B,N,I,Q=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&I!==void 0&&(ae=ae[I]),ae){Ue.bindFramebuffer(P.FRAMEBUFFER,ae);try{const q=w.textures[Q],ve=q.format,Ce=q.type;if(!Oe.textureFormatReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-H&&Z>=0&&Z<=w.height-B&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Q),P.readPixels(V,Z,H,B,Ke.convert(ve),Ke.convert(Ce),N))}finally{const q=R!==null?$e.get(R).__webglFramebuffer:null;Ue.bindFramebuffer(P.FRAMEBUFFER,q)}}},this.readRenderTargetPixelsAsync=async function(w,V,Z,H,B,N,I,Q=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&I!==void 0&&(ae=ae[I]),ae)if(V>=0&&V<=w.width-H&&Z>=0&&Z<=w.height-B){Ue.bindFramebuffer(P.FRAMEBUFFER,ae);const q=w.textures[Q],ve=q.format,Ce=q.type;if(!Oe.textureFormatReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.bufferData(P.PIXEL_PACK_BUFFER,N.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Q),P.readPixels(V,Z,H,B,Ke.convert(ve),Ke.convert(Ce),0);const xt=R!==null?$e.get(R).__webglFramebuffer:null;Ue.bindFramebuffer(P.FRAMEBUFFER,xt);const dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kp(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,N),P.deleteBuffer(Je),P.deleteSync(dt),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,Z=0){const H=Math.pow(2,-Z),B=Math.floor(w.image.width*H),N=Math.floor(w.image.height*H),I=V!==null?V.x:0,Q=V!==null?V.y:0;ht.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,I,Q,B,N),Ue.unbindTexture()};const Qe=P.createFramebuffer(),Dt=P.createFramebuffer();this.copyTextureToTexture=function(w,V,Z=null,H=null,B=0,N=null){N===null&&(B!==0?(Uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),N=B,B=0):N=0);let I,Q,ae,q,ve,Ce,Je,xt,dt;const yt=w.isCompressedTexture?w.mipmaps[N]:w.image;if(Z!==null)I=Z.max.x-Z.min.x,Q=Z.max.y-Z.min.y,ae=Z.isBox3?Z.max.z-Z.min.z:1,q=Z.min.x,ve=Z.min.y,Ce=Z.isBox3?Z.min.z:0;else{const tn=Math.pow(2,-B);I=Math.floor(yt.width*tn),Q=Math.floor(yt.height*tn),w.isDataArrayTexture?ae=yt.depth:w.isData3DTexture?ae=Math.floor(yt.depth*tn):ae=1,q=0,ve=0,Ce=0}H!==null?(Je=H.x,xt=H.y,dt=H.z):(Je=0,xt=0,dt=0);const ot=Ke.convert(V.format),Ve=Ke.convert(V.type);let pt;V.isData3DTexture?(ht.setTexture3D(V,0),pt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ht.setTexture2DArray(V,0),pt=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(V,0),pt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);const Mt=P.getParameter(P.UNPACK_ROW_LENGTH),Rt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gt=P.getParameter(P.UNPACK_SKIP_PIXELS),Jt=P.getParameter(P.UNPACK_SKIP_ROWS),xn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,q),P.pixelStorei(P.UNPACK_SKIP_ROWS,ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ce);const Bt=w.isDataArrayTexture||w.isData3DTexture,on=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const tn=$e.get(w),Kt=$e.get(V),Qt=$e.get(tn.__renderTarget),un=$e.get(Kt.__renderTarget);Ue.bindFramebuffer(P.READ_FRAMEBUFFER,Qt.__webglFramebuffer),Ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let An=0;An<ae;An++)Bt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,B,Ce+An),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.get(V).__webglTexture,N,dt+An)),P.blitFramebuffer(q,ve,I,Q,Je,xt,I,Q,P.DEPTH_BUFFER_BIT,P.NEAREST);Ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||$e.has(w)){const tn=$e.get(w),Kt=$e.get(V);Ue.bindFramebuffer(P.READ_FRAMEBUFFER,Qe),Ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,Dt);for(let Qt=0;Qt<ae;Qt++)Bt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,B,Ce+Qt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,B),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Kt.__webglTexture,N,dt+Qt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Kt.__webglTexture,N),B!==0?P.blitFramebuffer(q,ve,I,Q,Je,xt,I,Q,P.COLOR_BUFFER_BIT,P.NEAREST):on?P.copyTexSubImage3D(pt,N,Je,xt,dt+Qt,q,ve,I,Q):P.copyTexSubImage2D(pt,N,Je,xt,q,ve,I,Q);Ue.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(pt,N,Je,xt,dt,I,Q,ae,ot,Ve,yt.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(pt,N,Je,xt,dt,I,Q,ae,ot,yt.data):P.texSubImage3D(pt,N,Je,xt,dt,I,Q,ae,ot,Ve,yt):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,N,Je,xt,I,Q,ot,Ve,yt.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,N,Je,xt,yt.width,yt.height,ot,yt.data):P.texSubImage2D(P.TEXTURE_2D,N,Je,xt,I,Q,ot,Ve,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,xn),N===0&&V.generateMipmaps&&P.generateMipmap(pt),Ue.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ht.setTextureCube(w,0):w.isData3DTexture?ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ht.setTexture2DArray(w,0):ht.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,Ue.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}}class Yx extends s0{constructor(e){super(e),this.type=gn}parse(e){const o=function(R,S){switch(R){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},f=function(R,S,M){S=S||1024;let L=R.pos,F=-1,z=0,O="",k=String.fromCharCode.apply(null,new Uint16Array(R.subarray(L,L+128)));for(;0>(F=k.indexOf(`
`))&&z<S&&L<R.byteLength;)O+=k,z+=k.length,L+=128,k+=String.fromCharCode.apply(null,new Uint16Array(R.subarray(L,L+128)));return-1<F?(R.pos+=z+F+1,O+k.slice(0,F)):!1},h=function(R){const S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,F=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,z={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let O,k;for((R.pos>=R.byteLength||!(O=f(R)))&&o(1,"no header found"),(k=O.match(S))||o(3,"bad initial token"),z.valid|=1,z.programtype=k[1],z.string+=O+`
`;O=f(R),O!==!1;){if(z.string+=O+`
`,O.charAt(0)==="#"){z.comments+=O+`
`;continue}if((k=O.match(M))&&(z.gamma=parseFloat(k[1])),(k=O.match(D))&&(z.exposure=parseFloat(k[1])),(k=O.match(L))&&(z.valid|=2,z.format=k[1]),(k=O.match(F))&&(z.valid|=4,z.height=parseInt(k[1],10),z.width=parseInt(k[2],10)),z.valid&2&&z.valid&4)break}return z.valid&2||o(3,"missing format specifier"),z.valid&4||o(3,"missing image size specifier"),z},d=function(R,S,M){const D=S;if(D<8||D>32767||R[0]!==2||R[1]!==2||R[2]&128)return new Uint8Array(R);D!==(R[2]<<8|R[3])&&o(3,"wrong scanline width");const L=new Uint8Array(4*S*M);L.length||o(4,"unable to allocate buffer space");let F=0,z=0;const O=4*D,k=new Uint8Array(4),ee=new Uint8Array(O);let J=M;for(;J>0&&z<R.byteLength;){z+4>R.byteLength&&o(1),k[0]=R[z++],k[1]=R[z++],k[2]=R[z++],k[3]=R[z++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=D)&&o(3,"bad rgbe scanline format");let ge=0,pe;for(;ge<O&&z<R.byteLength;){pe=R[z++];const We=pe>128;if(We&&(pe-=128),(pe===0||ge+pe>O)&&o(3,"bad scanline data"),We){const rt=R[z++];for(let mt=0;mt<pe;mt++)ee[ge++]=rt}else ee.set(R.subarray(z,z+pe),ge),ge+=pe,z+=pe}const He=D;for(let We=0;We<He;We++){let rt=0;L[F]=ee[We+rt],rt+=D,L[F+1]=ee[We+rt],rt+=D,L[F+2]=ee[We+rt],rt+=D,L[F+3]=ee[We+rt],F+=4}J--}return L},g=function(R,S,M,D){const L=R[S+3],F=Math.pow(2,L-128)/255;M[D+0]=R[S+0]*F,M[D+1]=R[S+1]*F,M[D+2]=R[S+2]*F,M[D+3]=1},v=function(R,S,M,D){const L=R[S+3],F=Math.pow(2,L-128)/255;M[D+0]=na.toHalfFloat(Math.min(R[S+0]*F,65504)),M[D+1]=na.toHalfFloat(Math.min(R[S+1]*F,65504)),M[D+2]=na.toHalfFloat(Math.min(R[S+2]*F,65504)),M[D+3]=na.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=h(m),y=p.width,x=p.height,_=d(m.subarray(m.pos),y,x);let A,b,T;switch(this.type){case di:T=_.length/4;const R=new Float32Array(T*4);for(let M=0;M<T;M++)g(_,M*4,R,M*4);A=R,b=di;break;case gn:T=_.length/4;const S=new Uint16Array(T*4);for(let M=0;M<T;M++)v(_,M*4,S,M*4);A=S,b=gn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:x,data:A,header:p.string,gamma:p.gamma,exposure:p.exposure,type:b}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case di:case gn:o.colorSpace=Br,o.minFilter=Pn,o.magFilter=Pn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}}const C=256,Ls=2,Na=2,bf=4,Ef=4,Tf=4,wf=4,lo=4,Il=8,rr="'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo','NanumGothic',sans-serif";function uu(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Dn(i=C,e=C){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function zt(i,e){const t=Math.round(za.clamp(i,0,1)*255),n=Math.round(za.clamp(e,0,1)*255);return`rgb(255,${t},${n})`}function zo(i,e=2.2,t=null){const n=i.width,r=i.height,s=i.getContext("2d").getImageData(0,0,n,r).data,o=Dn(n,r),a=o.getContext("2d"),c=a.createImageData(n,r),l=t?.cols||1,u=t?.rows||1,f=n/l,h=r/u,d=(g,v)=>(g%v+v)%v;for(let g=0;g<r;g++){const v=g*n,m=Math.min(u-1,Math.floor(g/h)),p=t?Math.floor(m*h):0,y=t?Math.floor((m+1)*h)-1:r-1,x=Math.max(p,g-1)*n,_=Math.min(y,g+1)*n;for(let A=0;A<n;A++){let b,T;if(t){const F=Math.min(l-1,Math.floor(A/f)),z=Math.floor(F*f),O=Math.floor((F+1)*f)-1,k=Math.max(z,A-1),ee=Math.min(O,A+1);b=(s[(v+ee)*4]-s[(v+k)*4])/255,T=(s[(_+A)*4]-s[(x+A)*4])/255}else{const F=d(A+1,n),z=d(A-1,n),O=d(g+1,r),k=d(g-1,r);b=(s[(v+F)*4]-s[(v+z)*4])/255,T=(s[(O*n+A)*4]-s[(k*n+A)*4])/255}let R=-b*e,S=T*e,M=1;const D=Math.hypot(R,S,M)||1;R/=D,S/=D,M/=D;const L=(g*n+A)*4;c.data[L]=Math.round((R*.5+.5)*255),c.data[L+1]=Math.round((S*.5+.5)*255),c.data[L+2]=Math.round((M*.5+.5)*255),c.data[L+3]=255}}return a.putImageData(c,0,0),o}function Pr(i,e,t,n,r,s=.08,o=255,a=0){for(let c=0;c<r;c++){const l=n()*e,u=n()*t,f=.6+n()*1.8,h=n()>.5;i.fillStyle=h?`rgba(${o},${o},${o},${s*n()})`:`rgba(${a},${a},${a},${s*n()})`,i.fillRect(l,u,f,f)}}function sr(i,e,{srgb:t=!1,repeat:n=!0}={}){const r=new _m(i);return t&&(r.colorSpace=ei),n?(r.wrapS=Po,r.wrapT=Po):(r.wrapS=Ni,r.wrapT=Ni),r.magFilter=Pn,r.minFilter=cr,r.generateMipmaps=!0,r.anisotropy=Math.min(16,e?.capabilities?.getMaxAnisotropy?.()||1),r.needsUpdate=!0,r}function jx(){const i=Dn(),e=Dn(),t=Dn();return{A:i,H:e,O:t,a:i.getContext("2d"),h:e.getContext("2d"),o:t.getContext("2d")}}function nn(i,e,t=185,n=.86,r=0){i.a.fillStyle=e,i.a.fillRect(0,0,C,C),i.h.fillStyle=`rgb(${t},${t},${t})`,i.h.fillRect(0,0,C,C),i.o.fillStyle=zt(n,r),i.o.fillRect(0,0,C,C)}function ws(i,e,t=32,n=16){const r=i.a,s=i.h;for(let o=0;o*n<C;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<C+t;l+=t){const u=l+c,f=e();f>.5?r.fillStyle=`rgba(255,255,255,${.02+f*.08})`:r.fillStyle=`rgba(55,40,28,${.03+(1-f)*.1})`,r.fillRect(u+1.5,a+1.5,t-3,n-3);const h=Math.round(150+e()*70);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(u+1.5,a+1.5,t-3,n-3)}r.fillStyle="rgba(52,46,40,0.5)",r.fillRect(0,a,C,2),s.fillStyle="rgb(78,78,78)",s.fillRect(0,a,C,2)}for(let o=0;o*n<C;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<C+c;l+=t)r.fillStyle="rgba(52,46,40,0.45)",r.fillRect(l,a,1.6,n),s.fillStyle="rgb(84,84,84)",s.fillRect(l,a,1.6,n)}}function Af(i,e,t=32,n=.32){const r=i.a,s=i.h;for(let o=0;o<C;o+=t)for(let a=0;a<C;a+=t){const c=e();r.fillStyle=c>.5?`rgba(255,255,255,${.02+c*.06})`:`rgba(40,44,48,${.02+(1-c)*.08})`,r.fillRect(a+1,o+1,t-2,t-2);const l=Math.round(150+e()*60);s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(a+1,o+1,t-2,t-2)}r.fillStyle=`rgba(60,62,60,${n})`,s.fillStyle="rgb(82,82,82)";for(let o=0;o<C;o+=t)r.fillRect(0,o,C,2),s.fillRect(0,o,C,2);for(let o=0;o<C;o+=t)r.fillRect(o,0,2,C),s.fillRect(o,0,2,C)}function co(i,e,t=64,n=32){const r=i.a,s=i.h;for(let o=0;o*n<C;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<C+t;l+=t){const u=e();r.fillStyle=u>.5?`rgba(255,255,255,${.02+u*.07})`:`rgba(60,55,48,${.03+(1-u)*.09})`,r.fillRect(l+c+2,a+2,t-4,n-4);const f=Math.round(140+e()*65);s.fillStyle=`rgb(${f},${f},${f})`,s.fillRect(l+c+2,a+2,t-4,n-4)}r.fillStyle="rgba(88,82,72,0.4)",r.fillRect(0,a,C,2),s.fillStyle="rgb(72,72,72)",s.fillRect(0,a,C,2)}for(let o=0;o*n<C;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<C+c;l+=t)r.fillStyle="rgba(88,82,72,0.35)",r.fillRect(l,a,2,n),s.fillStyle="rgb(80,80,80)",s.fillRect(l,a,2,n)}}function As(i,e,t=128,n=!0){const r=i.a,s=i.h;for(let o=0;o<26;o++){const a=e()*C,c=e()*C,l=12+e()*38;r.fillStyle=e()>.5?"rgba(255,252,245,0.08)":"rgba(80,74,66,0.06)",r.beginPath(),r.arc(a,c,l,0,Math.PI*2),r.fill()}if(n){r.strokeStyle="rgba(92,86,76,0.32)",r.lineWidth=2,s.strokeStyle="rgb(95,95,95)",s.lineWidth=2;for(let o=0;o<C;o+=t)r.beginPath(),r.moveTo(0,o),r.lineTo(C,o),r.stroke(),r.beginPath(),r.moveTo(o,0),r.lineTo(o,C),r.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(C,o),s.stroke(),s.beginPath(),s.moveTo(o,0),s.lineTo(o,C),s.stroke()}}function Rf(i,e){const t=i.a,n=i.h;for(let r=0;r<C;r+=16)t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(r,0,6,C),t.fillStyle="rgba(30,36,40,0.18)",t.fillRect(r+10,0,5,C),n.fillStyle="rgb(226,226,226)",n.fillRect(r,0,6,C),n.fillStyle="rgb(134,134,134)",n.fillRect(r+10,0,5,C);for(let r=0;r<16;r++)t.fillStyle=`rgba(70,64,56,${.04+e()*.05})`,t.fillRect(e()*C,0,3+e()*5,C)}function xi(i,e){const t=i.a;for(let n=0;n<10;n++){const r=e()*C,s=4+e()*10,o=90+e()*110,a=t.createLinearGradient(0,o,0,C);a.addColorStop(0,"rgba(54,48,40,0)"),a.addColorStop(.3,`rgba(54,48,40,${.035+e()*.05})`),a.addColorStop(1,"rgba(40,36,30,0.02)"),t.fillStyle=a,t.fillRect(r,o,s,C-o)}}function kt(i,e,t,n,r,s={}){const{a:o,h:a,o:c}=i,l=s.frameW??6,u=s.frame??"#4a4138",f=s.frameHi??"#8d8475",h=s.mullionsX??1,d=s.mullionsY??0,g=s.glass??["#9cb7cf","#587792","#31485c"];o.fillStyle=u,o.fillRect(e-l,t-l,n+2*l,r+2*l),o.fillStyle=f,o.fillRect(e-l,t-l,n+2*l,2),o.fillRect(e-l,t-l,2,r+2*l);const v=o.createLinearGradient(0,t,0,t+r);v.addColorStop(0,g[0]),v.addColorStop(.45,g[1]),v.addColorStop(1,g[2]),o.fillStyle=v,o.fillRect(e,t,n,r),o.save(),o.beginPath(),o.rect(e,t,n,r),o.clip(),o.globalAlpha=.16,o.fillStyle="#eaf4ff";const m=e+n*(.12+(s.streak??.18)*n);if(o.beginPath(),o.moveTo(m,t),o.lineTo(m+n*.22,t),o.lineTo(m-n*.14,t+r),o.lineTo(m-n*.36,t+r),o.closePath(),o.fill(),o.globalAlpha=.12,o.fillStyle="#0b1723",o.fillRect(e,t+r*.7,n,r*.3),s.warm){const p=o.createLinearGradient(0,t,0,t+r);p.addColorStop(0,"rgba(247,214,154,0.72)"),p.addColorStop(.5,"rgba(208,142,74,0.5)"),p.addColorStop(1,"rgba(92,58,34,0.5)"),o.fillStyle=p,o.fillRect(e,t,n,r),o.globalAlpha=.35,o.fillStyle="#3a2a1c";for(let y=t+r*.4;y<t+r;y+=26)o.fillRect(e+4,y,n-8,3)}if(o.restore(),c.fillStyle=zt(.46,.38),c.fillRect(e-l,t-l,n+2*l,r+2*l),c.fillStyle=zt(.08,.65),c.fillRect(e,t,n,r),s.blinds){const p=r*(.26+(s.blindDepth??.2)*.25);o.fillStyle=s.blindColor||"rgba(226,224,216,0.8)",o.fillRect(e,t,n,p);for(let y=t+4;y<t+p;y+=7)o.fillStyle="rgba(74,80,86,0.32)",o.fillRect(e,y,n,1.6);c.fillStyle=zt(.55,.1),c.fillRect(e,t,n,p)}if(s.curtain){o.fillStyle=s.curtain;const p=n*.23;o.fillRect(e,t,p,r),o.fillRect(e+n-p,t,p,r),o.fillStyle="rgba(60,48,36,0.18)";for(let y=1;y<4;y++)o.fillRect(e+p*y/4,t,2,r),o.fillRect(e+n-p+p*y/4,t,2,r);c.fillStyle=zt(.85,0),c.fillRect(e,t,p,r),c.fillRect(e+n-p,t,p,r)}o.fillStyle=u;for(let p=1;p<=h;p++){const y=e+n*p/(h+1);o.fillRect(y-l/2,t,l-1,r)}for(let p=1;p<=d;p++){const y=t+r*p/(d+1);o.fillRect(e,y-l/2,n,l-1)}c.fillStyle=zt(.46,.38);for(let p=1;p<=h;p++){const y=e+n*p/(h+1);c.fillRect(y-l/2,t,l-1,r)}for(let p=1;p<=d;p++){const y=t+r*p/(d+1);c.fillRect(e,y-l/2,n,l-1)}a.fillStyle="rgb(54,54,54)",a.fillRect(e,t,n,r),a.fillStyle="rgb(208,208,208)",a.fillRect(e-l,t-l,n+2*l,4),a.fillRect(e-l,t-l,4,r+2*l),a.fillRect(e+n+l-4,t-l,4,r+2*l),a.fillRect(e-l,t+r+l-4,n+2*l,4);for(let p=1;p<=h;p++){const y=e+n*p/(h+1);a.fillStyle="rgb(196,196,196)",a.fillRect(y-l/2,t,l-1,r)}for(let p=1;p<=d;p++){const y=t+r*p/(d+1);a.fillStyle="rgb(196,196,196)",a.fillRect(e,y-l/2,n,l-1)}if(s.sill!==!1&&(o.fillStyle=s.sillColor||"#b8ae9e",o.fillRect(e-l-4,t+r+l,n+2*l+8,7),o.fillStyle="rgba(36,30,24,0.24)",o.fillRect(e-l-4,t+r+l+7,n+2*l+8,5),a.fillStyle="rgb(224,224,224)",a.fillRect(e-l-4,t+r+l,n+2*l+8,7),c.fillStyle=zt(.72,.05),c.fillRect(e-l-4,t+r+l,n+2*l+8,7)),s.ac){let x=e+n-44+4,_=t+r+l+16;if(_+32>C-8&&(_=Math.max(t+6,t+r-32-8),x=e>62?e-l-44-6:e+n+l+4),x>=4&&x+44<=C-4){o.fillStyle="rgba(30,26,22,0.25)",o.fillRect(x+3,_+4,44,32),o.fillStyle="#dddcd6",o.fillRect(x,_,44,32),o.fillStyle="#b9b9b3",o.fillRect(x+2,_+2,40,3),o.strokeStyle="rgba(70,74,78,0.6)",o.lineWidth=1.6;for(let A=_+9;A<_+32-4;A+=5)o.beginPath(),o.moveTo(x+6,A),o.lineTo(x+44-6,A),o.stroke();o.beginPath(),o.arc(x+44-12,_+32/2+1,7,0,Math.PI*2),o.stroke(),a.fillStyle="rgb(225,225,225)",a.fillRect(x,_,44,32),c.fillStyle=zt(.42,.35),c.fillRect(x,_,44,32)}}}const xa="#e1ddd5",Rs="#eae4dd",Cf="#e7e4dd",uo="#e7e1d6",Nl="#e4dfd5",Pf="#d6dade";function Kx(i,e,t){const n=jx(),{a:r,h:s,o}=n;if(i==="office")if(e===0)nn(n,"#4f585f",175,.46,.38),kt(n,12,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.45,blindDepth:.2,warm:t()>.78,sill:!1,streak:t()}),kt(n,134,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.55,blindDepth:.3,warm:t()>.74,sill:!1,streak:t()}),r.fillStyle="rgba(38,45,52,0.42)",r.fillRect(0,222,C,34),s.fillStyle="rgb(150,150,150)",s.fillRect(0,222,C,34),o.fillStyle=zt(.32,.55),o.fillRect(0,222,C,34),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(126,0,4,222);else if(e===1)nn(n,xa,182,.84,0),As(n,t,128,!0),r.fillStyle="rgba(255,255,255,0.12)",r.fillRect(0,24,C,4),kt(n,22,70,212,112,{frame:"#454d54",frameHi:"#9aa3a8",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.35,blindDepth:.35,curtain:t()>.7?"rgba(236,228,208,0.5)":null,sillColor:"#a9a69e",ac:t()>.45,warm:t()>.86}),r.fillStyle="rgba(78,82,84,0.25)",r.fillRect(0,224,C,32),s.fillStyle="rgb(110,110,110)",s.fillRect(0,224,C,4),xi(n,t);else if(e===2){nn(n,Pf,178,.5,.36);for(let a=0;a<C;a+=64)r.fillStyle="rgba(40,46,52,0.1)",r.fillRect(a,0,3,C),s.fillStyle="rgb(150,150,150)",s.fillRect(a,0,3,C);kt(n,26,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,blindDepth:.22,warm:t()>.8,sill:!1}),kt(n,138,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.6,blindDepth:.15,warm:t()>.72,sill:!1}),r.fillStyle="rgba(30,34,38,0.3)",r.fillRect(0,0,C,8),r.fillRect(0,C-8,C,8)}else nn(n,Nl,188,.82,0),co(n,t,64,32),kt(n,40,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.55?"rgba(232,222,202,0.48)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.88}),kt(n,150,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.35,curtain:t()>.6?"rgba(226,218,202,0.42)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.85}),xi(n,t);else if(i==="commercial")e===0?(nn(n,Rs,180,.9,0),ws(n,t,32,16),kt(n,30,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.4,blindDepth:.3,curtain:t()>.6?"rgba(238,230,214,0.5)":null,sillColor:"#c5b8a2",ac:t()>.35,warm:t()>.86}),kt(n,138,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.55,blindDepth:.2,curtain:t()>.5?"rgba(236,226,208,0.45)":null,sillColor:"#c5b8a2",ac:!1,warm:t()>.8}),r.fillStyle="rgba(92,84,72,0.25)",r.fillRect(0,224,C,6),xi(n,t)):e===1?(nn(n,Cf,184,.78,0),Af(n,t,32,.32),kt(n,28,46,196,126,{frame:"#636b70",frameHi:"#b9c0c4",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.5,blindDepth:.22,curtain:t()>.5?"rgba(240,232,214,0.45)":null,sillColor:"#b9b6ae",ac:t()>.3,warm:t()>.84}),r.fillStyle="#7c8287",r.fillRect(244,0,6,C),s.fillStyle="rgb(215,215,215)",s.fillRect(244,0,6,C),xi(n,t)):e===2?(nn(n,uo,182,.88,0),As(n,t,128,!1),kt(n,30,44,96,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.6,curtain:"rgba(244,236,216,0.5)",sillColor:"#cfc5b1",ac:t()>.4,warm:t()>.86}),kt(n,152,44,72,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,226,200,0.48)":null,sillColor:"#cfc5b1",warm:t()>.84}),r.fillStyle="rgba(110,100,84,0.16)",r.fillRect(0,11,C,5),xi(n,t)):(nn(n,"#dfddd7",182,.82,0),r.fillStyle="rgba(70,78,86,0.4)",r.fillRect(16,20,224,34),s.fillStyle="rgb(190,190,190)",s.fillRect(16,20,224,34),kt(n,16,54,224,140,{frame:"#4e555b",frameHi:"#9a9fa4",frameW:6,mullionsX:3,mullionsY:0,blinds:t()>.4,blindDepth:.34,warm:t()>.8,curtain:t()>.65?"rgba(240,231,212,0.4)":null}),r.fillStyle="rgba(96,92,84,0.28)",r.fillRect(0,206,C,16),xi(n,t));else if(i==="apartment")if(e===0){nn(n,uo,184,.86,0),r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(0,0,C,18),r.fillStyle="rgba(92,82,68,0.22)",r.fillRect(0,C-42,C,16),s.fillStyle="rgb(220,220,220)",s.fillRect(0,0,C,14),s.fillRect(0,C-42,C,12),kt(n,50,40,156,128,{frame:"#e4dccb",frameHi:"#faf7ee",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.35?"rgba(244,236,218,0.52)":null,blinds:!1,sillColor:"#c8bca7",ac:t()>.42,warm:t()>.87}),r.fillStyle="#7d766a",r.fillRect(8,176,C-16,4);for(let a=14;a<C-10;a+=17)r.fillRect(a,176,2.4,46);s.fillStyle="rgb(212,212,212)",s.fillRect(8,176,C-16,4)}else if(e===1)nn(n,xa,182,.85,0),As(n,t,128,!0),kt(n,18,66,220,106,{frame:"#d9d2c3",frameHi:"#f5f1e6",frameW:7,mullionsX:2,mullionsY:0,curtain:t()>.3?"rgba(240,232,212,0.48)":null,blinds:t()>.6,sillColor:"#bfb6a4",ac:t()>.4,warm:t()>.9}),r.fillStyle="rgba(86,78,66,0.2)",r.fillRect(0,0,C,14),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,C,12);else if(e===2){nn(n,Cf,182,.8,0),Af(n,t,32,.22),kt(n,34,40,108,132,{frame:"#e2dbce",frameHi:"#f8f5ec",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(242,234,214,0.5)",sillColor:"#c4bba8",warm:t()>.86}),kt(n,164,40,58,184,{frame:"#5c6470",frameHi:"#a8b0b8",frameW:5,mullionsX:0,mullionsY:1,glass:["#a9c1d4","#65849c","#3c5568"],sill:!1,blinds:!1}),r.fillStyle="#8a8377",r.fillRect(12,232,C-24,4);for(let a=18;a<C-12;a+=16)r.fillRect(a,196,2.4,36);r.fillRect(12,194,C-24,4)}else nn(n,uo,184,.88,0),kt(n,28,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(240,230,208,0.48)",sillColor:"#c7bba5",ac:t()>.3,warm:t()>.87}),kt(n,144,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(236,228,212,0.42)":null,sillColor:"#c7bba5",warm:t()>.85}),xi(n,t);else if(i==="house")e===0?(nn(n,Rs,180,.9,0),ws(n,t,24,12),kt(n,74,54,108,122,{frame:"#e9e4d8",frameHi:"#fbf9f2",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.5)":null,sillColor:"#cfc6b5",ac:t()>.4,warm:t()>.85}),r.fillStyle="#8a7b68",r.fillRect(58,188,140,7),s.fillStyle="rgb(220,220,220)",s.fillRect(58,188,140,7),xi(n,t)):e===1?(nn(n,uo,184,.9,0),As(n,t,128,!1),kt(n,48,50,160,120,{frame:"#777c7f",frameHi:"#b9bfc2",frameW:6,mullionsX:1,mullionsY:0,blinds:t()>.5,blindDepth:.32,curtain:t()>.5?"rgba(242,232,210,0.45)":null,sillColor:"#bdb5a6",ac:t()>.35,warm:t()>.84}),r.fillStyle="rgba(84,78,68,0.2)",r.fillRect(0,C-14,C,14),xi(n,t)):e===2?(nn(n,xa,183,.88,0),co(n,t,64,32),kt(n,28,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,230,212,0.45)":null,sillColor:"#b9b2a4",ac:t()>.45,warm:t()>.84}),kt(n,148,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.35,sillColor:"#b9b2a4",warm:t()>.88}),r.fillStyle="rgba(120,132,140,0.28)",r.fillRect(0,196,C,8),xi(n,t)):(nn(n,Rs,180,.9,0),ws(n,t,32,16),r.fillStyle="rgba(105,96,84,0.28)",r.fillRect(0,184,C,22),s.fillStyle="rgb(150,150,150)",s.fillRect(0,184,C,22),kt(n,72,48,112,108,{frame:"#e4dfd3",frameHi:"#f9f6ee",frameW:6,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.55)":null,sillColor:"#c6bca9",warm:t()>.86}),r.fillStyle="#8e8371",r.fillRect(58,170,142,6),r.fillStyle="#5a6166",r.fillRect(198,196,38,56),xi(n,t));else if(i==="hanok"){nn(n,"#e8e1d3",184,.9,0);const a=e===3?"#4f3424":"#5b3c2a";if(e===0||e===3){r.fillStyle=a,r.fillRect(0,0,20,C),r.fillRect(C-20,0,20,C),r.fillStyle="#6b4630",r.fillRect(0,0,C,18),r.fillRect(0,C-22,C,22),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,20,C),s.fillRect(C-20,0,20,C),o.fillStyle=zt(.62,.02),o.fillRect(0,0,20,C),o.fillRect(C-20,0,20,C);const c=28,l=28,u=200,f=196;r.fillStyle=a,r.fillRect(c,l,u,f),r.fillStyle="#f1e9d9",r.fillRect(c+7,l+7,u-14,f-14),r.strokeStyle=e===3?"#4a3022":"#60412c",r.lineWidth=5;for(let h=c+7;h<=c+u-7;h+=25)r.beginPath(),r.moveTo(h,l+7),r.lineTo(h,l+f-7),r.stroke();for(let h=l+7;h<=l+f-7;h+=24)r.beginPath(),r.moveTo(c+7,h),r.lineTo(c+u-7,h),r.stroke();r.fillStyle=a,r.fillRect(c+u/2-5,l,10,f),s.fillStyle="rgb(64,64,64)",s.fillRect(c+7,l+7,u-14,f-14),s.fillStyle="rgb(206,206,206)";for(let h=c+7;h<=c+u-7;h+=25)s.fillRect(h-3,l+7,6,f-14);for(let h=l+7;h<=l+f-7;h+=24)s.fillRect(c+7,h-3,u-14,6);o.fillStyle=zt(.9,0),o.fillRect(c+9,l+9,u-18,f-18)}else r.fillStyle=a,r.fillRect(0,0,C,22),r.fillRect(0,C-24,C,16),r.fillRect(0,102,C,12),r.fillRect(0,0,16,C),r.fillRect(C-16,0,16,C),e===2&&(r.fillStyle="rgba(120,112,100,0.24)",r.fillRect(0,C-70,C,46),co(n,t,64,32),r.fillStyle="rgba(232,225,211,0.72)",r.fillRect(16,22,C-32,106)),s.fillStyle="rgb(205,205,205)",s.fillRect(0,0,C,22),s.fillRect(0,0,16,C),s.fillRect(C-16,0,16,C),kt(n,64,132,128,84,{frame:a,frameHi:"#8a6a4e",frameW:5,mullionsX:3,mullionsY:2,glass:["#e8dfcd","#cdbfa5","#9d8c72"],sill:!1,warm:!1})}else if(i==="church")if(e===0){nn(n,Nl,188,.88,0),co(n,t,64,32);const a=90,c=76,l=36,u=196,f=(d,g=0)=>{d.beginPath(),d.moveTo(a-g,l+u),d.lineTo(a-g,l+c/2),d.arc(a+c/2,l+c/2,c/2+g,Math.PI,0),d.lineTo(a+c+g,l+u),d.closePath()};r.fillStyle="#6f675b",f(r,9),r.fill(),s.fillStyle="rgb(214,214,214)",f(s,9),s.fill();const h=r.createLinearGradient(a,l,a,l+u);h.addColorStop(0,"#6d8fb0"),h.addColorStop(.5,"#4a6582"),h.addColorStop(1,"#8a5560"),r.fillStyle=h,f(r,0),r.fill(),r.strokeStyle="#5f574b",r.lineWidth=4,r.beginPath(),r.moveTo(a+c/2,l+2),r.lineTo(a+c/2,l+u),r.moveTo(a,l+106),r.lineTo(a+c,l+106),r.stroke(),s.fillStyle="rgb(60,60,60)",f(s,0),s.fill(),o.fillStyle=zt(.14,.45),f(o,0),o.fill()}else if(e===1)nn(n,"#e9e5dc",186,.9,0),r.fillStyle="rgba(92,88,78,0.35)",r.fillRect(0,0,C,12),r.fillRect(0,C-16,C,16),kt(n,82,32,92,180,{frame:"#6f6a61",frameHi:"#a9a49a",frameW:6,mullionsX:1,mullionsY:2,glass:["#7d9db9","#4f6d8b","#6a5260"],sill:!1,warm:t()>.7}),r.fillStyle="rgba(120,110,96,0.15)",r.fillRect(0,224,C,32);else if(e===2)nn(n,Rs,181,.9,0),ws(n,t,32,16),kt(n,80,30,96,188,{frame:"#40362f",frameHi:"#82766b",frameW:6,mullionsX:1,mullionsY:3,glass:["#85a6bf","#56728b","#3d4e5e"],sill:!1,warm:t()>.75});else{nn(n,Nl,188,.86,0),co(n,t,64,32),r.fillStyle="#6e675c",r.beginPath(),r.arc(128,128,74,0,Math.PI*2),r.fill(),s.fillStyle="rgb(208,208,208)",s.beginPath(),s.arc(128,128,74,0,Math.PI*2),s.fill();const a=r.createRadialGradient(128,128,8,128,128,62);a.addColorStop(0,"#8faac0"),a.addColorStop(1,"#46607a"),r.fillStyle=a,r.beginPath(),r.arc(128,128,62,0,Math.PI*2),r.fill(),r.strokeStyle="#5d574e",r.lineWidth=4,r.beginPath(),r.moveTo(128,66),r.lineTo(128,190),r.moveTo(66,128),r.lineTo(190,128),r.stroke(),s.fillStyle="rgb(58,58,58)",s.beginPath(),s.arc(128,128,62,0,Math.PI*2),s.fill(),o.fillStyle=zt(.14,.45),o.beginPath(),o.arc(128,128,62,0,Math.PI*2),o.fill()}else if(i==="school")if(e===0)nn(n,xa,184,.86,0),As(n,t,128,!0),kt(n,20,70,216,110,{frame:"#505b62",frameHi:"#a3adb3",frameW:6,mullionsX:2,mullionsY:1,blinds:t()>.4,warm:t()>.85}),r.fillStyle="rgba(90,86,76,0.24)",r.fillRect(0,218,C,38),s.fillStyle="rgb(112,112,112)",s.fillRect(0,218,C,4);else if(e===1)nn(n,Rs,180,.9,0),ws(n,t,32,16),r.fillStyle="rgba(236,233,225,0.65)",r.fillRect(0,0,C,22),r.fillRect(0,206,C,18),s.fillStyle="rgb(196,196,196)",s.fillRect(0,0,C,22),kt(n,30,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.45,warm:t()>.88}),kt(n,136,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(240,232,214,0.45)":null});else if(e===2)nn(n,uo,184,.88,0),r.fillStyle="rgba(250,248,240,0.3)",r.fillRect(0,0,C,16),kt(n,26,52,204,132,{frame:"#6d7478",frameHi:"#b4bbbf",frameW:7,mullionsX:2,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(242,234,214,0.4)":null}),r.fillStyle="rgba(104,98,86,0.22)",r.fillRect(0,222,C,34);else{nn(n,Pf,180,.58,.28);for(let a=0;a<C;a+=64)r.fillStyle="rgba(50,56,62,0.12)",r.fillRect(a,0,2,C);kt(n,32,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,warm:t()>.8,sill:!1}),kt(n,140,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.45,warm:t()>.82,sill:!1})}else if(e===0)nn(n,"#d2d7db",182,.52,.28),Rf(n,t),kt(n,24,46,208,56,{frame:"#3f484e",frameHi:"#8b969d",frameW:5,mullionsX:3,mullionsY:0,sillColor:"#9fa6ab",warm:t()>.85}),r.fillStyle="rgba(70,78,84,0.3)",r.fillRect(0,C-22,C,22),s.fillStyle="rgb(180,180,180)",s.fillRect(0,C-22,C,22);else if(e===1){nn(n,"#dad9d3",184,.72,.12),As(n,t,128,!0);for(let a=0;a<3;a++)kt(n,28+a*70,66,54,42,{frame:"#515960",frameHi:"#a6afb4",frameW:4,mullionsX:1,mullionsY:0,sillColor:"#a8a69d",warm:t()>.88});r.fillStyle="rgba(84,86,82,0.2)",r.fillRect(0,150,C,6)}else if(e===2)nn(n,Rs,180,.9,0),ws(n,t,32,16),kt(n,26,48,200,132,{frame:"#3f474c",frameHi:"#8b969c",frameW:6,mullionsX:4,mullionsY:2,sillColor:"#b3a999",warm:t()>.86}),xi(n,t);else{nn(n,"#d4d9dc",182,.5,.3),Rf(n,t),r.fillStyle="#7d858a",r.fillRect(60,96,136,150),r.strokeStyle="rgba(46,52,56,0.4)",r.lineWidth=2;for(let a=104;a<244;a+=10)r.beginPath(),r.moveTo(62,a),r.lineTo(194,a),r.stroke();s.fillStyle="rgb(198,198,198)",s.fillRect(60,96,136,150),r.fillStyle="rgba(30,34,38,0.4)",r.fillRect(56,90,144,7),kt(n,30,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1}),kt(n,154,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1})}return Pr(r,C,C,t,280,.045),n}const Zx=6;function Ul(i,e=Zx){const t=i.getContext("2d");t.drawImage(i,e,0,1,C,0,0,e,C),t.drawImage(i,C-e-1,0,1,C,C-e,0,e,C),t.drawImage(i,0,e,C,1,0,0,C,e),t.drawImage(i,0,C-e-1,C,1,0,C-e,C,e)}function Jx(i){const e=C*Ls,t=C*Na,n=Dn(e,t),r=Dn(e,t),s=Dn(e,t),o=n.getContext("2d"),a=r.getContext("2d"),c=s.getContext("2d");for(let u=0;u<Ls*Na;u++){const f=uu(i.charCodeAt(0)*733+i.length*59+u*1013+7),h=Kx(i,u,f);Ul(h.A),Ul(h.H),Ul(h.O);const d=u%Ls,g=Math.floor(u/Ls);o.drawImage(h.A,d*C,g*C),a.drawImage(h.H,d*C,g*C),c.drawImage(h.O,d*C,g*C)}return{albedo:n,height:r,orm:s,normalCanvas:zo(r,i==="commercial"||i==="house"||i==="office"?2.2:1.8,{cols:Ls,rows:Na})}}function Qx(i,e,t,n,r,s,o,a,c,l={}){const{warm:u=!0,shelf:f=!0,frame:h="#2e3336",frameHi:d="#5b6368",frameRough:g=.44,frameMetal:v=.4,glass:m=["#7f9cb4","#4d6a82","#2c4052"],warmColors:p=["rgba(246,214,154,0.78)","rgba(205,140,76,0.55)","rgba(78,50,30,0.62)"],emissiveWarm:y=["rgba(255,222,164,0.92)","rgba(228,158,86,0.55)","rgba(120,74,38,0.2)"],shelfGap:x=26,shelfPalette:_=["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:A=!1,poster:b=!0,transom:T=!1}=l;i.fillStyle=h,i.fillRect(r-5,s-5,o+10,a+10),i.fillStyle=d,i.fillRect(r-5,s-5,o+10,2),i.fillRect(r-5,s-5,2,a+10);const R=i.createLinearGradient(0,s,0,s+a);if(R.addColorStop(0,m[0]),R.addColorStop(.48,m[1]),R.addColorStop(1,m[2]),i.fillStyle=R,i.fillRect(r,s,o,a),u){const F=i.createLinearGradient(0,s,0,s+a);F.addColorStop(0,p[0]),F.addColorStop(.5,p[1]),F.addColorStop(1,p[2]),i.fillStyle=F,i.fillRect(r,s,o,a)}const S=o>140?[r+o/3,r+2*o/3]:o>58?[r+o/2]:[],M=T?s+a*.2:null;i.save(),i.beginPath(),i.rect(r,s,o,a),i.clip(),i.globalAlpha=.18,i.fillStyle="#eef7ff";const D=r+o*(.15+c()*.25);if(i.beginPath(),i.moveTo(D,s),i.lineTo(D+o*.2,s),i.lineTo(D-o*.12,s+a),i.lineTo(D-o*.34,s+a),i.closePath(),i.fill(),i.globalAlpha=1,u){i.fillStyle="rgba(255,246,220,0.42)";const F=Math.max(1,Math.round(o/80));for(let z=0;z<F;z++){const O=o/(F*2);i.fillRect(r+(z+.5)*o/F-O/2,s+5,O,4)}}if(A)for(let F=r+o*.28;F<r+o-12;F+=o*.44)i.strokeStyle="rgba(30,26,22,0.55)",i.lineWidth=1.4,i.beginPath(),i.moveTo(F,s),i.lineTo(F,s+22),i.stroke(),i.fillStyle="rgba(255,232,184,0.85)",i.beginPath(),i.arc(F,s+25,5.5,0,Math.PI*2),i.fill(),i.fillStyle="rgba(60,44,28,0.75)",i.fillRect(F-6,s+18,12,3);if(f){const F=u?"rgba(60,38,22,0.42)":"rgba(40,48,52,0.38)";i.fillStyle=F;for(let O=s+a*.36;O<s+a-8;O+=x){i.fillRect(r+6,O,o-12,3);for(let k=r+10;k<r+o-16;k+=14+c()*10){const ee=8+c()*12;i.fillStyle=_[Math.floor(c()*_.length)],i.fillRect(k,O-ee,8+c()*5,ee)}i.fillStyle=F}i.fillStyle="rgba(40,28,20,0.34)",i.fillRect(r,s+a*.82,o,a*.18),i.fillStyle="rgba(32,24,18,0.4)";const z=r+o*(.55+c()*.2);i.fillRect(z,s+a*.68,o*.18,a*.14),i.fillRect(z+o*.04,s+a*.62,o*.09,a*.07)}b&&c()>.15&&(i.fillStyle="rgba(246,236,212,0.55)",i.fillRect(r+o*.1,s+a*.1,o*.2,a*.22),i.fillStyle=_[0],i.fillRect(r+o*.12,s+a*.14,o*.16,a*.06)),i.restore(),i.strokeStyle=h,i.lineWidth=6,i.strokeRect(r-2,s-2,o+4,a+4),i.fillStyle=h;for(const F of S)i.fillRect(F-3,s,6,a);M!==null&&i.fillRect(r,M-3,o,6),e.fillStyle="rgb(54,54,54)",e.fillRect(r,s,o,a),e.fillStyle="rgb(212,212,212)";const L=5;e.fillRect(r-L,s-L,o+2*L,L),e.fillRect(r-L,s-L,L,a+2*L),e.fillRect(r+o,s-L,L,a+2*L),e.fillRect(r-L,s+a,o+2*L,L);for(const F of S)e.fillRect(F-3,s,6,a);M!==null&&e.fillRect(r,M-3,o,6),t.fillStyle=zt(g,v),t.fillRect(r-L,s-L,o+2*L,a+2*L),t.fillStyle=zt(.09,.62),t.fillRect(r,s,o,a),t.fillStyle=zt(g,v);for(const F of S)t.fillRect(F-3,s,6,a);if(M!==null&&t.fillRect(r,M-3,o,6),n){if(u){const F=n.createLinearGradient(0,s,0,s+a);F.addColorStop(0,y[0]),F.addColorStop(.55,y[1]),F.addColorStop(1,y[2]),n.fillStyle=F,n.fillRect(r,s,o,a),n.fillStyle="rgba(40,20,6,0.36)";for(let O=s+a*.36;O<s+a-8;O+=x)n.fillRect(r+6,O,o-12,3);n.fillStyle="rgba(255,246,220,0.6)";const z=Math.max(1,Math.round(o/80));for(let O=0;O<z;O++){const k=o/(z*2);n.fillRect(r+(O+.5)*o/z-k/2,s+5,k,4)}}else n.fillStyle="rgba(150,176,196,0.14)",n.fillRect(r,s,o,a);n.fillStyle="rgba(18,16,14,0.85)",n.fillRect(r-6,s-6,6,a+12),n.fillRect(r+o,s-6,6,a+12);for(const F of S)n.fillRect(F-3,s-6,6,a+12);M!==null&&n.fillRect(r,M-3,o,6)}}function e1(i,e,t,n,r,s,o,a,c){const u=Math.max(3,o-5);for(let h=n,d=0;h<n+s-.5;h+=14,d++){const g=Math.min(14,n+s-h);i.fillStyle=a[d%a.length],i.fillRect(h,r,g,u),i.beginPath(),i.arc(h+g/2,r+u,g/2,0,Math.PI),i.fill()}const f=i.createLinearGradient(0,r,0,r+o);f.addColorStop(0,"rgba(255,255,255,0.2)"),f.addColorStop(.4,"rgba(255,255,255,0)"),f.addColorStop(1,"rgba(0,0,0,0.24)"),i.fillStyle=f,i.fillRect(n,r,s,o),i.fillStyle="rgba(28,22,16,0.3)",i.fillRect(n,r+o,s,4),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(n,r,s,2),e.fillStyle="rgb(206,206,206)",e.fillRect(n,r,s,o),t.fillStyle=zt(.88,0),t.fillRect(n,r,s,o+4)}function t1(i,e,t,n,r,s,o,a,c={}){const u=236-s,{frame:f="#2e3336",frameHi:h="#5b6368",frameRough:d=.44,frameMetal:g=.4,glass:v=["#86a4ba","#506f88","#34495c"],glassRough:m=.13,glassMetal:p=.5,panel:y="#4a5054",handle:x="#c9b27a",double:_=!1,warm:A=!0}=c,b=s+6,T=u*(_?.56:.62),R=r+4,S=o-8,M=_?5:0,D=_?2:1,L=(S-M*(D-1))/D,F=b+T+3,z=u-T-12;i.fillStyle=f,i.fillRect(r-4,s-4,o+8,u+6),i.fillStyle=h,i.fillRect(r-4,s-4,o+8,2),i.fillRect(r-4,s-4,2,u+6),_&&i.fillRect(R+L,s-4,M,u+6);for(let O=0;O<D;O++){const k=R+O*(L+M),ee=i.createLinearGradient(0,b,0,b+T);if(ee.addColorStop(0,v[0]),ee.addColorStop(.5,v[1]),ee.addColorStop(1,v[2]),i.fillStyle=ee,i.fillRect(k,b,L,T),A){const ge=i.createLinearGradient(0,b,0,b+T);ge.addColorStop(0,"rgba(248,216,156,0.44)"),ge.addColorStop(1,"rgba(110,72,40,0.3)"),i.fillStyle=ge,i.fillRect(k,b,L,T)}i.fillStyle=y,i.fillRect(k,F,L,z),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(k+3,F+4,Math.max(2,L-6),4);const J=_?O===0?k+L-12:k+8:k+L-12;i.fillStyle=x,i.fillRect(J,b+T*.72,4,22)}e.fillStyle="rgb(196,196,196)",e.fillRect(r-4,s-4,o+8,5),e.fillRect(r-4,s-4,5,u+6),e.fillRect(r+o-1,s-4,5,u+6),e.fillRect(r-4,233,o+8,5),_&&e.fillRect(R+L,s-4,M,u+6),e.fillStyle="rgb(70,70,70)";for(let O=0;O<D;O++){const k=R+O*(L+M);e.fillRect(k,b,L,T)}e.fillStyle="rgb(150,150,150)";for(let O=0;O<D;O++){const k=R+O*(L+M);e.fillRect(k,F,L,z)}e.fillStyle="rgb(214,214,214)";for(let O=0;O<D;O++){const k=R+O*(L+M),ee=_?O===0?k+L-12:k+8:k+L-12;e.fillRect(ee,b+T*.72,4,22)}t.fillStyle=zt(d,g),t.fillRect(r-4,s-4,o+8,u+6),t.fillStyle=zt(m,p);for(let O=0;O<D;O++){const k=R+O*(L+M);t.fillRect(k,b,L,T)}t.fillStyle=zt(.58,.06);for(let O=0;O<D;O++){const k=R+O*(L+M);t.fillRect(k,F,L,z)}t.fillStyle=zt(d,g),_&&t.fillRect(R+L,s-4,M,u+6),t.fillStyle=zt(.28,.88);for(let O=0;O<D;O++){const k=R+O*(L+M),ee=_?O===0?k+L-12:k+8:k+L-12;t.fillRect(ee,b+T*.72,4,22)}if(n){for(let O=0;O<D;O++){const k=R+O*(L+M);n.fillStyle=A?"rgba(255,208,140,0.52)":"rgba(150,176,196,0.18)",n.fillRect(k,b,L,T)}n.fillStyle="rgba(16,14,12,0.8)",n.fillRect(r-4,s-4,o+8,4),n.fillRect(r-4,s-4,4,u),n.fillRect(r+o,s-4,4,u),n.fillRect(r-4,232,o+8,4),_&&n.fillRect(R+L,s-4,M,u+6)}}const Df=[{frame:"#2e3336",frameHi:"#5e676d",frameRough:.44,frameMetal:.4,glass:["#86a6c0","#52718a","#2e4356"],doorGlass:["#8aa8be","#53718a","#34495c"],panel:"#4a5054",handle:"#c9b27a",warmColors:["rgba(248,218,160,0.8)","rgba(208,144,78,0.56)","rgba(82,52,30,0.6)"],emissiveWarm:["rgba(255,224,168,0.92)","rgba(230,160,88,0.55)","rgba(122,76,38,0.2)"],shelfGap:26,shelfPalette:["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:!0,double:!1,transom:!1,warm:!0,awnings:[{x:8,y:68,w:154,h:16,colors:["#b6402f","#efe4cf"]}]},{frame:"#33443c",frameHi:"#627a70",frameRough:.42,frameMetal:.3,glass:["#8fb2aa","#587e78","#324f4c"],doorGlass:["#8fb0a6","#577d76","#344f4a"],panel:"#5a5f52",handle:"#b9bcc0",warmColors:["rgba(250,222,164,0.74)","rgba(214,158,92,0.5)","rgba(92,62,36,0.56)"],emissiveWarm:["rgba(255,226,172,0.9)","rgba(232,168,96,0.5)","rgba(128,82,42,0.2)"],shelfGap:22,shelfPalette:["rgba(236,206,156,0.72)","rgba(176,112,72,0.62)","rgba(238,224,196,0.68)","rgba(210,150,120,0.58)"],lamps:!1,double:!1,transom:!1,warm:!0,awnings:[]},{frame:"#7c8389",frameHi:"#ccd2d6",frameRough:.38,frameMetal:.55,glass:["#98b8cc","#60849c","#3c5568"],doorGlass:["#9abbd0","#63869e","#3e586c"],panel:"#6b7276",handle:"#d8dce0",warmColors:["rgba(250,236,206,0.72)","rgba(220,180,124,0.46)","rgba(110,84,54,0.5)"],emissiveWarm:["rgba(255,238,198,0.88)","rgba(236,190,128,0.48)","rgba(140,100,56,0.18)"],shelfGap:30,shelfPalette:["rgba(238,228,196,0.72)","rgba(214,84,74,0.6)","rgba(120,164,126,0.62)","rgba(240,206,96,0.66)"],lamps:!1,double:!1,transom:!0,warm:!0,awnings:[{x:6,y:68,w:192,h:15,colors:["#2f6a4e","#eee6d2"]}]},{frame:"#5a4530",frameHi:"#947656",frameRough:.6,frameMetal:.1,glass:["#9ab2b2","#5f7c7a","#3b5354"],doorGlass:["#9db4b4","#617e7c","#3d5556"],panel:"#6a5138",handle:"#d4b36a",warmColors:["rgba(248,212,154,0.76)","rgba(206,142,80,0.52)","rgba(84,54,32,0.58)"],emissiveWarm:["rgba(255,220,164,0.9)","rgba(228,158,90,0.52)","rgba(120,78,40,0.2)"],shelfGap:24,shelfPalette:["rgba(230,192,140,0.72)","rgba(148,104,72,0.62)","rgba(236,226,206,0.66)","rgba(96,132,112,0.58)"],lamps:!0,double:!0,transom:!1,warm:!0,awnings:[{x:8,y:70,w:90,h:14,colors:["#27486f","#e9e2d2"]},{x:178,y:72,w:60,h:14,colors:["#27486f","#e9e2d2"]}]}];function n1(i){const e=Df[i%Df.length],t=uu(700+i*37),n=Dn(),r=Dn(),s=Dn(),o=Dn(),a=n.getContext("2d"),c=r.getContext("2d"),l=s.getContext("2d"),u=o.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,C,C),a.fillStyle="#e6e1d8",a.fillRect(0,0,C,C),c.fillStyle="#b8b8b8",c.fillRect(0,0,C,C),l.fillStyle=zt(.86,0),l.fillRect(0,0,C,C),a.fillStyle="#3c4044",a.fillRect(0,0,C,66),a.fillStyle="rgba(255,255,255,0.06)",a.fillRect(0,0,C,4),a.fillStyle="rgba(18,20,22,0.4)",a.fillRect(0,62,C,6),c.fillStyle="rgb(132,132,132)",c.fillRect(0,0,C,66),c.fillStyle="rgb(90,90,90)",c.fillRect(0,62,C,5),l.fillStyle=zt(.52,.22),l.fillRect(0,0,C,66),a.fillStyle="#706d66",a.fillRect(0,236,C,20),a.fillStyle="rgba(34,32,28,0.28)",a.fillRect(0,232,C,5),c.fillStyle="rgb(150,150,150)",c.fillRect(0,236,C,20),l.fillStyle=zt(.9,0),l.fillRect(0,236,C,20),a.fillStyle="#d9d4ca",a.fillRect(0,66,12,170),a.fillRect(C-12,66,12,170),a.fillStyle="rgba(255,255,255,0.14)",a.fillRect(0,66,2,170),a.fillRect(C-12,66,2,170),c.fillStyle="rgb(196,196,196)",c.fillRect(0,66,12,170),c.fillRect(C-12,66,12,170),l.fillStyle=zt(.82,.02),l.fillRect(0,66,12,170),l.fillRect(C-12,66,12,170),l.fillStyle=zt(.86,0),l.fillRect(12,66,C-24,170);const f=[{panes:[[16,78,140,150]],door:[174,84,62]},{panes:[[14,80,110,148],[196,88,44,138]],door:[136,86,50]},{panes:[[12,76,182,152]],door:[204,80,40]},{panes:[[14,82,80,146],[180,84,56,146]],door:[100,86,60]}],h=f[i%f.length];for(const[d,g,v,m]of h.panes)Qx(a,c,l,u,d,g,v,m,t,{warm:e.warm&&(i!==1||t()>.25),shelf:!0,frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.glass,warmColors:e.warmColors,emissiveWarm:e.emissiveWarm,shelfGap:e.shelfGap,shelfPalette:e.shelfPalette,lamps:e.lamps,transom:e.transom&&v>100});if(t1(a,c,l,u,h.door[0],h.door[1],h.door[2],t,{frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.doorGlass,panel:e.panel,handle:e.handle,double:e.double,warm:e.warm}),i===1){a.fillStyle="rgba(150,96,78,0.32)",a.fillRect(12,214,116,18),a.fillStyle="rgba(70,50,40,0.35)";for(let d=214;d<232;d+=6)a.fillRect(12,d,116,1.5);l.fillStyle=zt(.9,0),l.fillRect(12,214,116,18)}if(i===2){a.fillStyle="rgba(38,32,26,0.55)",a.fillRect(36,92,36,48),a.fillStyle="rgba(238,214,160,0.62)";for(let d=100;d<136;d+=10)a.fillRect(40,d,28,4)}for(const d of e.awnings)e1(a,c,l,d.x,d.y,d.w,d.h,d.colors);return Pr(a,C,C,t,260,.045),{albedo:n,height:r,orm:s,emissive:o}}const Lf=[{word:"카페",sub:"CAFE"},{word:"약국",sub:"PHARMACY"},{word:"PC방",sub:"PC"},{word:"부동산",sub:"REALTY"},{word:"편의점",sub:"24H"},{word:"치킨",sub:"CHICKEN"},{word:"미용실",sub:"HAIR"},{word:"노래방",sub:"KARAOKE"},{word:"휴대폰",sub:"MOBILE"},{word:"안경",sub:"OPTICAL"},{word:"꽃집",sub:"FLOWER"},{word:"베이커리",sub:"BAKERY"},{word:"피자",sub:"PIZZA"},{word:"고기",sub:"BBQ"},{word:"국밥",sub:"SOUP"},{word:"분식",sub:"SNACK"},{word:"세탁",sub:"LAUNDRY"},{word:"마트",sub:"MART"},{word:"식당",sub:"RESTAURANT"},{word:"디저트",sub:"DESSERT"},{word:"서점",sub:"BOOKS"},{word:"커피",sub:"COFFEE"},{word:"헤어샵",sub:"HAIR"},{word:"네일",sub:"NAIL"},{word:"사진관",sub:"STUDIO"},{word:"문구",sub:"STATIONERY"},{word:"떡볶이",sub:"TTEOKBOKKI"},{word:"순대",sub:"SUNDAE"},{word:"족발",sub:"PORK"},{word:"호프",sub:"PUB"},{word:"맥주",sub:"BEER"},{word:"삼겹살",sub:"BBQ"}],If=[{bg:"#c9382c",fg:"#fff7e8",accent:"#ffe14a",side:"#8f241d"},{bg:"#f2c522",fg:"#1a1a1a",accent:"#c9382c",side:"#d9ad12"},{bg:"#f4f0e6",fg:"#1e4c93",accent:"#c9382c",side:"#dcd5c4"},{bg:"#1e4c93",fg:"#ffffff",accent:"#ffe14a",side:"#163a72"},{bg:"#1f7449",fg:"#fff7e8",accent:"#ffd84a",side:"#155737"},{bg:"#dd6526",fg:"#ffffff",accent:"#1c222a",side:"#b54f1b"},{bg:"#d94a7e",fg:"#ffffff",accent:"#ffe14a",side:"#ad3861"},{bg:"#22262b",fg:"#ffe14a",accent:"#d94a4a",side:"#15181b"},{bg:"#0f6772",fg:"#ffffff",accent:"#ffd84a",side:"#0b4f57"},{bg:"#f1ede2",fg:"#2c2118",accent:"#1f7449",side:"#ded8c8"},{bg:"#1b2f5c",fg:"#ffe14a",accent:"#ffffff",side:"#142345"},{bg:"#f2c522",fg:"#b3261e",accent:"#1c222a",side:"#d9ad12"},{bg:"#8e2d62",fg:"#fff7e8",accent:"#ffd84a",side:"#6f224c"},{bg:"#f4f0e6",fg:"#b3261e",accent:"#1e4c93",side:"#dcd5c4"},{bg:"#b3261e",fg:"#ffe14a",accent:"#ffffff",side:"#8a1c16"},{bg:"#4a392c",fg:"#fff4dc",accent:"#e0a72b",side:"#36291f"},{bg:"#2a68ad",fg:"#ffffff",accent:"#ffd84a",side:"#20528a"},{bg:"#e37b24",fg:"#1c222a",accent:"#ffffff",side:"#bd6219"},{bg:"#f7f3ea",fg:"#1c222a",accent:"#dd6526",side:"#e3dccd"},{bg:"#2c7557",fg:"#ffe14a",accent:"#ffffff",side:"#205a42"},{bg:"#23272c",fg:"#ffffff",accent:"#e0a72b",side:"#171a1d"},{bg:"#c9382c",fg:"#ffffff",accent:"#1e4c93",side:"#9c2a21"},{bg:"#f2c522",fg:"#1c222a",accent:"#1f7449",side:"#d9ad12"},{bg:"#bb3a6e",fg:"#ffe14a",accent:"#ffffff",side:"#922c55"}],i1=["#fff7e8","#fff1c9","#ffffff","#ffe14a"],r1=["#1c222a","#2c2118"],s1="'Noto Serif KR','Nanum Myeongjo','Batang',serif";function o1(i){const e=i.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*n+.114*r)/255}function a1(i,e,t,n,r,s="900",o=rr){let a=n;for(;a>r&&(i.font=`${s} ${a}px ${o}`,!(i.measureText(e).width<=t));)a-=2;return a}function Er(i,e,t,n,r,s){const o=Math.max(0,Math.min(s,n/2,r/2));i.beginPath(),i.moveTo(e+o,t),i.lineTo(e+n-o,t),i.arcTo(e+n,t,e+n,t+o,o),i.lineTo(e+n,t+r-o),i.arcTo(e+n,t+r,e+n-o,t+r,o),i.lineTo(e+o,t+r),i.arcTo(e,t+r,e,t+r-o,o),i.lineTo(e,t+o),i.arcTo(e,t,e+o,t,o),i.closePath()}function fi(i,e,t,n,r,s,o,a,c,l,u=!0){if(!e)return;const f=a1(i,e,r,s,o,a,l);i.font=`${a} ${f}px ${l}`,i.textAlign="center",i.textBaseline="middle",u&&(i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2),i.fillStyle=c,i.fillText(e,t,n),i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0}function td(i,e,t,n,r,s,o){const a=s.bg,c=o1(a)>.62,l=s.fg||(c?r1[0]:i1[0]),u=s.accent||(c?"#3a2b20":"#ffe14a"),f=s.side||a,h=s.weight||"900",d=s.serif?s1:rr,g=s.shape||(o?"plain":"wide");i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle=a,i.fillRect(e,t,n,r);const v=i.createLinearGradient(0,t,0,t+r);if(v.addColorStop(0,"rgba(255,255,255,0.16)"),v.addColorStop(.45,"rgba(255,255,255,0)"),v.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=v,i.fillRect(e,t,n,r),o){const m=s.word,p=s.sub||"";g==="frame"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,Er(i,e+8,t+8,n-16,r-16,7),i.fill(),i.strokeStyle=u,i.lineWidth=3,Er(i,e+8,t+8,n-16,r-16,7),i.stroke()):g==="stripe"?(i.fillStyle=u,i.fillRect(e,t,n,18),i.fillRect(e,t+r-18,n,18),i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(e,t+r-24,n,6),i.strokeStyle=c?"rgba(30,30,30,0.5)":"rgba(255,250,240,0.65)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8)):g==="pill"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,Er(i,e+8,t+12,n-16,r-24,16),i.fill(),i.strokeStyle=u,i.lineWidth=3,Er(i,e+8,t+12,n-16,r-24,16),i.stroke()):(i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8),i.fillStyle=u,s.accentBar!==!1&&i.fillRect(e+8,t+8,8,r-16));const y=[...String(m)].slice(0,4),x=Math.max(y.length,1),_=g==="frame"||g==="pill"?16:10,A=p?24:0,b=g==="stripe"?22:0,T=r-_*2-A-b,R=Math.min((n-_*2)*.82,T/x*.86);i.font=`${h} ${R}px ${d}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=l,i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2;const M=t+b+(r-b*2-A)/2-(x-1)*R*1.03/2;for(let D=0;D<x;D++)i.fillText(y[D],e+n/2,M+D*R*1.03);if(i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0,p){i.globalAlpha=.9;const D=g==="frame"||g==="pill"?t+r-25:t+r-b-13;fi(i,p,e+n/2,D,n-_*2,13,8,"800",l,rr,!1),i.globalAlpha=1}}else{const m=s.word,p=s.sub||"";if(g==="square"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle="rgba(255,255,255,0.1)",i.fillRect(e+n*.07,t+10,3,r-20),i.fillRect(e+n*.93-3,t+10,3,r-20);const y=r-16,x=e+(n-y)/2,_=t+8;i.fillStyle=a,Er(i,x,_,y,y,8),i.fill(),i.strokeStyle=u,i.lineWidth=4,Er(i,x+4,_+4,y-8,y-8,6),i.stroke(),fi(i,m,x+y/2,_+(p?y*.37:y*.5),y*.76,y*.4,15,h,l,d),p&&(i.globalAlpha=.9,fi(i,p,x+y/2,_+y*.72,y*.74,y*.16,9,"800",l,rr,!1),i.globalAlpha=1)}else if(g==="split"){const y=e+n*.67;i.fillStyle=f,i.fillRect(y,t,n-(y-e),r),i.fillStyle=v,i.fillRect(y,t,n-(y-e),r),i.fillStyle=u,i.fillRect(y-3,t,6,r);const x=e+n*.335;fi(i,m,x,t+r*(p?.43:.5),n*.52,r*.48,16,h,l,d),p&&(i.globalAlpha=.9,fi(i,p,x,t+r*.76,n*.56,r*.17,10,"800",l,rr,!1),i.globalAlpha=1),i.fillStyle=l;const _=y+(e+n-y)/2;i.globalAlpha=.85,i.fillRect(_-18,t+r*.36,36,5),i.fillStyle=u,i.fillRect(_-26,t+r*.48,52,5),i.fillStyle=l,i.fillRect(_-12,t+r*.6,24,5),i.globalAlpha=1}else if(g==="banner")i.fillStyle=u,i.fillRect(e,t,n,r*.13),i.fillStyle="rgba(0,0,0,0.3)",i.fillRect(e,t+r*.87,n,r*.13),i.strokeStyle="rgba(255,250,240,0.35)",i.lineWidth=2,i.strokeRect(e+4,t+4,n-8,r-8),fi(i,m,e+n/2,t+r*(p?.45:.52),n*.78,r*.44,16,h,l,d),p&&(i.globalAlpha=.92,fi(i,p,e+n/2,t+r*.74,n*.74,r*.16,9,"800",l,rr,!1),i.globalAlpha=1);else if(g==="panel")i.fillStyle="rgba(255,255,255,0.06)",i.fillRect(e+8,t+8,n-16,r-16),i.strokeStyle=u,i.lineWidth=s.borderDouble?5:3,i.strokeRect(e+8,t+8,n-16,r-16),s.borderDouble&&(i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=1.5,i.strokeRect(e+14,t+14,n-28,r-28)),i.fillStyle=u,i.fillRect(e+14,t+14,10,10),i.fillRect(e+n-24,t+r-24,10,10),fi(i,m,e+n/2,t+r*(p?.43:.5),n*.72,r*.46,16,h,l,d),p&&(i.globalAlpha=.9,fi(i,p,e+n/2,t+r*.76,n*.7,r*.16,9,"800",l,rr,!1),i.globalAlpha=1);else if(g==="pill"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r);const y=t+10,x=r-20;i.fillStyle=a,Er(i,e+10,y,n-20,x,x/2),i.fill(),i.strokeStyle=u,i.lineWidth=3,Er(i,e+13,y+3,n-26,x-6,(x-6)/2),i.stroke(),fi(i,m,e+n/2,t+r*(p?.43:.51),n*.68,r*.42,15,h,l,d),p&&(i.globalAlpha=.9,fi(i,p,e+n/2,t+r*.72,n*.62,r*.15,9,"800",l,rr,!1),i.globalAlpha=1)}else{i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,r*.03),i.strokeRect(e+4,t+4,n-8,r-8);const y=s.accentBar!==!1;y&&(i.fillStyle=u,i.fillRect(e+8,t+r*.18,8,r*.64)),fi(i,m,e+n*(y?.54:.5),t+r*(p?.44:.5),n*.76,r*.52,18,h,l,d),p&&(i.globalAlpha=.9,fi(i,p,e+n*(y?.54:.5),t+r*.83,n*.76,r*.17,10,"800",l,rr,!1),i.globalAlpha=1)}}i.globalAlpha=.12,i.fillStyle="#1a1510";for(let m=0;m<5;m++){const p=e+(m*53+17)%n;i.fillRect(p,t,2,r)}i.globalAlpha=1,i.restore()}function nd(i,e,t=null){const n=If[(i*5+(e?11:0))%If.length];if(t!==null)return{word:t,bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,sub:"",shape:["wide","panel","banner"][i%3],weight:["900","800","700"][i%3],serif:i%5===3,borderDouble:i%4===3,accentBar:i%2===0};const r=Lf[(i+(e?16:0))%Lf.length];return{word:r.word,sub:r.sub||"",bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,shape:e?["plain","frame","stripe","pill"][(i+1)%4]:["wide","split","square","banner","panel","pill"][(i+2)%6],weight:["900","800","700"][i%3],serif:i%5===2,borderDouble:i%4===3,accentBar:i%3!==0}}const Hi=6;function id(i,e,t,n,r,s,o){const a=t+o,c=n+o,l=r-o*2,u=s-o*2;i.drawImage(e,a,c,1,u,t,c,o,u),i.drawImage(e,a+l-1,c,1,u,a+l,c,o,u),i.drawImage(e,a,c,l,1,a,n,l,o),i.drawImage(e,a,c+u-1,l,1,a,c+u,l,o),i.drawImage(e,a,c,1,1,t,n,o,o),i.drawImage(e,a+l-1,c,1,1,a+l,n,o,o),i.drawImage(e,a,c+u-1,1,1,t,c+u,o,o),i.drawImage(e,a+l-1,c+u-1,1,1,a+l,c+u,o,o)}function Nf(i,e,t){const n=i?128:256,r=i?256:128,s=Dn(e*n,t*r),o=s.getContext("2d"),a=e*t;for(let c=0;c<a;c++){const l=c%e,u=Math.floor(c/e),f=l*n,h=u*r,d=nd(c,i);td(o,f+Hi,h+Hi,n-Hi*2,r-Hi*2,d,i),id(o,s,f,h,n,r,Hi)}return s}function l1(i,e){const t=(Array.isArray(e)?e:[]).map(c=>String(c??"").trim()).filter(c=>c.length>0).slice(0,lo*Il);if(!t.length)return null;const n=256,r=128,s=Dn(lo*n,Il*r),o=s.getContext("2d");for(let c=0;c<t.length;c++){const l=c%lo,u=Math.floor(c/lo),f=l*n,h=u*r,d=nd(c+11,!1,t[c]);d.sub=c%5===0?"OPEN":"",td(o,f+Hi,h+Hi,n-Hi*2,r-Hi*2,d,!1),id(o,s,f,h,n,r,Hi)}return{texture:sr(s,i,{srgb:!0,repeat:!1}),cols:lo,rows:Il,count:t.length}}function Uf(i){const e=uu(i.length*977+i.charCodeAt(0)*31),t=Dn(),n=Dn(),r=Dn(),s=t.getContext("2d"),o=n.getContext("2d"),a=r.getContext("2d");if(i==="asphalt"){s.fillStyle="#44484e",s.fillRect(0,0,C,C),o.fillStyle="#808080",o.fillRect(0,0,C,C),a.fillStyle=zt(.84,0),a.fillRect(0,0,C,C);for(let l=0;l<9e3;l++){const u=e()*C,f=e()*C,h=1+e()*2,d=40+e()*62;s.fillStyle=`rgba(${d},${d},${d+2},${.25+e()*.35})`,s.fillRect(u,f,h,h);const g=Math.round(100+e()*80);o.fillStyle=`rgba(${g},${g},${g},0.4)`,o.fillRect(u,f,h,h)}s.strokeStyle="rgba(18,20,22,0.5)",s.lineWidth=1.6,o.strokeStyle="rgba(44,44,44,0.65)",o.lineWidth=1.6;for(let l=0;l<4;l++){let u=e()*C,f=0;for(s.beginPath(),o.beginPath(),s.moveTo(u,f),o.moveTo(u,f);f<C;)u+=(e()-.5)*18,f+=12+e()*22,s.lineTo(u,f),o.lineTo(u,f);s.stroke(),o.stroke()}for(let l=0;l<180;l++){const u=e()*38;s.fillStyle=`rgba(${u},${u},${u},0.24)`,s.beginPath(),s.arc(e()*C,e()*C,2+e()*10,0,Math.PI*2),s.fill()}}else if(i==="ground"){s.fillStyle="#76746e",s.fillRect(0,0,C,C),o.fillStyle="#aeaeae",o.fillRect(0,0,C,C),a.fillStyle=zt(.9,0),a.fillRect(0,0,C,C),Pr(s,C,C,e,3e3,.11),Pr(o,C,C,e,1600,.22),s.strokeStyle="rgba(40,36,30,0.55)",s.lineWidth=4,o.strokeStyle="rgba(70,70,70,0.75)",o.lineWidth=4;for(let l=0;l<=C;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,C),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(C,l),s.stroke(),o.beginPath(),o.moveTo(l,0),o.lineTo(l,C),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(C,l),o.stroke();for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(50,46,40,0.14)":"rgba(160,152,136,0.1)",s.beginPath(),s.arc(e()*C,e()*C,16+e()*46,0,Math.PI*2),s.fill();s.strokeStyle="rgba(26,24,20,0.4)",s.lineWidth=1.4;for(let l=0;l<3;l++){let u=e()*C,f=e()*C;s.beginPath(),s.moveTo(u,f);for(let h=0;h<6;h++)u+=(e()-.5)*40,f+=(e()-.5)*40,s.lineTo(u,f);s.stroke()}}else if(i==="sidewalk"){s.fillStyle="#5f5b54",s.fillRect(0,0,C,C),o.fillStyle="#3c3c3c",o.fillRect(0,0,C,C),a.fillStyle=zt(.88,0),a.fillRect(0,0,C,C);for(let l=0;l<4;l++){const u=l%2?64:0;for(let f=-128;f<C+64;f+=128){const h=122+e()*78,d=e()*16;s.fillStyle=`rgb(${Math.round(h+d)},${Math.round(h-1)},${Math.round(h-13-d*.3)})`,s.fillRect(f+u+3,l*64+4,122,56),s.fillStyle="rgba(255,250,238,0.16)",s.fillRect(f+u+3,l*64+4,122,3),s.fillStyle="rgba(30,26,20,0.22)",s.fillRect(f+u+3,l*64+57,122,3);const g=Math.round(125+e()*100);o.fillStyle=`rgb(${g},${g},${g})`,o.fillRect(f+u+3,l*64+4,122,56),e()>.55&&(s.fillStyle=`rgba(58,48,36,${.08+e()*.18})`,s.fillRect(f+u+3,l*64+4,122,56)),e()>.7&&(s.fillStyle="rgba(250,244,232,0.22)",s.fillRect(f+u+6,l*64+8,24+e()*30,3));for(let v=0;v<22;v++){const m=f+u+4+e()*116,p=l*64+5+e()*52,y=e()>.5;s.fillStyle=y?"rgba(255,250,240,0.16)":"rgba(28,24,20,0.16)",s.fillRect(m,p,1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(28,25,20,0.8)",o.fillStyle="rgb(24,24,24)";for(let l=0;l<C;l+=64)s.fillRect(0,l,C,4),o.fillRect(0,l,C,5);for(let l=0;l<4;l++){const u=l%2?64:0;s.fillStyle="rgba(28,25,20,0.76)";for(let f=u;f<C+u;f+=128)s.fillRect((f%C+C)%C,l*64,4,64),o.fillStyle="rgb(26,26,26)",o.fillRect((f%C+C)%C,l*64,5,64)}for(let l=0;l<12;l++){const u=e()*C,f=e()*C,h=16+e()*40,d=s.createRadialGradient(u,f,2,u,f,h);d.addColorStop(0,e()>.5?"rgba(40,34,26,0.18)":"rgba(90,84,72,0.16)"),d.addColorStop(1,"rgba(60,54,46,0)"),s.fillStyle=d,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()}Pr(s,C,C,e,1100,.08)}else if(i==="pedestrian"){s.fillStyle="#4d4a44",s.fillRect(0,0,C,C),o.fillStyle="#323232",o.fillRect(0,0,C,C),a.fillStyle=zt(.82,0),a.fillRect(0,0,C,C);const l=64,u=32;for(let f=0;f<8;f++){const h=f%2?32:0;for(let d=-l;d<C+l;d+=l){const g=d+h,v=112+e()*78,m=4+e()*18,p=e(),y=Math.round(v+m+(p>.82?10:0)),x=Math.round(v+m*.4-(p>.9?10:0)),_=Math.round(v-8-m*.2+(p>.82?14:0));s.fillStyle=`rgb(${y},${x},${_})`,s.fillRect(g+2,f*u+2,l-4,u-4),s.fillStyle="rgba(255,250,238,0.14)",s.fillRect(g+2,f*u+2,l-4,2.5),s.fillStyle="rgba(28,24,20,0.2)",s.fillRect(g+2,f*u+u-4,l-4,2.5);const A=Math.round(130+e()*100);o.fillStyle=`rgb(${A},${A},${A})`,o.fillRect(g+2,f*u+2,l-4,u-4);for(let b=0;b<14;b++){const T=e()>.5;s.fillStyle=T?"rgba(255,250,240,0.14)":"rgba(26,22,18,0.16)",s.fillRect(g+3+e()*(l-8),f*u+3+e()*(u-8),1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(26,23,18,0.85)",o.fillStyle="rgb(20,20,20)";for(let f=0;f<C;f+=u)s.fillRect(0,f,C,3.4),o.fillRect(0,f,C,4.5);for(let f=0;f<8;f++){const h=f%2?32:0;s.fillStyle="rgba(26,23,18,0.82)";for(let d=h;d<C+h;d+=l){const g=(d%C+C)%C;s.fillRect(g,f*u,3.2,u),o.fillStyle="rgb(22,22,22)",o.fillRect(g,f*u,4,u)}}for(let f=0;f<14;f++){const h=e()*C,d=e()*C,g=18+e()*42,v=s.createRadialGradient(h,d,2,h,d,g);v.addColorStop(0,e()>.5?"rgba(36,30,24,0.2)":"rgba(92,84,72,0.14)"),v.addColorStop(1,"rgba(50,44,38,0)"),s.fillStyle=v,s.beginPath(),s.arc(h,d,g,0,Math.PI*2),s.fill()}Pr(s,C,C,e,900,.07)}else if(i==="grass"){s.fillStyle="#688654",s.fillRect(0,0,C,C),o.fillStyle="#909090",o.fillRect(0,0,C,C),a.fillStyle=zt(.9,0),a.fillRect(0,0,C,C);for(let l=0;l<5200;l++){const u=e()*C,f=e()*C,h=90+e()*80;s.fillStyle=`rgba(${h*.62},${h},${h*.5},${.25+e()*.5})`,s.fillRect(u,f,1.4,3+e()*4);const d=Math.round(90+e()*120);o.fillStyle=`rgba(${d},${d},${d},0.5)`,o.fillRect(u,f,1.5,2.5)}for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(40,64,32,0.16)":"rgba(150,176,104,0.15)",s.beginPath(),s.arc(e()*C,e()*C,16+e()*42,0,Math.PI*2),s.fill()}else if(i==="roof_flat"){s.fillStyle="#5b5d59",s.fillRect(0,0,C,C),o.fillStyle="#9a9a9a",o.fillRect(0,0,C,C),a.fillStyle=zt(.9,0),a.fillRect(0,0,C,C);for(let l=0;l<6500;l++){const u=52+e()*76;s.fillStyle=`rgba(${u},${u},${u-2},0.42)`;const f=e()*C,h=e()*C;s.fillRect(f,h,1.5+e()*2,1.5+e()*2);const d=Math.round(100+e()*120);o.fillStyle=`rgba(${d},${d},${d},0.5)`,o.fillRect(f,h,2,2)}s.strokeStyle="rgba(22,23,22,0.42)",s.lineWidth=2.4;for(let l=0;l<=C;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,C),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(C,l),s.stroke();o.strokeStyle="rgb(88,88,88)",o.lineWidth=2.4;for(let l=0;l<=C;l+=128)o.beginPath(),o.moveTo(l,0),o.lineTo(l,C),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(C,l),o.stroke();c1(s,e)}else if(i==="roof_tile"){s.fillStyle="#303438",s.fillRect(0,0,C,C),o.fillStyle="#8a8a8a",o.fillRect(0,0,C,C),a.fillStyle=zt(.68,.04),a.fillRect(0,0,C,C);for(let l=0;l<8;l++){const u=l*32;for(let f=0;f<8;f++){const h=f*32+(l%2?16:0),d=38+e()*24,g=s.createLinearGradient(h,u,h+32,u);g.addColorStop(0,`rgba(${d},${d+2},${d+5},1)`),g.addColorStop(.5,`rgba(${d+46},${d+50},${d+56},1)`),g.addColorStop(1,`rgba(${d},${d+2},${d+5},1)`),s.fillStyle=g,s.fillRect(h,u+2,31,29);const v=Math.round(110+e()*130);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u+2,31,29)}s.fillStyle="rgba(12,13,15,0.65)",s.fillRect(0,u,C,3),o.fillStyle="rgb(42,42,42)",o.fillRect(0,u,C,4)}}else if(i==="bark"){s.fillStyle="#755a44",s.fillRect(0,0,C,C),o.fillStyle="#8e8e8e",o.fillRect(0,0,C,C),a.fillStyle=zt(.92,0),a.fillRect(0,0,C,C);for(let l=0;l<60;l++){const u=e()*C;s.strokeStyle=e()>.5?"rgba(50,34,22,0.42)":"rgba(170,142,110,0.28)",s.lineWidth=1+e()*3,s.beginPath(),s.moveTo(u,0);for(let f=0;f<C;f+=16)s.lineTo(u+(e()-.5)*10,f);s.stroke()}}else if(i==="metal"){s.fillStyle="#8f979e",s.fillRect(0,0,C,C),o.fillStyle="#a4a4a4",o.fillRect(0,0,C,C),a.fillStyle=zt(.4,.62),a.fillRect(0,0,C,C);for(let l=0;l<C;l+=32)s.fillStyle="rgba(255,255,255,0.13)",s.fillRect(l,0,12,C),s.fillStyle="rgba(24,28,32,0.18)",s.fillRect(l+20,0,12,C),o.fillStyle="#e0e0e0",o.fillRect(l,0,12,C),o.fillStyle="#707070",o.fillRect(l+20,0,12,C);s.fillStyle="rgba(26,30,34,0.28)";for(let l=0;l<C;l+=64)s.fillRect(0,l,C,3)}else if(i==="trim")s.fillStyle="#d3ccbe",s.fillRect(0,0,C,C),o.fillStyle="#b6b6b6",o.fillRect(0,0,C,C),a.fillStyle=zt(.78,0),a.fillRect(0,0,C,C),Pr(s,C,C,e,1400,.06),Pr(o,C,C,e,900,.15),s.fillStyle="rgba(120,110,96,0.24)",s.fillRect(0,0,C,6),s.fillRect(0,C-10,C,10);else if(i==="water_normal"){o.fillStyle="#808080",o.fillRect(0,0,C,C);const l=o.createImageData?o.getImageData(0,0,C,C):null;if(l){for(let u=0;u<C;u++)for(let f=0;f<C;f++){const h=f/C*Math.PI*2,d=u/C*Math.PI*2,g=.5+.16*Math.sin(h*3+d*2)+.11*Math.sin(h*5-d*3+1.2)+.07*Math.sin(h*8+d*5)+.05*Math.sin(h*13-d*7+2.1),v=Math.round(za.clamp(g,0,1)*255),m=(u*C+f)*4;l.data[m]=v,l.data[m+1]=v,l.data[m+2]=v,l.data[m+3]=255}return o.putImageData(l,0,0),{normalCanvas:zo(o.canvas,1.5)}}}return{albedo:t,normalCanvas:zo(n,i==="roof_tile"||i==="bark"?2.6:i==="sidewalk"||i==="pedestrian"||i==="asphalt"?2.2:1.6),orm:r}}function c1(i,e){for(let t=0;t<14;t++)i.fillStyle=e()>.5?"rgba(75,66,52,0.1)":"rgba(250,246,236,0.12)",i.beginPath(),i.arc(e()*C,e()*C,14+e()*48,0,Math.PI*2),i.fill()}function u1(i){const e=[],t=p=>(p&&e.push(p),p),n=(p,{srgb:y=!0}={})=>{const x=t(sr(p.albedo,i,{srgb:y})),_=p.normalCanvas||zo(p.height,2.2),A=t(sr(_,i,{srgb:!1})),b=t(sr(p.orm,i,{srgb:!1})),T={map:x,normalMap:A,ormMap:b};return p.emissive&&(T.emissiveMap=t(sr(p.emissive,i,{srgb:!0}))),T},r=["office","commercial","apartment","house","hanok","church","school","industrial"],s={};for(const p of r){const y=Jx(p);s[p]={...n(y),cols:Ls,rows:Na}}const o=[];for(let p=0;p<4;p++)o.push(n(n1(p)));const a={};for(const p of["asphalt","ground","sidewalk","pedestrian","grass","roof_flat","roof_tile","bark","metal","trim"]){const y=Uf(p);a[p]=n(y)}const c=Nf(!1,bf,Ef),l=Nf(!0,Tf,wf),u={horizontal:{map:t(sr(c,i,{srgb:!0,repeat:!1})),cols:bf,rows:Ef},vertical:{map:t(sr(l,i,{srgb:!0,repeat:!1})),cols:Tf,rows:wf}},h=Uf("water_normal").normalCanvas||zo(f1(),1.5),d=t(sr(h,i,{srgb:!1})),g=Dn(64,64),v=g.getContext("2d");v.fillStyle="#d8e4cc",v.fillRect(0,0,64,64);for(let p=0;p<600;p++){const y=150+p%80;v.fillStyle=`rgba(${y},${y+20},${y-20},0.4)`,v.fillRect(p*37%64,p*53%64,2,3)}const m=t(sr(g,i,{srgb:!0}));return{facades:s,storefronts:o,surfaces:a,signs:u,waterNormal:d,leafMap:m,dispose(){for(const p of e)p.dispose()}}}function f1(){const i=Dn(64,64),e=i.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let r=0;r<64;r++){const s=r/64*Math.PI*2,o=n/64*Math.PI*2,a=.5+.2*Math.sin(s*2+o)+.14*Math.sin(s*3-o*2+1.1),c=Math.round(za.clamp(a,0,1)*255),l=(n*64+r)*4;t.data[l]=c,t.data[l+1]=c,t.data[l+2]=c,t.data[l+3]=255}return e.putImageData(t,0,0),i}const Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class $i{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const h1=new lu(-1,1,1,-1,0,1);class d1 extends fn{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}}const p1=new d1;class Go{constructor(e){this._mesh=new dn(p1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class m1 extends $i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zi.clone(e.uniforms),this.material=new _n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Go(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ff extends $i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class g1 extends $i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class v1{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new m1(Qr),this.copyPass.material.blending=Mn,this.clock=new u0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ff!==void 0&&(o instanceof Ff?n=!0:o instanceof g1&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fi={defines:{MAX_STEP:0,PERSPECTIVE_CAMERA:!0,DISTANCE_ATTENUATION:!0,FRESNEL:!0,INFINITE_THICK:!1,SELECTIVE:!1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tMetalness:{value:null},tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Fe},cameraProjectionMatrix:{value:new At},cameraInverseProjectionMatrix:{value:new At},opacity:{value:.5},maxDistance:{value:180},cameraRange:{value:0},thickness:{value:.018}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}

	`,fragmentShader:`
		// precision highp float;
		precision highp sampler2D;
		varying vec2 vUv;
		uniform sampler2D tDepth;
		uniform sampler2D tNormal;
		uniform sampler2D tMetalness;
		uniform sampler2D tDiffuse;
		uniform float cameraRange;
		uniform vec2 resolution;
		uniform float opacity;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform float maxDistance;
		uniform float thickness;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;
		#include <packing>
		float pointToLineDistance(vec3 x0, vec3 x1, vec3 x2) {
			//x0: point, x1: linePointA, x2: linePointB
			//https://mathworld.wolfram.com/Point-LineDistance3-Dimensional.html
			return length(cross(x0-x1,x0-x2))/length(x2-x1);
		}
		float pointPlaneDistance(vec3 point,vec3 planePoint,vec3 planeNormal){
			// https://mathworld.wolfram.com/Point-PlaneDistance.html
			//// https://en.wikipedia.org/wiki/Plane_(geometry)
			//// http://paulbourke.net/geometry/pointlineplane/
			float a=planeNormal.x,b=planeNormal.y,c=planeNormal.z;
			float x0=point.x,y0=point.y,z0=point.z;
			float x=planePoint.x,y=planePoint.y,z=planePoint.z;
			float d=-(a*x+b*y+c*z);
			float distance=(a*x0+b*y0+c*z0+d)/sqrt(a*a+b*b+c*c);
			return distance;
		}
		float getDepth( const in vec2 uv ) {
			return texture2D( tDepth, uv ).x;
		}
		float getViewZ( const in float depth ) {
			#ifdef PERSPECTIVE_CAMERA
				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );
			#else
				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );
			#endif
		}
		vec3 getViewPosition( const in vec2 uv, const in float depth/*clip space*/, const in float clipW ) {
			vec4 clipPosition = vec4( ( vec3( uv, depth ) - 0.5 ) * 2.0, 1.0 );//ndc
			clipPosition *= clipW; //clip
			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;//view
		}
		vec3 getViewNormal( const in vec2 uv ) {
			return unpackRGBToNormal( texture2D( tNormal, uv ).xyz );
		}
		vec2 viewPositionToXY(vec3 viewPosition){
			vec2 xy;
			vec4 clip=cameraProjectionMatrix*vec4(viewPosition,1);
			xy=clip.xy;//clip
			float clipW=clip.w;
			xy/=clipW;//NDC
			xy=(xy+1.)/2.;//uv
			xy*=resolution;//screen
			return xy;
		}
		void main(){
			#ifdef SELECTIVE
				float metalness=texture2D(tMetalness,vUv).r;
				if(metalness==0.) return;
			#endif

			float depth = getDepth( vUv );
			float viewZ = getViewZ( depth );
			if(-viewZ>=cameraFar) return;

			float clipW = cameraProjectionMatrix[2][3] * viewZ+cameraProjectionMatrix[3][3];
			vec3 viewPosition=getViewPosition( vUv, depth, clipW );

			vec2 d0=gl_FragCoord.xy;
			vec2 d1;

			vec3 viewNormal=getViewNormal( vUv );

			#ifdef PERSPECTIVE_CAMERA
				vec3 viewIncidentDir=normalize(viewPosition);
				vec3 viewReflectDir=reflect(viewIncidentDir,viewNormal);
			#else
				vec3 viewIncidentDir=vec3(0,0,-1);
				vec3 viewReflectDir=reflect(viewIncidentDir,viewNormal);
			#endif

			float maxReflectRayLen=maxDistance/dot(-viewIncidentDir,viewNormal);
			// dot(a,b)==length(a)*length(b)*cos(theta) // https://www.mathsisfun.com/algebra/vectors-dot-product.html
			// if(a.isNormalized&&b.isNormalized) dot(a,b)==cos(theta)
			// maxDistance/maxReflectRayLen=cos(theta)
			// maxDistance/maxReflectRayLen==dot(a,b)
			// maxReflectRayLen==maxDistance/dot(a,b)

			vec3 d1viewPosition=viewPosition+viewReflectDir*maxReflectRayLen;
			#ifdef PERSPECTIVE_CAMERA
				if(d1viewPosition.z>-cameraNear){
					//https://tutorial.math.lamar.edu/Classes/CalcIII/EqnsOfLines.aspx
					float t=(-cameraNear-viewPosition.z)/viewReflectDir.z;
					d1viewPosition=viewPosition+viewReflectDir*t;
				}
			#endif
			d1=viewPositionToXY(d1viewPosition);

			float totalLen=length(d1-d0);
			float xLen=d1.x-d0.x;
			float yLen=d1.y-d0.y;
			float totalStep=max(abs(xLen),abs(yLen));
			float xSpan=xLen/totalStep;
			float ySpan=yLen/totalStep;
			for(float i=0.;i<float(MAX_STEP);i++){
				if(i>=totalStep) break;
				vec2 xy=vec2(d0.x+i*xSpan,d0.y+i*ySpan);
				if(xy.x<0.||xy.x>resolution.x||xy.y<0.||xy.y>resolution.y) break;
				float s=length(xy-d0)/totalLen;
				vec2 uv=xy/resolution;

				float d = getDepth(uv);
				float vZ = getViewZ( d );
				if(-vZ>=cameraFar) continue;
				float cW = cameraProjectionMatrix[2][3] * vZ+cameraProjectionMatrix[3][3];
				vec3 vP=getViewPosition( uv, d, cW );

				#ifdef PERSPECTIVE_CAMERA
					// https://comp.nus.edu.sg/~lowkl/publications/lowk_persp_interp_techrep.pdf
					float recipVPZ=1./viewPosition.z;
					float viewReflectRayZ=1./(recipVPZ+s*(1./d1viewPosition.z-recipVPZ));
				#else
					float viewReflectRayZ=viewPosition.z+s*(d1viewPosition.z-viewPosition.z);
				#endif

				// if(viewReflectRayZ>vZ) continue; // will cause "npm run make-screenshot webgl_postprocessing_ssr" high probability hang.
				// https://github.com/mrdoob/three.js/pull/21539#issuecomment-821061164
				if(viewReflectRayZ<=vZ){

					bool hit;
					#ifdef INFINITE_THICK
						hit=true;
					#else
						float away=pointToLineDistance(vP,viewPosition,d1viewPosition);

						float minThickness;
						vec2 xyNeighbor=xy;
						xyNeighbor.x+=1.;
						vec2 uvNeighbor=xyNeighbor/resolution;
						vec3 vPNeighbor=getViewPosition(uvNeighbor,d,cW);
						minThickness=vPNeighbor.x-vP.x;
						minThickness*=3.;
						float tk=max(minThickness,thickness);

						hit=away<=tk;
					#endif

					if(hit){
						vec3 vN=getViewNormal( uv );
						if(dot(viewReflectDir,vN)>=0.) continue;
						float distance=pointPlaneDistance(vP,viewPosition,viewNormal);
						if(distance>maxDistance) break;
						float op=opacity;
						#ifdef DISTANCE_ATTENUATION
							float ratio=1.-(distance/maxDistance);
							float attenuation=ratio*ratio;
							op=opacity*attenuation;
						#endif
						#ifdef FRESNEL
							float fresnelCoe=(dot(viewIncidentDir,viewReflectDir)+1.)/2.;
							op*=fresnelCoe;
						#endif
						vec4 reflectColor=texture2D(tDiffuse,uv);
						gl_FragColor.xyz=reflectColor.xyz;
						gl_FragColor.a=op;
						break;
					}
				}
			}
		}
	`},ya={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}

	`,fragmentShader:`

		uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 uv ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, uv ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, uv ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			float d = 1.0 - depth;
			// d=(d-.999)*1000.;
			gl_FragColor = vec4( vec3( d ), 1.0 );

		}

	`},Tr={uniforms:{tDiffuse:{value:null},resolution:{value:new Fe},opacity:{value:.5}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}

	`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;
		void main() {
			//reverse engineering from PhotoShop blur filter, then change coefficient

			vec2 texelSize = ( 1.0 / resolution );

			vec4 c=texture2D(tDiffuse,vUv);

			vec2 offset;

			offset=(vec2(-1,0))*texelSize;
			vec4 cl=texture2D(tDiffuse,vUv+offset);

			offset=(vec2(1,0))*texelSize;
			vec4 cr=texture2D(tDiffuse,vUv+offset);

			offset=(vec2(0,-1))*texelSize;
			vec4 cb=texture2D(tDiffuse,vUv+offset);

			offset=(vec2(0,1))*texelSize;
			vec4 ct=texture2D(tDiffuse,vUv+offset);

			// float coeCenter=.5;
			// float coeSide=.125;
			float coeCenter=.2;
			float coeSide=.2;
			float a=c.a*coeCenter+cl.a*coeSide+cr.a*coeSide+cb.a*coeSide+ct.a*coeSide;
			vec3 rgb=(c.rgb*c.a*coeCenter+cl.rgb*cl.a*coeSide+cr.rgb*cr.a*coeSide+cb.rgb*cb.a*coeSide+ct.rgb*ct.a*coeSide)/a;
			gl_FragColor=vec4(rgb,a);

		}
	`};class ki extends $i{constructor({renderer:e,scene:t,camera:n,width:r=512,height:s=512,selects:o=null,bouncing:a=!1,groundReflector:c=null}){super(),this.width=r,this.height=s,this.clear=!0,this.renderer=e,this.scene=t,this.camera=n,this.groundReflector=c,this.opacity=Fi.uniforms.opacity.value,this.output=0,this.maxDistance=Fi.uniforms.maxDistance.value,this.thickness=Fi.uniforms.thickness.value,this.tempColor=new it,this._selects=o,this._resolutionScale=1,this.selective=Array.isArray(this._selects),Object.defineProperty(this,"selects",{get(){return this._selects},set(u){this._selects!==u&&(this._selects=u,Array.isArray(u)?(this.selective=!0,this.ssrMaterial.defines.SELECTIVE=!0,this.ssrMaterial.needsUpdate=!0):(this.selective=!1,this.ssrMaterial.defines.SELECTIVE=!1,this.ssrMaterial.needsUpdate=!0))}}),this._bouncing=a,Object.defineProperty(this,"bouncing",{get(){return this._bouncing},set(u){this._bouncing!==u&&(this._bouncing=u,u?this.ssrMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture:this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture)}}),this.blur=!0,this._distanceAttenuation=Fi.defines.DISTANCE_ATTENUATION,Object.defineProperty(this,"distanceAttenuation",{get(){return this._distanceAttenuation},set(u){this._distanceAttenuation!==u&&(this._distanceAttenuation=u,this.ssrMaterial.defines.DISTANCE_ATTENUATION=u,this.ssrMaterial.needsUpdate=!0)}}),this._fresnel=Fi.defines.FRESNEL,Object.defineProperty(this,"fresnel",{get(){return this._fresnel},set(u){this._fresnel!==u&&(this._fresnel=u,this.ssrMaterial.defines.FRESNEL=u,this.ssrMaterial.needsUpdate=!0)}}),this._infiniteThick=Fi.defines.INFINITE_THICK,Object.defineProperty(this,"infiniteThick",{get(){return this._infiniteThick},set(u){this._infiniteThick!==u&&(this._infiniteThick=u,this.ssrMaterial.defines.INFINITE_THICK=u,this.ssrMaterial.needsUpdate=!0)}});const l=new $a;l.type=Hs,l.minFilter=ln,l.magFilter=ln,this.beautyRenderTarget=new bn(this.width,this.height,{minFilter:ln,magFilter:ln,type:gn,depthTexture:l,depthBuffer:!0}),this.prevRenderTarget=new bn(this.width,this.height,{minFilter:ln,magFilter:ln}),this.normalRenderTarget=new bn(this.width,this.height,{minFilter:ln,magFilter:ln,type:gn}),this.metalnessRenderTarget=new bn(this.width,this.height,{minFilter:ln,magFilter:ln,type:gn}),this.ssrRenderTarget=new bn(this.width,this.height,{minFilter:ln,magFilter:ln}),this.blurRenderTarget=this.ssrRenderTarget.clone(),this.blurRenderTarget2=this.ssrRenderTarget.clone(),this.ssrMaterial=new _n({defines:Object.assign({},Fi.defines,{MAX_STEP:Math.sqrt(this.width*this.width+this.height*this.height)}),uniforms:zi.clone(Fi.uniforms),vertexShader:Fi.vertexShader,fragmentShader:Fi.fragmentShader,blending:Mn}),this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssrMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssrMaterial.defines.SELECTIVE=this.selective,this.ssrMaterial.needsUpdate=!0,this.ssrMaterial.uniforms.tMetalness.value=this.metalnessRenderTarget.texture,this.ssrMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.ssrMaterial.uniforms.cameraNear.value=this.camera.near,this.ssrMaterial.uniforms.cameraFar.value=this.camera.far,this.ssrMaterial.uniforms.thickness.value=this.thickness,this.ssrMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Qm,this.normalMaterial.blending=Mn,this.metalnessOnMaterial=new Fo({color:"white"}),this.metalnessOffMaterial=new Fo({color:"black"}),this.blurMaterial=new _n({defines:Object.assign({},Tr.defines),uniforms:zi.clone(Tr.uniforms),vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.blurMaterial2=new _n({defines:Object.assign({},Tr.defines),uniforms:zi.clone(Tr.uniforms),vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader}),this.blurMaterial2.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.blurMaterial2.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new _n({defines:Object.assign({},ya.defines),uniforms:zi.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,blending:Mn}),this.depthRenderMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new _n({uniforms:zi.clone(Qr.uniforms),vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ro,blendDst:Co,blendEquation:or,blendSrcAlpha:Ro,blendDstAlpha:Co,blendEquationAlpha:or}),this.fsQuad=new Go(null),this.originalClearColor=new it}get resolutionScale(){return this._resolutionScale}set resolutionScale(e){this._resolutionScale=e,this.setSize(this.width,this.height)}dispose(){this.beautyRenderTarget.dispose(),this.prevRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.metalnessRenderTarget.dispose(),this.ssrRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.blurRenderTarget2.dispose(),this.normalMaterial.dispose(),this.metalnessOnMaterial.dispose(),this.metalnessOffMaterial.dispose(),this.blurMaterial.dispose(),this.blurMaterial2.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t){switch(e.setRenderTarget(this.beautyRenderTarget),e.clear(),this.groundReflector&&(this.groundReflector.visible=!1,this.groundReflector.doRender(this.renderer,this.scene,this.camera),this.groundReflector.visible=!0),e.render(this.scene,this.camera),this.groundReflector&&(this.groundReflector.visible=!1),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,0,0),this.selective&&this._renderMetalness(e,this.metalnessOnMaterial,this.metalnessRenderTarget,0,0),this.ssrMaterial.uniforms.opacity.value=this.opacity,this.ssrMaterial.uniforms.maxDistance.value=this.maxDistance,this.ssrMaterial.uniforms.thickness.value=this.thickness,this._renderPass(e,this.ssrMaterial,this.ssrRenderTarget),this.blur&&(this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this._renderPass(e,this.blurMaterial2,this.blurRenderTarget2)),this.output){case ki.OUTPUT.Default:this.bouncing?(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=ur,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t)):(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=ur,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t));break;case ki.OUTPUT.SSR:this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.bouncing&&(this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=ur,this._renderPass(e,this.copyMaterial,this.prevRenderTarget));break;case ki.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ki.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ki.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ki.OUTPUT.Metalness:this.copyMaterial.uniforms.tDiffuse.value=this.metalnessRenderTarget.texture,this.copyMaterial.blending=Mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSRPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t;const n=Math.round(this.resolutionScale*e),r=Math.round(this.resolutionScale*t);this.ssrMaterial.defines.MAX_STEP=Math.sqrt(n*n+r*r),this.ssrMaterial.needsUpdate=!0,this.beautyRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.metalnessRenderTarget.setSize(e,t),this.ssrRenderTarget.setSize(n,r),this.prevRenderTarget.setSize(n,r),this.blurRenderTarget.setSize(n,r),this.blurRenderTarget2.setSize(n,r),this.ssrMaterial.uniforms.resolution.value.set(n,r),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(n,r),this.blurMaterial2.uniforms.resolution.value.set(n,r)}_renderPass(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderMetalness(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear,c=this.scene.background,l=this.scene.fog;e.setRenderTarget(n),e.autoClear=!1,this.scene.background=null,this.scene.fog=null,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.traverseVisible(u=>{u._SSRPassBackupMaterial=u.material,this._selects.includes(u)?u.material=this.metalnessOnMaterial:u.material=this.metalnessOffMaterial}),e.render(this.scene,this.camera),this.scene.traverseVisible(u=>{u.material=u._SSRPassBackupMaterial}),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o),this.scene.background=c,this.scene.fog=l}}ki.OUTPUT={Default:0,SSR:1,Beauty:3,Depth:4,Normal:5,Metalness:7};const _1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ws extends $i{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(s,o,{type:gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new bn(s,o,{type:gn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new bn(s,o,{type:gn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=_1;this.highPassUniforms=zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Fe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zi.clone(Qr.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,blending:jl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Fo,this._fsQuad=new Go(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Fe(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ws.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ws.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new _n({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new _n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ws.BlurDirectionX=new Fe(1,0);Ws.BlurDirectionY=new Fe(0,1);const Ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class x1 extends $i{constructor(){super(),this.uniforms=zi.clone(Ma.uniforms),this.material=new Zm({name:Ma.name,uniforms:this.uniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._fsQuad=new Go(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===rn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ph?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const y1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function Xs(i,e,t={}){return new _n({defines:t,uniforms:e,vertexShader:y1,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:Mn})}function $s(i){return new Go(i)}function lr(i,e,t){i.setRenderTarget(t),e.render(i)}function Of(i,e){let t=0,n=1/e,r=i;for(;r>0;)t+=n*(r%e),r=Math.floor(r/e),n/=e;return t}const M1=`
  varying vec2 vUv;
  uniform sampler2D tDepth;
  uniform mat4 uInvProj;
  uniform mat4 uProj;
  uniform vec2 uFullRes;
  uniform float uNear;
  uniform float uFar;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec3 viewPos(vec2 uv, float d) {
    vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 v = uInvProj * clip;
    return v.xyz / v.w;
  }
  void main() {
    float d = texture2D(tDepth, vUv).x;
    // Compute derivatives before any early return so they are valid for every pixel.
    vec3 pos = viewPos(vUv, d);
    vec3 n = cross(dFdx(pos), dFdy(pos));
    float nLen = length(n);
    if (nLen > 1e-6) n /= nLen;
    else n = vec3(0.0, 0.0, 1.0);
    float posLen = length(pos);
    if (posLen > 1e-6 && dot(n, -pos / posLen) < 0.0) n = -n;
    if (d >= 0.9999) {
      gl_FragColor = vec4(1.0);
      return;
    }
    float projScale = uProj[1][1] * uFullRes.y * 0.5;
    float radiusPx = clamp(projScale * 1.9 / max(-pos.z, 1.0), 2.0, 34.0);
    float ang = hash12(gl_FragCoord.xy) * 6.2831853;
    float occ = 0.0;
    const int N = 12;
    for (int i = 0; i < N; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / float(N)) * radiusPx;
      float th = fi * 2.3999632 + ang;
      vec2 off = vec2(cos(th), sin(th)) * r / uFullRes;
      vec2 suv = clamp(vUv + off, vec2(0.0), vec2(1.0));
      float sd = texture2D(tDepth, suv).x;
      if (sd >= 0.9999) continue;
      vec3 sp = viewPos(suv, sd);
      vec3 diff = sp - pos;
      float dist = length(diff);
      float dz = abs(sp.z - pos.z);
      if (dz > 0.05 * max(abs(pos.z), 1e-3) || dz > 3.0) continue;
      if (dist < 0.04 || dist > 2.0) continue;
      float nd = max(dot(n, diff / dist), 0.0);
      float fall = 1.0 - smoothstep(0.8, 2.0, dist);
      occ += nd * fall;
    }
    float ao = 1.0 - clamp((occ / float(N)) * 2.95, 0.0, 0.95);
    gl_FragColor = vec4(vec3(ao), 1.0);
  }
`,S1=`
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  void main() {
    float c = texture2D(tDiffuse, vUv).r * 0.25;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.4, 0.0)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.4, 0.0)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.0, 1.4)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.0, -1.4)).r * 0.125;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).r * 0.0625;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).r * 0.0625;
    gl_FragColor = vec4(vec3(c), 1.0);
  }
`;class b1 extends $i{constructor(e,t,n){super(),this.camera=e,this.needsSwap=!1,this.renderToScreen=!1,this.scale=.5,this.depthTexture=null;const r=Math.max(2,Math.round(t*this.scale)),s=Math.max(2,Math.round(n*this.scale)),o={type:Yn,depthBuffer:!1,stencilBuffer:!1};this.rtA=new bn(r,s,o),this.rtB=new bn(r,s,o),this.material=Xs(M1,{tDepth:{value:null},uInvProj:{value:new At},uProj:{value:new At},uFullRes:{value:new Fe(t,n)},uNear:{value:.3},uFar:{value:2e3}}),this.blurMaterial=Xs(S1,{tDiffuse:{value:null},uTexel:{value:new Fe(1/r,1/s)}}),this.quad=$s(this.material),this.blurQuad=$s(this.blurMaterial),this.texture=this.rtB.texture}setSize(e,t){const n=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(t*this.scale));this.rtA.setSize(n,r),this.rtB.setSize(n,r),this.material.uniforms.uFullRes.value.set(e,t),this.blurMaterial.uniforms.uTexel.value.set(1/n,1/r)}render(e){this.depthTexture&&(this.material.uniforms.tDepth.value=this.depthTexture,lr(e,this.quad,this.rtA),this.blurMaterial.uniforms.tDiffuse.value=this.rtA.texture,lr(e,this.blurQuad,this.rtB))}dispose(){this.rtA.dispose(),this.rtB.dispose(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose(),this.blurQuad.dispose()}}const E1=`
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform sampler2D tPrev;
  uniform vec2 uResolution;
  uniform mat4 uCurrInvViewProj;
  uniform mat4 uPrevViewProj;
  uniform mat4 uCurrViewProjUnjittered;
  uniform mat4 uPrevViewProjUnjittered;
  uniform float uSkipHistory;
  uniform float uBaseWeight;

  // Single HDR bound for current color, neighborhood samples, history and
  // output, keeping temporal accumulation consistent without relying on
  // device-specific float range.
  const float TAA_MAX_HDR = 64.0;

  vec3 sanitizeColor(vec3 c) {
    c.r = (isnan(c.r) || isinf(c.r)) ? 0.0 : c.r;
    c.g = (isnan(c.g) || isinf(c.g)) ? 0.0 : c.g;
    c.b = (isnan(c.b) || isinf(c.b)) ? 0.0 : c.b;
    return clamp(c, vec3(0.0), vec3(TAA_MAX_HDR));
  }
  vec3 worldFromDepth(vec2 uv, float d) {
    vec4 w = uCurrInvViewProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    return w.xyz / w.w;
  }
  void main() {
    vec3 cur = sanitizeColor(texture2D(tDiffuse, vUv).rgb);
    if (uSkipHistory > 0.5) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    float d = texture2D(tDepth, vUv).x;
    bool farPixel = d >= 0.9999;
    // Far/sky pixels still blend history so jitter accumulates and sky dome/
    // edges do not shimmer. Their depth maps to the far plane, so unprojecting
    // it gives a distant world point whose reprojection follows camera
    // rotation (and negligible translation parallax at the far plane).
    // Depth was rasterized with this frame's jittered projection, so reconstruct
    // the world position through the jittered inverse current VP.
    vec3 world = worldFromDepth(vUv, d);
    // History was rasterized with the previous frame's jittered projection, so
    // project with the previous frame's jittered VP to match its texel grid.
    vec4 prevHistClip = uPrevViewProj * vec4(world, 1.0);
    vec2 prevUv = vUv;
    bool histValid = false;
    if (prevHistClip.w > 0.0) {
      vec2 uv = prevHistClip.xy / prevHistClip.w * 0.5 + 0.5;
      if (uv.x >= 0.001 && uv.x <= 0.999 && uv.y >= 0.001 && uv.y <= 0.999) {
        prevUv = uv;
        histValid = true;
      }
    }
    // Motion vectors use unjittered matrices on both frames so sub-pixel jitter
    // is not mistaken for camera motion.
    vec4 currMotionClip = uCurrViewProjUnjittered * vec4(world, 1.0);
    vec4 prevMotionClip = uPrevViewProjUnjittered * vec4(world, 1.0);
    bool motionValid = currMotionClip.w > 0.0 && prevMotionClip.w > 0.0;
    float motionPx = 0.0;
    if (motionValid) {
      vec2 currUv = currMotionClip.xy / currMotionClip.w * 0.5 + 0.5;
      vec2 prevMotionUv = prevMotionClip.xy / prevMotionClip.w * 0.5 + 0.5;
      motionPx = length((currUv - prevMotionUv) * uResolution);
    }
    if (!farPixel && (!histValid || !motionValid)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    if (!histValid) {
      // Degenerate sky reprojection: fall back to same-pixel history, still
      // clamped against the neighborhood below.
      prevUv = clamp(vUv, vec2(0.001), vec2(0.999));
      motionPx = 0.0;
    }
    vec3 hist = sanitizeColor(texture2D(tPrev, prevUv).rgb);

    // Variance clip against the current 3x3 neighborhood prevents ghosting.
    vec2 texel = 1.0 / uResolution;
    vec3 mn = cur;
    vec3 mx = cur;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        if (x == 0 && y == 0) continue;
        vec3 c = sanitizeColor(texture2D(tDiffuse, vUv + vec2(float(x), float(y)) * texel).rgb);
        mn = min(mn, c);
        mx = max(mx, c);
      }
    }
    hist = clamp(hist, mn, mx);
    // Far pixels use a slightly larger minimum current weight so silhouette
    // disocclusions against the sky recover quickly instead of ghosting.
    float baseWeight = farPixel ? max(uBaseWeight, 0.16) : uBaseWeight;
    float currentWeight = mix(baseWeight, 0.9, smoothstep(1.0, 22.0, motionPx));
    vec3 col = sanitizeColor(mix(hist, cur, currentWeight));
    gl_FragColor = vec4(col, 1.0);
  }
`;class T1 extends $i{constructor(e,t,n=gn){super(),this.needsSwap=!0,this.historyValid=!1,this.rtHistory=new bn(e,t,{type:n,depthBuffer:!1,stencilBuffer:!1}),this.material=Xs(E1,{tDiffuse:{value:null},tDepth:{value:null},tPrev:{value:null},uResolution:{value:new Fe(e,t)},uCurrInvViewProj:{value:new At},uPrevViewProj:{value:new At},uCurrViewProjUnjittered:{value:new At},uPrevViewProjUnjittered:{value:new At},uSkipHistory:{value:1},uBaseWeight:{value:.1}}),this.copyMaterial=Xs(`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        void main() { gl_FragColor = texture2D(tDiffuse, vUv); }
      `,{tDiffuse:{value:null}}),this.quad=$s(this.material),this.copyQuad=$s(this.copyMaterial)}reset(){this.historyValid=!1}setSize(e,t){const n=Math.max(2,Math.round(e)),r=Math.max(2,Math.round(t));this.rtHistory.width===n&&this.rtHistory.height===r||(this.rtHistory.setSize(n,r),this.material.uniforms.uResolution.value.set(n,r),this.historyValid=!1)}render(e,t,n){const r=this.material.uniforms;if(r.tDiffuse.value=n.texture,r.tPrev.value=this.rtHistory.texture,r.uSkipHistory.value=this.historyValid?0:1,this.renderToScreen){lr(e,this.quad,t),this.copyMaterial.uniforms.tDiffuse.value=t.texture,lr(e,this.copyQuad,this.rtHistory),this.historyValid=!0,lr(e,this.copyQuad,null);return}lr(e,this.quad,t),this.copyMaterial.uniforms.tDiffuse.value=t.texture,lr(e,this.copyQuad,this.rtHistory),this.historyValid=!0}dispose(){this.rtHistory.dispose(),this.material.dispose(),this.copyMaterial.dispose(),this.quad.dispose(),this.copyQuad.dispose()}}const w1=`
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform mat4 uCurrInvViewProj;
  uniform mat4 uCurrViewProj;
  uniform mat4 uPrevViewProj;
  uniform float uNear;
  uniform float uFar;
  uniform float uStrength;

  float linearDepth(float d) {
    return (uNear * uFar) / max(uFar - d * (uFar - uNear), 1e-4);
  }
  float maxStepsToEdge(vec2 uv, vec2 dir) {
    vec2 room = vec2(
      dir.x >= 0.0 ? 0.999 - uv.x : uv.x - 0.001,
      dir.y >= 0.0 ? 0.999 - uv.y : uv.y - 0.001
    );
    vec2 steps = vec2(
      abs(dir.x) > 1e-6 ? room.x / abs(dir.x) : 1e6,
      abs(dir.y) > 1e-6 ? room.y / abs(dir.y) : 1e6
    );
    return max(min(steps.x, steps.y), 0.0);
  }

  void main() {
    vec3 cur = texture2D(tDiffuse, vUv).rgb;
    float d = texture2D(tDepth, vUv).x;
    if (d >= 0.9999) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec4 w = uCurrInvViewProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec3 world = w.xyz / w.w;
    vec4 cc = uCurrViewProj * vec4(world, 1.0);
    if (!(cc.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 currUv = cc.xy / cc.w * 0.5 + 0.5;
    vec4 pc = uPrevViewProj * vec4(world, 1.0);
    if (!(pc.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 prevUv = pc.xy / pc.w * 0.5 + 0.5;
    if (!(abs(currUv.x) < 10.0 && abs(currUv.y) < 10.0 && abs(prevUv.x) < 10.0 && abs(prevUv.y) < 10.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 vel = (currUv - prevUv) * uResolution;
    float speed = length(vel);
    if (speed < 1.0) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 dir = vel / max(speed, 1e-4);
    vec2 dirUv = dir / uResolution;
    float blurPx = min(speed * uStrength, 34.0);
    float edgeLimit = min(maxStepsToEdge(vUv, dirUv), maxStepsToEdge(vUv, -dirUv));
    blurPx = min(blurPx, edgeLimit);
    if (blurPx <= 0.0) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    float centerDepth = linearDepth(d);
    vec3 acc = cur;
    float wsum = 1.0;
    const int TAPS = 5;
    for (int i = 1; i <= TAPS; i++) {
      float t = float(i) / float(TAPS);
      vec2 off = dirUv * blurPx * t;
      vec2 uvA = vUv + off;
      vec2 uvB = vUv - off;
      float wgt = 1.0 - t * 0.45;
      float dA = texture2D(tDepth, uvA).x;
      if (dA < 0.9999 && abs(linearDepth(dA) - centerDepth) <= 0.05 * max(centerDepth, 0.05)) {
        acc += texture2D(tDiffuse, uvA).rgb * wgt;
        wsum += wgt;
      }
      float dB = texture2D(tDepth, uvB).x;
      if (dB < 0.9999 && abs(linearDepth(dB) - centerDepth) <= 0.05 * max(centerDepth, 0.05)) {
        acc += texture2D(tDiffuse, uvB).rgb * wgt;
        wsum += wgt;
      }
    }
    gl_FragColor = vec4(acc / wsum, 1.0);
  }
`;class A1 extends $i{constructor(e,t){super(),this.needsSwap=!0,this.material=Xs(w1,{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new Fe(e,t)},uCurrInvViewProj:{value:new At},uCurrViewProj:{value:new At},uPrevViewProj:{value:new At},uNear:{value:.5},uFar:{value:2600},uStrength:{value:.55}}),this.quad=$s(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;lr(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}const R1=`
  varying vec2 vUv;
  uniform sampler2D tDiffuse;
  uniform sampler2D tDepth;
  uniform sampler2D tAO;
  uniform mat4 uInvProj;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uNear;
  uniform float uFar;
  uniform float uAerialDensity;
  uniform float uAOStrength;
  uniform vec3 uHazeColor;
  uniform vec3 uHazeWarm;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec3 viewPos(vec2 uv, float d) {
    vec4 clip = vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
    vec4 v = uInvProj * clip;
    return v.xyz / v.w;
  }
  void main() {
    vec3 color = texture2D(tDiffuse, vUv).rgb;

    // Ambient occlusion / contact darkening.
    float ao = texture2D(tAO, vUv).r;
    color *= mix(1.0, ao, uAOStrength);

    // Atmospheric perspective using true view depth.
    float d = texture2D(tDepth, vUv).x;
    if (d < 0.9999) {
      float dist = max(-viewPos(vUv, d).z, 0.0);
      float haze = 1.0 - exp(-uAerialDensity * max(dist - 35.0, 0.0));
      haze = clamp(haze, 0.0, 0.48);
      float horizon = clamp(1.0 - vUv.y * 1.25, 0.0, 1.0);
      vec3 hazeColor = mix(uHazeColor, uHazeWarm, horizon * 0.55);
      // Light scattering lifts shadows toward the horizon colour.
      color = mix(color, hazeColor, haze);
    }

    // Gentle linear-space cinematic grade: cool lifted shadows, warm highlights.
    color = max(color, vec3(0.0));
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(vec3(luma), color, 1.11);
    color = color * vec3(1.045, 1.02, 0.975);
    color += vec3(0.004, 0.006, 0.011) * (1.0 - clamp(luma, 0.0, 1.0));
    color = max(color * 1.03 - 0.006, vec3(0.0));

    // Subtle vignette and fine film grain.
    vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    float vig = 1.0 - smoothstep(0.28, 1.12, length(p) * 1.15);
    color *= mix(1.0, vig, 0.22);
    float grain = hash12(vUv * uResolution + vec2(fract(uTime * 17.0), fract(uTime * 13.0)) * 91.0) - 0.5;
    color += grain * 0.011 * (0.85 - 0.35 * clamp(luma, 0.0, 1.0));

    gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
  }
`;class C1 extends $i{constructor(e,t){super(),this.needsSwap=!0,this.material=Xs(R1,{tDiffuse:{value:null},tDepth:{value:null},tAO:{value:null},uInvProj:{value:new At},uResolution:{value:new Fe(e,t)},uTime:{value:0},uNear:{value:.3},uFar:{value:2e3},uAerialDensity:{value:27e-5},uAOStrength:{value:1},uHazeColor:{value:new it(.33,.46,.63)},uHazeWarm:{value:new it(.78,.71,.6)}}),this.quad=$s(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;lr(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}function P1(i){try{const e=i.extensions;if(e&&typeof e.has=="function")return e.has("EXT_color_buffer_float")||e.has("EXT_color_buffer_half_float")}catch{}return!1}function D1({renderer:i,scene:e,camera:t,width:n,height:r,mobile:s=!1}){i.toneMapping=Wa,i.toneMappingExposure=1;const a=P1(i)?gn:Yn,c=new bn(n,r,{type:a,depthBuffer:!1,stencilBuffer:!1});c.texture.name="EffectComposer.rt1";const l=new v1(i,c);l.renderTarget2.depthBuffer=!1,l.renderTarget2.stencilBuffer=!1,l.setPixelRatio(1);const u={renderer:i,scene:e,camera:t,width:n,height:r,selects:[]},f=new ki(u);f.output=ki.OUTPUT.Default,f.opacity=.48,f.maxDistance=130,f.thickness=.022,f.blur=!0,f.resolutionScale=s?.5:.75,f.needsSwap=!0;for(const Me of[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2,f.prevRenderTarget])Me&&(Me.depthBuffer=!1,Me.stencilBuffer=!1);const h=a===gn?gn:Yn,d=[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2];f.bouncing&&f.prevRenderTarget&&d.push(f.prevRenderTarget);for(const Me of d)Me?.texture&&(Me.texture.type=h);for(const Me of d){const j=Me?.texture;j&&(j.minFilter=Pn,j.magFilter=Pn,j.generateMipmaps=!1)}a!==gn?(f.beautyRenderTarget.texture.type=a,f.normalRenderTarget.texture.type=a,f.metalnessRenderTarget.texture.type=a):s&&(f.normalRenderTarget.texture.type=Yn,f.metalnessRenderTarget.texture.type=Yn);let g=!0;for(const Me of[f.blurMaterial,f.blurMaterial2]){if(!Me||typeof Me.fragmentShader!="string")continue;const j=Me.fragmentShader.replace(/\/\s*a\s*;/g,"/ max(a, 1e-4);");j===Me.fragmentShader?(console.warn("postfx: SSR blur shader alpha guard pattern not found; disabling SSR blur"),g=!1):(Me.fragmentShader=j,Me.needsUpdate=!0)}if(g||(f.blur=!1),f.ssrMaterial&&typeof f.ssrMaterial.fragmentShader=="string"){const Me=f.ssrMaterial.fragmentShader.replace("void main(){","void main(){ gl_FragColor = vec4(0.0);");Me===f.ssrMaterial.fragmentShader?(console.warn("postfx: SSR shader main guard pattern not found; disabling SSR reflections"),f.opacity=0):(f.ssrMaterial.fragmentShader=Me,f.ssrMaterial.needsUpdate=!0)}const v=f.beautyRenderTarget.depthTexture;v&&v.dispose();const m=new $a(n,r);m.type=Or,m.minFilter=ln,m.magFilter=ln,f.beautyRenderTarget.depthTexture=m,f.ssrMaterial.uniforms.tDepth.value=m,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.tDepth.value=m),l.addPass(f);const p=new b1(t,n,r);p.depthTexture=m,l.addPass(p);const y=new T1(n,r,a);y.material.uniforms.tDepth.value=m,l.addPass(y);const x=new A1(n,r);x.material.uniforms.tDepth.value=m,x.enabled=!s,l.addPass(x);const _=new Ws(new Fe(n,r),s?.055:.07,.46,.86);for(const Me of[_.renderTargetBright,..._.renderTargetsHorizontal,..._.renderTargetsVertical])Me&&(Me.depthBuffer=!1,Me.stencilBuffer=!1,a!==gn&&Me.texture&&(Me.texture.type=a));l.addPass(_);const A=new C1(n,r);A.material.uniforms.tDepth.value=m,A.material.uniforms.tAO.value=p.texture,l.addPass(A);const b=new x1;l.addPass(b);let T=!1,R=0,S=!0,M=!1,D=Math.max(2,Math.round(n)),L=Math.max(2,Math.round(r));const F=new At,z=new At,O=new At,k=new At,ee=new At,J=new it,ge=.5,pe=new At,He=new At;let We=0,rt=!1;function mt(Me,j){const P=Me.elements,be=j.elements;for(let le=0;le<16;le++){const Oe=Math.abs(P[le]-be[le]),Ue=Math.max(1,Math.abs(P[le]),Math.abs(be[le]));if(Oe>1e-6*Ue)return!1}return!0}function bt(Me,j){if(!s)return;const P=Math.max(2,Math.round(Me*ge)),be=Math.max(2,Math.round(j*ge));for(const le of[f.normalRenderTarget,f.metalnessRenderTarget])le&&(le.width!==P||le.height!==be)&&le.setSize(P,be)}bt(n,r);function se(Me,j){if(T)return;const P=Math.max(2,Math.round(Me)),be=Math.max(2,Math.round(j));if(M&&P===D&&be===L)return;const le=P!==D||be!==L;D=P,L=be,l.setSize(D,L),bt(D,L),f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(t.projectionMatrix),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),(le||!M)&&(S=!0,y.reset()),M=!0}function fe(Me){const j=Array.isArray(Me)?Me:[];f.selective&&Array.isArray(f._selects)?f._selects=j:f.selects=j}function ke(){S=!0,R=0,F.identity(),z.identity(),O.identity(),k.identity(),ee.identity(),We=0,rt=!1,pe.identity(),He.identity(),y.reset(),p.depthTexture=m}function qe(Me=.016,j=0){if(T)return;t.updateMatrixWorld(!0);const P=D,be=L,le=t.projectionMatrix,Oe=rt&&mt(t.matrixWorldInverse,pe)&&mt(le,He);Oe?We++:We=0;const Ue=Oe&&We>=2;pe.copy(t.matrixWorldInverse),He.copy(le),rt=!0,k.multiplyMatrices(le,t.matrixWorldInverse);const Et=S?k:ee;let $e=0,ht=0;Ue||($e=Of(R+1,2)-.5,ht=Of(R+1,3)-.5,R=(R+1)%8);const en=2*$e/P,Ht=2*ht/be;le.elements[8]-=en,le.elements[9]-=Ht,t.projectionMatrixInverse.copy(le).invert(),z.multiplyMatrices(le,t.matrixWorldInverse),O.copy(z).invert();const U=S?z:F;f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(le),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),f.ssrMaterial.uniforms.cameraNear.value=t.near,f.ssrMaterial.uniforms.cameraFar.value=t.far,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.cameraNear.value=t.near,f.depthRenderMaterial.uniforms.cameraFar.value=t.far),p.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),p.material.uniforms.uProj.value.copy(le),p.material.uniforms.uNear.value=t.near,p.material.uniforms.uFar.value=t.far,p.depthTexture=m;const E=y.material.uniforms;E.tDepth.value=m,E.uCurrInvViewProj.value.copy(O),E.uPrevViewProj.value.copy(U),E.uCurrViewProjUnjittered.value.copy(k),E.uPrevViewProjUnjittered.value.copy(Et),E.uBaseWeight.value=s?.13:.1,A.material.uniforms.tDepth.value=m,A.material.uniforms.tAO.value=p.texture,A.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),A.material.uniforms.uNear.value=t.near,A.material.uniforms.uFar.value=t.far,A.material.uniforms.uTime.value=j/1e3;const K=x.material.uniforms;K.tDepth.value=m,K.uCurrInvViewProj.value.copy(O),K.uCurrViewProj.value.copy(k),K.uPrevViewProj.value.copy(Et),K.uNear.value=t.near,K.uFar.value=t.far,K.uStrength.value=s?.45:.55,f.ssrMaterial.uniforms.tDepth.value=m,i.getClearColor(J);const ne=i.getClearAlpha(),ye=i.getRenderTarget();i.setRenderTarget(f.ssrRenderTarget),i.setClearColor(0,0),i.clear(),i.setClearColor(J,ne),i.setRenderTarget(ye);try{l.render(Me)}finally{le.elements[8]+=en,le.elements[9]+=Ht,t.projectionMatrixInverse.copy(le).invert()}F.copy(z),ee.copy(k),S=!1}function De(){T||(T=!0,f.beautyRenderTarget&&(f.beautyRenderTarget.depthTexture=null),l.dispose(),f.ssrMaterial?.dispose?.(),f.dispose?.(),p.dispose(),y.dispose(),_.dispose(),A.dispose(),x.dispose(),b.dispose?.(),m.dispose())}return{composer:l,ssrPass:f,aoPass:p,taaPass:y,bloomPass:_,gradePass:A,motionBlurPass:x,outputPass:b,resize:se,setSSRSelects:fe,reset:ke,render:qe,dispose:De,get depthTexture(){return m}}}const Sa=2600,L1=1500,Bf=1.5,I1=320,N1={office:[3.4,4.35],commercial:[3.05,4.3],apartment:[2.8,3.45],house:[2.75,3.55],hanok:[2.7,3.25],church:[3.9,5.2],school:[3.35,4],industrial:[4.1,5.4]},U1={office:[2.3,3.2],commercial:[2.6,4.3],apartment:[2.8,3.6],house:[2.2,3.4],hanok:[2,2.8],church:[3,4],school:[3.8,5.2],industrial:[3.8,5.2]},F1={motorway:16,motorway_link:8,trunk:14,trunk_link:8,primary:12,primary_link:8,secondary:10,secondary_link:7,tertiary:9,tertiary_link:6,residential:7,unclassified:6,living_street:5,service:5,track:5,pedestrian:5,footway:2.5,path:2,steps:2,cycleway:2.5},O1={unknown:9,commercial:12,retail:9,office:18,house:6,apartments:28,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4},Fl=[11101522,10246731,11890264,9326143,11827811,12614234,11897186,13210987,10776924,9265744,12159600,14206888,14865853,13219994,14074528,12562068,13351329,14142390,11904143,12759450,14734528,12169893,10986138,13619920,10068390,9410203,15000284,14277334,12896197,10133664,8292235,11975608,11051931,11056546,10399928,12042953,12826025,13216162,13944497,10530481,9348006,10200463,13088671,9674915,8678488,7363917,7301731,8088156,6251624,8363944,10135679,12755066,11569524,11250080].map(i=>new it(i)),Ol=[10405080,15185849,12179106,15324570,12824788,15785152,11126720,15115661].map(i=>new it(i)),ba=[10131343,8684412,7633522,6254179,6976636,10720386,9142901,8159098].map(i=>new it(i)),Ea=[4541006,3948354,5200482,5917250,7229766,4608090].map(i=>new it(i)),Ta=[14209734,13090994,12038306,13617339,10462374,14605268,9407104].map(i=>new it(i)),B1=[16777215,15789284,14868698,14207928,13423317,14930884,12831942,13615288].map(i=>new it(i)),k1=[14263361,13224645,5997731,15131092,12086076,9083516].map(i=>new it(i)),kf=[14868956,13619663,12172994,15262936].map(i=>new it(i)),z1=[12170408,10920602,13090994,9343380].map(i=>new it(i)),H1=[8010547,3103301,3693170,12096314,9208696,6188643,10243903,4152954,7040882].map(i=>new it(i)),V1=[14078147,12762288,11973030,14275528,10394257,13617078].map(i=>new it(i)),G1={motorway:"major",motorway_link:"major",trunk:"major",trunk_link:"major",primary:"major",primary_link:"major",secondary:"secondary",secondary_link:"secondary",tertiary:"secondary",tertiary_link:"secondary",residential:"minor",unclassified:"minor",living_street:"minor",service:"minor",pedestrian:"paved",footway:"paved",path:"paved",steps:"paved",cycleway:"paved",track:"minor"},W1=new Set(["pedestrian","footway","path","steps","cycleway"]),X1=new Set(["quarter","neighbourhood","neighborhood","suburb","city","town","village","hamlet","locality","isolated_dwelling","road","street","residential","pedestrian_street","footway"]),zf=new Y(.42,.8,.34).normalize();function mn(i,e,t){return i<e?e:i>t?t:i}function wr(i,e){const t=mn(Math.floor(e*i.length),0,i.length-1);return i[t]}function Bc(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],r=i[(t+1)%i.length],s=n[0],o=-n[1],a=r[0],c=-r[1];e+=s*c-a*o}return e/2}function Zt(i){const e=String(i);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}function Bl(i){if(!Array.isArray(i)||i.length<3)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return null;const n=e[e.length-1];n&&n[0]===t[0]&&n[1]===t[1]||e.push([t[0],t[1]])}if(e.length>1){const t=e[0],n=e[e.length-1];Math.abs(t[0]-n[0])<1e-6&&Math.abs(t[1]-n[1])<1e-6&&e.pop()}return e.length>=3?e:null}function Lr(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function hr(i){if(!Array.isArray(i)||i.length<2)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;const n=e[e.length-1];n&&Math.hypot(n[0]-t[0],n[1]-t[1])<1e-4||e.push([t[0],t[1]])}return e.length>=2?e:null}function fo(i,e,t){const n=i.getAttribute("uv");if(!n)return i;for(let r=0;r<n.count;r++)n.setXY(r,n.getX(r)*e,n.getY(r)*t);return n.needsUpdate=!0,i}function kl(i){const e=i.index?i.toNonIndexed():i;return e!==i&&i.dispose(),e}function $1(i,e,t=null){const n=i.index?i.toNonIndexed():i;n!==i&&i.dispose();const r=n.getAttribute("position").count,s=new Float32Array(r*3);for(let o=0;o<r;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;if(n.setAttribute("color",new Bn(s,3)),t){const o=new Float32Array(r*4);for(let a=0;a<r;a++)o[a*4]=t[0],o[a*4+1]=t[1],o[a*4+2]=t[2],o[a*4+3]=t[3];n.setAttribute("aAtlas",new Bn(o,4))}else n.getAttribute("aAtlas")&&n.deleteAttribute("aAtlas");return n}const q1={position:3,normal:3,uv:2,color:3,aAtlas:4};function Ar(i){if(!i.length)return null;const e=[];let t=0;for(const o of i){if(!o)continue;const a=o.index?o.toNonIndexed():o;a!==o&&o.dispose(),e.push(a),t+=a.getAttribute("position").count}if(!e.length||t===0){for(const o of e)o.dispose();return null}const n=e[0],r=["position","normal","uv","color","aAtlas"].filter(o=>n.getAttribute(o)),s=new fn;for(const o of r){const a=q1[o],c=new Float32Array(t*a),l=o==="color"?[1,1,1]:o==="aAtlas"?[0,0,1,1]:o==="normal"?[0,1,0]:[0,0];let u=0;for(const f of e){const h=f.getAttribute("position").count,d=f.getAttribute(o);if(d&&d.array.length===h*a)c.set(d.array,u*a);else if(d)for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=d.array[g*d.itemSize+v]??l[v];else for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=l[v];u+=h}s.setAttribute(o,new Bn(c,a))}for(const o of e)o.dispose();return s}function Y1(i){const e=String(i?.name||""),t=i?.center||{},n=(o,a,c=.03)=>{const l=Number(t.lat),u=Number(t.lon);return Number.isFinite(l)&&Number.isFinite(u)&&Math.abs(l-o)<c&&Math.abs(u-a)<c},r=/홍대/.test(e)||n(37.5563,126.9236,.04),s=/명동/.test(e)||n(37.5636,126.985,.03);return{hanok:/전주|한옥|hanok/i.test(e)||n(35.8159,127.153),gamcheon:/감천/.test(e)||n(35.0975,129.0105),hongdae:r,myeongdong:s}}function j1(i){if(i==null)return null;let e=Array.isArray(i)?i[0]:i;if(e==null||(e=String(e).split(/[;]/)[0].trim(),!e))return null;const t=e.toLowerCase(),n=/^(#|rgb\(|rgba\(|hsl\(|hsla\()/.test(t),r=it.NAMES&&it.NAMES[t];if(!n&&!r)return null;const s=new it;try{s.setStyle(e)}catch{return null}return!Number.isFinite(s.r)||!Number.isFinite(s.g)||!Number.isFinite(s.b)?null:s}function K1(i){if(i==null)return"";const t=(Array.isArray(i)?i.join(";"):String(i)).toLowerCase();return t.trim()?/glass|glazing|window/.test(t)?"glass":/metal|steel|alumin|zinc|tin/.test(t)?"metal":/brick/.test(t)?"brick":/stone|granite|marble|slate|rock|masonry/.test(t)?"stone":/wood|timber|log|bamboo/.test(t)?"wood":/tile|ceramic/.test(t)?"tile":/stucco|plaster|render|mud|adobe|daub/.test(t)?"stucco":/concrete|cement/.test(t)?"concrete":"":""}const Z1={brick:{commercial:[0],house:[0,3],apartment:[2],office:[3],church:[1],hanok:[0],school:[1],industrial:[1]},tile:{commercial:[1],house:[1],apartment:[2],office:[1],church:[1],hanok:[0],school:[1],industrial:[1]},stucco:{commercial:[2],house:[1],apartment:[0,3],office:[1],church:[1],hanok:[0],school:[1],industrial:[1]},concrete:{commercial:[2],house:[1],apartment:[1,3],office:[1],church:[1],hanok:[0],school:[1],industrial:[0]},glass:{commercial:[3],house:[1],apartment:[2],office:[0,2],church:[1],hanok:[0],school:[0],industrial:[0]},metal:{commercial:[3],house:[1],apartment:[2],office:[2],church:[1],hanok:[0],school:[0],industrial:[0]},stone:{commercial:[2],house:[2],apartment:[1],office:[3],church:[2],hanok:[0],school:[1],industrial:[0]},wood:{commercial:[2],house:[3],apartment:[0],office:[1],church:[1],school:[1],hanok:[0,3],industrial:[1]}};function J1(i){if(i==null)return"";const t=(Array.isArray(i)?i.join(" "):String(i)).toLowerCase();return t.trim()?/sawtooth/.test(t)?"sawtooth":/gambrel|gable|gabled/.test(t)?"gable":/skillion|shed|lean[-_ ]?to|mono[-_ ]?pitch/.test(t)?"shed":/hipped|hip|pyramid|mansard|conical|dome|onion/.test(t)?"hip":/flat|terrace/.test(t)?"flat":"":""}function Q1(i){const e=i?.sidewalk,t=String(Array.isArray(e)?e[0]??"":e??"").trim().toLowerCase();return t==="no"||t==="none"||t==="false"||t==="0"?[]:t==="left"?[-1]:t==="right"?[1]:[-1,1]}function ho(i,e){let t=0;for(let n=0;n<e.length;n++)if(t+=e[n],i<=t)return n+1;return e.length}function Hf(i,e,t,n,r,s){const o=String(i?.kind||"unknown").toLowerCase(),a=`${i?.id??""}:${i?.kind??""}`,c=b=>Zt(`${a}:${b}`);let l=o,u=Number(i?.height);const f=Number.isFinite(u)&&u>0,h=O1[l]??-1,d=!f||h>0&&Math.abs(u-h)<.05,g=Lr(e),v=t.nearMajor?t.nearMajor(r,s,16):!1;if(l==="unknown")if(t.hongdae)if(v){const b=g,T=c("hk");b>=260&&T>.78?l=c("hk2")>.35?"office":"apartments":T>.965?l="hotel":b<70&&T>.86?l="house":l=c("hk3")>.28?"commercial":"retail"}else{const b=c("hk");g<42?l=b<.48?"house":b<.78?"commercial":b<.9?"hanok":b<.96?"industrial":"commercial":g<120?l=b<.42?"house":b<.74?"commercial":b<.83?"retail":b<.91?"hanok":b<.96?"industrial":b<.985?"office":"apartments":g<280?l=b<.52?"commercial":b<.7?"house":b<.83?"office":b<.93?"apartments":b<.975?"retail":"industrial":l=b<.45?"commercial":b<.68?"office":b<.92?"apartments":"industrial"}else if(t.myeongdong)if(v){const b=c("mk");g>=320&&b>.8?l="office":b>.96?l="hotel":l=c("mk2")>.3?"commercial":"retail"}else{const b=c("mk");g<60?l=b<.42?"house":b<.72?"commercial":b<.84?"hanok":b<.92?"industrial":"retail":g<220?l=b<.5?"commercial":b<.68?"house":b<.82?"office":b<.92?"apartments":"retail":l=b<.55?"commercial":b<.78?"office":b<.95?"apartments":"industrial"}else{const b=c("uk");g<55?l=b<.48?"house":b<.86?"commercial":b<.94?"hanok":"industrial":g<160?l=b<.42?"house":b<.8?"commercial":b<.9?"office":b<.96?"apartments":"industrial":g<420?l=b<.6?"commercial":b<.76?"office":b<.9?"apartments":"industrial":g<1e3?l=b<.45?"office":b<.78?"apartments":b<.92?"commercial":"industrial":l=b<.5?"apartments":"office"}else t.hongdae&&(l==="roof"?l=c("rk")<.6?"commercial":"house":l==="commercial"&&!v&&g<85&&c("rc")<.32&&(l="house"));let m;switch(l){case"office":m="office";break;case"apartments":m="apartment";break;case"hotel":m=u>28?"office":"commercial";break;case"commercial":case"retail":case"roof":m="commercial";break;case"house":m=t.hanok&&g<240?"hanok":"house";break;case"church":m="church";break;case"school":case"hospital":m="school";break;case"industrial":m="industrial";break;default:m="commercial"}t.hongdae&&l==="house"&&c("hkh")<.12&&(m="hanok");const p=N1[m]||[3,3.6],y=U1[m]||[2.4,3.6];let x=p[0]+c("fh")*(p[1]-p[0]);const _=y[0]+c("bw")*(y[1]-y[0]);if(d){const b=t.hongdae||t.myeongdong;if(t.hongdae){let T=2;switch(l){case"commercial":case"retail":if(v)T=ho(c("fl"),[.18,.36,.28,.18]),x=3.35+c("fh2")*.85;else{const R=c("fl");g<55?T=R<.35?1:2:g<180?T=R<.18?1:R<.68?2:3:T=R<.12?1:R<.5?2:R<.84?3:4,x=3.05+c("fh2")*.9}l==="retail"&&(T=Math.min(T,3));break;case"house":T=ho(c("fl"),[.24,.49,.27]),x=2.85+c("fh2")*.55;break;case"hanok":T=c("fl")<.14?2:1,x=2.75+c("fh2")*.45;break;case"office":T=v?ho(c("fl"),[.18,.28,.28,.18,.08])+4:ho(c("fl"),[.35,.35,.2,.1])+2,x=3.55+c("fh2")*.45;break;case"apartments":T=v?8+Math.floor(c("fl")*7):4+Math.floor(c("fl")*6),x=2.9+c("fh2")*.25;break;case"hotel":T=4+Math.floor(c("fl")*5),x=3.3+c("fh2")*.4;break;case"industrial":T=c("fl")<.75?1:2,x=4.5+c("fh2")*.9;break;case"church":T=c("fl")<.8?1:2,x=4.2+c("fh2")*.8;break;case"school":case"hospital":T=2+Math.floor(c("fl")*3),x=3.5+c("fh2")*.35;break;default:T=2+Math.floor(c("fl")*2)}u=T*x}else if(b){let T=3;l==="commercial"||l==="retail"?(T=v?ho(c("fl"),[.2,.33,.27,.14,.06])+1:2+Math.floor(c("fl")*4),x=3.25+c("fh2")*.75):l==="house"?(T=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.55):l==="hanok"?(T=1,x=2.75+c("fh2")*.4):l==="office"?(T=4+Math.floor(c("fl")*6),x=3.55+c("fh2")*.45):l==="apartments"?(T=5+Math.floor(c("fl")*9),x=2.9+c("fh2")*.25):l==="hotel"?(T=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(T=c("fl")<.7?1:2,x=4.4+c("fh2")*.9):T=2+Math.floor(c("fl")*3),u=T*x}else{let T=3;l==="commercial"||l==="retail"?(T=2+Math.floor(c("fl")*(g>300?5:4)),x=3.2+c("fh2")*.75):l==="house"?(T=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.5):l==="hanok"?(T=1,x=2.75+c("fh2")*.4):l==="office"?(T=4+Math.floor(c("fl")*8),x=3.55+c("fh2")*.45):l==="apartments"?(T=5+Math.floor(c("fl")*10),x=2.9+c("fh2")*.25):l==="hotel"?(T=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(T=c("fl")<.72?1:2,x=4.4+c("fh2")*.9):l==="church"?(T=c("fl")<.8?1:2,x=4.2+c("fh2")*.8):l==="school"||l==="hospital"?(T=2+Math.floor(c("fl")*4),x=3.5+c("fh2")*.35):T=2+Math.floor(c("fl")*3),u=T*x}}u=mn(u,3,I1);let A=Number(i?.minHeight);return(!Number.isFinite(A)||A<0)&&(A=0),A>u-1.4&&(A=Math.max(0,u-1.4)),u-A>.6?{kind:l,style:m,height:u,minHeight:A,area:g,hash:n,floorHeight:x,bayWidth:_,defaultish:d,key:a}:null}const ey=.4,ty=2.5;function kc(i,e){const t=i.length,n=new Array(t),r=new Array(t-1);for(let s=0;s<t-1;s++){const o=i[s+1][0]-i[s][0],a=i[s+1][1]-i[s][1],c=Math.hypot(o,a);r[s]=c>1e-6?[a/c,-o/c]:null}for(let s=0;s<t;s++){let o=null,a=null;for(let d=s-1;d>=0;d--)if(r[d]){o=r[d];break}for(let d=s;d<t-1;d++)if(r[d]){a=r[d];break}if(!o&&!a){n[s]=[0,0];continue}if(!o){n[s]=[a[0]*e,a[1]*e];continue}if(!a){n[s]=[o[0]*e,o[1]*e];continue}let c=o[0]+a[0],l=o[1]+a[1];const u=Math.hypot(c,l);if(!(u>1e-4)){n[s]=[o[0]*e,o[1]*e];continue}c/=u,l/=u;const f=Math.max(c*o[0]+l*o[1],ey),h=Math.min(1/f,ty);n[s]=[c*e*h,l*e*h]}return n}function Cs(i,e,t,n=.25,r=.25,s=0){const o=hr(i);if(!o)return null;const a=[],c=[],l=[],u=o.length,f=new Array(u),h=new Array(u),d=new Array(u).fill(0),g=kc(o,e),v=kc(o,-e);for(let p=0;p<u;p++){const y=o[p];p>0&&(d[p]=d[p-1]+Math.hypot(y[0]-o[p-1][0],y[1]-o[p-1][1])),f[p]=[y[0]+g[p][0],y[1]+g[p][1]],h[p]=[y[0]+v[p][0],y[1]+v[p][1]]}for(let p=0;p<u-1;p++){const y=f[p],x=h[p],_=f[p+1],A=h[p+1];if(!y||!x||!_||!A)continue;const b=0,T=2*e*n,R=(d[p]+s)*r,S=(d[p+1]+s)*r,M=[[y,b,R],[A,T,S],[x,T,R],[y,b,R],[_,b,S],[A,T,S]];for(const[D,L,F]of M)a.push(D[0],t,-D[1]),c.push(0,1,0),l.push(L,F)}if(!a.length)return null;const m=new fn;return m.setAttribute("position",new ct(a,3)),m.setAttribute("normal",new ct(c,3)),m.setAttribute("uv",new ct(l,2)),m}function Ps(i,e){const t=hr(i);if(!t)return null;const n=kc(t,e),r=[];for(let s=0;s<t.length;s++){const o=t[s];r.push([o[0]+n[s][0],o[1]+n[s][1]])}return r.length>=2?r:null}function ny(i,e){let t=0,n=1/0,r=0;for(let s=0;s<i.length-1;s++){const o=i[s],a=i[s+1],c=a[0]-o[0],l=a[1]-o[1],u=c*c+l*l;if(u<1e-12)continue;const f=Math.sqrt(u),h=mn(((e[0]-o[0])*c+(e[1]-o[1])*l)/u,0,1),d=o[0]+c*h,g=o[1]+l*h,v=Math.hypot(e[0]-d,e[1]-g);v<n&&(n=v,r=t+f*h),t+=f}return r}function Vf(i,e,t,n,r,s=0){const o=hr(i);if(!o)return null;const a=e/2,c=[],l=[],u=t+n,f=(s%u+u)%u;let h=f<t,d=h?t-f:u-f;for(let p=0;p<o.length-1;p++){const y=o[p],x=o[p+1];let _=Math.hypot(x[0]-y[0],x[1]-y[1]);if(_<1e-5)continue;let A=y[0],b=y[1];const T=(x[0]-y[0])/_,R=(x[1]-y[1])/_;let S=_;for(;S>1e-4;){const M=Math.min(d,S),D=A+T*M,L=b+R*M;if(h){const F=R,z=-T,O=[A+F*a,b+z*a],k=[A-F*a,b-z*a],ee=[D+F*a,L+z*a],J=[D-F*a,L-z*a];for(const ge of[O,J,k,O,ee,J])c.push(ge[0],r,-ge[1]),l.push(0,0)}A=D,b=L,S-=M,d-=M,d<=1e-4&&(h=!h,d=h?t:n)}}if(!c.length)return null;const g=new fn;g.setAttribute("position",new ct(c,3));const v=c.length/3,m=new Float32Array(v*3);for(let p=0;p<v;p++)m[p*3+1]=1;return g.setAttribute("normal",new Bn(m,3)),g.setAttribute("uv",new ct(l,2)),g}function iy(i,e,t,n){const r=hr(i);if(!r)return null;const s=[],o=[],a=[];let c=0;for(let u=0;u<r.length-1;u++){const f=r[u],h=r[u+1],d=Math.hypot(h[0]-f[0],h[1]-f[1]);if(d<1e-4)continue;const g=(h[0]-f[0])/d,v=(h[1]-f[1])/d,m=-v*n,p=g*n,y=m,x=-p,_=c*.58,A=(c+d)*.58,b=[f[0],e,-f[1],_,0],T=[h[0],e,-h[1],A,0],R=[h[0],t,-h[1],A,.09],S=[f[0],t,-f[1],_,.09],D=v*y+g*x<0?[[b,R,T],[b,S,R]]:[[b,T,R],[b,R,S]];for(const L of D)for(const F of L)s.push(F[0],F[1],F[2]),o.push(y,0,x),a.push(F[3],F[4]);c+=d}if(!s.length)return null;const l=new fn;return l.setAttribute("position",new ct(s,3)),l.setAttribute("normal",new ct(o,3)),l.setAttribute("uv",new ct(a,2)),l}function Mo(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c<1e-9)return{dist:Math.hypot(i-t,e-n),x:t,y:n};const l=mn(((i-t)*o+(e-n)*a)/c,0,1),u=t+o*l,f=n+a*l;return{dist:Math.hypot(i-u,e-f),x:u,y:f}}function ry(i,e,t){let n=1/0;for(let r=0;r<t.length;r++){const s=t[r],o=t[(r+1)%t.length],a=Mo(i,e,s[0],s[1],o[0],o[1]).dist;a<n&&(n=a)}return n}function zl(i,e,t=0,n=2){const r=hr(i);if(!r)return[];let s=0;for(let f=0;f<r.length-1;f++)s+=Math.hypot(r[f+1][0]-r[f][0],r[f+1][1]-r[f][1]);if(!(s>1e-4))return[];const o=[];let a=[],c=0;const l=()=>{a.length>=2&&o.push(a),a=[]},u=(f,h,d)=>{if(d<t||d>s-t||!e(f,h)){l();return}const g=a[a.length-1];g&&Math.abs(g[0]-f)<1e-5&&Math.abs(g[1]-h)<1e-5||a.push([f,h])};for(let f=0;f<r.length-1;f++){const h=r[f],d=r[f+1],g=Math.hypot(d[0]-h[0],d[1]-h[1]);if(g<1e-4)continue;const v=(d[0]-h[0])/g,m=(d[1]-h[1])/g,p=Math.max(1,Math.ceil(g/n));for(let y=0;y<=p;y++){const x=y/p;u(h[0]+v*g*x,h[1]+m*g*x,c+g*x)}c+=g}return l(),o}function po(i,e,t=0){const n=hr(i);if(!n)return[];const r=[];let s=t,o=0;for(let a=0;a<n.length-1;a++){const c=n[a],l=n[a+1],u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<1e-4)continue;const f=(l[0]-c[0])/u,h=(l[1]-c[1])/u;let d=s;for(;d<=u;)r.push({e:c[0]+f*d,n:c[1]+h*d,de:f,dn:h,dist:o+d}),d+=e;s=d-u,o+=u}return r}function rd(i,e,t,n,r,s,o=null,a=.25){const c=[e,t,n,r].map(u=>[u[0],s,-u[1]]),l=[[0,1,2],[0,2,3]];for(let u=0;u<2;u++){let[f,h,d]=l[u];const g=c[f],v=c[h],m=c[d],p=v[0]-g[0];v[1]-g[1];const y=v[2]-g[2],x=m[0]-g[0];m[1]-g[1];const _=m[2]-g[2];if(y*x-p*_<0){const b=h;h=d,d=b}for(const b of[f,h,d]){const T=c[b];i.positions.push(T[0],T[1],T[2]),i.normals.push(0,1,0),i.uvs.push(T[0]*a,-T[2]*a),o&&i.colors&&i.colors.push(o.r,o.g,o.b)}}}function sy(i,e,t=.25){if(!i.length)return null;const n={positions:[],normals:[],uvs:[]};for(const s of i)rd(n,s[0],s[1],s[2],s[3],e,null,t);const r=new fn;return r.setAttribute("position",new ct(n.positions,3)),r.setAttribute("normal",new ct(n.normals,3)),r.setAttribute("uv",new ct(n.uvs,2)),r}function oy(i){if(!i.length)return null;const e={positions:[],normals:[],uvs:[],colors:[]};for(const n of i)rd(e,n.corners[0],n.corners[1],n.corners[2],n.corners[3],n.y,n.color,.26);if(!e.positions.length)return null;const t=new fn;return t.setAttribute("position",new ct(e.positions,3)),t.setAttribute("normal",new ct(e.normals,3)),t.setAttribute("uv",new ct(e.uvs,2)),t.setAttribute("color",new ct(e.colors,3)),t}function wa(i,e,t,n,r,s){const o=new is(n,r,s);return o.translate(i,t+r/2,-e),o}function Oi(i,e,t,n,r,s,o=0){const a=new is(n,r,s);return o&&a.rotateY(o),a.translate(i,t,-e),a}function Di(i,e,t,n,r,s,o=8){const a=new qa(n,r,s,o,1,!1);return a.translate(i,t+s/2,-e),a}function Wo(i){let e=0,t=0;for(const d of i)e+=d[0],t+=d[1];e/=i.length,t/=i.length;let n=0,r=1,s=0;for(let d=0;d<i.length;d++){const g=i[d],v=i[(d+1)%i.length],m=Math.hypot(v[0]-g[0],v[1]-g[1]);m>n&&(n=m,r=(v[0]-g[0])/m,s=(v[1]-g[1])/m)}const o=-s,a=r;let c=1/0,l=-1/0,u=1/0,f=-1/0;for(const d of i){const g=(d[0]-e)*r+(d[1]-t)*s,v=(d[0]-e)*o+(d[1]-t)*a;g<c&&(c=g),g>l&&(l=g),v<u&&(u=v),v>f&&(f=v)}return{cx:e,cy:t,de:r,dn:s,pe:o,pn:a,minU:c,maxU:l,minV:u,maxV:f,toWorld:(d,g,v)=>{const m=e+d*r+g*o,p=t+d*s+g*a;return[m,v,-p]}}}function zc(i){const e=i.length;if(e<3)return!1;const t=Bc(i);if(Math.abs(t)<1e-6)return!1;const n=t>0?1:-1;for(let r=0;r<e;r++){const s=i[r],o=i[(r+1)%e],a=i[(r+2)%e],c=o[0]-s[0],l=-(o[1]-s[1]),u=a[0]-o[0],f=-(a[1]-o[1]);if((c*f-u*l)*n<-1e-6)return!1}return!0}function ay(i,e,t=.12){if(!zc(i))return!1;const n=e.minU+t,r=e.maxU-t,s=e.minV+t,o=e.maxV-t;if(r<=n||o<=s)return!1;const a=[[n,s],[r,s],[r,o],[n,o]];for(const[c,l]of a){const u=e.cx+c*e.de+l*e.pe,f=e.cy+c*e.dn+l*e.pn;if(!Nr(u,f,i))return!1}for(const c of i){const l=(c[0]-e.cx)*e.de+(c[1]-e.cy)*e.dn,u=(c[0]-e.cx)*e.pe+(c[1]-e.cy)*e.pn,f=Math.min(Math.abs(l-e.minU),Math.abs(l-e.maxU)),h=Math.min(Math.abs(u-e.minV),Math.abs(u-e.maxV));if(Math.min(f,h)>.4)return!1}return!0}function ly(i,e,t,n){const r=Wo(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=(a+c)/2,u=e+n,f=[],h=[],d=[],g=r.toWorld(s,a,e),v=r.toWorld(o,a,e),m=r.toWorld(o,c,e),p=r.toWorld(s,c,e),y=r.toWorld(s,l,u),x=r.toWorld(o,l,u),_=(O,k,ee,J,ge,pe,He)=>{let We=k,rt=ee,mt=ge,bt=pe;const se=We[0]-O[0],fe=We[1]-O[1],ke=We[2]-O[2],qe=rt[0]-O[0],De=rt[1]-O[1],Me=rt[2]-O[2];let j=fe*Me-ke*De,P=ke*qe-se*Me,be=se*De-fe*qe,le=Math.hypot(j,P,be)||1;j/=le,P/=le,be/=le,(He==="up"?P<0:j*He[0]+be*He[2]<0)&&(We=ee,rt=k,mt=pe,bt=ge,j=-j,P=-P,be=-be);for(const[Oe,Ue]of[[O,J],[We,mt],[rt,bt]])f.push(Oe[0],Oe[1],Oe[2]),h.push(j,P,be),d.push(Ue[0],Ue[1])},A=Math.hypot(l-a,n)/2.2,b=(o-s)/2.2,T=e/2.2,R=[0,0],S=[b,0],M=[b,A],D=[0,A];_(g,v,x,R,S,M,"up"),_(g,x,y,R,M,D,"up"),_(p,y,x,[0,0],[0,A],[b,A],"up"),_(p,x,m,[0,0],[b,A],[b,0],"up");const L=r.toWorld(s-1,(a+c)/2,e),F=r.toWorld(o+1,(a+c)/2,e);_(g,p,y,[0,T],[0,T+(c-a)/2.2],[(c-a)/4.4,T+n/2.2],[L[0]-r.cx,0,L[2]+r.cy]),_(v,x,m,[0,T],[(c-a)/4.4,T+n/2.2],[0,T+(c-a)/2.2],[F[0]-r.cx,0,F[2]+r.cy]);const z=new fn;return z.setAttribute("position",new ct(f,3)),z.setAttribute("normal",new ct(h,3)),z.setAttribute("uv",new ct(d,2)),z}function cy(i,e,t,n){const r=Wo(i),s=r.minU-.2,o=r.maxU+.2,a=r.minV-.2,c=r.maxV+.2,l=[],u=[],f=[],h=(m,p,y,x)=>{let _=p,A=y;const b=_[0]-m[0],T=_[1]-m[1],R=_[2]-m[2],S=A[0]-m[0],M=A[1]-m[1],D=A[2]-m[2];let L=T*D-R*M,F=R*S-b*D,z=b*M-T*S;(x==="up"?F<0:L*x[0]+F*x[1]+z*x[2]<0)&&(_=y,A=p,L=-L,F=-F,z=-z);const O=Math.hypot(L,F,z)||1;L/=O,F/=O,z/=O;for(const k of[m,_,A])l.push(k[0],k[1],k[2]),u.push(L,F,z),f.push(k[0]/2.6,-k[2]/2.6)},d=[r.de,0,-r.dn],g=mn(Math.round(t),2,5);for(let m=0;m<g;m++){const p=s+(o-s)*m/g,y=s+(o-s)*(m+1)/g,x=r.toWorld(p,a,e),_=r.toWorld(p,c,e),A=r.toWorld(y,c,e+n),b=r.toWorld(y,a,e+n),T=r.toWorld(y,a,e),R=r.toWorld(y,c,e);h(x,_,A,"up"),h(x,A,b,"up"),h(b,A,R,d),h(b,R,T,d)}const v=new fn;return v.setAttribute("position",new ct(l,3)),v.setAttribute("normal",new ct(u,3)),v.setAttribute("uv",new ct(f,2)),v}function uy(i,e,t,n){const r=Wo(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=(a+c)/2,u=e+n,f=[],h=[],d=[],g=(F,z,O,k,ee,J)=>{let ge=z,pe=O,He=ee,We=J;const rt=ge[0]-F[0],mt=ge[1]-F[1],bt=ge[2]-F[2],se=pe[0]-F[0],fe=pe[1]-F[1],ke=pe[2]-F[2];let qe=mt*ke-bt*fe,De=bt*se-rt*ke,Me=rt*fe-mt*se;const j=Math.hypot(qe,De,Me)||1;qe/=j,De/=j,Me/=j,De<0&&(ge=O,pe=z,He=J,We=ee,qe=-qe,De=-De,Me=-Me);for(const[P,be]of[[F,k],[ge,He],[pe,We]])f.push(P[0],P[1],P[2]),h.push(qe,De,Me),d.push(be[0],be[1])},v=(o-s)/2,m=(c-a)/2;let p=Math.min(m,v);p>v*.94&&(p=v*.94);const y=p>=v*.93,x=(F,z)=>[F/2.4,z/2.4],_=r.toWorld(s,a,e),A=r.toWorld(o,a,e),b=r.toWorld(o,c,e),T=r.toWorld(s,c,e),R=x(s,a),S=x(o,a),M=x(o,c),D=x(s,c);if(y){const F=(s+o)/2,z=r.toWorld(F,l,u),O=x(F,l);g(_,A,z,R,S,O),g(A,b,z,S,M,O),g(b,T,z,M,D,O),g(T,_,z,D,R,O)}else{const F=s+p,z=o-p,O=r.toWorld(F,l,u),k=r.toWorld(z,l,u),ee=x(F,l),J=x(z,l);g(_,A,k,R,S,J),g(_,k,O,R,J,ee),g(T,b,k,D,M,J),g(T,k,O,D,J,ee),g(A,b,k,S,M,J),g(T,_,O,D,R,ee)}const L=new fn;return L.setAttribute("position",new ct(f,3)),L.setAttribute("normal",new ct(h,3)),L.setAttribute("uv",new ct(d,2)),L}function fy(i,e,t,n){const r=Wo(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=[],u=[],f=[],h=(L,F,z,O,k,ee,J)=>{let ge=F,pe=z,He=k,We=ee;const rt=ge[0]-L[0],mt=ge[1]-L[1],bt=ge[2]-L[2],se=pe[0]-L[0],fe=pe[1]-L[1],ke=pe[2]-L[2];let qe=mt*ke-bt*fe,De=bt*se-rt*ke,Me=rt*fe-mt*se;const j=Math.hypot(qe,De,Me)||1;qe/=j,De/=j,Me/=j,(J==="up"?De<0:qe*J[0]+De*J[1]+Me*J[2]<0)&&(ge=z,pe=F,He=ee,We=k,qe=-qe,De=-De,Me=-Me);for(const[be,le]of[[L,O],[ge,He],[pe,We]])l.push(be[0],be[1],be[2]),u.push(qe,De,Me),f.push(le[0],le[1])},d=(L,F)=>[L/2.4,F/2.4],g=r.toWorld(s,a,e),v=r.toWorld(o,a,e),m=r.toWorld(o,c,e+n),p=r.toWorld(s,c,e+n),y=r.toWorld(s,c,e),x=r.toWorld(o,c,e),_=d(s,a),A=d(o,a),b=d(o,c),T=d(s,c);h(g,v,m,_,A,b,"up"),h(g,m,p,_,b,T,"up");const R=[r.pe,0,-r.pn],S=[r.de,0,-r.dn],M=[-r.de,0,r.dn];h(y,x,m,T,b,b,R),h(y,m,p,T,b,T,R),h(g,y,p,_,T,T,M),h(v,x,m,A,b,b,S);const D=new fn;return D.setAttribute("position",new ct(l,3)),D.setAttribute("normal",new ct(u,3)),D.setAttribute("uv",new ct(f,2)),D}function Hl(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],r=i[(t+1)%i.length];e+=n[0]*r[1]-r[0]*n[1]}return e/2}function hy(i,e){if(!(e>0)||!zc(i))return null;const t=i.length,n=Hl(i)>0,r=[];for(let c=0;c<t;c++){const l=i[c],u=i[(c+1)%t],f=u[0]-l[0],h=u[1]-l[1],d=Math.hypot(f,h);if(d<1e-5)return null;const g=f/d,v=h/d,m=n?-v:v,p=n?g:-g;r.push({px:l[0]+m*e,py:l[1]+p*e,ux:g,uy:v,nx:m,ny:p})}const s=[];for(let c=0;c<t;c++){const l=r[(c-1+t)%t],u=r[c],f=l.ux*u.uy-l.uy*u.ux;if(Math.abs(f)<1e-6){s.push([i[c][0]+u.nx*e,i[c][1]+u.ny*e]);continue}const h=((u.px-l.px)*u.uy-(u.py-l.py)*u.ux)/f;s.push([l.px+l.ux*h,l.py+l.uy*h])}const o=Lr(i);if(!(Lr(s)>o*.25))return null;const a=Math.sign(Hl(i));return Math.sign(Hl(s))!==a||!zc(s)?null:s}function dy(i,e,t){const n=e[0]-i[0],r=e[1]-i[1],s=Math.hypot(n,r);if(s<1e-5)return null;const o=n/s,a=r/s,c=(i[0]+e[0])/2,l=(i[1]+e[1])/2;let u=a,f=-o;return Nr(c+u*.5,l+f*.5,t)&&(u=-u,f=-f),{len:s,de:o,dn:a,ne:u,nn:f,midE:c,midN:l}}function py({canvas:i}={}){if(!i)throw new Error("createStreetScene: canvas is required");const e=typeof window<"u"&&window.matchMedia?.("(max-width: 720px)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0&&window.innerWidth<900,t=new qx({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=ei,t.toneMapping=Wa,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=hh,t.shadowMap.autoUpdate=!1;const n=new dm;n.background=new it(12046308),n.fog=null;const r=new Mi(58,1,.5,2600);r.position.set(0,1.7,0),r.lookAt(0,1.7,-1);const s=u1(t),o=new Map,a=[],c=new vo;c.name="world",n.add(c);let l=[],u=null;function f(ce){!u||!ce||!ce.isMeshStandardMaterial||ce.envMap!==u&&(ce.envMap=u,ce.needsUpdate=!0)}function h(ce,_e){if(!o.has(ce)){const Ze=_e();f(Ze),o.set(ce,Ze)}return o.get(ce)}function d(ce){return ce.onBeforeCompile=_e=>{_e.vertexShader=`attribute vec4 aAtlas;
varying vec4 vAtlas;
`+_e.vertexShader,_e.vertexShader=_e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vAtlas = aAtlas;`),_e.fragmentShader=`varying vec4 vAtlas;
`+_e.fragmentShader,_e.fragmentShader=_e.fragmentShader.replace("void main() {",`vec2 atlasTileUv( vec2 tile ) {
          vec2 t = fract( tile );
          return vAtlas.xy + t * vAtlas.zw;
        }
        void main() {`),_e.fragmentShader=_e.fragmentShader.replace("texture2D( map, vMapUv )","texture2D( map, atlasTileUv( vMapUv ) )").replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture2D( normalMap, atlasTileUv( vMapUv ) )").replace("texture2D( roughnessMap, vRoughnessMapUv )","texture2D( roughnessMap, atlasTileUv( vMapUv ) )").replace("texture2D( metalnessMap, vMetalnessMapUv )","texture2D( metalnessMap, atlasTileUv( vMapUv ) )")},ce.customProgramCacheKey=()=>"facade-atlas-v1",ce}function g(ce,_e={}){const{color:Ze=16777215,normalScale:gt=1,roughness:et=1,metalness:at=1,envMapIntensity:Qe=1,side:Dt=Gi,transparent:w=!1,opacity:V=1,vertexColors:Z=!1,emissive:H=0,emissiveMap:B=null,emissiveIntensity:N=1}=_e,I={color:Ze,map:ce.map,normalMap:ce.normalMap,normalScale:new Fe(gt,gt),roughnessMap:ce.ormMap,metalnessMap:ce.ormMap,roughness:et,metalness:at,envMapIntensity:Qe,side:Dt,transparent:w,opacity:V,vertexColors:Z};return B&&(I.emissive=new it(H),I.emissiveMap=B,I.emissiveIntensity=N),new Cr(I)}const v={office:1.18,commercial:1.12,apartment:.98,house:.85,hanok:.8,church:.88,school:.92,industrial:.98};function m(ce){const _e=`wall:${ce}`;return h(_e,()=>{const Ze=s.facades[ce],gt=g(Ze,{normalScale:1.55,envMapIntensity:v[ce]||1,vertexColors:!0});return d(gt),gt})}function p(ce){const _e=`store:${ce}`;return h(_e,()=>{const Ze=s.storefronts[ce];return g(Ze,{normalScale:1.2,envMapIntensity:.95,vertexColors:!0,emissive:16777215,emissiveMap:Ze.emissiveMap,emissiveIntensity:.48})})}function y(ce){const _e=`roof:${ce}`;return h(_e,()=>g(s.surfaces[ce],{normalScale:ce==="roof_tile"?1.7:1.15,envMapIntensity:.72,vertexColors:!0,side:Cn}))}function x(){return h("trim",()=>g(s.surfaces.trim,{normalScale:1,envMapIntensity:.66,vertexColors:!0}))}function _(){return h("prop:concrete",()=>g(s.surfaces.trim,{normalScale:.9,envMapIntensity:.55,vertexColors:!0}))}function A(){return h("metal",()=>g(s.surfaces.metal,{normalScale:1.2,envMapIntensity:1.1,vertexColors:!0}))}function b(){return h("prop:paint",()=>new Cr({color:16777215,vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.55}))}function T(){return h("prop:foliage",()=>new Cr({color:16777215,vertexColors:!0,roughness:.86,metalness:0,envMapIntensity:.5}))}function R(ce){const _e=`sign:${ce}`;return h(_e,()=>{const Ze=s.signs[ce];return new Cr({map:Ze.map,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:Ze.map,emissiveIntensity:.3,envMapIntensity:.55,side:Gi})})}function S(){return h("ground",()=>g(s.surfaces.ground,{normalScale:1.25,envMapIntensity:.6,side:Cn}))}function M(ce){return h(`asphalt:${ce}`,()=>{const _e=ce==="major"?16777215:ce==="secondary"?15329250:14605268,Ze=g(s.surfaces.asphalt,{color:_e,normalScale:1.65,envMapIntensity:.55,side:Cn});return Ze.polygonOffset=!0,Ze.polygonOffsetFactor=-1,Ze.polygonOffsetUnits=-1,Ze})}function D(){return h("asphalt:patch",()=>{const ce=g(s.surfaces.asphalt,{normalScale:1.4,envMapIntensity:.5,vertexColors:!0,side:Cn});return ce.polygonOffset=!0,ce.polygonOffsetFactor=-1,ce.polygonOffsetUnits=-1,ce})}function L(){return h("sidewalk",()=>{const ce=g(s.surfaces.sidewalk,{color:15854818,normalScale:2.15,envMapIntensity:.55,side:Cn});return ce.polygonOffset=!0,ce.polygonOffsetFactor=-1,ce.polygonOffsetUnits=-1,ce})}function F(){return h("pedestrian",()=>{const ce=g(s.surfaces.pedestrian,{color:15920870,normalScale:1.9,envMapIntensity:.55,side:Cn});return ce.polygonOffset=!0,ce.polygonOffsetFactor=-1,ce.polygonOffsetUnits=-1,ce})}function z(ce=0){return h(`grass:${ce}`,()=>{const _e=g(s.surfaces.grass,{normalScale:1.25,envMapIntensity:.5,side:Cn});return _e.color.setHex(ce===1?14280904:16777215),_e})}function O(){return h("water",()=>new Jm({color:3235192,roughness:.07,metalness:.08,normalMap:s.waterNormal,normalScale:new Fe(.75,.75),clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,side:Cn}))}function k(ce){return h(`lane:${ce}`,()=>new Cr({color:ce,roughness:.58,metalness:0,envMapIntensity:.4,side:Cn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function ee(){return h("bark",()=>g(s.surfaces.bark,{normalScale:1.4,envMapIntensity:.45}))}function J(){return h("leaf",()=>new Cr({color:16777215,map:s.leafMap,roughness:.86,metalness:0,envMapIntensity:.55}))}const ge=new o0(15135231,9340277,.16),pe=new Zu(16773336,3.35);pe.castShadow=!0;const He=e?1024:2048;pe.shadow.mapSize.set(He,He),pe.shadow.camera.left=-140,pe.shadow.camera.right=140,pe.shadow.camera.top=140,pe.shadow.camera.bottom=-140,pe.shadow.camera.near=10,pe.shadow.camera.far=700,pe.shadow.camera.updateProjectionMatrix(),pe.shadow.bias=-35e-5,pe.shadow.normalBias=.07;const We=new Ln;pe.target=We,n.add(ge,pe,We);const rt=zf.clone().multiplyScalar(260),mt=new Vo(Sa,Sa,1,1);mt.rotateX(-Math.PI/2),fo(mt,Sa/6,Sa/6);const bt=S(),se=new dn(mt,bt);se.name="ground",se.receiveShadow=!0,n.add(se);let fe=!1;const ke=new ou(1800,64,32),qe=new _n({uniforms:{uSunDir:{value:zf.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uSunDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.55;
        for (int i = 0; i < 4; i++) {
          v += a * noise2(p);
          p = p * 2.07 + vec2(17.3, 9.1);
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec3 dir = normalize(vDir);
        float up = clamp(dir.y, 0.0, 1.0);

        vec3 zenith = vec3(0.022, 0.105, 0.39);
        vec3 midSky = vec3(0.115, 0.32, 0.68);
        vec3 horizon = vec3(0.62, 0.735, 0.84);
        vec3 warm = vec3(0.98, 0.74, 0.46);

        vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.32, up));
        col = mix(col, zenith, smoothstep(0.22, 0.92, up));

        // Sun alignment (uniform matches the directional light direction).
        float sunDot = max(dot(dir, uSunDir), 0.0);
        float az = 0.5 + 0.5 * dot(
          normalize(dir.xz + vec2(1e-4)),
          normalize(uSunDir.xz + vec2(1e-4))
        );
        float low = 1.0 - smoothstep(0.0, 0.3, up);

        // Hazy warm horizon, strongest toward the sun azimuth.
        float warmAmt = low * (0.18 + 0.82 * pow(az, 3.0));
        col = mix(col, warm, warmAmt * 0.62);

        // Broad sun glow and tight disc.
        float glow = pow(sunDot, 24.0);
        float glowWide = pow(sunDot, 5.0);
        col += vec3(1.0, 0.74, 0.42) * (glow * 0.6 + glowWide * 0.10);
        float disc = smoothstep(0.9992, 0.99965, sunDot);
        col += vec3(5.0, 4.2, 2.8) * disc;

        // Subtle high cirrus streaks; fade near the horizon to avoid aliasing.
        float cloudFade = smoothstep(0.02, 0.2, dir.y) * (1.0 - smoothstep(0.86, 1.0, dir.y));
        vec2 plane = dir.xz / max(dir.y + 0.16, 0.05);
        vec2 q = vec2(plane.x * 0.6 + plane.y * 0.18, plane.y * 1.35 - plane.x * 0.25);
        float n1 = fbm(q * 0.8 + vec2(3.1, 1.7));
        float n2 = fbm(q * 2.4 + vec2(11.2, 4.3));
        float streak = fbm(vec2(q.x * 0.35 - q.y * 0.4, q.y * 2.3 + q.x * 0.9) + 7.7);
        float cloud = smoothstep(0.56, 0.84, n1 * 0.74 + n2 * 0.16 + streak * 0.24);
        cloud *= cloudFade;
        vec3 cloudCol = mix(vec3(0.78, 0.83, 0.9), vec3(1.0, 0.93, 0.82), 0.3 + 0.5 * pow(sunDot, 3.0));
        col = mix(col, cloudCol, cloud * 0.42);

        // Below horizon: blend to muted ground haze so there is no hard seam.
        float below = 1.0 - smoothstep(-0.16, 0.0, dir.y);
        col = mix(col, vec3(0.33, 0.38, 0.43), below);

        gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
      }
    `,side:jn,depthWrite:!1,depthTest:!1,fog:!1}),De=new dn(ke,qe);De.name="sky-dome",De.frustumCulled=!1,De.renderOrder=-1e3,De.position.copy(r.position),n.add(De);let Me=null,j=null,P;const be=new Promise(ce=>{P=ce});let le=!1;const Oe=()=>{le||(le=!0,P())};let Ue=!1;const Et=()=>{if(!Ue){Ue=!0;try{$e.dispose()}catch{}}},$e=new Fc(t);$e.compileEquirectangularShader();const ht=new URL("hdri/sky.hdr",document.baseURI).href,en=new Yh;new Yx(en).load(ht,ce=>{if(fe){ce.dispose(),Et(),Oe();return}try{ce.mapping=Oa,ce.colorSpace=Br,Me=ce,j=$e.fromEquirectangular(ce),u=j.texture,ce.dispose(),Me=null,n.environment=null;for(const _e of o.values())f(_e);for(const _e of l)f(_e.material);n.traverse(_e=>{const Ze=_e.material;if(Array.isArray(Ze))for(const gt of Ze)f(gt);else f(Ze)})}catch(_e){fe||console.warn("HDRI setup failed",_e),ce.dispose(),Me=null}finally{Et(),Oe()}},void 0,ce=>{if(fe){Et(),Oe();return}console.warn("HDRI load failed",ce),Et(),Oe()});const U=new Zu(14674687,.3);U.position.set(-140,90,-110),n.add(U);let E=1,K=1,ne=1,ye=1,ie=0,nt=!1,je=e?.8:1;const st=e?.55:.7;let we=0,Ge=0,ut=0;const Ke=D1({renderer:t,scene:n,camera:r,width:2,height:2,mobile:e});let Be=!0,_t=NaN,W=NaN;function Pe(ce,_e){if(fe)return;const Ze=Math.max(1,Math.floor(Number(ce)||1)),gt=Math.max(1,Math.floor(Number(_e)||1)),et=Math.min(globalThis.devicePixelRatio||1,e?1.5:2),at=1920;let Qe=Ze*et*je,Dt=gt*et*je;if(Qe>at){const Z=at/Qe;Qe*=Z,Dt*=Z}const w=Math.max(2,Math.round(Qe)),V=Math.max(2,Math.round(Dt));nt&&Ze===E&&gt===K&&et===ie&&w===ne&&V===ye||(E=Ze,K=gt,ie=et,ne=w,ye=V,nt=!0,t.setPixelRatio(ie),t.setSize(E,K,!1),r.aspect=E/K,r.updateProjectionMatrix(),Ke.resize(ne,ye))}let Ie=null;function Ye(){for(const ce of[...c.children])c.remove(ce),Re(ce);a.length=0,Ie=null;for(const ce of l)ce.material?.dispose(),ce.texture?.dispose();l=[],_t=NaN,W=NaN,Be=!0,Ke.setSSRSelects([])}function Re(ce){ce.traverse(_e=>{_e.geometry&&_e.geometry.dispose(),_e.isInstancedMesh&&_e.dispose()})}function me(ce,_e,Ze,{castShadow:gt=!0,receiveShadow:et=!0}={}){if(!ce)return null;const at=Ar(ce.geometries);if(!at)return null;const Qe=new dn(at,Ze);return Qe.castShadow=gt,Qe.receiveShadow=et,Qe.name=_e,c.add(Qe),ce.mesh=Qe,Qe}function Te(ce,_e,Ze,gt,et,at=null){const Qe=$1(gt,et,at);let Dt=ce.get(_e);Dt||(Dt={material:Ze,geometries:[]},ce.set(_e,Dt)),Dt.geometries.push(Qe)}function St(ce,_e,Ze,gt){let et=ce.get(_e);et||(et={material:Ze,geometries:[]},ce.set(_e,et)),et.geometries.push(gt)}function Vt(ce,_e,Ze,gt,et,at,Qe,Dt,w,V,Z,H,B,N,I=null,Q=null){if(N){const Rt=gt;gt=at,at=Rt;const Gt=et;et=Qe,Qe=Gt}const ae=at-gt;let ve=-(Qe-et),Ce=ae;const Je=Math.hypot(ve,Ce)||1;ve/=Je,Ce/=Je;const xt=[gt,Dt,et,at,Dt,Qe,at,w,Qe,gt,Dt,et,at,w,Qe,gt,w,et],dt=[ve,0,Ce,ve,0,Ce,ve,0,Ce,ve,0,Ce,ve,0,Ce,ve,0,Ce],yt=[V,H,Z,H,Z,B,V,H,Z,B,V,B],ot=new fn;ot.setAttribute("position",new ct(xt,3)),ot.setAttribute("normal",new ct(dt,3)),ot.setAttribute("uv",new ct(yt,2));const Ve=I||new it(1,1,1),pt=new Float32Array(18);for(let Rt=0;Rt<6;Rt++)pt[Rt*3]=Ve.r,pt[Rt*3+1]=Ve.g,pt[Rt*3+2]=Ve.b;if(ot.setAttribute("color",new Bn(pt,3)),Q){const Rt=new Float32Array(24);for(let Gt=0;Gt<6;Gt++)Rt[Gt*4]=Q[0],Rt[Gt*4+1]=Q[1],Rt[Gt*4+2]=Q[2],Rt[Gt*4+3]=Q[3];ot.setAttribute("aAtlas",new Bn(Rt,4))}let Mt=ce.get(_e);Mt||(Mt={material:Ze,geometries:[]},ce.set(_e,Mt)),Mt.geometries.push(ot)}function Ut(ce,_e,Ze,gt){const et=gt%_e,at=Math.floor(gt/_e)%Ze;return{u0:et/_e,u1:(et+1)/_e,v0:1-(at+1)/Ze,v1:1-at/Ze}}function kn(ce,_e,Ze,gt,et,at,Qe,Dt,w,V,Z,H,B,N=.075){if(B){const Mt=gt;gt=at,at=Mt;const Rt=et;et=Qe,Qe=Rt}const I=at-gt,Q=Qe-et,ae=Math.hypot(I,Q)||1,q=-Q/ae,ve=I/ae,Ce=gt+I*Dt+q*N,Je=et+Q*Dt+ve*N,xt=gt+I*w+q*N,dt=et+Q*w+ve*N,yt=[Ce,V,Je,xt,V,dt,xt,Z,dt,Ce,V,Je,xt,Z,dt,Ce,Z,Je],ot=[q,0,ve,q,0,ve,q,0,ve,q,0,ve,q,0,ve,q,0,ve],Ve=[H.u0,H.v0,H.u1,H.v0,H.u1,H.v1,H.u0,H.v0,H.u1,H.v1,H.u0,H.v1],pt=new fn;pt.setAttribute("position",new ct(yt,3)),pt.setAttribute("normal",new ct(ot,3)),pt.setAttribute("uv",new ct(Ve,2)),St(ce,_e,Ze,pt)}function In(ce,_e,Ze,gt,et,at,Qe,Dt=.85){const w=Math.hypot(Ze,gt)||1,V=Ze/w,Z=gt/w,H=ce+V*.08,B=_e+Z*.08,N=H+V*Dt,I=B+Z*Dt,Q=[H,et,-B],ae=[N,et,-I],q=[N,at,-I],ve=[H,at,-B],Ce=[],Je=[],xt=[],dt=(ot,Ve,pt,Mt,Rt,Gt)=>{const Jt=Ve[0]-ot[0],xn=Ve[1]-ot[1],Bt=Ve[2]-ot[2],on=pt[0]-ot[0],tn=pt[1]-ot[1],Kt=pt[2]-ot[2];let Qt=xn*Kt-Bt*tn,un=Bt*on-Jt*Kt,An=Jt*tn-xn*on;const ft=Math.hypot(Qt,un,An)||1;Qt/=ft,un/=ft,An/=ft;for(const[Ei,Wn]of[[ot,Mt],[Ve,Rt],[pt,Gt]])Ce.push(Ei[0],Ei[1],Ei[2]),Je.push(Qt,un,An),xt.push(Wn[0],Wn[1])};dt(Q,ae,q,[Qe.u0,Qe.v0],[Qe.u1,Qe.v0],[Qe.u1,Qe.v1]),dt(Q,q,ve,[Qe.u0,Qe.v0],[Qe.u1,Qe.v1],[Qe.u0,Qe.v1]),dt(Q,q,ae,[Qe.u1,Qe.v0],[Qe.u0,Qe.v1],[Qe.u0,Qe.v0]),dt(Q,ve,q,[Qe.u1,Qe.v0],[Qe.u1,Qe.v1],[Qe.u0,Qe.v1]);const yt=new fn;return yt.setAttribute("position",new ct(Ce,3)),yt.setAttribute("normal",new ct(Je,3)),yt.setAttribute("uv",new ct(xt,2)),yt}function rs(ce,_e,Ze,gt){const{building:et,ring:at,area:Qe,cx:Dt,cy:w}=ce,V=Zt(`${et?.id??""}:${et?.kind??""}`),Z=ce.classified||Hf(et,at,_e,V,Dt,w);if(!Z)return;const{style:H,height:B,minHeight:N,floorHeight:I,bayWidth:Q,key:ae}=Z,q=X=>Zt(`${ae}:${X}`),ve=Bc(at)>0,{wallGroups:Ce,roofGroups:Je,storeGroups:xt,trimGroups:dt,propGroups:yt,signGroups:ot}=Ze,Ve=K1(et?.material??et?.buildingMaterial),pt=j1(et?.color??et?.colour??et?.facadeColor??et?.facade_colour),Mt=J1(et?.roofShape??et?.roof_shape);let Rt=Fl,Gt=Math.floor(q("color")*Fl.length)%Fl.length;!pt&&_e.gamcheon&&(H==="house"||H==="apartment")&&q("gc")<.78&&(Rt=Ol,Gt=Math.floor(q("gccolor")*Ol.length)%Ol.length);let xn=pt||Rt[Gt],Bt=Math.floor(q("trim")*Ta.length)%Ta.length,on=wr(Ta,q("trim")),tn=Math.floor(q("roofflat")*ba.length)%ba.length,Kt=Math.floor(q("rooftile")*Ea.length)%Ea.length,Qt=ba[tn],un=Ea[Kt],An=H==="commercial"||H==="office";if(H==="house"&&(_e.hongdae||_e.myeongdong)){const X=_e.hongdae?.52:.35;q("shop")<X&&(An=!0)}let ft=0;if(N<.5&&An&&B>=2.8){const X=2.9+q("fh1")*1.5;B<=X+1.55?ft=B:ft=Math.min(X,B-2)}const Ei=B-ft>.45,Wn=3+q("shopw")*1.6,ni=s.facades[H],ii=ni.cols*ni.rows;let Kn=Math.floor(q("cell")*ii)%ii,zn=null;if(Ve){const X=Z1[Ve]?.[H];X&&X.length&&(zn=X,Kn=X[Math.floor(q("matcell")*X.length)%X.length]%ii)}let ri=Math.floor(q("store")*4)%4;if(_e.placedFacades&&_e.placedFacades.length)for(let X=0;X<4;X++){let re=!1,ue=!1;for(let he=_e.placedFacades.length-1;he>=0;he--){const Le=_e.placedFacades[he];if(!(Math.hypot(Le.e-Dt,Le.n-w)>30)&&(Le.style===H&&Le.cellVariant===Kn&&(re=!0),!pt&&Le.colorHex===xn.getHex()&&(ue=!0),re&&(ue||pt)))break}if(!re&&!ue)break;if(re)if(zn&&zn.length>1){const he=zn.indexOf(Kn);Kn=zn[(he+1+X)%zn.length]%ii}else(!zn||zn.length===0)&&(Kn=(Kn+1+X)%ii);ue&&Rt.length&&(Gt=(Gt+7+X*3)%Rt.length,xn=Rt[Gt])}on=Ta[Bt],Qt=ba[tn],un=Ea[Kt];const Ti=Kn%ni.cols,En=Math.floor(Kn/ni.cols),si=[Ti/ni.cols,1-(En+1)/ni.rows,1/ni.cols,1/ni.rows],Xn=m(H),Tt=`wall:${H}`,Wt=p(ri),qi=`store:${ri}`,gr=wr(B1,q("storecolor")),mi=ft>0?ft:Math.max(.02,N),Yi=q("rooftype");let cn="flat";Mt?cn=Mt:H==="hanok"?cn="gable":H==="church"?cn=Yi<.72?"gable":"flat":H==="house"?B<=11.5&&(cn=Yi<.44?"gable":Yi<.66?"hip":"flat"):H==="commercial"&&B<=5.6?cn=Yi<.3?"gable":Yi<.46?"hip":"flat":H==="apartment"&&B<=16&&Yi<.22?cn="hip":H==="industrial"&&Yi<.55&&(cn="sawtooth");let gi=.25+q("parapet")*.4;cn==="gable"||cn==="hip"||cn==="shed"?gi=.1+q("parapet")*.12:H==="house"?gi=.15+q("parapet")*.25:H==="office"?gi=.45+q("parapet")*.45:H==="commercial"?gi=.3+q("parapet")*.45:H==="industrial"&&(gi=.2+q("parapet")*.25);const ji=x(),ss=_e.labelByBuilding?_e.labelByBuilding.get(gt):void 0,wi=ss&&_e.labelAtlases?_e.labelAtlases[ss.batch]:null,Ki=ss&&wi&&wi.atlas?ss:null,zr=Ki?Ut(wi.atlas,wi.atlas.cols,wi.atlas.rows,Ki.cell):null,os=R("horizontal"),Zs=R("vertical"),as=_e.hongdae||_e.myeongdong,Hr=as?.94:.78,Js=as?.62:.28,ls=as?.48:.14,oi=[];for(let X=0;X<at.length;X++){const re=at[X],ue=at[(X+1)%at.length],he=dy(re,ue,at);if(!he||he.len<.3)continue;let Le=1/0;_e.nearestRoadGap&&(Le=_e.nearestRoadGap(he.midE+he.ne*1.8,he.midN+he.nn*1.8,!1)),oi.push({...he,iEdge:X,gap:Le})}let Vr=1/0;for(const X of oi)Number.isFinite(X.gap)&&X.gap<Vr&&(Vr=X.gap);for(const X of oi)X.facing=Number.isFinite(X.gap)&&(X.gap<=9.5||X.gap<=Vr+.75);const cs=new Map;for(const X of oi)cs.set(X.iEdge,X);const vr=oi.filter(X=>X.facing),Qs=(vr.length?vr:oi.slice()).sort((X,re)=>(X.gap??0)-(re.gap??0)),eo=new Set(Qs.slice(0,2).map(X=>X.iEdge));!eo.size&&oi.length&&eo.add(oi[0].iEdge);const us=Qs.length?Qs[0].iEdge:oi[0]?.iEdge??-1;let $t=at,Nn=0;if(cn==="flat"&&(H==="office"||H==="commercial"||H==="apartment")&&B>mi+I*1.9+1.2&&q("setback")<.4){const X=.4+q("setbacki")*.65,re=hy(at,X);if(re&&Lr(re)>Qe*.5){const ue=1+Math.floor(q("setbackf")*2),he=mi+ue*I;he>mi+.9&&he<B-I*1.05&&($t=re,Nn=he)}}const G=$t===at?Qe:Lr($t),$=Bc($t)>0,te=Wo($t);(cn==="gable"||cn==="hip"||cn==="shed"||cn==="sawtooth")&&(ay($t,te,.12)?cn==="shed"&&te.maxV-te.minV<2.2&&(cn="flat"):cn="flat");let oe=0;for(let X=0;X<at.length;X++){const re=at[X],ue=at[(X+1)%at.length];if(!re||!ue)continue;const he=re[0],Le=-re[1],ze=ue[0],Ee=-ue[1],Se=Math.hypot(ze-he,Ee-Le);if(Se<.3)continue;const de=cs.get(X)||null,Ne=de?de.facing:!1,tt=de?Math.atan2(de.dn,de.de):0,Ct=Ne?Hr:Hr*.42,lt=Ne?Js:Js*.4,vt=Ne?ls:ls*.32,Pt=Ki&&eo.has(X)&&oe<2,Lt=Nn>0?Nn:B;let an=1;if(ft>0){if(an=Math.max(1,Math.round(Se/Wn)),Vt(xt,qi,Wt,he,Le,ze,Ee,.02,ft,0,an,0,1,ve,gr,null),Lt>ft+.05){const It=Math.max(1,Math.round((Lt-ft)/I));Vt(Ce,Tt,Xn,he,Le,ze,Ee,ft,Lt,0,Math.max(1,Math.round(Se/Q)),0,It,ve,xn,si)}}else{const It=Math.max(.02,N);if(Lt>It+.05){const Xt=Math.max(1,Math.round((Lt-It)/I));Vt(Ce,Tt,Xn,he,Le,ze,Ee,It,Lt,0,Math.max(1,Math.round(Se/Q)),0,Xt,ve,xn,si)}}if(Nn===0?Vt(dt,"trim",ji,he,Le,ze,Ee,B,B+gi,0,Math.max(1,Se/2.4),0,Math.max(.12,gi/2),ve,on,null):(ft>0||Lt>Math.max(.02,N)+.3)&&Vt(dt,"trim",ji,he,Le,ze,Ee,Lt,Lt+.18,0,Math.max(1,Se/2.4),0,.1,ve,on,null),ft>0&&Ne&&Se>1.5&&q(`cor${X}`)<.48){const It=de.midE+de.ne*.03,Xt=de.midN+de.nn*.03,qt=Oi(It,Xt,ft+.07,Math.max(.5,Se-.18),.16,.24,tt);Te(dt,"trim",ji,qt,on)}if(ft>0){const It=Se/an,Xt=mn(ft*(.26+q(`sh${X}`)*.06),.78,1.25),qt=ft-.17;for(let wt=0;wt<an;wt++){const Yt=Pt&&wt===0,hn=q(`sg${X}:${wt}`);if(!Yt&&hn>Ct)continue;const Un=It*.06,Fn=Math.max(.2,It-2*Un),On=Math.min(Xt,Fn/2,Math.max(.1,qt-.42));if(On<.24)continue;const ai=On*2,li=(It-ai)/2,vi=(wt*It+li)/Se,Zn=(wt*It+li+ai)/Se,Ai=qt-On;if(Yt)oe++,kn(ot,`sign:label:${Ki.batch}`,wi.material,he,Le,ze,Ee,vi,Zn,Ai,qt,zr,ve);else{const Jn=s.signs.horizontal,Xo=Jn.cols*Jn.rows,ja=Math.floor(q(`sch${X}:${wt}`)*Xo)%Xo,Ka=Ut(Jn,Jn.cols,Jn.rows,ja);kn(ot,"sign:h",os,he,Le,ze,Ee,vi,Zn,Ai,qt,Ka,ve)}}if(Ei&&B-ft>=2.6&&(H==="commercial"||H==="office")&&q(`s2${X}`)<lt){const wt=Math.max(1,Math.round(Se/3.7)),Yt=Se/wt,hn=Yt*.05,Un=Math.max(.2,Yt-2*hn),Fn=Math.min(B-.55,ft+1),On=Math.min(mn(.68+q(`s2h${X}`)*.28,.58,.98),Un/2),ai=Fn-On,li=On*2,vi=(Yt-li)/2,Zn=s.signs.horizontal,Ai=Zn.cols*Zn.rows;if(Fn-ai>.4)for(let Jn=0;Jn<wt;Jn++){if(q(`s2k${X}:${Jn}`)>.74)continue;const Xo=(Jn*Yt+vi)/Se,ja=(Jn*Yt+vi+li)/Se,Ka=Math.floor(q(`s2c${X}:${Jn}`)*Ai)%Ai,ld=Ut(Zn,Zn.cols,Zn.rows,Ka);kn(ot,"sign:h",os,he,Le,ze,Ee,Xo,ja,ai,Fn,ld,ve,.07)}}}else if(Pt){const It=Se-.9;if(It>.8){const Xt=Math.max(.02,N),qt=Math.min(1.05,Math.max(.42,It/2),(B-Xt)*.42),wt=qt*2;let Yt=Math.min(Math.max(Xt+1.9,2.2),B-qt-.25);if(Yt>Xt+.25&&Yt+qt<B&&wt<=Se-.3){const hn=(Se-wt)/2/Se,Un=hn+wt/Se;oe++,kn(ot,`sign:label:${Ki.batch}`,wi.material,he,Le,ze,Ee,hn,Un,Yt,Yt+qt,zr,ve,.075)}}}let yn=!1;if(Ki&&Pt&&de&&Se>2){const It=ft>0?ft:Math.max(.02,N),Xt=B>It+2,qt=H==="commercial"||H==="office"||H==="hotel"||H==="retail"||ft>0,wt=X===us||q(`lvp${X}`)<Math.max(.45,ls);if(Xt&&qt&&wt){const Yt=q(`lvs${X}`)<.5?.16:.84,hn=re[0]+(ue[0]-re[0])*Yt,Un=re[1]+(ue[1]-re[1])*Yt,Fn=Math.min(B-1.05,It+.5+q(`lvy${X}`)*.65),On=mn(.7+q(`lvh${X}`)*.22,.66,.94),ai=Nn>0?Nn-.05:B-.15,li=Math.min(ai,Fn+On),vi=li-Fn;if(vi>.45){const Zn=Math.min(2.1,Math.max(1,vi*2)),Ai=In(hn,Un,de.ne,de.nn,Fn,li,zr,Zn);St(ot,`sign:label-v:${Ki.batch}`,wi.material,Ai),yn=!0}}}if(!yn&&ft>0&&(H==="commercial"||H==="office")&&Ne&&Se>3&&B>ft+2.1&&q(`vs${X}`)<vt&&de){const It=q(`vsp${X}`)<.5?.12:.88,Xt=re[0]+(ue[0]-re[0])*It,qt=re[1]+(ue[1]-re[1])*It,wt=ft+.95+q(`vsy${X}`)*1.25,Yt=mn(1.7+q(`vsh${X}`)*.8,1.6,2.6),hn=Nn>0?Math.min(B-.2,Nn-.05):B-.2,Un=Math.min(hn,wt+Yt),Fn=Un-wt;if(Fn>1.2){const On=s.signs.vertical,ai=On.cols*On.rows,li=Math.floor(q(`vsc${X}`)*ai)%ai,vi=Ut(On,On.cols,On.rows,li),Zn=Fn/2,Ai=In(Xt,qt,de.ne,de.nn,wt,Un,vi,Zn);St(ot,"sign:v",Zs,Ai)}}if(!(!de||Se<1.2)){if(ft>0&&Ne&&B>ft+.5&&Se>2&&q(`aw${X}`)<.38){const It=Math.min(Se*.56,3.6);if(It>1.4){const Xt=de.midE+de.ne*.45,qt=de.midN+de.nn*.45,wt=Oi(Xt,qt,ft+.09,It,.08,.9,tt);Te(yt,"prop:paint",b(),wt,wr(H1,q(`awc${X}`)))}}if(Ne&&Nn===0&&B>mi+I*1.6){const It=H==="apartment"?.62:H==="house"?.3:H==="commercial"?.22:H==="office"?.12:0;if(It>0&&q(`bal${X}`)<It){const Xt=Math.floor((B-mi)/I);if(Xt>=2){const qt=1+(q(`baln${X}`)<.32?1:0);for(let wt=0;wt<qt;wt++){const Yt=1+Math.floor(q(`balf${X}:${wt}`)*(Xt-1)),hn=mi+Yt*I;if(hn+1.05>B-.25)continue;const Un=Math.min(Se-.45,mn(Se*(.28+q(`balw${X}:${wt}`)*.18),1.5,3.4));if(Un<1.1)continue;const Fn=(q(`balp${X}:${wt}`)-.5)*Math.max(0,Se-Un-.4),On=de.midE+de.de*Fn+de.ne*.44,ai=de.midN+de.dn*Fn+de.nn*.44,li=wr(V1,q(`balc${X}:${wt}`)),vi=Oi(On,ai,hn,Un,.12,.84,tt);Te(dt,"trim",ji,vi,li);const Zn=On+de.ne*.38,Ai=ai+de.nn*.38,Jn=Oi(Zn,Ai,hn+.5,Un,.86,.09,tt);Te(dt,"trim",ji,Jn,li)}}}}if(H!=="hanok"&&B>mi+1.3&&q(`wac${X}`)<(Ne?.5:.16)){const It=1+(q(`wacn${X}`)<.28?1:0);for(let Xt=0;Xt<It;Xt++){const qt=Nn>0?Nn:B,wt=mi+1+q(`wacy${X}:${Xt}`)*Math.max(.4,qt-mi-1.6);if(wt>qt-.4)continue;const Yt=.16+q(`wact${X}:${Xt}`)*.68,hn=re[0]+(ue[0]-re[0])*Yt+de.ne*.17,Un=re[1]+(ue[1]-re[1])*Yt+de.nn*.17,Fn=Oi(hn,Un,wt,.82,.54,.34,tt);Te(yt,"prop:metal",A(),Fn,wr(kf,q(`wacc${X}:${Xt}`)))}}}}if(Nn>0&&$t!==at){for(let X=0;X<$t.length;X++){const re=$t[X],ue=$t[(X+1)%$t.length],he=re[0],Le=-re[1],ze=ue[0],Ee=-ue[1],Se=Math.hypot(ze-he,Ee-Le);if(Se<.3)continue;const de=B-Nn;de<=.05||(Vt(Ce,Tt,Xn,he,Le,ze,Ee,Nn,B,0,Math.max(1,Math.round(Se/Q)),0,Math.max(1,Math.round(de/I)),$,xn,si),Vt(dt,"trim",ji,he,Le,ze,Ee,B,B+gi,0,Math.max(1,Se/2.4),0,Math.max(.12,gi/2),$,on,null))}try{const X=new _o;X.moveTo(at[0][0],at[0][1]);for(let he=1;he<at.length;he++)X.lineTo(at[he][0],at[he][1]);X.closePath();const re=new Ic;re.moveTo($t[0][0],$t[0][1]);for(let he=$t.length-1;he>=1;he--)re.lineTo($t[he][0],$t[he][1]);re.closePath(),X.holes.push(re);const ue=new Is(X,1);ue.rotateX(-Math.PI/2),ue.translate(0,Nn+.02,0),fo(ue,1/3.2,1/3.2),Te(Je,"roof:roof_flat",y("roof_flat"),ue,Qt)}catch{}}if(cn==="gable"){const X=te.maxV-te.minV,re=H==="hanok"?.55+q("ov")*.25:H==="church"?.3:.32+q("ov")*.18,ue=H==="church"?mn(X*.45,1.4,4.2):H==="hanok"?mn(X*.32,1,2.6):mn(X*.28,.7,2.2),he=ly($t,B+.02,re,ue);Te(Je,"roof:roof_tile",y("roof_tile"),he,un)}else if(cn==="hip"){const X=te.maxV-te.minV,re=te.maxU-te.minU,ue=Math.min(re,X),he=.3+q("ov")*.2,Le=mn(ue*(.28+q("hipr")*.14),.85,3),ze=uy($t,B+.02,he,Le);Te(Je,"roof:roof_tile",y("roof_tile"),ze,un)}else if(cn==="shed"){const X=te.maxV-te.minV,re=mn(X*.2,.55,1.9),ue=fy($t,B+.03,.24,re);Te(Je,"roof:roof_flat",y("roof_flat"),ue,Qt)}else if(cn==="sawtooth"){const X=cy($t,B+.04,2+Math.floor(q("teeth")*3),.9+q("sawr")*.7);Te(Je,"roof:roof_flat",y("roof_flat"),X,Qt)}else try{const X=new _o;X.moveTo($t[0][0],$t[0][1]);for(let ue=1;ue<$t.length;ue++)X.lineTo($t[ue][0],$t[ue][1]);X.closePath();const re=new Is(X,1);re.rotateX(-Math.PI/2),re.translate(0,B+.1,0),fo(re,1/(H==="hanok"||H==="house"?2.8:6.5),1/(H==="hanok"||H==="house"?2.8:6.5)),Te(Je,"roof:roof_flat",y("roof_flat"),re,Qt)}catch{}if(cn==="flat"&&G>=40){const X=A(),re=_(),ue=B+.14;let he=Dt,Le=w;if($t!==at){he=0,Le=0;for(const de of $t)he+=de[0],Le+=de[1];he/=$t.length,Le/=$t.length}const ze=(de,Ne,tt,Ct)=>{const lt=tt/2,vt=Ct/2,Pt=[[de,Ne],[de-lt,Ne-vt],[de+lt,Ne-vt],[de+lt,Ne+vt],[de-lt,Ne+vt],[de-lt,Ne],[de+lt,Ne],[de,Ne-vt],[de,Ne+vt]];for(const[Lt,an]of Pt)if(!Nr(Lt,an,$t))return!1;return!0},Ee=(de,Ne,tt)=>{if(ze(he,Le,de,Ne))return{e:he,n:Le,bw:de,bd:Ne};const Ct=.27*Math.sqrt(G);for(let lt=0;lt<8;lt++){const vt=q(`${tt}:a${lt}`)*Math.PI*2,Pt=Math.sqrt(q(`${tt}:r${lt}`))*Ct,Lt=he+Math.cos(vt)*Pt,an=Le+Math.sin(vt)*Pt;for(const yn of[1,.62,.4])if(ze(Lt,an,de*yn,Ne*yn))return{e:Lt,n:an,bw:de*yn,bd:Ne*yn}}return null};if(G>=120&&B>=7&&q("pent")<.52){const de=Ee(1.8+q("pw")*1.2,1.5+q("pd")*1,"pent");if(de){const Ne=2.1+q("ph")*.8,tt=wa(de.e,de.n,ue,de.bw,Ne,de.bd);Te(yt,"prop:concrete",re,tt,wr(z1,q("pentc")))}}const Se=H==="office"||H==="apartment"?.46:.32;if(q("tank")<Se){const de=1.3+q("td")*.7,Ne=Ee(de,de,"tank");if(Ne){const tt=1.05+q("th")*1,Ct=Math.min(Ne.bw,Ne.bd)*.5,lt=Di(Ne.e,Ne.n,ue,Ct,Ct,tt,10);Te(yt,"prop:metal",X,lt,wr(k1,q("tc")))}}if(G>=70){const de=mn(Math.round(G/130+q("acn")*1.2),1,4);for(let Ne=0;Ne<de;Ne++){const tt=.85+q(`acw${Ne}`)*.55,Ct=.6+q(`acd${Ne}`)*.4,lt=Ee(tt,Ct,`ac${Ne}`);if(!lt)continue;const vt=.55+q(`ach${Ne}`)*.35,Pt=wa(lt.e,lt.n,ue,lt.bw,vt,lt.bd);Te(yt,"prop:metal",X,Pt,wr(kf,q(`acc${Ne}`)))}}if(q("vent")<.4){const de=1+Math.floor(q("ventn")*2);for(let Ne=0;Ne<de;Ne++){const tt=Ee(.36,.36,`vent${Ne}`);if(!tt)continue;const Ct=.55+q(`vh${Ne}`)*.55,lt=Di(tt.e,tt.n,ue,.09,.11,Ct,6);Te(yt,"prop:metal",X,lt,new it(10133668))}}}_e.placedFacades||(_e.placedFacades=[]),_e.placedFacades.push({e:Dt,n:w,style:H,cellVariant:Kn,colorHex:xn.getHex(),storeVariant:ri})}function Si(ce){if(fe)return;if(Ye(),!ce||typeof ce!="object"){Ke.reset();return}const _e=Y1(ce),Ze=[],gt=[];for(const G of ce.roads||[])try{const $=hr(G?.points);if(!$)continue;const te=String(G?.type||"").toLowerCase(),xe=W1.has(te),oe=Number(G?.width);let X=Number.isFinite(oe)&&oe>0?oe:F1[te]??6;xe?X=mn(X,1.8,12):X=mn(X,2.8,32);const re=Number(G?.lanes);let ue=Number.isFinite(re)&&re>=1?mn(Math.round(re),1,10):mn(Math.floor(X/3.5),1,8);xe&&(ue=0);const he=G1[te]||"minor",Le=Q1(G),ze=Zt(`${G?.id??""}:${te}:sw`),Ee=he==="major"?2.55+ze*.65:2.2+ze*.9,Se={road:G,id:G?.id,pts:$,type:te,width:X,half:X/2,ped:xe,matKey:he,lanes:ue,sidewalkSides:Le,sidewalkWidth:Ee};if(Ze.push(Se),!xe&&X>=6.4&&(he==="major"||he==="secondary"))for(let de=0;de<$.length-1;de++){const Ne=$[de],tt=$[de+1];gt.push({ax:Ne[0],ay:Ne[1],bx:tt[0],by:tt[1]})}}catch{}_e.roadInfos=Ze,_e.nearMajor=(G,$,te=16)=>{for(let xe=0;xe<gt.length;xe++){const oe=gt[xe],X=Math.min(oe.ax,oe.bx)-te,re=Math.max(oe.ax,oe.bx)+te;if(G<X||G>re)continue;const ue=Math.min(oe.ay,oe.by)-te,he=Math.max(oe.ay,oe.by)+te;if(!($<ue||$>he)&&Mo(G,$,oe.ax,oe.ay,oe.bx,oe.by).dist<=te)return!0}return!1};const et=32,at=2.4,Qe=new Map;for(let G=0;G<Ze.length;G++){const $=Ze[G],te=$.pts;for(let xe=0;xe<te.length-1;xe++){const oe=te[xe],X=te[xe+1];if(Math.hypot(X[0]-oe[0],X[1]-oe[1])<1e-4)continue;const re={ax:oe[0],ay:oe[1],bx:X[0],by:X[1],half:$.half,roadIdx:G,ped:$.ped},ue=$.half+at,he=Math.floor((Math.min(oe[0],X[0])-ue)/et),Le=Math.floor((Math.max(oe[0],X[0])+ue)/et),ze=Math.floor((Math.min(oe[1],X[1])-ue)/et),Ee=Math.floor((Math.max(oe[1],X[1])+ue)/et);for(let Se=he;Se<=Le;Se++)for(let de=ze;de<=Ee;de++){const Ne=`${Se}:${de}`;let tt=Qe.get(Ne);tt||(tt=[],Qe.set(Ne,tt)),tt.push(re)}}}const Dt=(G,$,te,xe,oe=!0)=>{const X=Qe.get(`${Math.floor(G/et)}:${Math.floor($/et)}`);if(!X)return!1;for(let re=0;re<X.length;re++){const ue=X[re];if(!(te>=0&&ue.roadIdx===te)&&!(!oe&&ue.ped)&&Mo(G,$,ue.ax,ue.ay,ue.bx,ue.by).dist<ue.half+xe)return!0}return!1},w=(G,$,te=!1)=>{const xe=Math.floor(G/et),oe=Math.floor($/et);let X=1/0;for(let re=-1;re<=1;re++)for(let ue=-1;ue<=1;ue++){const he=Qe.get(`${xe+re}:${oe+ue}`);if(he)for(let Le=0;Le<he.length;Le++){const ze=he[Le];if(!te&&ze.ped)continue;const Ee=Mo(G,$,ze.ax,ze.ay,ze.bx,ze.by).dist-ze.half;Ee<X&&(X=Ee)}}return X};_e.nearestRoadGap=w;const V=[];for(let G=0;G<(ce.buildings||[]).length;G++)try{const $=ce.buildings[G],te=Bl($?.outline);if(!te)continue;const xe=Lr(te);if(xe<Bf)continue;let oe=0,X=0,re=1/0,ue=-1/0,he=1/0,Le=-1/0;for(const Ee of te)oe+=Ee[0],X+=Ee[1],Ee[0]<re&&(re=Ee[0]),Ee[0]>ue&&(ue=Ee[0]),Ee[1]<he&&(he=Ee[1]),Ee[1]>Le&&(Le=Ee[1]);const ze={index:G,building:$,ring:te,area:xe,cx:oe/te.length,cy:X/te.length,minE:re,maxE:ue,minN:he,maxN:Le};ze.classified=Hf($,te,_e,0,ze.cx,ze.cy),V.push(ze)}catch{}const Z=new Map;_e.labelByBuilding=Z,_e.labelCellByBuilding=Z;const H=[];for(let G=0;G<V.length;G++){let te=V[G].building?.name;Array.isArray(te)&&(te=te[0]),te=String(te??"").replace(/\s+/g," ").trim(),te&&te.length<=30&&H.push({ei:G,name:te,kind:"",source:"building"})}if(ce.labels?.length&&V.length)for(const G of ce.labels)try{const $=String(G?.name||"").replace(/\s+/g," ").trim();if(!$||$.length>30)continue;const te=String(G?.kind||"").toLowerCase();if(X1.has(te))continue;const xe=Number(G?.x),oe=Number(G?.y);if(!Number.isFinite(xe)||!Number.isFinite(oe))continue;let X=-1,re=1/0,ue=-1,he=14;for(let ze=0;ze<V.length;ze++){const Ee=V[ze];if(xe<Ee.minE-14||xe>Ee.maxE+14||oe<Ee.minN-14||oe>Ee.maxN+14)continue;xe>=Ee.minE&&xe<=Ee.maxE&&oe>=Ee.minN&&oe<=Ee.maxN&&Nr(xe,oe,Ee.ring)&&Ee.area<re&&(re=Ee.area,X=ze);const Se=ry(xe,oe,Ee.ring);Se<he&&(he=Se,ue=ze)}const Le=X>=0?X:ue;if(Le<0)continue;H.push({ei:Le,name:$,kind:te,source:"label",lx:xe,ly:oe})}catch{}if(H.length){const G=/shop|restaurant|cafe|fast_food|bakery|bank|supermarket|convenience|department|mall|hotel|motel|office|company|pharmacy|clinic|dentist|doctors|hospital|cinema|theatre|bar|pub|fuel|store|hairdresser|beauty|fitness|gym|academy|kindergarten|estate|travel|agency|financial|real_estate/,$=[];for(const he of H){const Le=V[he.ei],ze=Le.classified;if(!ze)continue;let Ee=0;ze.style==="commercial"||ze.style==="office"?Ee+=.9:ze.style==="apartment"?Ee+=.35:ze.style==="house"?Ee+=.12:Ee+=.2,he.source==="building"&&(Ee+=.45),he.kind&&G.test(he.kind)&&(Ee+=.28),(he.kind==="place_of_worship"||he.kind==="museum"||he.kind==="tourism")&&(Ee+=.1);const Se=he.lx??Le.cx,de=he.ly??Le.cy,Ne=Math.hypot(Se,de);Ee+=Math.max(0,1-Ne/280)*1.1;const tt=w(Le.cx,Le.cy,!1);Number.isFinite(tt)&&(Ee+=Math.max(0,1-Math.abs(tt+4)/18)*.35),ze.area<90&&(Ee+=.08),$.push({...he,score:Ee})}$.sort((he,Le)=>Le.score-he.score);const xe=(e?2:3)*32,oe=new Set,X=[],re=new Map,ue=[];for(const he of $){if(oe.has(he.ei))continue;let Le=re.get(he.name);if(Le===void 0){if(X.length>=xe)continue;Le=X.length,re.set(he.name,Le),X.push(he.name)}oe.add(he.ei),ue.push({ei:he.ei,name:he.name,idx:Le})}if(ue.length){const he=Math.ceil(X.length/32);for(let Le=0;Le<he;Le++){const ze=X.slice(Le*32,Le*32+32),Ee=l1(t,ze);if(!Ee)continue;const Se=new Cr({map:Ee.texture,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:Ee.texture,emissiveIntensity:.3,envMapIntensity:.55});f(Se),l.push({atlas:Ee,material:Se,texture:Ee.texture,key:`label:${Le}`})}for(const Le of ue){const ze=Math.floor(Le.idx/32),Ee=Le.idx%32;ze<l.length&&Z.set(Le.ei,{batch:ze,cell:Ee})}}}_e.labelAtlases=l;const B=new Map,N=new Map,I=new Map,Q=new Map,ae=new Map,q=new Map,ve={wallGroups:B,roofGroups:N,storeGroups:I,trimGroups:Q,propGroups:ae,signGroups:q};for(let G=0;G<V.length;G++)try{rs(V[G],_e,ve,G)}catch{}const Ce=new Map,Je=[],xt=[],dt=[],yt=[],ot=[],Ve=[],pt=[],Mt=e?70:170;for(let G=0;G<Ze.length;G++)try{const $=Ze[G],{pts:te,width:xe,half:oe,ped:X,matKey:re,id:ue}=$;if(X){const tt=Math.floor(Zt(`${G}:${ue}:py`)*4)%4,Ct=Cs(te,oe,.082+tt*.003,.72,.72);Ct&&xt.push(Ct);continue}const he=Math.floor(Zt(`${G}:${ue}:ry`)*6)%6,ze=(re==="major"?.048:re==="secondary"?.03:.012)+he*.003,Ee=Cs(te,oe,ze,.24,.24);if(Ee){let tt=Ce.get(re);tt||(tt={material:M(re),geometries:[]}),tt.geometries.push(Ee),Ce.set(re,tt)}const Se=$.sidewalkWidth||2.5;for(const tt of $.sidewalkSides||[-1,1]){const Ct=Ps(te,tt*oe);if(!Ct)continue;const vt=zl(Ct,(Pt,Lt)=>!Dt(Pt,Lt,G,Se+.3,!1),1.8);for(const Pt of vt){const Lt=iy(Pt,0,.15,tt);Lt&&Je.push(Lt);const an=Ps(Pt,tt*Se/2),yn=an?Cs(an,Se/2,.15,.62,.54):null;yn&&Je.push(yn)}}const de=ze+.01,Ne=$.lanes||0;if(xe>=6&&Ne>=2){const Ct=zl(te,(It,Xt)=>!Dt(It,Xt,G,1,!1),2),lt=Zt(ue)*4,vt=hr(te),Pt=xe/Ne,Lt=Math.floor(Ne/2),an=-oe+Lt*Pt,yn=(re==="major"||re==="secondary")&&xe>=8;for(const It of Ct){const Xt=lt+(vt?ny(vt,It[0]):0);if(Math.abs(an)<=oe-.5){const qt=Ps(It,an);if(qt)if(yn)for(const wt of[-.11,.11]){const Yt=Ps(qt,wt);if(!Yt)continue;const hn=Cs(Yt,.05,de,1,1);hn&&dt.push(hn)}else{const wt=Vf(qt,.14,2.6,3,de,Xt);wt&&dt.push(wt)}}if(Ne>=3&&xe>=7)for(let qt=1;qt<Ne;qt++){if(qt===Lt)continue;const wt=-oe+qt*Pt;if(Math.abs(wt)>oe-.65||Math.abs(wt-an)<.5)continue;const Yt=Ps(It,wt);if(!Yt)continue;const hn=Vf(Yt,.12,2.2,3.4,de,Xt+qt*.7);hn&&yt.push(hn)}}}if(xe>=6.4&&Ne>=2)for(const tt of[-1,1]){const Ct=Ps(te,tt*(oe-.45));if(!Ct)continue;const vt=zl(Ct,(Pt,Lt)=>!Dt(Pt,Lt,G,1,!1),2);for(const Pt of vt){const Lt=Cs(Pt,.06,de,1,1);Lt&&yt.push(Lt)}}if(xe>=6&&ot.length<Mt){const tt=e?64:36,Ct=po(te,tt,Zt(`${ue}:patch`)*tt);for(let lt=0;lt<Ct.length&&ot.length<Mt;lt++){const vt=Ct[lt];if(vt.dist<6||Zt(`${ue}:ph:${lt}`)>.55)continue;const Pt=vt.dn,Lt=-vt.de,an=xe*(.18+Zt(`${ue}:pw:${lt}`)*.26),yn=2+Zt(`${ue}:pl:${lt}`)*4.5,It=vt.e+Pt*(Zt(`${ue}:po:${lt}`)-.5)*xe*.34,Xt=vt.n+Lt*(Zt(`${ue}:po:${lt}`)-.5)*xe*.34;if(Dt(It,Xt,G,2,!1))continue;const qt=[[It-vt.de*yn/2-Pt*an/2,Xt-vt.dn*yn/2-Lt*an/2],[It+vt.de*yn/2-Pt*an/2,Xt+vt.dn*yn/2-Lt*an/2],[It+vt.de*yn/2+Pt*an/2,Xt+vt.dn*yn/2+Lt*an/2],[It-vt.de*yn/2+Pt*an/2,Xt-vt.dn*yn/2+Lt*an/2]],wt=.72+Zt(`${ue}:ps:${lt}`)*.34,Yt=Zt(`${ue}:pd:${lt}`)>.5,hn=new it(wt*(Yt?1.02:.87),wt*(Yt?1:.87),wt*(Yt?.97:.9));ot.push({corners:qt,y:ze+.005,color:hn})}}}catch{}const Rt=Ze.filter(G=>!G.ped&&G.width>=5.5),Gt=(G,$,te,xe,oe)=>{if(!(pt.length>=(e?40:90))){for(const X of pt)if(Math.hypot(X.e-G,X.n-$)<11)return;pt.push({e:G,n:$,de:te,dn:xe,width:oe})}};for(const G of Rt){if(G.width<6)continue;const $=G.pts;for(let te=0;te<$.length;te++){const xe=$[te],oe=$[Math.max(0,te-1)],X=$[Math.min($.length-1,te+1)];let re=X[0]-oe[0],ue=X[1]-oe[1];const he=Math.hypot(re,ue);if(he<1e-5)continue;re/=he,ue/=he;let Le=null,ze=3.6;for(const Ee of Rt)if(Ee!==G)for(let Se=0;Se<Ee.pts.length-1;Se++){const de=Ee.pts[Se],Ne=Ee.pts[Se+1];if(xe[0]<Math.min(de[0],Ne[0])-4||xe[0]>Math.max(de[0],Ne[0])+4||xe[1]<Math.min(de[1],Ne[1])-4||xe[1]>Math.max(de[1],Ne[1])+4)continue;const tt=Mo(xe[0],xe[1],de[0],de[1],Ne[0],Ne[1]);if(tt.dist<ze){const Ct=Ne[0]-de[0],lt=Ne[1]-de[1],vt=Math.hypot(Ct,lt)||1;Math.abs(re*(lt/vt)-ue*(Ct/vt))>.4&&(ze=tt.dist,Le={width:Ee.width})}}if(Le){const Ee=Zt(`${G.id}:cs:${te}`)>.5?1:-1,Se=Le.width*.5+2.6;Gt(xe[0]+re*Se*Ee,xe[1]+ue*Se*Ee,re,ue,G.width)}}}const Jt=Number(ce.radius)||300;for(const G of Rt)if(!(G.width<7))for(const $ of[0,G.pts.length-1]){const te=G.pts[$];if(Math.hypot(te[0],te[1])<Jt*.78)continue;const xe=G.pts[$===0?1:G.pts.length-2],oe=te[0]-xe[0],X=te[1]-xe[1],re=Math.hypot(oe,X)||1;Gt(te[0]-oe/re*5,te[1]-X/re*5,-oe/re,-X/re,G.width)}for(const G of pt){const $=-G.dn,te=G.de,xe=G.width*.84,oe=.5,X=.5,re=3,ue=Math.max(2,Math.floor((xe+X)/(oe+X))),he=ue*oe+(ue-1)*X;for(let Le=0;Le<ue;Le++){const ze=-he/2+oe/2+Le*(oe+X),Ee=G.e+$*ze,Se=G.n+te*ze;Ve.push([[Ee-G.de*re/2-$*oe/2,Se-G.dn*re/2-te*oe/2],[Ee+G.de*re/2-$*oe/2,Se+G.dn*re/2-te*oe/2],[Ee+G.de*re/2+$*oe/2,Se+G.dn*re/2+te*oe/2],[Ee-G.de*re/2+$*oe/2,Se-G.dn*re/2+te*oe/2]])}}const xn=sy(Ve,.078,.4);xn&&yt.push(xn);const Bt=24,on=new Map;for(let G=0;G<V.length;G++){const $=V[G],te=Math.floor($.minE/Bt),xe=Math.floor($.maxE/Bt),oe=Math.floor($.minN/Bt),X=Math.floor($.maxN/Bt);for(let re=te;re<=xe;re++)for(let ue=oe;ue<=X;ue++){const he=`${re}:${ue}`;let Le=on.get(he);Le||(Le=[],on.set(he,Le)),Le.push(G)}}const tn=(G,$)=>{const te=on.get(`${Math.floor(G/Bt)}:${Math.floor($/Bt)}`);if(!te)return!1;for(const xe of te)if(Nr(G,$,V[xe].ring))return!0;return!1},Kt=A(),Qt=_(),un=b(),An=T(),ft=G=>new it(G),Ei=ft(4541523),Wn=ft(15261640),ni=ft(9407620),ii=ft(5593695),Kn=ft(4015178),zn=ft(13082938),ri=ft(9998984),Ti=ft(8025452),En=[ft(3103301),ft(3693170),ft(5922659),ft(8010547)],si=[ft(2842536),ft(11745838),ft(15263456),ft(3109965)],Xn=[ft(6193224),ft(7311963),ft(5402945),ft(8034914)],Tt=(G,$,te,xe)=>{Te(ae,"prop:metal",Kt,Di(G,$,.1,.065,.095,5.4,6),Ei),Te(ae,"prop:metal",Kt,Di(G,$,.1,.115,.13,.32,6),Ei);const oe=Math.atan2(xe,te);Te(ae,"prop:metal",Kt,Oi(G+te*.62,$+xe*.62,5.42,1.3,.075,.075,oe),Ei),Te(ae,"prop:paint",un,Oi(G+te*1.25,$+xe*1.25,5.34,.5,.14,.22,oe),Wn)},Wt=(G,$,te)=>{Te(ae,"prop:concrete",Qt,Di(G,$,.1,.1,.15,8,7),ni),Te(ae,"prop:metal",Kt,Oi(G,$,7.1,1.9,.1,.1,te),ii),Te(ae,"prop:metal",Kt,Oi(G,$,7.55,1.3,.08,.08,te),ii),Te(ae,"prop:metal",Kt,Di(G,$,6,.2,.2,.5,7),ft(9278617))},qi=(G,$,te)=>{Te(ae,"prop:paint",un,Di(G,$,.08,.07,.085,.78,6),te?zn:Kn),te||Te(ae,"prop:paint",un,Di(G,$,.62,.079,.079,.1,6),zn)},gr=(G,$,te)=>{Te(ae,"prop:concrete",Qt,wa(G,$,.1,1,.52,.56),ri),Te(ae,"prop:concrete",Qt,wa(G,$,.56,1.06,.07,.62),Ti);for(let xe=0;xe<2;xe++){const oe=new Va(.25+te*.1,0);oe.scale(1,.82,1),oe.translate(G+(xe?.18:-.16),.85+te*.14,-$+(xe?-.05:.05)),Te(ae,"prop:foliage",An,oe,Xn[(Math.floor(te*37)+xe)%Xn.length])}},mi=(G,$,te)=>{Te(ae,"prop:paint",un,Di(G,$,.1,.2,.22,.82,8),En[te%En.length]),Te(ae,"prop:paint",un,Di(G,$,.9,.23,.23,.08,8),ft(4080455))},Yi=(G,$,te,xe)=>{Te(ae,"prop:metal",Kt,Di(G,$,.1,.045,.055,2.85,6),ii),Te(ae,"prop:paint",un,Oi(G,$,2.72,.62,.62,.045,te),si[xe%si.length])},cn=e?110:240,gi=e?90:200,ji=e?150:340,ss=e?45:110,wi=e?35:80,Ki=e?20:48;let zr=0,os=0,Zs=0,as=0,Hr=0,Js=0;for(let G=0;G<Ze.length;G++){const $=Ze[G],{pts:te,width:xe,half:oe,ped:X,matKey:re,type:ue,id:he}=$;if(X){if(ue==="pedestrian"&&xe>=3&&Zs<ji)for(const ze of[-1,1]){const Ee=po(te,e?8.5:5.8,Zt(`${he}:b${ze}`)*5);for(let Se=0;Se<Ee.length&&Zs<ji;Se++){const de=Ee[Se];if(de.dist<2.5)continue;const Ne=de.dn,tt=-de.de,Ct=de.e+Ne*ze*(oe-.35),lt=de.n+tt*ze*(oe-.35);tn(Ct,lt)||Dt(Ct,lt,G,.45,!0)||(qi(Ct,lt,Zt(`${he}:by:${Se}`)>.72),Zs++)}}if(ue==="pedestrian"||ue==="footway"){const ze=e?26:17,Ee=po(te,ze,Zt(`${he}:pf`)*ze);for(let Se=0;Se<Ee.length;Se++){const de=Ee[Se];if(de.dist<4)continue;const Ne=Se%2?1:-1,tt=de.dn,Ct=-de.de,lt=Math.max(.65,oe-.85),vt=de.e+tt*Ne*lt,Pt=de.n+Ct*Ne*lt;if(tn(vt,Pt)||Dt(vt,Pt,G,.6,!0))continue;const Lt=Zt(`${he}:pfr:${Se}`);Lt<.5&&as<ss&&xe>=3.4?(gr(vt,Pt,Zt(`${he}:pl:${Se}`)),as++):Lt<.78&&Hr<wi&&(mi(vt,Pt,Se),Hr++)}}continue}const Le=re==="major"||re==="secondary"||ue==="tertiary";if(Le&&xe>=6&&zr<cn){const ze=e?42:28,Ee=po(te,ze,Zt(`${he}:lp`)*ze);for(let Se=0;Se<Ee.length&&zr<cn;Se++){const de=Ee[Se];if(de.dist<6)continue;const Ne=Se%2?1:-1,tt=de.dn,Ct=-de.de,lt=de.e+tt*Ne*(oe+.78),vt=de.n+Ct*Ne*(oe+.78);if(!(tn(lt,vt)||Dt(lt,vt,G,.45,!0))&&(Tt(lt,vt,-Ne*tt,-Ne*Ct),zr++,Zt(`${he}:bin:${Se}`)>.78&&Hr<wi)){const Pt=de.e+tt*Ne*(oe+1.5),Lt=de.n+Ct*Ne*(oe+1.5);!tn(Pt,Lt)&&!Dt(Pt,Lt,G,.45,!0)&&(mi(Pt,Lt,Se),Hr++)}}}if(!Le&&re==="minor"&&xe>=4&&os<gi){const ze=(e?52:34)+Zt(`${he}:pol`)*12,Ee=po(te,ze,Zt(`${he}:polp`)*10);for(let Se=0;Se<Ee.length&&os<gi;Se++){const de=Ee[Se];if(de.dist<5)continue;const Ne=Se%2?1:-1,tt=de.dn,Ct=-de.de,lt=de.e+tt*Ne*(oe+.85),vt=de.n+Ct*Ne*(oe+.85);if(tn(lt,vt)||Dt(lt,vt,G,.45,!0))continue;const Pt=Math.atan2(de.dn,de.de)+Math.PI/2;Wt(lt,vt,Pt),os++}}}for(let G=0;G<pt.length&&Js<Ki;G++){if(G%2===1)continue;const $=pt[G],te=-$.dn,xe=$.de,oe=G%4===0?1:-1,X=$.width*.5+.65,re=$.e+te*oe*X-$.de*2.4,ue=$.n+xe*oe*X-$.dn*2.4;tn(re,ue)||Dt(re,ue,-1,.12,!0)||(Yi(re,ue,Math.atan2($.dn,$.de)+Math.PI/2,G),Js++)}const ls=[];for(const[G,$]of B){const te=me($,G,$.material,{castShadow:!0,receiveShadow:!0});te&&ls.push({key:G,mesh:te})}for(const[G,$]of I){const te=me($,G,$.material,{castShadow:!0,receiveShadow:!0});te&&(a.push(te),te.userData.storefront=!0)}for(const[G,$]of N)me($,G,$.material,{castShadow:!0,receiveShadow:!0});for(const[G,$]of Q)me($,G,$.material,{castShadow:!1,receiveShadow:!0});for(const[G,$]of ae)me($,G,$.material,{castShadow:!0,receiveShadow:!0});for(const[G,$]of q)me($,G,$.material,{castShadow:!1,receiveShadow:!1});for(const{key:G,mesh:$}of ls)(G==="wall:office"||G==="wall:commercial")&&a.push($);const oi=new Map;for(const G of ce.parks||[])try{const $=Bl(G?.outline);if(!$||Lr($)<Bf)continue;const te=new _o;te.moveTo($[0][0],$[0][1]);for(let re=1;re<$.length;re++)te.lineTo($[re][0],$[re][1]);te.closePath();const xe=new Is(te,1);xe.rotateX(-Math.PI/2),xe.translate(0,.006,0),fo(xe,1/5.5,1/5.5);const oe=Math.floor(Zt(G?.id??$.length)*2);let X=oi.get(oe);X||(X={material:z(oe),geometries:[]}),X.geometries.push(kl(xe)),oi.set(oe,X)}catch{}for(const[G,$]of oi){const te=Ar($.geometries);if(!te)continue;const xe=new dn(te,$.material);xe.receiveShadow=!0,xe.name=`parks-${G}`,c.add(xe)}Ie=O();const Vr=[];for(const G of ce.water||[])try{const $=Bl(G?.outline);if(!$||Lr($)<4)continue;const te=new _o;te.moveTo($[0][0],$[0][1]);for(let oe=1;oe<$.length;oe++)te.lineTo($[oe][0],$[oe][1]);te.closePath();const xe=new Is(te,1);xe.rotateX(-Math.PI/2),xe.translate(0,.004,0),fo(xe,1/9,1/9),Vr.push(kl(xe))}catch{}if(Vr.length){const G=Ar(Vr);if(G){const $=new dn(G,Ie);$.name="water",$.receiveShadow=!0,c.add($),a.push($)}}for(const[G,$]of Ce){const te=me($,`road:${G}`,$.material,{castShadow:!1,receiveShadow:!0});te&&(te.renderOrder=1)}if(Je.length){const G=Ar(Je);if(G){const $=new dn(G,L());$.receiveShadow=!0,$.name="sidewalks",c.add($)}}if(xt.length){const G=Ar(xt);if(G){const $=new dn(G,F());$.receiveShadow=!0,$.name="pedestrian-streets",c.add($)}}if(ot.length){const G=oy(ot);if(G){const $=new dn(G,D());$.receiveShadow=!0,$.name="road-patches",$.renderOrder=1,c.add($)}}if(dt.length){const G=Ar(dt);if(G){const $=new dn(G,k(14267212));$.name="lanes-yellow",$.receiveShadow=!0,$.renderOrder=2,c.add($)}}if(yt.length){const G=Ar(yt);if(G){const $=new dn(G,k(14210766));$.name="lanes-white",$.receiveShadow=!0,$.renderOrder=2,c.add($)}}const cs=[];for(const G of ce.waterways||[])try{const $=hr(G?.points);if(!$)continue;const te=Number(G?.width),xe=mn(Number.isFinite(te)&&te>0?te:8,1.5,48),oe=Cs($,xe/2,.008,.12,.12);if(oe){const X=kl(oe),re=X.getAttribute("uv");if(re)for(let ue=0;ue<re.count;ue++)re.setXY(ue,re.getX(ue)*4,re.getY(ue)*4);cs.push(X)}}catch{}if(cs.length){const G=Ar(cs);if(G){const $=new dn(G,Ie);$.name="waterways",$.receiveShadow=!0,c.add($),a.push($)}}const vr=[],Qs=e?1e3:L1,eo=2.6,us=4,$t=new Map,Nn=(G,$)=>{if(tn(G,$))return!1;for(const[oe,X]of[[.7,0],[-.7,0],[0,.7],[0,-.7]])if(tn(G+oe,$+X))return!1;if(Dt(G,$,-1,.5,!0))return!1;const te=Math.floor(G/us),xe=Math.floor($/us);for(let oe=-1;oe<=1;oe++)for(let X=-1;X<=1;X++){const re=$t.get(`${te+oe}:${xe+X}`);if(re){for(let ue=0;ue<re.length;ue++)if(Math.hypot(re[ue][0]-G,re[ue][1]-$)<eo)return!1}}return!0};for(const G of ce.trees||[]){if(vr.length>=Qs)break;const $=Number(G?.x),te=Number(G?.y);if(!Number.isFinite($)||!Number.isFinite(te)||!Nn($,te))continue;vr.push([$,te]);const xe=`${Math.floor($/us)}:${Math.floor(te/us)}`;let oe=$t.get(xe);oe||(oe=[],$t.set(xe,oe)),oe.push([$,te])}if(vr.length){const G=vr.length,$=new qa(.13,.22,1,6,1,!1);$.translate(0,.5,0);const te=new Va(1,0),xe=new Vu($,ee(),G),oe=new Vu(te,J(),G);xe.name="tree-trunks",oe.name="tree-leaves",xe.castShadow=!0,xe.receiveShadow=!0,oe.castShadow=!0,oe.receiveShadow=!0;const X=new At,re=new Y,ue=new Ys,he=new Y,Le=new Y(0,1,0),ze=new it,Ee=[7311963,8234341,9088115,6390865,10139261];for(let Se=0;Se<G;Se++){const[de,Ne]=vr[Se],tt=4.2+Zt(`tree:h:${Se}`)*4.2,Ct=tt*.42,lt=.85+Zt(`tree:t:${Se}`)*.4,vt=Zt(`tree:y:${Se}`)*Math.PI*2;ue.setFromAxisAngle(Le,vt),re.set(de,0,-Ne),he.set(lt,Ct,lt),X.compose(re,ue,he),xe.setMatrixAt(Se,X);const Pt=tt*(.27+Zt(`tree:r:${Se}`)*.06),Lt=Pt*1.12,an=Math.max(Ct*.92,tt-Lt);re.set(de,an,-Ne),he.set(Pt,Lt,Pt*(.88+Zt(`tree:w:${Se}`)*.24)),X.compose(re,ue,he),oe.setMatrixAt(Se,X),ze.setHex(Ee[Se%Ee.length]),oe.setColorAt(Se,ze)}xe.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),c.add(xe,oe)}Ke.setSSRSelects(a),Ke.reset(),_t=NaN,W=NaN,kr(),Be=!0}const bi=new Y;function kr(){r.getWorldDirection(bi);let _e=55;bi.y<-.04&&(_e=mn(r.position.y/-bi.y,0,280));const Ze=r.position.x+bi.x*_e,gt=r.position.z+bi.z*_e,et=Math.round(Ze/8)*8,at=Math.round(gt/8)*8;(et!==_t||at!==W)&&(_t=et,W=at,Be=!0),We.position.set(et,0,at),pe.position.set(et+rt.x,rt.y,at+rt.z),We.updateMatrixWorld()}function pi(ce,_e){if(!fe){if(Ie){const Ze=Ie.normalMap;Ze&&(Ze.offset.x=_e/1e3*.018,Ze.offset.y=_e/1e3*.011)}De.position.copy(r.position),kr()}}function dr(ce=.016,_e=0){if(fe)return;const Ze=performance.now();if(ut>0){const gt=Ze-ut;gt<500&&(we+=gt,Ge++)}if(ut=Ze,Ge>=120){const gt=we/Ge;we=0,Ge=0,gt>34&&je>st&&(je=Math.max(st,je*.86),Pe(E,K))}Be&&(t.shadowMap.needsUpdate=!0,Be=!1),De.position.copy(r.position),Ke.render(ce,_e)}function pr(){if(!fe){fe=!0;try{en.abort?.()}catch{}Ye(),mt.dispose();for(const ce of o.values())ce.dispose();o.clear(),s.dispose(),Ke.dispose(),ke.dispose(),qe.dispose(),n.environment=null,n.remove(se,ge,pe,We,U,De),pe.dispose?.(),U.dispose?.(),j&&j.dispose(),u=null,Me&&Me.dispose(),Et(),t.dispose()}}function mr(){Ke.reset()}return{renderer:t,scene:n,camera:r,resize:Pe,resetTemporal:mr,setWorld:Si,clearWorld:Ye,update:pi,render:dr,dispose:pr,ready:be,get isMobile(){return e},get renderSize(){return{width:ne,height:ye,cssWidth:E,cssHeight:K}},postfx:Ke}}const my=1.7,gy=4,vy=8,_y=.1,Gf=.45,Wf=.0025,Xf=1.45,$f=175,xy=25,yy=320,qf=.84,My=.15,Sy=1.45,Yf=0,Vl=2,jf=.005,by=.001,Ey=16,Ty=100,Gl=120,Wl=52,Kf={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run"},Zf={w:"forward",arrowup:"forward",s:"back",arrowdown:"back",a:"left",arrowleft:"left",d:"right",arrowright:"right",shift:"run"};function So(i,e,t){return i<e?e:i>t?t:i}function Jf(i){if(i.code&&Kf[i.code])return{id:i.code,action:Kf[i.code]};const e=typeof i.key=="string"?i.key.toLowerCase():"";return Zf[e]?{id:`key:${e}`,action:Zf[e]}:null}const wy=["input","textarea","select","button","a","summary","label",'[role="button"]','[role="link"]','[role="textbox"]','[role="searchbox"]','[role="combobox"]','[role="menuitem"]','[role="tab"]','[role="checkbox"]','[role="radio"]','[role="switch"]','[contenteditable]:not([contenteditable="false"])'].join(", "),Ay=new Set(["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY","LABEL"]),Ry=/^(?:button|link|textbox|searchbox|combobox|menuitem|tab|checkbox|radio|switch)$/i;function Cy(i){if(!i||typeof i!="object")return!1;if(i.isContentEditable===!0)return!0;const e=typeof i.tagName=="string"?i.tagName.toUpperCase():"";if(Ay.has(e))return!0;if(typeof i.closest=="function")try{if(i.closest(wy)||i.closest("#ui"))return!0}catch{}if(typeof i.getAttribute=="function")try{const t=i.getAttribute("role");if(typeof t=="string"&&Ry.test(t))return!0}catch{}return!1}function Py(){if(typeof document>"u")return!1;try{const i=document.getElementById("welcome-backdrop");if(i&&!i.hidden)return!0;const e=document.querySelector('[role="dialog"][aria-modal="true"]');if(e&&!e.hidden&&(typeof e.closest!="function"||!e.closest("[hidden]")))return!0}catch{}return!1}function Dy(i){const e=i&&i.target;return e&&typeof e=="object"&&(e.nodeType===1||typeof e.closest=="function")?e:typeof document<"u"&&document.activeElement?document.activeElement:e}function Ly(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c===0){const g=i-t,v=e-n;return g*g+v*v}let l=((i-t)*o+(e-n)*a)/c;l=So(l,0,1);const u=t+l*o,f=n+l*a,h=i-u,d=e-f;return h*h+d*d}function Iy(i,e,t){let n=1/0;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[s][0],a=t[s][1],c=t[r][0],l=t[r][1],u=Ly(i,e,o,a,c,l);u<n&&(n=u)}return n}function Ny(i){const e=Array.isArray(i)?i:[],t=[];for(const n of e){const r=n&&Array.isArray(n.outline)?n.outline:null;if(!r||r.length<3)continue;let s=1/0,o=-1/0,a=1/0,c=-1/0;for(const l of r){if(!l||l.length<2)continue;const u=Number(l[0]),f=Number(l[1]);!Number.isFinite(u)||!Number.isFinite(f)||(u<s&&(s=u),u>o&&(o=u),f<a&&(a=f),f>c&&(c=f))}!Number.isFinite(s)||!Number.isFinite(a)||t.push({outline:r,minE:s,maxE:o,minN:a,maxN:c})}return t}function Uy({camera:i,domElement:e}){let t="walk",n=!1;const r={x:0,z:0,yaw:0,pitch:0},s={target:{x:0,y:Vl,z:0},distance:$f,polar:qf,azimuth:Yf};let o=[],a=!1;const c=new Map;let l=null,u=0,f=0;const h={base:null,knob:null,pointerId:null,centerX:0,centerY:0,max:1,x:0,y:0};let d=!1;typeof window<"u"&&(d="ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches);function g(){return typeof window>"u"?d:d?!0:typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches}const v=[];function m(j,P,be,le){!j||typeof j.addEventListener!="function"||(j.addEventListener(P,be,le),v.push([j,P,be,le]))}function p(){for(const[j,P,be,le]of v)try{j.removeEventListener(P,be,le)}catch{}v.length=0}const y=e&&e.style?e.style.touchAction:null;e&&e.style&&(e.style.touchAction="none");function x(){i.position.set(r.x,my,r.z),i.rotation.order="YXZ",i.rotation.x=r.pitch,i.rotation.y=r.yaw,i.rotation.z=0}function _(){const j=Math.sin(s.polar),P=Math.cos(s.polar),be=Math.sin(s.azimuth),le=Math.cos(s.azimuth);i.position.set(s.target.x+s.distance*j*be,s.target.y+s.distance*P,s.target.z+s.distance*j*le),i.lookAt(s.target.x,s.target.y,s.target.z)}function A(j,P){const be=-P;for(const le of o)if(!(j<le.minE||j>le.maxE||be<le.minN||be>le.maxN)&&Nr(j,be,le.outline))return!0;return!1}function b(j,P,be=Gf){const le=-P;for(const Oe of o)if(!(j<Oe.minE-be||j>Oe.maxE+be||le<Oe.minN-be||le>Oe.maxN+be)&&(Nr(j,le,Oe.outline)||be>0&&Iy(j,le,Oe.outline)<be*be))return!0;return!1}function T(j,P){if(j===0&&P===0)return;const be=r.x,le=r.z,Oe=be+j,Ue=le+P;if(a||A(be,le)){r.x=Oe,r.z=Ue,a=A(r.x,r.z)||b(r.x,r.z,Gf);return}a=!1,b(Oe,Ue)?b(Oe,le)?b(be,Ue)||(r.z=Ue):r.x=Oe:(r.x=Oe,r.z=Ue)}function R(j){if(n)return;const P=So(Number.isFinite(j)?j:0,0,_y);if(t==="walk"){let be=0,le=0,Oe=!1;for(const Et of c.values())Et==="forward"?be+=1:Et==="back"?be-=1:Et==="right"?le+=1:Et==="left"?le-=1:Et==="run"&&(Oe=!0);be-=h.y,le+=h.x;const Ue=Math.hypot(be,le);if(Ue>1&&(be/=Ue,le/=Ue),Ue>1e-4){const Et=Oe?vy:gy,$e=Math.sin(r.yaw),ht=Math.cos(r.yaw),en=(-$e*be+ht*le)*Et*P,Ht=(-ht*be-$e*le)*Et*P;T(en,Ht)}x()}else _()}function S(j){return j!=="walk"&&j!=="orbit"||(t=j,t==="orbit"?(s.target.x=r.x,s.target.y=Vl,s.target.z=r.z,qe(),_()):x(),mt()),t}function M(){return t}function D(){return{x:r.x,z:r.z,yaw:r.yaw,pitch:r.pitch,east:r.x,north:-r.z,mode:t}}function L(j){return o=Ny(j),a=!1,o.length}function F(j={}){const P=Number.isFinite(j&&j.x)?j.x:0,be=Number.isFinite(j&&j.z)?j.z:0,le=Number.isFinite(j&&j.yaw)?j.yaw:0;r.x=P,r.z=be,r.yaw=le,r.pitch=0,a=!1,s.target.x=0,s.target.y=Vl,s.target.z=0,s.distance=$f,s.polar=qf,s.azimuth=Yf,qe(),t==="orbit"?_():x()}function z(j){if(!n&&!(j.pointerType==="mouse"&&j.button!==0)&&(j.pointerType==="touch"&&(d||(d=!0),De(),mt()),l===null)){l=j.pointerId,u=j.clientX,f=j.clientY;try{typeof e.setPointerCapture=="function"&&e.setPointerCapture(j.pointerId)}catch{}j.cancelable!==!1&&typeof j.preventDefault=="function"&&j.preventDefault()}}function O(j){if(n||j.pointerId!==l)return;const P=j.clientX-u,be=j.clientY-f;u=j.clientX,f=j.clientY,!(P===0&&be===0)&&(t==="walk"?(r.yaw-=P*Wf,r.pitch=So(r.pitch-be*Wf,-Xf,Xf),x()):(s.azimuth-=P*jf,s.polar=So(s.polar-be*jf,My,Sy),_()))}function k(j){if(l===null||j&&j.pointerId!==void 0&&j.pointerId!==l)return;const P=l;l=null;try{typeof e.hasPointerCapture=="function"&&e.hasPointerCapture(P)&&typeof e.releasePointerCapture=="function"&&e.releasePointerCapture(P)}catch{}}function ee(j){j.pointerId===l&&k(j)}function J(j){if(n||t!=="orbit")return;typeof j.preventDefault=="function"&&j.preventDefault();let P=Number(j.deltaY)||0;j.deltaMode===1?P*=Ey:j.deltaMode===2&&(P*=Ty),s.distance=So(s.distance*Math.exp(P*by),xy,yy),_()}function ge(j){typeof j.preventDefault=="function"&&j.preventDefault()}function pe(j){if(n||!j||j.isComposing||Cy(Dy(j))||Py()||j.ctrlKey||j.metaKey||j.altKey)return;const P=Jf(j);P&&(c.set(P.id,P.action),t==="walk"&&P.action!=="run"&&j.cancelable!==!1&&typeof j.preventDefault=="function"&&j.preventDefault())}function He(j){const P=Jf(j);P&&c.delete(P.id)}function We(){c.clear(),k(),qe()}function rt(){if(!h.base||typeof window>"u")return;const j=g()&&window.innerWidth>720;h.base.classList.toggle("walk-joystick--right",j)}function mt(){h.base&&(h.base.style.display=d&&t==="walk"&&!n?"block":"none",rt())}function bt(j){if(n||t!=="walk"||j.pointerType==="mouse"&&j.button!==0||h.pointerId!==null)return;const P=h.base.getBoundingClientRect(),be=P.width||Gl;h.centerX=P.left+P.width/2,h.centerY=P.top+P.height/2,h.max=Math.max(1,be/2-Wl/2),h.pointerId=j.pointerId;try{typeof h.base.setPointerCapture=="function"&&h.base.setPointerCapture(j.pointerId)}catch{}typeof j.stopPropagation=="function"&&j.stopPropagation(),typeof j.preventDefault=="function"&&j.preventDefault(),ke(j.clientX,j.clientY)}function se(j){n||j.pointerId!==h.pointerId||(typeof j.preventDefault=="function"&&j.preventDefault(),ke(j.clientX,j.clientY))}function fe(j){if(j.pointerId!==h.pointerId)return;const P=h.pointerId;h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)");try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(P)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(P)}catch{}}function ke(j,P){let be=j-h.centerX,le=P-h.centerY;const Oe=Math.hypot(be,le);Oe>h.max&&(be=be/Oe*h.max,le=le/Oe*h.max),h.x=be/h.max,h.y=le/h.max,h.knob&&(h.knob.style.transform=`translate(-50%, -50%) translate(${be}px, ${le}px)`)}function qe(){const j=h.pointerId;if(h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)"),j!==null&&h.base)try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(j)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(j)}catch{}}function De(){if(h.base||n||typeof document>"u"||!document.body)return;const j=document.createElement("div");j.className="walk-joystick",j.setAttribute("aria-hidden","true"),j.style.cssText=["position:fixed","left:24px","bottom:24px",`width:${Gl}px`,`height:${Gl}px`,"border-radius:50%","background:rgba(16,20,28,0.35)","border:1px solid rgba(255,255,255,0.35)","box-shadow:0 6px 18px rgba(0,0,0,0.25)","touch-action:none","user-select:none","-webkit-user-select:none","z-index:5","display:none","pointer-events:auto"].join(";");const P=document.createElement("div");P.style.cssText=["position:absolute","left:50%","top:50%","transform:translate(-50%, -50%)",`width:${Wl}px`,`height:${Wl}px`,"border-radius:50%","background:rgba(255,255,255,0.78)","box-shadow:0 2px 8px rgba(0,0,0,0.3)","pointer-events:none"].join(";"),j.appendChild(P),(document.getElementById("app")||document.body).appendChild(j),h.base=j,h.knob=P,m(j,"pointerdown",bt),m(j,"pointermove",se),m(j,"pointerup",fe),m(j,"pointercancel",fe),m(j,"lostpointercapture",fe),mt()}m(e,"pointerdown",z),m(e,"pointermove",O),m(e,"pointerup",ee),m(e,"pointercancel",ee),m(e,"lostpointercapture",ee),m(e,"wheel",J,{passive:!1}),m(e,"contextmenu",ge),typeof window<"u"&&(m(window,"keydown",pe),m(window,"keyup",He),m(window,"blur",We),m(window,"resize",rt)),d&&De(),x();function Me(){n||(k(),qe(),c.clear(),p(),h.base&&h.base.parentNode&&h.base.parentNode.removeChild(h.base),h.base=null,h.knob=null,e&&e.style&&y!==null&&(e.style.touchAction=y),n=!0)}return{update:R,setMode:S,getMode:M,getPose:D,setColliders:L,resetPose:F,dispose:Me}}const Fy=`
  <aside class="panel" id="panel" aria-label="장소 선택과 산책 설정">
    <div class="sheet-top">
      <div class="sheet-grip" aria-hidden="true"></div>
      <div class="sheet-top-row">
        <span class="sheet-mini">한국 거리 산책</span>
        <button class="sheet-toggle" id="sheet-toggle" type="button" aria-expanded="true" aria-controls="panel-body">
          <span id="sheet-toggle-label">접기</span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 10 4-4 4 4" /></svg>
        </button>
      </div>
    </div>
    <div class="panel-body" id="panel-body">
      <header class="brand">
        <div class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" focusable="false">
            <path d="M3.5 7.2 9 4.8l6 2.4 5.5-2.4v12L15 19.2l-6-2.4-5.5 2.4v-12Z" />
            <path d="M9 4.8v12M15 7.2v12" />
            <circle cx="12" cy="11" r="1.5" fill="#e07a2f" stroke="none" />
          </svg>
        </div>
        <div class="brand-text">
          <p class="eyebrow">Korea Street Walk</p>
          <h1>한국 거리 산책</h1>
          <p class="brand-sub">실제 지도를 3D로 걷는 거리 산책</p>
        </div>
        <button class="brand-help" id="help-btn" type="button" aria-label="사용 안내 보기">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="10" cy="10" r="7.4" />
            <path d="M7.8 7.7a2.3 2.3 0 1 1 3.7 1.8c-.8.6-1.5 1-1.5 2" />
            <circle cx="10" cy="14" r="0.7" fill="currentColor" stroke="none" />
          </svg>
        </button>
      </header>

      <form class="search" id="search-form" role="search" aria-label="장소 검색">
        <label class="sr-only" for="search-input">장소 또는 주소 검색</label>
        <div class="search-field">
          <svg class="search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false">
            <circle cx="8.7" cy="8.7" r="5.1" />
            <path d="m12.6 12.6 4 4" />
          </svg>
          <input
            id="search-input"
            name="q"
            type="search"
            placeholder="장소·주소 검색 (예: 광화문)"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            enterkeyhint="search"
          />
          <button class="search-submit" id="search-submit" type="submit" aria-label="찾기">
            <span class="search-submit-label">찾기</span>
            <span class="btn-spinner" aria-hidden="true"></span>
          </button>
        </div>
      </form>

      <p class="status-line" id="status-line" role="status" aria-live="polite"></p>
      <div class="search-results" id="search-results" role="region" aria-label="검색 결과" aria-busy="false" hidden></div>

      <div class="panel-actions">
        <button class="loc-btn" id="loc-btn" type="button" aria-busy="false">
          <svg class="loc-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="10" cy="10" r="4.2" />
            <path d="M10 2.5v3M10 14.5v3M2.5 10h3M14.5 10h3" />
            <circle cx="10" cy="10" r="1.3" fill="currentColor" stroke="none" />
          </svg>
          <span class="loc-spinner" aria-hidden="true"></span>
          <span class="loc-label" id="loc-label">내 위치로</span>
        </button>
        <div class="mode-toggle" role="group" aria-label="시점 모드">
          <button class="mode-btn" type="button" data-mode="walk" aria-pressed="true">산책</button>
          <button class="mode-btn" type="button" data-mode="orbit" aria-pressed="false">조감</button>
        </div>
      </div>

      <section class="quick" aria-labelledby="quick-title">
        <div class="section-head">
          <h2 class="section-title" id="quick-title">둘러볼 거리</h2>
          <span class="section-rule" aria-hidden="true"></span>
          <span class="section-count" id="quick-count">0곳</span>
        </div>
        <ul class="landmark-list" id="landmark-list" aria-label="추천 장소"></ul>
      </section>

      <section class="info-card" id="info-card" aria-label="현재 지도 정보" hidden>
        <div class="info-head">
          <span class="info-eyebrow">Now Walking</span>
        </div>
        <p class="info-name" id="info-name">—</p>
        <div class="info-stats">
          <div class="stat">
            <span class="stat-num" id="info-buildings">0</span>
            <span class="stat-label">건물</span>
          </div>
          <div class="stat">
            <span class="stat-num" id="info-roads">0</span>
            <span class="stat-label">도로</span>
          </div>
        </div>
        <span class="info-source" id="info-source">OpenStreetMap</span>
      </section>

      <div class="error-box" id="error-box" role="alert" hidden>
        <p class="error-title">장소를 불러오지 못했어요</p>
        <p class="error-msg" id="error-msg"></p>
        <button class="error-retry" id="error-retry" type="button">다시 시도</button>
      </div>

      <p class="panel-foot">실제 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> 데이터를 브라우저에서 3D로 그립니다.</p>
    </div>
  </aside>

  <div class="place-chip" role="group" aria-label="지금 걷는 곳">
    <span class="place-chip-pin" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" focusable="false">
        <path d="M10 2.6 15.2 10 10 17.4 4.8 10 10 2.6Z" />
        <circle cx="10" cy="10" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    </span>
    <span class="place-chip-text">
      <span class="place-chip-label">지금 걷는 곳</span>
      <span class="place-chip-name" id="place-chip-name" aria-live="polite">장소를 고르세요</span>
    </span>
  </div>

  <aside class="minimap" id="minimap" aria-label="주변 지도와 길찾기">
    <div class="minimap-head">
      <span class="minimap-title" id="minimap-title">주변 지도</span>
      <button class="minimap-toggle" id="minimap-toggle" type="button" aria-expanded="true" aria-controls="minimap-body" aria-label="미니맵 접기">
        <span id="minimap-toggle-label">접기</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4 10 4-4 4 4" /></svg>
      </button>
    </div>
    <div class="minimap-body" id="minimap-body">
      <div class="minimap-canvas-wrap">
        <canvas class="minimap-canvas" id="minimap-canvas" width="172" height="172" role="img" aria-label="현재 위치와 주변 도로·건물 미니맵"></canvas>
        <span class="minimap-north" aria-hidden="true">
          <svg viewBox="0 0 10 14" fill="currentColor" focusable="false"><path d="M5 1 9 12 5 9.8 1 12 5 1Z" /></svg>
          <span>N</span>
        </span>
      </div>
      <div class="minimap-info" aria-label="현재 길과 주변 안내">
        <p class="minimap-place" id="minimap-place">장소를 고르세요</p>
        <p class="minimap-line">
          <span class="minimap-key">길</span>
          <span class="minimap-value" id="minimap-road">도로 정보 없음</span>
        </p>
        <p class="minimap-line">
          <span class="minimap-key">근처</span>
          <span class="minimap-value" id="minimap-near">주변 정보 없음</span>
        </p>
      </div>
    </div>
  </aside>

  <div class="hint-bar" id="hint-bar" data-mode="walk" role="note" aria-label="조작 안내">
    <span class="hint-item" data-hint="walk"><kbd>WASD</kbd><span>이동</span></span>
    <span class="hint-item"><kbd>드래그</kbd><span id="hint-drag-label">둘러보기</span></span>
    <span class="hint-item" data-hint="run"><kbd>Shift</kbd><span>빠르게</span></span>
    <span class="hint-item" data-hint="zoom"><kbd>휠</kbd><span>확대·축소</span></span>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite" aria-atomic="true"></div>

  <div class="welcome-backdrop" id="welcome-backdrop" hidden>
    <section class="welcome-sheet" id="welcome-sheet" role="dialog" aria-modal="true" aria-labelledby="welcome-title" aria-describedby="welcome-lead">
      <button class="welcome-close" id="welcome-close" type="button" aria-label="사용 안내 닫기">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="m4 4 8 8M12 4l-8 8" /></svg>
      </button>
      <svg class="welcome-motif" viewBox="0 0 260 200" fill="none" aria-hidden="true" focusable="false">
        <g stroke="#12212f" stroke-opacity=".14" stroke-width="1">
          <path d="M10 40h240M10 86h240M10 132h240M52 0v200M112 0v200M176 0v200M222 0v200" />
        </g>
        <path d="M22 168 66 120l46 22 42-58 52 18" stroke="#1f4e8c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 7" />
        <circle cx="228" cy="102" r="5" fill="#d9732c" />
        <circle cx="22" cy="168" r="3.5" fill="#1f4e8c" />
      </svg>
      <div class="welcome-copy">
        <p class="eyebrow">Korea Street Walk · 사용 안내</p>
        <h2 id="welcome-title">지도를 접고, 거리로 들어가요</h2>
        <p class="welcome-lead" id="welcome-lead">실제 OpenStreetMap 건물과 도로를 3D로 세워, 한국의 거리를 직접 걷는 산책 앱이에요. 장소를 고르면 그 자리에서 바로 걸어볼 수 있어요.</p>
        <ol class="welcome-steps">
          <li class="welcome-step">
            <span class="welcome-step-num">01</span>
            <div>
              <p class="welcome-step-title">장소 고르기</p>
              <p class="welcome-step-desc">광화문, 명동, 해운대처럼 미리 준비한 거리를 고르거나, 검색창에서 전국의 장소를 찾아보세요.</p>
            </div>
          </li>
          <li class="welcome-step">
            <span class="welcome-step-num">02</span>
            <div>
              <p class="welcome-step-title">직접 걷기</p>
              <p class="welcome-step-desc">WASD나 방향키로 걷고 드래그로 둘러봐요. Shift를 누르면 빠르게 걷고, 건물은 알아서 피해요.</p>
            </div>
          </li>
          <li class="welcome-step">
            <span class="welcome-step-num">03</span>
            <div>
              <p class="welcome-step-title">조감으로 보기</p>
              <p class="welcome-step-desc">산책과 조감을 오가며 동네 전체를 내려다보고, 휠로 시야를 넓혀보세요.</p>
            </div>
          </li>
        </ol>
        <p class="welcome-note">지도 데이터는 OpenStreetMap 기여자들이 만든 것을 사용해요. 실시간으로 불러오는 장소는 잠시 시간이 걸릴 수 있어요.</p>
        <div class="welcome-actions">
          <button class="primary-btn" id="welcome-start" type="button">산책 시작하기</button>
        </div>
      </div>
    </section>
  </div>

  <div class="loading-overlay" id="loading-overlay" role="status" aria-live="polite" aria-atomic="true" aria-hidden="false" tabindex="-1">
    <div class="loading-card">
      <div class="loader" aria-hidden="true"></div>
      <p class="loading-eyebrow">Korea Street Walk</p>
      <p class="loading-title">한국 거리 산책</p>
      <p class="loading-msg" id="loading-msg">거리를 준비하는 중…</p>
      <div class="loading-bar" aria-hidden="true"><span></span></div>
    </div>
  </div>
`,Oy=`
  <svg class="landmark-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
`,By=new Set(["ok","warn","error"]),ky="검색에 실패했어요. 잠시 뒤 다시 시도해 주세요.",Qf="지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.",zy="알 수 없는 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.",sd=/[(){}[\]]|https?:\/\/|\b(?:HTTP|Overpass|JSON|TypeError|NetworkError|AbortError|Failed to fetch|Load failed|timeout)\b/i;function Rr(i,e){const t=document.createElement("span");return t.className=i,e!=null&&(t.textContent=String(e)),t}function od(i){return new DOMParser().parseFromString(`<body>${i}</body>`,"text/html").body}function Hy(i){return document.importNode(od(i).firstElementChild,!0)}function Vy(i){const e=od(i),t=document.createDocumentFragment();for(;e.firstChild;){const n=e.firstChild;t.appendChild(document.importNode(n,!0)),e.removeChild(n)}return t}function Gy(i){const e=i&&typeof i.message=="string"?i.message.trim():"";return!/[가-힣]/.test(e)||sd.test(e)?"":e}function Wy(i){const e=i==null?"":String(i).trim();return e?!/[가-힣]/.test(e)||sd.test(e)?Qf:e:zy}function yi(i){if(!i||typeof i.focus!="function")return!1;try{i.focus({preventScroll:!0})}catch{try{i.focus()}catch{return!1}}return document.activeElement===i}function Xy(i){switch(i&&i.code){case 1:return"위치 권한이 거부됐어요. 브라우저 설정에서 이 사이트의 위치 권한을 허용해 주세요.";case 2:return"현재 위치를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.";case 3:return"위치를 찾는 데 시간이 오래 걸려요. 다시 시도해 주세요.";default:return"현재 위치를 가져오지 못했어요."}}function $y(){const i=document.createElement("div");return i.id="ui",document.body.appendChild(i),i}const qy=140,ad="ksw.minimap.collapsed",eh=160,th=180,nh=120,ih=Math.PI/6,Yy={motorway:"고속도로",trunk:"간선 도로",primary:"주요 도로",secondary:"대로",tertiary:"도로",residential:"주거 도로",living_street:"생활 도로",service:"진입로",pedestrian:"보행자 도로",footway:"보행로",path:"산책로",steps:"계단",cycleway:"자전거 도로",unclassified:"도로",track:"비포장길"},jy={cafe:"카페",coffee:"카페",restaurant:"음식점",fast_food:"음식점",bar:"술집",pub:"술집",bakery:"빵집",convenience:"편의점",supermarket:"마트",shop:"가게",hotel:"호텔",motel:"모텔",guest_house:"숙소",attraction:"명소",museum:"박물관",gallery:"미술관",theatre:"극장",cinema:"영화관",viewpoint:"전망대",park:"공원",garden:"정원",place_of_worship:"종교 시설",temple:"사찰",church:"교회",cathedral:"성당",school:"학교",university:"대학교",college:"대학",hospital:"병원",clinic:"의원",pharmacy:"약국",bank:"은행",post_office:"우체국",police:"경찰서",library:"도서관",bus_station:"버스 정류장",subway_entrance:"지하철역",train_station:"기차역",station:"역",town:"동네",neighbourhood:"동네",suburb:"지역",city:"도시",district:"구역",memorial:"기념비",monument:"기념물",playground:"놀이터"},rh={apartments:"아파트",house:"주택",commercial:"상업 건물",retail:"상가",office:"오피스",hotel:"호텔",school:"학교",hospital:"병원",church:"교회",industrial:"산업 시설",roof:"부속 건물",unknown:"건물"};function Ii(i){if(i==null||i==="")return NaN;const e=Number(i);return Number.isFinite(e)?e:NaN}function Ua(i,e,t){return i<e?e:i>t?t:i}function Hc(i){const e=[];if(!Array.isArray(i))return e;for(const t of i){if(!t||t.length<2)continue;const n=Ii(t[0]),r=Ii(t[1]);!Number.isFinite(n)||!Number.isFinite(r)||e.push([n,r])}return e}function sh(i,e=12){const t=Hc(i);if(t.length>1){const s=t[0],o=t[t.length-1];Math.abs(s[0]-o[0])<1e-6&&Math.abs(s[1]-o[1])<1e-6&&t.pop()}if(t.length<3)return null;if(t.length<=e)return t;const n=Math.ceil(t.length/e),r=[];for(let s=0;s<t.length;s+=n)r.push(t[s]);return r.length>=3?r:t.slice(0,3)}function Aa(i){let e=1/0,t=-1/0,n=1/0,r=-1/0;for(const[s,o]of i)s<e&&(e=s),s>t&&(t=s),o<n&&(n=o),o>r&&(r=o);return{minE:e,maxE:t,minN:n,maxN:r}}function Ky(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=i[n][0]*i[t][1]-i[t][0]*i[n][1];return Math.abs(e)*.5}function Zy(i){if(!i||typeof i!="object")return null;const e=[];(Array.isArray(i.roads)?i.roads:[]).forEach((l,u)=>{if(!l)return;const f=Hc(l.points);if(f.length<2)return;const h=Aa(f);e.push({key:u,name:String(l.name??"").trim(),type:String(l.type??"").trim().toLowerCase(),width:Ii(l.width)||6,points:f,...h})}),e.sort((l,u)=>l.width-u.width);const n=[];(Array.isArray(i.buildings)?i.buildings:[]).forEach(l=>{if(!l||!Array.isArray(l.outline))return;const u=sh(l.outline,12);if(!u||Ky(u)<4)return;let f=0,h=0;for(const[d,g]of u)f+=d,h+=g;f/=u.length,h/=u.length,!(!Number.isFinite(f)||!Number.isFinite(h))&&n.push({ring:u,cx:f,cy:h,kind:String(l.kind??"").trim().toLowerCase(),...Aa(u)})});const s=[];(Array.isArray(i.labels)?i.labels:[]).forEach(l=>{if(!l)return;const u=String(l.name??"").trim(),f=Ii(l.x),h=Ii(l.y);!u||!Number.isFinite(f)||!Number.isFinite(h)||s.push({name:u,kind:String(l.kind??"").trim().toLowerCase(),x:f,y:h})});const a=(l,u)=>{const f=[];if(!Array.isArray(l))return f;for(const h of l){if(!h||!Array.isArray(h.outline))continue;const d=sh(h.outline,u);d&&f.push({ring:d,...Aa(d)})}return f},c=[];if(Array.isArray(i.waterways))for(const l of i.waterways){if(!l)continue;const u=Hc(l.points);u.length<2||c.push({points:u,width:Ii(l.width)||4,...Aa(u)})}return{roads:e,buildings:n,labels:s,parks:a(i.parks,16),water:a(i.water,16),waterways:c}}function Jy(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c===0){const h=i-t,d=e-n;return h*h+d*d}const l=Ua(((i-t)*o+(e-n)*a)/c,0,1),u=i-(t+l*o),f=e-(n+l*a);return u*u+f*f}function oh(i,e,t){const n=i<t.minE?t.minE-i:i>t.maxE?i-t.maxE:0,r=e<t.minN?t.minN-e:e>t.maxN?e-t.maxN:0;return n*n+r*r}function ah(i){return Number.isFinite(i)?i<1e3?`${Math.max(1,Math.round(i))}m`:`${(i/1e3).toFixed(1)}km`:""}function Qy(i,e,t){if(!i)return{road:null,roadNamed:null,label:null,building:null};let n=null,r=null;const s=eh*eh;for(const u of i.roads){if(oh(e,t,u)>s)continue;let h=1/0;const d=u.points;for(let g=1;g<d.length;g++){const v=Jy(e,t,d[g-1][0],d[g-1][1],d[g][0],d[g][1]);v<h&&(h=v)}h>s||((!n||h<n.distSq)&&(n={road:u,distSq:h}),u.name&&(!r||h<r.distSq)&&(r={road:u,distSq:h}))}let o=null;const a=th*th;for(const u of i.labels){const f=u.x-e,h=u.y-t,d=f*f+h*h;d>a||(!o||d<o.distSq)&&(o={name:u.name,kind:u.kind,x:u.x,y:u.y,distSq:d})}let c=null;const l=nh*nh;for(const u of i.buildings){const f=u.cx-e,h=u.cy-t,d=f*f+h*h,g=oh(e,t,u);if(g>l&&d>l)continue;const v=Math.min(d,g);(!c||v<c.distSq)&&(c={kind:u.kind,distSq:v})}return{road:n,roadNamed:r,label:o,building:c}}function eM(){try{if(typeof window<"u"&&window.localStorage)return window.localStorage.getItem(ad)==="1"}catch{}return!1}function tM(i){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ad,i?"1":"0")}catch{}}function nM(i={}){const{landmarks:e=[],onSelectLandmark:t,onSearch:n,onPickResult:r,onCoord:s,onModeChange:o,onRetry:a}=i||{},c=document.getElementById("ui")||$y();c.replaceChildren(Vy(Fy)),typeof window<"u"&&("ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)&&(c.dataset.touch="true");const u=c.querySelector("#panel"),f=c.querySelector("#panel-body"),h=c.querySelector("#sheet-toggle"),d=c.querySelector("#sheet-toggle-label"),g=c.querySelector("#help-btn"),v=c.querySelector("#search-form"),m=c.querySelector("#search-input"),p=c.querySelector("#search-submit"),y=c.querySelector("#status-line"),x=c.querySelector("#search-results"),_=c.querySelector("#loc-btn"),A=c.querySelector("#loc-label"),b=Array.from(c.querySelectorAll(".mode-btn")),T=c.querySelector("#quick-count"),R=c.querySelector("#landmark-list"),S=c.querySelector("#info-card"),M=c.querySelector("#info-name"),D=c.querySelector("#info-buildings"),L=c.querySelector("#info-roads"),F=c.querySelector("#info-source"),z=c.querySelector("#error-box"),O=c.querySelector("#error-msg"),k=c.querySelector("#error-retry"),ee=c.querySelector("#place-chip-name"),J=c.querySelector(".place-chip"),ge=c.querySelector("#hint-bar"),pe=c.querySelector("#hint-drag-label"),He=c.querySelector("#toast"),We=c.querySelector("#minimap"),rt=c.querySelector("#minimap-body"),mt=c.querySelector("#minimap-toggle"),bt=c.querySelector("#minimap-toggle-label"),se=c.querySelector("#minimap-canvas"),fe=c.querySelector("#minimap-place"),ke=c.querySelector("#minimap-road"),qe=c.querySelector("#minimap-near"),De=se?se.getContext("2d"):null,Me=c.querySelector("#welcome-backdrop"),j=c.querySelector("#welcome-sheet"),P=c.querySelector("#welcome-close"),be=c.querySelector("#welcome-start"),le=c.querySelector("#loading-overlay"),Oe=c.querySelector("#loading-msg"),Ue=new Map;let Et="walk",$e=0,ht=!1,en=!1,Ht=!1,U=null,E=null,K=0,ne=null,ye="",ie=!1,nt=0;const Ae={east:0,north:0,yaw:0},je={place:null,road:null,near:null,aria:null};function st(){const N=document.activeElement;return!N||N===document.body||N===document.documentElement?null:N.classList&&N.classList.contains("landmark-card")&&N.dataset.id!=null?{kind:"landmark",id:N.dataset.id}:x.contains(N)?{kind:"fallback"}:N===m||v.contains(N)?{kind:"search"}:{kind:"element",el:N}}function we(N){E=st()||N||null}function Ge(){E||(E=st())}function ut(N){if(!N||N===document.body||N===document.documentElement||!document.contains(N)||N.hidden||typeof N.closest=="function"&&N.closest("[inert]"))return!1;let I;try{I=N.getClientRects()}catch{return!1}return!!(I&&I.length>0)}function Ke(){const N=E;if(E=null,N){if(N.kind==="landmark"){const Q=Ue.get(String(N.id));if(ut(Q)&&yi(Q))return}else if(N.kind==="search"){if(ut(m)&&yi(m))return}else if(N.kind==="element"&&ut(N.el)&&yi(N.el))return}else if(!le.contains(document.activeElement))return;const I=document.getElementById("scene");I&&(I.hasAttribute("tabindex")||I.setAttribute("tabindex","-1"),yi(I))||(y.hasAttribute("tabindex")||y.setAttribute("tabindex","-1"),yi(y))}function Be(N){const I=N==null?"":String(N);Ue.forEach((Q,ae)=>{const q=I!==""&&ae===I;Q.classList.toggle("is-active",q),q?Q.setAttribute("aria-current","true"):Q.removeAttribute("aria-current")})}function _t(){Qe()&&!Ht&&Dt(!0)}function W(){Qe()&&Ht&&Dt(!1)}function Pe(N){we({kind:"landmark",id:String(N)}),Be(N),Te(),_t(),typeof t=="function"&&t(N)}function Ie(N){R.replaceChildren(),Ue.clear();const I=Array.isArray(N)?N:[];T.textContent=`${I.length}곳`,I.forEach((Q,ae)=>{if(!Q||Q.id==null)return;const q=String(Q.id),ve=document.createElement("li"),Ce=document.createElement("button");Ce.type="button",Ce.className="landmark-card",Ce.dataset.id=q;const Je=Rr("landmark-index",String(ae+1).padStart(2,"0"));Je.setAttribute("aria-hidden","true");const xt=document.createElement("span");xt.className="landmark-main";const dt=document.createElement("span");dt.className="landmark-top",dt.appendChild(Rr("landmark-name",Q.name||"이름 없는 장소")),Q.region&&dt.appendChild(Rr("landmark-region",Q.region)),xt.appendChild(dt),Q.blurb&&xt.appendChild(Rr("landmark-blurb",Q.blurb)),Ce.append(Je,xt,Hy(Oy)),Ce.addEventListener("click",()=>Pe(q)),Ue.set(q,Ce),ve.appendChild(Ce),R.appendChild(ve)})}function Ye(N){ht=!!N,p.disabled=!1,p.setAttribute("aria-disabled",ht?"true":"false"),p.classList.toggle("is-busy",ht),p.setAttribute("aria-busy",ht?"true":"false"),p.setAttribute("aria-label","찾기"),m.setAttribute("aria-busy",ht?"true":"false")}function Re(){x.hidden=!1,x.setAttribute("aria-busy","true");const N=document.createElement("div");N.className="result-pending";const I=Rr("mini-spinner");I.setAttribute("aria-hidden","true"),N.append(I,document.createTextNode("장소를 찾는 중…")),x.replaceChildren(N)}function me(N,I){const Q=Array.isArray(N)?N:[];x.setAttribute("aria-busy","false"),x.replaceChildren(),x.hidden=!1;const ae=typeof I=="function"?I:typeof r=="function"?r:null;if(!Q.length){x.appendChild(Rr("result-empty","검색 결과가 없어요. 다른 이름으로 검색해 보세요."));return}Q.forEach(q=>{if(!q)return;const ve=document.createElement("button");ve.type="button",ve.className="result-item";const Ce=q.name||q.displayName||"이름 없는 장소";ve.appendChild(Rr("result-name",Ce)),q.displayName&&String(q.displayName)!==String(Ce)&&ve.appendChild(Rr("result-detail",q.displayName)),ve.addEventListener("click",()=>{we({kind:"fallback"}),Te(),ae&&ae(q)}),x.appendChild(ve)})}function Te(){$e+=1,Ye(!1),x.hidden=!0,x.setAttribute("aria-busy","false"),x.replaceChildren()}function St(N){N&&(E||we({kind:"fallback"}),N.name&&(m.value=String(N.name)),m.blur(),_t(),typeof r=="function"&&r(N))}v.addEventListener("submit",async N=>{if(N.preventDefault(),ht)return;const I=m.value.trim();if(!I){pi("검색어를 입력해 주세요."),m.focus();return}const Q=++$e;Ye(!0),Re();try{const ae=typeof n=="function"?await n(I):[];if(Q!==$e)return;Ye(!1),me(Array.isArray(ae)?ae:[],St)}catch(ae){if(Q!==$e)return;Te(),pi(Gy(ae)||ky)}});function Vt(N){if(N.key!=="Escape"||x.hidden)return;N.preventDefault();const I=x.contains(document.activeElement);Te(),I&&yi(m)}v.addEventListener("keydown",Vt),x.addEventListener("keydown",Vt),m.addEventListener("search",()=>{m.value.trim()===""&&!x.hidden&&Te()});function Ut(N){en=N,_.disabled=N,_.classList.toggle("is-busy",N),_.setAttribute("aria-busy",N?"true":"false"),A.textContent=N?"위치 찾는 중…":"내 위치로"}function kn(){if(!en){if(!navigator.geolocation||typeof navigator.geolocation.getCurrentPosition!="function"){pi("이 브라우저에서는 위치 기능을 사용할 수 없어요.");return}Ut(!0);try{navigator.geolocation.getCurrentPosition(N=>{Ut(!1);const I=N&&N.coords,Q=I?I.latitude:NaN,ae=I?I.longitude:NaN;if(!Number.isFinite(Q)||!Number.isFinite(ae)){pi("현재 위치를 가져오지 못했어요.");return}we({kind:"element",el:_}),_t(),typeof s=="function"&&s(Q,ae)},N=>{Ut(!1),pi(Xy(N))},{enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}catch{Ut(!1),pi("현재 위치를 가져오지 못했어요.")}}}_.addEventListener("click",kn);function In(N){Et=N==="orbit"?"orbit":"walk",b.forEach(I=>{const Q=I.dataset.mode===Et;I.setAttribute("aria-pressed",Q?"true":"false"),I.classList.toggle("is-active",Q)}),ge.dataset.mode=Et,pe.textContent=Et==="orbit"?"회전":"둘러보기"}b.forEach(N=>{N.addEventListener("click",()=>{const I=N.dataset.mode==="orbit"?"orbit":"walk";I!==Et&&(In(I),typeof o=="function"&&o(I))})});function rs(N,I){const Q=N==null?"":String(N);y.textContent=Q,y.dataset.kind=By.has(I)?I:""}function Si(N,I){!!N?(Ge(),typeof I=="string"&&I.trim()&&(Oe.textContent=I),z.hidden=!0,le.classList.remove("is-hidden"),le.setAttribute("aria-hidden","false"),Z(),yi(le)):(le.classList.add("is-hidden"),Z(),Ke(),le.setAttribute("aria-hidden","true"))}function bi(N){if(!N)return;S.hidden=!1,M.textContent=N.name?String(N.name):"선택한 장소";const I=Number(N.buildings),Q=Number(N.roads);D.textContent=Number.isFinite(I)?I.toLocaleString("ko-KR"):"0",L.textContent=Number.isFinite(Q)?Q.toLocaleString("ko-KR"):"0",F.textContent=N.source?String(N.source):"OpenStreetMap",_t()}function kr(N){le.classList.add("is-hidden"),le.setAttribute("aria-hidden","true"),Z(),E=null,O.textContent=Wy(N),z.hidden=!1,W(),f.scrollTop=f.scrollHeight,yi(k)}function pi(N){if(N==null||N==="")return;const I=String(N);He.textContent=I,He.classList.add("is-visible"),window.clearTimeout(K),K=window.setTimeout(()=>{He.classList.remove("is-visible")},Math.min(5200,2800+I.length*25))}function dr(N){const I=N==null?"":String(N).trim();ye=I,ee.textContent=I||"장소를 고르세요",_e()}k.addEventListener("click",()=>{we({kind:"fallback"}),z.hidden=!0,typeof a=="function"&&a()});function pr(N,I,Q,ae){if(!N)return;je[I]!==Q&&(N.textContent=Q,je[I]=Q);const q=Q;N.title!==q&&(N.title=q)}function mr(N){const I=ye||"장소를 고르세요";let Q="도로 정보 없음",ae="주변 정보 없음";if(ne){if(N.roadNamed?Q=N.roadNamed.road.name:N.road&&(Q=Yy[N.road.road.type]||"도로"),N.label){const q=jy[N.label.kind]||"",ve=ah(Math.sqrt(N.label.distSq));ae=`${N.label.name}${q?` · ${q}`:""}${ve?` · ${ve}`:""}`}else if(N.building){const q=rh[N.building.kind]||rh.unknown,ve=ah(Math.sqrt(N.building.distSq));ae=`${q}${ve?` · ${ve}`:""}`}}if(pr(fe,"place",I),pr(ke,"road",Q),pr(qe,"near",ae),se){const q=`미니맵: ${I}. 현재 길 ${Q}. 근처 ${ae}. 북쪽이 위쪽.`;je.aria!==q&&(se.setAttribute("aria-label",q),je.aria=q)}}function ce(N){const I=De,Q=se;if(!I||!Q)return;const ae=Q.getBoundingClientRect();let q=ae.width,ve=ae.height;q>0&&ve>0||(q=ve=Qe()?132:172);const Ce=Ua(typeof window<"u"&&Number.isFinite(window.devicePixelRatio)?window.devicePixelRatio:1,1,2),Je=Math.max(1,Math.round(q*Ce)),xt=Math.max(1,Math.round(ve*Ce));(Q.width!==Je||Q.height!==xt)&&(Q.width=Je,Q.height=xt),I.setTransform(Ce,0,0,Ce,0,0),I.clearRect(0,0,q,ve);const dt=Math.min(q,ve),yt=q/2,ot=ve/2,Ve=dt/(qy*2),pt=Ae.east,Mt=Ae.north,Rt=Ae.yaw,Gt=En=>yt+(En-pt)*Ve,Jt=En=>ot-(En-Mt)*Ve,xn=q/2/Ve,Bt=ve/2/Ve,on=pt-xn,tn=pt+xn,Kt=Mt-Bt,Qt=Mt+Bt,un=(En,si=6)=>!(En.maxE<on-si||En.minE>tn+si||En.maxN<Kt-si||En.minN>Qt+si);I.fillStyle="#f6f1e5",I.fillRect(0,0,q,ve),I.save(),I.strokeStyle="rgba(18, 33, 47, 0.07)",I.lineWidth=1;for(const En of[50,100])I.beginPath(),I.arc(yt,ot,En*Ve,0,Math.PI*2),I.stroke();if(I.restore(),ne){const En=Tt=>{I.moveTo(Gt(Tt[0][0]),Jt(Tt[0][1]));for(let Wt=1;Wt<Tt.length;Wt++)I.lineTo(Gt(Tt[Wt][0]),Jt(Tt[Wt][1]));I.closePath()};if(ne.parks.length){I.beginPath();let Tt=!1;for(const Wt of ne.parks)un(Wt)&&(En(Wt.ring),Tt=!0);Tt&&(I.fillStyle="rgba(92, 138, 92, 0.17)",I.fill())}if(ne.water.length){I.beginPath();let Tt=!1;for(const Wt of ne.water)un(Wt)&&(En(Wt.ring),Tt=!0);Tt&&(I.fillStyle="rgba(86, 141, 190, 0.25)",I.fill())}if(ne.waterways.length){I.strokeStyle="rgba(86, 141, 190, 0.42)",I.lineCap="round",I.lineJoin="round";for(const Tt of ne.waterways)if(un(Tt)){I.lineWidth=Math.max(1,Math.min(4,Tt.width*Ve)),I.beginPath(),I.moveTo(Gt(Tt.points[0][0]),Jt(Tt.points[0][1]));for(let Wt=1;Wt<Tt.points.length;Wt++)I.lineTo(Gt(Tt.points[Wt][0]),Jt(Tt.points[Wt][1]));I.stroke()}}if(ne.buildings.length){I.beginPath();let Tt=!1;for(const Wt of ne.buildings)un(Wt,2)&&(En(Wt.ring),Tt=!0);Tt&&(I.fillStyle="rgba(18, 33, 47, 0.15)",I.fill())}const si=new Set(["motorway","trunk","primary","secondary","tertiary"]);I.lineCap="round",I.lineJoin="round";const Xn=N&&(N.roadNamed?N.roadNamed.road:N.road?N.road.road:null);for(const Tt of ne.roads){if(!un(Tt,8))continue;const Wt=si.has(Tt.type),qi=Ua(Tt.width*Ve*1.05,1.15,4.6);I.beginPath(),I.moveTo(Gt(Tt.points[0][0]),Jt(Tt.points[0][1]));for(let gr=1;gr<Tt.points.length;gr++)I.lineTo(Gt(Tt.points[gr][0]),Jt(Tt.points[gr][1]));Tt.name||Wt?I.strokeStyle="rgba(31, 78, 140, 0.34)":I.strokeStyle="rgba(18, 33, 47, 0.17)",I.lineWidth=qi,I.stroke()}if(Xn&&un(Xn,8)){const Tt=Ua(Xn.width*Ve*1.05,1.15,4.6);I.beginPath(),I.moveTo(Gt(Xn.points[0][0]),Jt(Xn.points[0][1]));for(let Wt=1;Wt<Xn.points.length;Wt++)I.lineTo(Gt(Xn.points[Wt][0]),Jt(Xn.points[Wt][1]));I.strokeStyle="rgba(217, 115, 44, 0.86)",I.lineWidth=Tt+1.1,I.stroke()}I.fillStyle="rgba(31, 78, 140, 0.42)";for(const Tt of ne.labels){const Wt=Gt(Tt.x),qi=Jt(Tt.y);Wt<0||Wt>q||qi<0||qi>ve||(I.beginPath(),I.arc(Wt,qi,1.5,0,Math.PI*2),I.fill())}if(N&&N.label){const Tt=Gt(N.label.x),Wt=Jt(N.label.y);Tt>=7&&Tt<=q-7&&Wt>=7&&Wt<=ve-7&&(I.beginPath(),I.arc(Tt,Wt,4,0,Math.PI*2),I.fillStyle="#d9732c",I.fill(),I.strokeStyle="#fbf8f1",I.lineWidth=1.5,I.stroke())}}const An=-Math.sin(Rt),ft=-Math.cos(Rt),Ei=Math.atan2(ft,An),Wn=Math.max(6.5,dt*.058),ni=Math.max(20,dt*.17);I.save(),I.translate(yt,ot),I.rotate(Ei);const ii=I.createRadialGradient(0,0,2,0,0,ni);ii.addColorStop(0,"rgba(217, 115, 44, 0.34)"),ii.addColorStop(1,"rgba(217, 115, 44, 0.02)"),I.beginPath(),I.moveTo(0,0),I.arc(0,0,ni,-ih,ih),I.closePath(),I.fillStyle=ii,I.fill(),I.beginPath(),I.arc(0,0,Wn+3.5,0,Math.PI*2),I.fillStyle="rgba(251, 248, 241, 0.84)",I.fill(),I.beginPath(),I.moveTo(Wn*1.45,0),I.lineTo(-Wn*.85,Wn*.78),I.lineTo(-Wn*.35,0),I.lineTo(-Wn*.85,-Wn*.78),I.closePath(),I.fillStyle="#1f4e8c",I.fill(),I.strokeStyle="#fbf8f1",I.lineWidth=Math.max(1.4,Wn*.2),I.lineJoin="round",I.stroke(),I.restore();const Kn=100*Ve<=q*.42?100:50,zn=Kn*Ve,ri=8,Ti=ve-9;I.strokeStyle="rgba(18, 33, 47, 0.55)",I.lineWidth=1.2,I.beginPath(),I.moveTo(ri,Ti),I.lineTo(ri+zn,Ti),I.moveTo(ri,Ti-3),I.lineTo(ri,Ti+3),I.moveTo(ri+zn,Ti-3),I.lineTo(ri+zn,Ti+3),I.stroke(),I.fillStyle="rgba(18, 33, 47, 0.62)",I.font="600 8px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",I.textAlign="left",I.textBaseline="middle",I.fillText(`${Kn}m`,ri+zn+4,Ti),I.textAlign="start",I.textBaseline="alphabetic"}function _e(){const N=Qy(ne,Ae.east,Ae.north);mr(N),!(ie||rt.hidden)&&ce(N)}function Ze(N){ne=Zy(N),je.aria=null,_e()}function gt(N,I=!1){if(!N||typeof N!="object")return;let Q=Ii(N.east);Number.isFinite(Q)||(Q=Ii(N.x));let ae=Ii(N.north);if(!Number.isFinite(ae)){const Je=Ii(N.z);Number.isFinite(Je)&&(ae=-Je)}const q=Ii(N.yaw);if(!Number.isFinite(Q)||!Number.isFinite(ae))return;const ve=Number.isFinite(q)?q:Ae.yaw;!(Math.abs(Q-Ae.east)>.01||Math.abs(ae-Ae.north)>.01||Math.abs(ve-Ae.yaw)>.001)&&!I||(Ae.east=Q,Ae.north=ae,Ae.yaw=ve,_e())}function et(N,{persist:I=!0}={}){ie=!!N,We.classList.toggle("is-collapsed",ie),rt.hidden=ie,mt.setAttribute("aria-expanded",ie?"false":"true"),mt.setAttribute("aria-label",ie?"미니맵 펼치기":"미니맵 접기"),bt.textContent=ie?"펼치기":"접기",I&&tM(ie),ie||_e()}mt&&mt.addEventListener("click",()=>{et(!ie)});function at(){ie||rt.hidden||(nt&&window.clearTimeout(nt),nt=window.setTimeout(()=>{nt=0,_e()},120))}typeof window<"u"&&window.addEventListener("resize",at);function Qe(){return typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 720px)").matches}function Dt(N){Ht=!!N,u.classList.toggle("is-collapsed",Ht),c.classList.toggle("is-sheet-collapsed",Ht),h.setAttribute("aria-expanded",Ht?"false":"true"),d.textContent=Ht?"펼치기":"접기",Ht||_e()}h.addEventListener("click",()=>{Dt(!Ht)});const w=new Map;function V(N){const I=[document.getElementById("scene"),u,ge,J,We];for(const Q of I)if(Q){if("inert"in Q&&(Q.inert=N),N)w.has(Q)||w.set(Q,Q.getAttribute("aria-hidden")),Q.setAttribute("aria-hidden","true");else if(w.has(Q)){const ae=w.get(Q);w.delete(Q),ae===null?Q.removeAttribute("aria-hidden"):Q.setAttribute("aria-hidden",ae)}}}function Z(){const N=!le.classList.contains("is-hidden")&&le.getAttribute("aria-hidden")!=="true";V(N||!Me.hidden)}function H(){if(!Me.hidden){yi(be)||yi(P);return}U=document.activeElement&&document.activeElement!==document.body?document.activeElement:null,Me.hidden=!1,Z(),yi(be)||yi(P)}function B(){if(!Me.hidden){if(Me.hidden=!0,Z(),U&&document.contains(U)&&typeof U.focus=="function")U.focus({preventScroll:!0});else if(Me.contains(document.activeElement))try{document.activeElement.blur()}catch{}U=null}}return P.addEventListener("click",B),be.addEventListener("click",B),Me.addEventListener("click",N=>{N.target===Me&&B()}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("keydown",N=>{N.key!=="Escape"||Me.hidden||(N.preventDefault(),B())}),Me.addEventListener("keydown",N=>{if(Me.hidden)return;if(N.key==="Escape"){N.preventDefault(),B();return}if(N.key!=="Tab")return;const I=Array.from(j.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(ve=>ve.offsetParent!==null);if(!I.length)return;const Q=I[0],ae=I[I.length-1],q=document.activeElement;N.shiftKey&&(q===Q||!j.contains(q))?(N.preventDefault(),ae.focus()):!N.shiftKey&&q===ae&&(N.preventDefault(),Q.focus())}),g.addEventListener("click",H),Ie(e),In("walk"),et(eM(),{persist:!1}),_e(),Dt(Qe()),Be(null),H(),{setStatus:rs,setLoading:Si,setReady:bi,showSearchResults:me,clearSearchResults:Te,setMode:In,setActiveLandmark:Be,showError:kr,toast:pi,showWelcome:H,hideWelcome:B,setCurrentPlace:dr,setMinimapWorld:Ze,updatePose:gt}}const lh=document.getElementById("scene");let Qn,hi,sn,Vc=null,Fa=null,Xl=0,Fs=null,Gc=0,Ra=!0,$l=0,jr=0,ch=!1;function Wc(){Gc+=1,Fs&&(Fs.abort(),Fs=null)}function Ga(i){return i==null?NaN:typeof i=="string"&&i.trim()===""?NaN:Number(i)}async function iM(i,e){const t=i.trim();if(!t)return[];const n=new URL(ud);n.searchParams.set("format","jsonv2"),n.searchParams.set("q",t),n.searchParams.set("countrycodes","kr"),n.searchParams.set("limit","6"),n.searchParams.set("accept-language","ko");const r=await fetch(n,{headers:{Accept:"application/json"},signal:e});if(!r.ok)throw new Error("장소 검색 서버가 응답하지 않아요.");const s=await r.json();return Array.isArray(s)?s.map(o=>{if(!o||typeof o!="object")return null;const a=Ga(o.lat),c=Ga(o.lon);if(!Number.isFinite(a)||!Number.isFinite(c))return null;const l=String(o.display_name||"").split(",").map(f=>f.trim());return{name:o.name||l[0]||t,lat:a,lon:c,displayName:l.slice(0,4).join(", ")}}).filter(Boolean):[]}function rM(i){if(i.kind==="landmark"){const e=go.find(t=>t.id===i.id);return e?`${e.name}`:i.id}return i.name||"선택한 장소"}function sM(i){return i.live?"OpenStreetMap · 실시간":"OpenStreetMap · 미리 받은 데이터"}async function mo(i,{fromRetry:e=!1}={}){Vc=i,Wc(),Fa&&Fa.abort();const t=new AbortController;Fa=t;const n=++Xl,r=rM(i);sn.clearSearchResults(),sn.setCurrentPlace(r),i.kind==="landmark"?sn.setActiveLandmark(i.id):sn.setActiveLandmark(null),sn.setLoading(!0,i.kind==="landmark"?`${r} 거리를 준비하는 중…`:`${r} 주변 지도를 불러오는 중…`),sn.setStatus("지도 데이터를 요청했어요","");try{const s=await Vd({lat:i.lat,lon:i.lon,radius:i.radius||ql,signal:t.signal,file:i.kind==="landmark"?i.id:void 0});if(n!==Xl)return;Qn.setWorld(s),hi.setColliders(s.buildings||[]),hi.setMode("walk");const o=pd(s);hi.resetPose(o),Qn.resetTemporal?.(),sn.setMode("walk"),sn.setMinimapWorld?.(s),sn.updatePose?.(hi.getPose?.(),!0),sn.setReady({name:r,buildings:s.buildings?.length||0,roads:s.roads?.length||0,source:sM(s)}),sn.setLoading(!1);const a=s.buildings?.length?`건물 ${s.buildings.length}채를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.`:"지도 데이터를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.";sn.setStatus(a,"ok"),sn.toast(`${r} 도착! 걸어보거나 조감으로 넓게 볼 수 있어요.`)}catch(s){if(n!==Xl||s?.name==="AbortError")return;console.error("[loadPlace]",s),sn.setLoading(!1),sn.setStatus("장소를 불러오지 못했어요","error"),sn.showError("지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.")}}async function oM(){Qn=py({canvas:lh}),hi=Uy({camera:Qn.camera,domElement:lh}),hi.setMode("walk"),hi.resetPose({x:0,z:0,yaw:0});const i=()=>{Ra&&(Qn.resize(window.innerWidth,window.innerHeight),sn?.updatePose?.(hi?.getPose?.(),!0))},e=()=>{jr&&clearTimeout(jr),jr=setTimeout(()=>{jr=0,i()},120)};i(),window.addEventListener("resize",e),sn=nM({landmarks:go,onSelectLandmark:a=>{const c=go.find(l=>l.id===a);c&&mo({kind:"landmark",id:a,lat:c.lat,lon:c.lon,radius:c.radius,name:c.name})},onSearch:async a=>{if(!a.trim())return[];Wc();const c=Gc,l=new AbortController;Fs=l;let u=!1;const f=setTimeout(()=>{u=!0,l.abort()},9e3),h=()=>c!==Gc;sn.setStatus("검색 중…","");try{const d=await iM(a,l.signal);if(h())return[];if(u)throw new Error("timeout");return d.length?sn.setStatus(`후보 ${d.length}곳을 찾았어요`,""):(sn.setStatus("검색 결과가 없어요. 다른 이름을 넣어보세요.","warn"),sn.toast("검색 결과가 없어요.")),d}catch{if(h())return[];throw u?(sn.setStatus("검색 서버가 응답하지 않아요","error"),new Error("검색 서버가 응답하지 않아요. 잠시 뒤 다시 시도해 주세요.")):(sn.setStatus("검색 서버에 연결하지 못했어요","error"),new Error("검색 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요."))}finally{clearTimeout(f),Fs===l&&(Fs=null)}},onPickResult:a=>{const c=Ga(a&&a.lat),l=Ga(a&&a.lon);if(!Number.isFinite(c)||!Number.isFinite(l)){sn.toast("검색 결과 위치를 확인하지 못했어요. 다시 검색해 주세요.");return}mo({kind:"coord",lat:c,lon:l,name:a.name,radius:ql})},onCoord:(a,c)=>{mo({kind:"coord",lat:a,lon:c,name:"내 주변",radius:ql})},onModeChange:a=>{hi.setMode(a),Qn.resetTemporal?.(),sn.setMode(a)},onRetry:()=>{Vc&&mo(Vc,{fromRetry:!0})}}),sn.hideWelcome?.(),sn.updatePose?.(hi.getPose?.(),!0);const t=go.find(a=>a.id==="myeongdong")||go[0];try{await Promise.race([Qn.ready.catch(()=>{}),new Promise(a=>setTimeout(a,2500))])}catch{}if(!Ra)return;mo({kind:"landmark",id:t.id,lat:t.lat,lon:t.lon,radius:t.radius,name:t.name});let n=performance.now(),r=0;function s(a){if(!Ra)return;const c=Math.min(.05,Math.max(.001,(a-n)/1e3));n=a,hi.update(c),a-r>=90&&(r=a,sn?.updatePose?.(hi?.getPose?.())),Qn.update?.(c,a),typeof Qn.render=="function"?Qn.render(c,a):Qn.renderer.render(Qn.scene,Qn.camera),$l=requestAnimationFrame(s)}$l=requestAnimationFrame(s);const o=()=>{ch||(ch=!0,Ra=!1,jr&&(clearTimeout(jr),jr=0),cancelAnimationFrame($l),Wc(),Fa?.abort(),window.removeEventListener("resize",e),hi?.dispose?.(),Qn?.dispose?.())};window.addEventListener("beforeunload",o),window.addEventListener("pagehide",o)}oM();
