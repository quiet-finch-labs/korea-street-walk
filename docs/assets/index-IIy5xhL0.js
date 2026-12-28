(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const vs=[{id:"gwanghwamun",name:"광화문",region:"서울 종로",lat:37.5759,lon:126.9768,radius:300,blurb:"궁궐과 대로가 맞닿은 서울의 중심"},{id:"myeongdong",name:"명동",region:"서울 중구",lat:37.5636,lon:126.985,radius:300,blurb:"상점과 골목이 빽빽한 번화가"},{id:"gangnam",name:"강남역",region:"서울 강남",lat:37.4979,lon:127.0276,radius:320,blurb:"높은 빌딩과 넓은 교차로"},{id:"hongdae",name:"홍대입구",region:"서울 마포",lat:37.5572,lon:126.9245,radius:300,blurb:"젊은 가게와 공연장이 모인 거리"},{id:"haeundae",name:"해운대 해변",region:"부산 해운대",lat:35.1587,lon:129.1604,radius:350,blurb:"바다와 고층 아파트가 마주한 해변"},{id:"jeonju",name:"전주 한옥마을",region:"전북 전주",lat:35.8159,lon:127.153,radius:300,blurb:"낮은 기와지붕이 이어지는 골목"},{id:"gamcheon",name:"감천문화마을",region:"부산 사하",lat:35.0975,lon:129.0105,radius:280,blurb:"계단과 언덕을 따라 붙은 집들"}],Qf=["https://overpass-api.de/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],eh="https://nominatim.openstreetmap.org/search",qa=300,th=110540,nh=111320;function ih(i,e){const t=Math.cos(i*Math.PI/180),n=nh*t,r=th;return{lat0:i,lon0:e,toXY(s,o){return[(o-e)*n,(s-i)*r]},toLatLon(s,o){return[i+o/r,e+s/n]}}}function Dr(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[r][0],a=t[r][1],c=t[s][0],l=t[s][1];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function rh(i){const e=i?.buildings||[],t=[];for(const l of e){const u=l?.outline;if(!u||u.length<3)continue;let f=1/0,h=-1/0,d=1/0,g=-1/0,v=!0;for(const m of u){const p=m?.[0],y=m?.[1];if(!Number.isFinite(p)||!Number.isFinite(y)){v=!1;break}p<f&&(f=p),p>h&&(h=p),y<d&&(d=y),y>g&&(g=y)}v&&t.push({minE:f,maxE:h,minN:d,maxN:g,outline:u})}const n=(l,u)=>{for(const f of t)if(!(l<f.minE||l>f.maxE||u<f.minN||u>f.maxN)&&Dr(l,u,f.outline))return!0;return!1},r=(l,u,f=3.2)=>{if(n(l,u))return!1;for(let h=0;h<8;h++){const d=h*Math.PI/4;if(n(l+Math.cos(d)*f,u+Math.sin(d)*f))return!1}return!0},s=(l,u,f)=>{const h=-Math.sin(f),d=Math.cos(f);for(const g of[4,8,14,24])if(n(l+h*g,u+d*g))return!1;return!0},o=[];for(const l of e){const u=l?.outline;if(!u||!u.length)continue;let f=0,h=0;for(const[d,g]of u)f+=d,h+=g;f/=u.length,h/=u.length,Number.isFinite(f)&&Number.isFinite(h)&&o.push({cx:f,cy:h,height:Number(l.height)||8})}const a=new Set(["footway","steps","path","cycleway"]);let c=null;for(const l of i?.roads||[]){if(!l?.points||l.points.length<2||a.has(l.type))continue;const u=l.type||"",f=u==="motorway"||u==="trunk"?45:u==="primary"?12:0;for(let h=0;h<l.points.length;h++){const[d,g]=l.points[h];if(!Number.isFinite(d)||!Number.isFinite(g))continue;const v=Math.hypot(d,g);if(v>230||!r(d,g))continue;const m=l.points[Math.max(0,h-1)],p=l.points[Math.min(l.points.length-1,h+1)],y=p[0]-m[0],x=p[1]-m[1],_=Math.hypot(y,x);if(!(_>.5))continue;const R=Math.atan2(-y/_,x/_),T=s(d,g,R),w=s(d,g,R+Math.PI);if(!T&&!w)continue;const C=T?R:R+Math.PI;let b=0,S=0;const L=-Math.sin(C),U=Math.cos(C);for(const W of o){const $=W.cx-d,se=W.cy-g,K=Math.hypot($,se);if(K<7||K>85)continue;const fe=($*L+se*U)/Math.max(K,.001)>.2?1.15:1;b+=fe,S+=Math.min(W.height,34)*fe}const V=u==="residential"||u==="pedestrian"||u==="tertiary"?18:0,z=b*13+S*.4-v*.14-f+V;(!c||z>c.score)&&(c={score:z,e:d,n:g,yaw:C})}}return c?{x:c.e,z:-c.n,yaw:c.yaw}:{x:0,z:0,yaw:0}}const sh="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",oh=120,ah={apartments:"apartments",apartment:"apartments",residential:"house",house:"house",detached:"house",semidetached_house:"house",terrace:"house",bungalow:"house",hut:"house",cabin:"house",commercial:"commercial",retail:"retail",shop:"retail",kiosk:"retail",office:"office",hotel:"hotel",motel:"hotel",hostel:"hotel",guest_house:"hotel",school:"school",university:"school",college:"school",kindergarten:"school",hospital:"hospital",clinic:"hospital",church:"church",chapel:"church",cathedral:"church",mosque:"church",temple:"church",buddhist_temple:"church",place_of_worship:"church",religious:"church",industrial:"industrial",warehouse:"industrial",factory:"industrial",manufacture:"industrial",roof:"roof",garage:"industrial",garages:"industrial"},fc={apartments:28,house:6,commercial:12,retail:9,office:18,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4,unknown:9},lh={motorway:16,trunk:14,primary:12,secondary:10,tertiary:9,residential:7,living_street:5,service:5,pedestrian:5,footway:2.5,path:2,steps:2,cycleway:2.5},ch=6,uh=new Set(["park","garden","pitch"]),fh=new Set(["grass","forest","meadow","recreation_ground"]),hh=new Set(["riverbank","dock"]),dh=new Set(["river","stream","canal","drain"]),ph={river:12,canal:8,stream:4,drain:2},ja=["place","amenity","tourism","historic","shop"];function ra(i,e,t){return Math.min(t,Math.max(e,i))}function qn(i,e=2){const t=10**e;return Math.round(i*t)/t}function Ho(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^(\d+(?:\.\d+)?)/);if(!e)return null;const t=Number(e[1]);return Number.isFinite(t)?t:null}function ef(i){const e=String(i??"").trim().toLowerCase();return!e||e==="yes"||e==="default"?"unknown":ah[e]||"unknown"}function mh(i={},e="unknown"){const t=Ho(i.height);if(t!=null&&t>0)return qn(ra(t,3,180));const n=Ho(i["building:levels"]);if(n!=null&&n>0)return qn(ra(n*3.3,3,180));const r=ef(e),s=fc[r]??fc.unknown;return qn(ra(s,3,180))}function gh(i={},e=1/0){let t=Ho(i.min_height);if(t==null){const n=Ho(i["building:min_level"]);n!=null&&n>0&&(t=n*3.3)}return t==null||t<0?0:qn(Math.min(t,Number.isFinite(e)?e:t))}function hc(i){const e=[];for(const t of i)!t||!Number.isFinite(t[0])||!Number.isFinite(t[1])||e.push([t[0],t[1]]);return e}function vh(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function sa(i,e){const t=i.map(([o,a])=>e.toXY(o,a));if(t.length<3)return null;const n=t[0],r=t[t.length-1];Math.hypot(n[0]-r[0],n[1]-r[1])<1e-6&&t.pop();const s=[];for(const[o,a]of t){const c=qn(o),l=qn(a),u=s[s.length-1];u&&Math.abs(u[0]-c)<1e-6&&Math.abs(u[1]-l)<1e-6||s.push([c,l])}if(s.length>=2){const o=s[0],a=s[s.length-1];Math.abs(o[0]-a[0])<1e-6&&Math.abs(o[1]-a[1])<1e-6&&s.pop()}return s.length<3||vh(s)<1?null:s}function dc(i,e){const t=[];for(const[n,r]of i){const[s,o]=e.toXY(n,r),a=qn(s),c=qn(o),l=t[t.length-1];l&&Math.abs(l[0]-a)<1e-6&&Math.abs(l[1]-c)<1e-6||t.push([a,c])}return t.length>=2?t:null}function _h(i,e){if(Array.isArray(i.geometry)&&i.geometry.length)return hc(i.geometry.map(t=>[t&&t.lat,t&&t.lon]));if(Array.isArray(i.nodes)&&i.nodes.length){const t=[];for(const n of i.nodes){const r=e.get(n);r&&t.push([r.lat,r.lon])}return hc(t)}return[]}function pc(i){return i.type!=="node"}function mc(i){for(const e of ja){const t=i[e];if(t!=null&&String(t).trim())return String(t).trim().toLowerCase()}return null}function ns(i){return i.id!=null?i.id:null}function xh(i,e,t){const n=Array.isArray(i)?i:[],r=ih(e.lat,e.lon),s=new Map;for(const v of n)v&&v.type==="node"&&v.id!=null&&s.set(v.id,v);const o=[],a=[],c=[],l=[],u=[],f=[],h=[],d=new Set,g=(v,m,p,y)=>{if(h.length>=oh)return;const x=String(v??"").trim();if(!x)return;const _=x.toLowerCase();d.has(_)||(d.add(_),h.push({name:x,kind:m||"unknown",x:qn(p),y:qn(y)}))};for(const v of n){if(!v)continue;const m=v.tags||{};if(v.type==="node"){const _=Number(v.lat),R=Number(v.lon);if(!Number.isFinite(_)||!Number.isFinite(R))continue;const[T,w]=r.toXY(_,R);m.natural==="tree"&&f.push({x:qn(T),y:qn(w)});const C=mc(m);m.name&&C&&g(m.name,C,T,w);continue}if(v.type!=="way"&&v.type!=="relation")continue;const p=_h(v,s);if(!p.length)continue;if(m.building){const _=sa(p,r);if(_){const R=ef(m.building),T=mh(m,R);o.push({id:ns(v),outline:_,height:T,minHeight:gh(m,T),kind:R})}}if(m.highway){const _=String(m.highway).trim().toLowerCase();if(_!=="proposed"&&_!=="construction"){const R=dc(p,r);R&&a.push({id:ns(v),name:String(m.name??"").trim(),type:_,width:lh[_]??ch,points:R})}}if(m.waterway&&dh.has(m.waterway)){const _=dc(p,r);if(_){const R=String(m.waterway).trim().toLowerCase();c.push({id:ns(v),points:_,width:ph[R]??4})}}if((m.leisure&&uh.has(m.leisure)||m.landuse&&fh.has(m.landuse))&&pc(v)){const _=sa(p,r);_&&l.push({id:ns(v),outline:_})}if((m.natural==="water"||m.waterway&&hh.has(m.waterway)||m.leisure==="swimming_pool")&&pc(v)){const _=sa(p,r);_&&u.push({id:ns(v),outline:_})}if(m.name){const _=mc(m);if(_){let R=0,T=0,w=0;const C=p.slice();if(C.length>1){const b=C[0],S=C[C.length-1];Math.abs(b[0]-S[0])<1e-9&&Math.abs(b[1]-S[1])<1e-9&&C.pop()}for(const[b,S]of C){const[L,U]=r.toXY(b,S);R+=L,T+=U,w++}w&&g(m.name,_,R/w,T/w)}}}return{version:1,center:{lat:e.lat,lon:e.lon},radius:t,fetchedAt:new Date().toISOString(),source:"OpenStreetMap",buildings:o,roads:a,waterways:c,parks:l,water:u,trees:f,labels:h}}function Mh(i,e,t){return`(around:${Math.max(1,Math.round(t))},${Number(i).toFixed(6)},${Number(e).toFixed(6)})`}function yh(i,e,t){const n=Mh(i,e,t),r=ja.map(a=>`  node["${a}"]${n};`).join(`
`),s=ja.map(a=>`  way["${a}"]${n};`).join(`
`);return`[out:json][timeout:30];
(
${[`  way["building"]${n};`,`  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|living_street|service|pedestrian|footway|path|steps|cycleway|unclassified|road|track|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${n};`,`  way["waterway"~"^(river|stream|canal|drain)$"]${n};`,`  way["waterway"~"^(riverbank|dock)$"]${n};`,`  way["natural"="water"]${n};`,`  way["leisure"~"^(park|garden|pitch|swimming_pool)$"]${n};`,`  way["landuse"~"^(grass|forest|meadow|recreation_ground)$"]${n};`,`  node["natural"="tree"]${n};`,r,s].join(`
`)}
);
out geom;`}function Gi(i){if(i&&i.name==="AbortError")return i;const e=new Error("요청이 취소되었어요.");return e.name="AbortError",e}async function Sh(i,e,t,n,r){const s=new AbortController;let o=!1;const a=()=>s.abort();if(n){if(n.aborted)throw Gi(n.reason);n.addEventListener("abort",a,{once:!0})}const c=setTimeout(()=>{o=!0,s.abort()},r);try{const l=await i(e,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json","User-Agent":sh},body:`data=${encodeURIComponent(t)}`,signal:s.signal});if(!l||!l.ok){const f=l?l.status:"network";let h="";try{l&&typeof l.text=="function"&&(h=(await l.text()).replace(/\s+/g," ").trim().slice(0,160))}catch{}const d=new Error(`HTTP ${f}${l?.statusText?` ${l.statusText}`:""}${h?` · ${h}`:""}`);throw d.status=f,d}return await l.text()}catch(l){throw n?.aborted?Gi(n.reason):o?new Error(`요청 시간이 초과됐어요 (${Math.round(r/1e3)}초)`):l}finally{clearTimeout(c),n&&n.removeEventListener("abort",a)}}function bh(i){try{return new URL(i).host}catch{return String(i)}}async function Eh({lat:i,lon:e,radius:t,signal:n,fetchImpl:r,endpoints:s=Qf,timeoutMs:o=3e4}){const a=r||globalThis.fetch;if(typeof a!="function")throw new Error("fetch를 사용할 수 없어요.");if(!Number.isFinite(Number(i))||!Number.isFinite(Number(e)))throw new Error("좌표가 올바르지 않아요.");if(n?.aborted)throw Gi(n.reason);const c=yh(i,e,t),l=[];for(const u of s){if(n?.aborted)throw Gi(n.reason);try{const f=await Sh(a,u,c,n,o);let h;try{h=JSON.parse(f)}catch{throw new Error("응답이 JSON 형식이 아니에요.")}if(!h||!Array.isArray(h.elements))throw new Error("응답에 elements 배열이 없어요.");if(h.elements.length===0&&h.remark&&/error|timeout/i.test(h.remark))throw new Error(`Overpass: ${h.remark}`);return h.elements}catch(f){if(n?.aborted)throw Gi(n?.reason);l.push(`${bh(u)}: ${f?.message||f}`)}}throw new Error(`Overpass 데이터를 가져오지 못했어요. (${l.join(" / ")})`)}async function Th(i,{fetchImpl:e,baseUrl:t,signal:n}){const r=e||globalThis.fetch;if(typeof r!="function")throw new Error("fetch를 사용할 수 없어요.");if(n?.aborted)throw Gi(n.reason);const s=t||typeof document<"u"&&document.baseURI||typeof location<"u"&&location.href||"http://localhost/",o=new URL(`data/${encodeURIComponent(i)}.json`,s).href,a=await r(o,{method:"GET",headers:{Accept:"application/json"},signal:n});if(!a||!a.ok)throw new Error(`번들 데이터 HTTP ${a?a.status:"network"}`);const c=await a.json();if(!c||typeof c!="object"||!Array.isArray(c.buildings))throw new Error("번들 데이터 형식이 올바르지 않아요.");return{...c,live:!1}}async function wh({lat:i,lon:e,radius:t=300,signal:n,file:r,fetchImpl:s,baseUrl:o}={}){if(r){if(n?.aborted)throw Gi(n.reason);try{return await Th(r,{fetchImpl:s,baseUrl:o,signal:n})}catch(l){if(n?.aborted||l?.name==="AbortError")throw Gi(n?.reason)}}const a=await Eh({lat:i,lon:e,radius:t,signal:n,fetchImpl:s}),c=xh(a,{lat:i,lon:e},t);return c.live=!0,c}const Wl="180",Ah=0,gc=1,Rh=2,tf=1,nf=2,bi=3,ci=0,Fn=1,xn=2,on=0,Ci=1,Ka=2,vc=3,_c=4,Ch=5,wi=100,Ph=101,Dh=102,Lh=103,Ih=104,Uh=200,Nh=201,Fh=202,Oh=203,Cs=204,Ps=205,Bh=206,kh=207,zh=208,Hh=209,Vh=210,Gh=211,Wh=212,Xh=213,$h=214,Za=0,Ja=1,Qa=2,Ur=3,el=4,tl=5,nl=6,il=7,rf=0,Yh=1,qh=2,Wi=0,sf=1,of=2,af=3,qo=4,lf=5,cf=6,uf=7,ff=300,Nr=301,Fr=302,Vo=303,rl=304,jo=306,Ds=1e3,ni=1001,sl=1002,Wt=1003,jh=1004,Zs=1005,Cn=1006,oa=1007,Ri=1008,jn=1009,hf=1010,df=1011,Or=1012,Xl=1013,Xi=1014,Vn=1015,hn=1016,$l=1017,Yl=1018,Ls=1020,pf=35902,mf=35899,gf=1021,vf=1022,ii=1023,Is=1026,Us=1027,ql=1028,jl=1029,_f=1030,Kl=1031,Zl=1033,Lo=33776,Io=33777,Uo=33778,No=33779,ol=35840,al=35841,ll=35842,cl=35843,ul=36196,fl=37492,hl=37496,dl=37808,pl=37809,ml=37810,gl=37811,vl=37812,_l=37813,xl=37814,Ml=37815,yl=37816,Sl=37817,bl=37818,El=37819,Tl=37820,wl=37821,Al=36492,Rl=36494,Cl=36495,Pl=36283,Dl=36284,Ll=36285,Il=36286,Kh=3200,Zh=3201,Jl=0,Jh=1,Vi="",Bn="srgb",$i="srgb-linear",Go="linear",zt="srgb",fr=7680,xc=519,Qh=512,ed=513,td=514,xf=515,nd=516,id=517,rd=518,sd=519,Mc=35044,yc="300 es",li=2e3,Wo=2001;class Xr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sc=1234567;const bs=Math.PI/180,Ns=180/Math.PI;function or(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function od(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ad(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function ld(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function cd(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dd(i,e){return i+Math.random()*(e-i)}function pd(i){return i*(.5-Math.random())}function md(i){i!==void 0&&(Sc=i);let e=Sc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gd(i){return i*bs}function vd(i){return i*Ns}function _d(i){return(i&i-1)===0&&i!==0}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yd(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Xo={DEG2RAD:bs,RAD2DEG:Ns,generateUUID:or,clamp:At,euclideanModulo:Ql,mapLinear:od,inverseLerp:ad,lerp:Es,damp:ld,pingpong:cd,smoothstep:ud,smootherstep:fd,randInt:hd,randFloat:dd,randFloatSpread:pd,seededRandom:md,degToRad:gd,radToDeg:vd,isPowerOfTwo:_d,ceilPowerOfTwo:xd,floorPowerOfTwo:Md,setQuaternionFromProperEuler:yd,normalize:Un,denormalize:Cr};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $r{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==h||l!==d||u!==g){let m=1-a;const p=c*h+l*d+u*g+f*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),T=Math.atan2(R,p*y);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}const _=a*y;if(c=c*m+h*_,l=l*m+d*_,u=u*m+g*_,f=f*m+v*_,m===1-a){const R=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=R,l*=R,u*=R,f*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-a*d,e[t+2]=l*g+u*d+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,n=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new B,bc=new $r;class Et{constructor(e,t,n,r,s,o,a,c,l){Et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],x=r[4],_=r[7],R=r[2],T=r[5],w=r[8];return s[0]=o*v+a*y+c*R,s[3]=o*m+a*x+c*T,s[6]=o*p+a*_+c*w,s[1]=l*v+u*y+f*R,s[4]=l*m+u*x+f*T,s[7]=l*p+u*_+f*w,s[2]=h*v+d*y+g*R,s[5]=h*m+d*x+g*T,s[8]=h*p+d*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=t*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(la.makeScale(e,t)),this}rotate(e){return this.premultiply(la.makeRotation(-e)),this}translate(e,t){return this.premultiply(la.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const la=new Et;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){const i=$o("canvas");return i.style.display="block",i}const Ec={};function Fs(i){i in Ec||(Ec[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Tc=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wc=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){const i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===zt&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?Go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:Go,toXYZ:Tc,fromXYZ:wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Tc,fromXYZ:wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),i}const It=Ed();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hr;class Td{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hr===void 0&&(hr=$o("canvas")),hr.width=e.width,hr.height=e.height;const r=hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$o("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class ec{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ca(r[o].image)):s.push(ca(r[o]))}else s=ca(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Td.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;const ua=new B;class Pn extends Xr{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,n=ni,r=ni,s=Cn,o=Ri,a=ii,c=jn,l=Pn.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=or(),this.name="",this.source=new ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ff;Pn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,t=0,n=0,r=1){nn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,R=(p+1)/2,T=(u+h)/4,w=(f+v)/4,C=(g+m)/4;return x>_&&x>R?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=T/n,s=w/n):_>R?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=C/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=w/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends Xr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Pn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ec(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends Rd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class yf extends Pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends Pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ar{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Qs.subVectors(this.max,is),dr.subVectors(e.a,is),pr.subVectors(e.b,is),mr.subVectors(e.c,is),Di.subVectors(pr,dr),Li.subVectors(mr,pr),Yi.subVectors(dr,mr);let t=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Di.z,0,-Di.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!fa(t,dr,pr,mr,Qs)||(t=[1,0,0,0,1,0,0,0,1],!fa(t,dr,pr,mr,Qs))?!1:(eo.crossVectors(Di,Li),t=[eo.x,eo.y,eo.z],fa(t,dr,pr,mr,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,Js=new ar,dr=new B,pr=new B,mr=new B,Di=new B,Li=new B,Yi=new B,is=new B,Qs=new B,eo=new B,qi=new B;function fa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){qi.fromArray(i,s);const a=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),c=e.dot(qi),l=t.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Pd=new ar,rs=new B,ha=new B;class Hs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);const t=rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(rs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(ha)),this.expandByPoint(rs.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const vi=new B,da=new B,to=new B,Ii=new B,pa=new B,no=new B,ma=new B;class Dd{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){da.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(da);const s=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=Ii.dot(this.direction),c=-Ii.dot(to),l=Ii.lengthSq(),u=Math.abs(1-o*o);let f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(da).addScaledVector(to,h),d}intersectSphere(e,t){vi.subVectors(e.center,this.origin);const n=vi.dot(this.direction),r=vi.dot(vi)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,r,s){pa.subVectors(t,e),no.subVectors(n,e),ma.crossVectors(pa,no);let o=this.direction.dot(ma),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);const c=a*this.direction.dot(no.crossVectors(Ii,no));if(c<0)return null;const l=a*this.direction.dot(pa.cross(Ii));if(l<0||c+l>o)return null;const u=-a*Ii.dot(ma);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),s=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ld,e,Id)}lookAt(e,t,n){const r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ui.crossVectors(n,zn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ui.crossVectors(n,zn)),Ui.normalize(),io.crossVectors(zn,Ui),r[0]=Ui.x,r[4]=io.x,r[8]=zn.x,r[1]=Ui.y,r[5]=io.y,r[9]=zn.y,r[2]=Ui.z,r[6]=io.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],R=n[15],T=r[0],w=r[4],C=r[8],b=r[12],S=r[1],L=r[5],U=r[9],V=r[13],z=r[2],W=r[6],$=r[10],se=r[14],K=r[3],ae=r[7],fe=r[11],we=r[15];return s[0]=o*T+a*S+c*z+l*K,s[4]=o*w+a*L+c*W+l*ae,s[8]=o*C+a*U+c*$+l*fe,s[12]=o*b+a*V+c*se+l*we,s[1]=u*T+f*S+h*z+d*K,s[5]=u*w+f*L+h*W+d*ae,s[9]=u*C+f*U+h*$+d*fe,s[13]=u*b+f*V+h*se+d*we,s[2]=g*T+v*S+m*z+p*K,s[6]=g*w+v*L+m*W+p*ae,s[10]=g*C+v*U+m*$+p*fe,s[14]=g*b+v*V+m*se+p*we,s[3]=y*T+x*S+_*z+R*K,s[7]=y*w+x*L+_*W+R*ae,s[11]=y*C+x*U+_*$+R*fe,s[15]=y*b+x*V+_*se+R*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*d-n*c*d)+v*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+m*(+t*l*f-t*a*d-s*o*f+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*f+t*a*h+r*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=f*m*l-v*h*l+v*c*d-a*m*d-f*c*p+a*h*p,x=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,_=u*v*l-g*f*l+g*a*d-o*v*d-u*a*p+o*f*p,R=g*f*c-u*v*c-g*a*h+o*v*h+u*a*m-o*f*m,T=t*y+n*x+r*_+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=y*w,e[1]=(v*h*s-f*m*s-v*r*d+n*m*d+f*r*p-n*h*p)*w,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*w,e[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*d-n*c*d)*w,e[4]=x*w,e[5]=(u*m*s-g*h*s+g*r*d-t*m*d-u*r*p+t*h*p)*w,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*w,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*d+t*c*d)*w,e[8]=_*w,e[9]=(g*f*s-u*v*s-g*n*d+t*v*d+u*n*p-t*f*p)*w,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*w,e[11]=(u*a*s-o*f*s-u*n*l+t*f*l+o*n*d-t*a*d)*w,e[12]=R*w,e[13]=(u*v*r-g*f*r+g*n*h-t*v*h-u*n*m+t*f*m)*w,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,v=o*u,m=o*f,p=a*f,y=c*l,x=c*u,_=c*f,R=n.x,T=n.y,w=n.z;return r[0]=(1-(v+p))*R,r[1]=(d+_)*R,r[2]=(g-x)*R,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(h+p))*T,r[6]=(m+y)*T,r[7]=0,r[8]=(g+x)*w,r[9]=(m-y)*w,r[10]=(1-(h+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=gr.set(r[0],r[1],r[2]).length();const o=gr.set(r[4],r[5],r[6]).length(),a=gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const l=1/s,u=1/o,f=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=li,c=!1){const l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===li)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Wo)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=li,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===li)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Wo)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gr=new B,Jn=new yt,Ld=new B(0,0,0),Id=new B(1,1,1),Ui=new B,io=new B,zn=new B,Ac=new yt,Rc=new $r;class ui{constructor(e=0,t=0,n=0,r=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class Sf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ud=0;const Cc=new B,vr=new $r,_i=new yt,ro=new B,ss=new B,Nd=new B,Fd=new $r,Pc=new B(1,0,0),Dc=new B(0,1,0),Lc=new B(0,0,1),Ic={type:"added"},Od={type:"removed"},_r={type:"childadded",child:null},ga={type:"childremoved",child:null};class yn extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new B,t=new ui,n=new $r,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Et}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Pc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Lc,e)}translateOnAxis(e,t){return Cc.copy(e).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(ss,ro,this.up):_i.lookAt(ro,ss,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(_i),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ic),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ic),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,Nd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}yn.DEFAULT_UP=new B(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new B,xi=new B,va=new B,Mi=new B,xr=new B,Mr=new B,Uc=new B,_a=new B,xa=new B,Ma=new B,ya=new nn,Sa=new nn,ba=new nn;class ti{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qn.subVectors(r,t),xi.subVectors(n,t),va.subVectors(e,t);const o=Qn.dot(Qn),a=Qn.dot(xi),c=Qn.dot(va),l=xi.dot(xi),u=xi.dot(va),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ya.setScalar(0),Sa.setScalar(0),ba.setScalar(0),ya.fromBufferAttribute(e,t),Sa.fromBufferAttribute(e,n),ba.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ya,s.x),o.addScaledVector(Sa,s.y),o.addScaledVector(ba,s.z),o}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),xi.subVectors(e,t),Qn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Qn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;xr.subVectors(r,n),Mr.subVectors(s,n),_a.subVectors(e,n);const c=xr.dot(_a),l=Mr.dot(_a);if(c<=0&&l<=0)return t.copy(n);xa.subVectors(e,r);const u=xr.dot(xa),f=Mr.dot(xa);if(u>=0&&f<=u)return t.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(xr,o);Ma.subVectors(e,s);const d=xr.dot(Ma),g=Mr.dot(Ma);if(g>=0&&d<=g)return t.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Mr,a);const m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Uc.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Uc,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(xr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},so={h:0,s:0,l:0};function Ea(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=Ql(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ea(o,s,e+1/3),this.g=Ea(o,s,e),this.b=Ea(o,s,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Bn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){const n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return It.workingToColorSpace(Rn.copy(this),e),Math.round(At(Rn.r*255,0,255))*65536+Math.round(At(Rn.g*255,0,255))*256+Math.round(At(Rn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Rn.copy(this),t);const n=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Bn){It.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,n=Rn.g,r=Rn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(so);const n=Es(Ni.h,so.h,t),r=Es(Ni.s,so.s,t),s=Es(Ni.l,so.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Ge;Ge.NAMES=bf;let Bd=0;class Yr extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Ci,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cs,this.blendDst=Ps,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ps&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Br extends Yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ai=kd();function kd(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function zd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=At(i,-65504,65504),Ai.floatView[0]=i;const e=Ai.uint32View[0],t=e>>23&511;return Ai.baseTable[t]+((e&8388607)>>Ai.shiftTable[t])}function Hd(i){const e=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[e]+(i&1023)]+Ai.exponentTable[e],Ai.floatView[0]}class oo{static toHalfFloat(e){return zd(e)}static fromHalfFloat(e){return Hd(e)}}const un=new B,ao=new be;let Vd=0;class Sn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Un(t,this.array),n=Un(n,this.array),r=Un(r,this.array),s=Un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mc&&(e.usage=this.usage),e}}class Ef extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tf extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Gd=0;const Xn=new yt,Ta=new yn,yr=new B,Hn=new ar,os=new ar,_n=new B;class Qt extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?Tf:Ef)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Hn.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];os.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(Hn.min,os.min),Hn.expandByPoint(_n),_n.addVectors(Hn.max,os.max),Hn.expandByPoint(_n)):(Hn.expandByPoint(os.min),Hn.expandByPoint(os.max))}Hn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)_n.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(e,l),_n.add(yr)),r=Math.max(r,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;const l=new B,u=new B,f=new B,h=new be,d=new be,g=new be,v=new B,m=new B;function p(C,b,S){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),h.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),u.sub(l),f.sub(l),d.sub(h),g.sub(h);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(L),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[C].add(v),a[b].add(v),a[S].add(v),c[C].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){const S=y[C],L=S.start,U=S.count;for(let V=L,z=L+U;V<z;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const x=new B,_=new B,R=new B,T=new B;function w(C){R.fromBufferAttribute(r,C),T.copy(R);const b=a[C];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(T,b);const L=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,L)}for(let C=0,b=y.length;C<b;++C){const S=y[C],L=S.start,U=S.count;for(let V=L,z=L+U;V<z;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,u=new B,f=new B;if(e)for(let h=0,d=e.count;h<d;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new Sn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nc=new yt,ji=new Dd,lo=new Hs,Fc=new B,co=new B,uo=new B,fo=new B,wa=new B,ho=new B,Oc=new B,po=new B;class Zt extends yn{constructor(e=new Qt,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(wa.fromBufferAttribute(f,e),o?ho.addScaledVector(wa,u):ho.addScaledVector(wa.sub(t),u))}t.add(ho)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(lo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(lo,Fc)===null||ji.origin.distanceToSquared(Fc)>(e.far-e.near)**2))&&(Nc.copy(s).invert(),ji.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,R=x;_<R;_+=3){const T=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);r=mo(this,p,e,n,l,u,f,T,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=mo(this,o,e,n,l,u,f,y,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,R=x;_<R;_+=3){const T=_,w=_+1,C=_+2;r=mo(this,p,e,n,l,u,f,T,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,x=m+1,_=m+2;r=mo(this,o,e,n,l,u,f,y,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Wd(i,e,t,n,r,s,o,a){let c;if(e.side===Fn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ci,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(po);return l<t.near||l>t.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,co),i.getVertexPosition(c,uo),i.getVertexPosition(l,fo);const u=Wd(i,e,t,n,co,uo,fo,Oc);if(u){const f=new B;ti.getBarycoord(Oc,co,uo,fo,f),r&&(u.uv=ti.getInterpolatedAttribute(r,a,c,l,f,new be)),s&&(u.uv1=ti.getInterpolatedAttribute(s,a,c,l,f,new be)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,c,l,f,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new B,materialIndex:0};ti.getNormal(co,uo,fo,h.normal),u.face=h,u.barycoord=f}return u}class lr extends Qt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(f,2));function g(v,m,p,y,x,_,R,T,w,C,b){const S=_/w,L=R/C,U=_/2,V=R/2,z=T/2,W=w+1,$=C+1;let se=0,K=0;const ae=new B;for(let fe=0;fe<$;fe++){const we=fe*L-V;for(let Pe=0;Pe<W;Pe++){const Qe=Pe*S-U;ae[v]=Qe*y,ae[m]=we*x,ae[p]=z,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[p]=T>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Pe/w),f.push(1-fe/C),se+=1}}for(let fe=0;fe<C;fe++)for(let we=0;we<w;we++){const Pe=h+we+W*fe,Qe=h+we+W*(fe+1),ht=h+(we+1)+W*(fe+1),gt=h+(we+1)+W*fe;c.push(Pe,Qe,gt),c.push(Qe,ht,gt),K+=6}a.addGroup(d,K,b),d+=K,h+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function kr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Nn(i){const e={};for(let t=0;t<i.length;t++){const n=kr(i[t]);for(const r in n)e[r]=n[r]}return e}function Xd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const ai={clone:kr,merge:Nn};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Yr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Af extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new B,Bc=new be,kc=new be;class Yn extends Af{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,kc),t.subVectors(kc,Bc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Sr=-90,br=1;class qd extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(Sr,br,e,t);r.layers=this.layers,this.add(r);const s=new Yn(Sr,br,e,t);s.layers=this.layers,this.add(s);const o=new Yn(Sr,br,e,t);o.layers=this.layers,this.add(o);const a=new Yn(Sr,br,e,t);a.layers=this.layers,this.add(a);const c=new Yn(Sr,br,e,t);c.layers=this.layers,this.add(c);const l=new Yn(Sr,br,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rf extends Pn{constructor(e=[],t=Nr,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jd extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lr(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:on});s.uniforms.tEquirect.value=t;const o=new Zt(r,s),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Cn),new qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class _s extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _s;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Zd extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cf extends Pn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Wt,u=Wt,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zc extends Sn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Er=new yt,Hc=new yt,go=[],Vc=new ar,Jd=new yt,as=new Zt,ls=new Hs;class Gc extends Zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Vc.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Vc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),ls.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Hc.multiplyMatrices(n,Er),as.matrixWorld=Hc,as.raycast(e,go);for(let o=0,a=go.length;o<a;o++){const c=go[o];c.instanceId=s,c.object=this,t.push(c)}go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cf(new Float32Array(r*this.count),r,this.count,ql,Vn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ra=new B,Qd=new B,ep=new Et;class er{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ra.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ra),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ep.getNormalMatrix(e),r=this.coplanarPoint(Ra).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new Hs,tp=new be(.5,.5),vo=new B;class tc{constructor(e=new er,t=new er,n=new er,r=new er,s=new er,o=new er){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],y=s[12],x=s[13],_=s[14],R=s[15];if(r[0].setComponents(l-o,d-u,p-g,R-y).normalize(),r[1].setComponents(l+o,d+u,p+g,R+y).normalize(),r[2].setComponents(l+a,d+f,p+v,R+x).normalize(),r[3].setComponents(l-a,d-f,p-v,R-x).normalize(),n)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,d-h,p-m,R-_).normalize();else if(r[4].setComponents(l-c,d-h,p-m,R-_).normalize(),t===li)r[5].setComponents(l+c,d+h,p+m,R+_).normalize();else if(t===Wo)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=tp.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class np extends Pn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ko extends Pn{constructor(e,t,n=Xi,r,s,o,a=Wt,c=Wt,l,u=Is,f=1){if(u!==Is&&u!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pf extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zo extends Qt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function y(){const _=new B,R=new B;let T=0;const w=(t-e)/n;for(let C=0;C<=s;C++){const b=[],S=C/s,L=S*(t-e)+e;for(let U=0;U<=r;U++){const V=U/r,z=V*c+a,W=Math.sin(z),$=Math.cos(z);R.x=L*W,R.y=-S*n+m,R.z=L*$,f.push(R.x,R.y,R.z),_.set(W,w,$).normalize(),h.push(_.x,_.y,_.z),d.push(V,1-S),b.push(g++)}v.push(b)}for(let C=0;C<r;C++)for(let b=0;b<s;b++){const S=v[b][C],L=v[b+1][C],U=v[b+1][C+1],V=v[b][C+1];(e>0||b!==0)&&(u.push(S,L,V),T+=3),(t>0||b!==s-1)&&(u.push(L,U,V),T+=3)}l.addGroup(p,T,0),p+=T}function x(_){const R=g,T=new be,w=new B;let C=0;const b=_===!0?e:t,S=_===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,m*S,0),h.push(0,S,0),d.push(.5,.5),g++;const L=g;for(let U=0;U<=r;U++){const z=U/r*c+a,W=Math.cos(z),$=Math.sin(z);w.x=b*$,w.y=m*S,w.z=b*W,f.push(w.x,w.y,w.z),h.push(0,S,0),T.x=W*.5+.5,T.y=$*.5*S+.5,d.push(T.x,T.y),g++}for(let U=0;U<r;U++){const V=R+U,z=L+U;_===!0?u.push(z,z+1,V):u.push(z+1,z,V),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nc extends Qt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new B,_=new B,R=new B;for(let T=0;T<t.length;T+=3)d(t[T+0],x),d(t[T+1],_),d(t[T+2],R),c(x,_,R,y)}function c(y,x,_,R){const T=R+1,w=[];for(let C=0;C<=T;C++){w[C]=[];const b=y.clone().lerp(_,C/T),S=x.clone().lerp(_,C/T),L=T-C;for(let U=0;U<=L;U++)U===0&&C===T?w[C][U]=b:w[C][U]=b.clone().lerp(S,U/L)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){const S=Math.floor(b/2);b%2===0?(h(w[C][S+1]),h(w[C+1][S]),h(w[C][S])):(h(w[C][S+1]),h(w[C+1][S+1]),h(w[C+1][S]))}}function l(y){const x=new B;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){const y=new B;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const _=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(_,1-R)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){const x=o[y+0],_=o[y+2],R=o[y+4],T=Math.max(x,_,R),w=Math.min(x,_,R);T>.9&&w<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function d(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const y=new B,x=new B,_=new B,R=new B,T=new be,w=new be,C=new be;for(let b=0,S=0;b<s.length;b+=9,S+=6){y.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),T.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),R.copy(y).add(x).add(_).divideScalar(3);const L=m(R);v(T,S+0,y,L),v(w,S+2,x,L),v(C,S+4,_,L)}}function v(y,x,_,R){R<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.vertices,e.indices,e.radius,e.details)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new B,r=[],s=[],o=[],a=new B,c=new yt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(At(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(At(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ic extends fi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ip extends ic{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const _o=new B,Ca=new rc,Pa=new rc,Da=new rc;class rp extends fi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(_o.subVectors(r[0],r[1]).add(r[0]),l=_o);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(_o.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ca.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,m),Pa.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,m),Da.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Pa.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Da.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ca.calc(c),Pa.calc(c),Da.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wc(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function sp(i,e){const t=1-i;return t*t*e}function op(i,e){return 2*(1-i)*i*e}function ap(i,e){return i*i*e}function Ts(i,e,t,n){return sp(i,e)+op(i,t)+ap(i,n)}function lp(i,e){const t=1-i;return t*t*t*e}function cp(i,e){const t=1-i;return 3*t*t*i*e}function up(i,e){return 3*(1-i)*i*i*e}function fp(i,e){return i*i*i*e}function ws(i,e,t,n,r){return lp(i,e)+cp(i,t)+up(i,n)+fp(i,r)}class Df extends fi{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ws(e,r.x,s.x,o.x,a.x),ws(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hp extends fi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ws(e,r.x,s.x,o.x,a.x),ws(e,r.y,s.y,o.y,a.y),ws(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lf extends fi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dp extends fi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class If extends fi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ts(e,r.x,s.x,o.x),Ts(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pp extends fi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ts(e,r.x,s.x,o.x),Ts(e,r.y,s.y,o.y),Ts(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uf extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Wc(a,c.x,l.x,u.x,f.x),Wc(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Xc=Object.freeze({__proto__:null,ArcCurve:ip,CatmullRomCurve3:rp,CubicBezierCurve:Df,CubicBezierCurve3:hp,EllipseCurve:ic,LineCurve:Lf,LineCurve3:dp,QuadraticBezierCurve:If,QuadraticBezierCurve3:pp,SplineCurve:Uf});class mp extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Xc[r.type]().fromJSON(r))}return this}}class $c extends mp{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Lf(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new If(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Df(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Uf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new ic(e,t,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Fo extends $c{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new $c().fromJSON(r))}return this}}function gp(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Nf(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=yp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const d=i[h],g=i[h+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Os(s,o,t,a,c,l,0),o}function Nf(i,e,t,n,r){let s;if(r===Lp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Yc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Yc(o/n|0,i[o],i[o+1],s);return s&&zr(s,s.next)&&(ks(s),s=s.next),s}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ks(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Os(i,e,t,n,r,s,o){if(!i)return;!o&&s&&wp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?_p(i,n,r,s):vp(i)){e.push(c.i,i.i,l.i),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=xp(rr(i),e),Os(i,e,t,n,r,s,2)):o===2&&Mp(i,e,t,n,r,s):Os(rr(i),e,t,n,r,s,1);break}}}function vp(i){const e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&xs(r,a,s,c,o,l,g.x,g.y)&&Jt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _p(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Jt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,c,l),g=Math.min(u,f,h),v=Math.max(a,c,l),m=Math.max(u,f,h),p=Ul(d,g,e,t,n),y=Ul(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&xs(a,u,c,f,l,h,x.x,x.y)&&Jt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xs(a,u,c,f,l,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&xs(a,u,c,f,l,h,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&xs(a,u,c,f,l,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xp(i,e){let t=i;do{const n=t.prev,r=t.next.next;!zr(n,r)&&Of(n,t,t.next,r)&&Bs(n,r)&&Bs(r,n)&&(e.push(n.i,t.i,r.i),ks(t),ks(t.next),t=i=r),t=t.next}while(t!==i);return rr(t)}function Mp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cp(o,a)){let c=Bf(o,a);o=rr(o,o.next),c=rr(c,c.next),Os(o,e,t,n,r,s,0),Os(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function yp(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Nf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Rp(l))}r.sort(Sp);for(let s=0;s<r.length;s++)t=bp(r[s],t);return t}function Sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function bp(i,e){const t=Ep(i,e);if(!t)return e;const n=Bf(t,i);return rr(n,n.next),rr(t,t.next)}function Ep(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ff(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Bs(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Tp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Tp(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function wp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ul(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ap(r)}function Ap(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ul(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ff(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function xs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Ff(i,e,t,n,r,s,o,a)}function Cp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pp(i,e)&&(Bs(i,e)&&Bs(e,i)&&Dp(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||zr(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function Of(i,e,t,n){const r=Mo(Jt(i,e,t)),s=Mo(Jt(i,e,n)),o=Mo(Jt(t,n,i)),a=Mo(Jt(t,n,e));return!!(r!==s&&o!==a||r===0&&xo(i,t,e)||s===0&&xo(i,n,e)||o===0&&xo(t,i,n)||a===0&&xo(t,e,n))}function xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Mo(i){return i>0?1:i<0?-1:0}function Pp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Of(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bs(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function Dp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bf(i,e){const t=Nl(i.i,i.x,i.y),n=Nl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Yc(i,e,t,n){const r=Nl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ip{static triangulate(e,t,n=2){return gp(e,t,n)}}class As{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return As.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];qc(e),jc(n,e);let o=e.length;t.forEach(qc);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,jc(n,t[c]);const a=Ip.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function qc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yo extends nc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yo(e.radius,e.detail)}}class Vs extends Qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*h-o;for(let x=0;x<l;x++){const _=x*f-s;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),T=y+1+l*p;d.push(x,_,T),d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Rs extends Qt{constructor(e=new Fo([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(s,3)),this.setAttribute("uv",new pt(o,2));function l(u){const f=r.length/3,h=u.extractPoints(t);let d=h.shape;const g=h.holes;As.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];As.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=As.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){const y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],x=y[0]+f,_=y[1]+f,R=y[2]+f;n.push(x,_,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Up(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Rs(n,e.curveSegments)}}function Up(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class sc extends Qt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new B,h=new B,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const T=R/t;f.x=-e*Math.cos(r+T*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+T*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(T+_,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=u[p][y+1],_=u[p][y],R=u[p+1][y],T=u[p+1][y+1];(p!==0||o>0)&&d.push(x,_,T),(p!==n-1||c<Math.PI)&&d.push(_,R,T)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(v,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Np extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zi extends Yr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fp extends zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Op extends Yr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Bp extends Yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kp extends Yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Kc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class zp{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Hp=new zp;class oc{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}oc.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class Vp extends Error{constructor(e,t){super(e),this.response=t}}class Gp extends oc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Kc.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:r});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=yi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){y();function y(){f.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let T=0,w=u.length;T<w;T++){const C=u[T];C.onProgress&&C.onProgress(R)}p.enqueue(_),y()}},x=>{p.error(x)})}}});return new Response(m)}else throw new Vp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Kc.add(`file:${e}`,l);const u=yi[e];delete yi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=yi[e];if(u===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let f=0,h=u.length;f<h;f++){const d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Wp extends oc{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Cf,a=new Gp(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ni,o.wrapT=l.wrapT!==void 0?l.wrapT:ni,o.magFilter=l.magFilter!==void 0?l.magFilter:Cn,o.minFilter=l.minFilter!==void 0?l.minFilter:Cn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ri),l.mipmapCount===1&&(o.minFilter=Cn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}}class kf extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xp extends kf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const La=new yt,Zc=new B,Jc=new B;class $p{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zc),Jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jc),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ac extends Af{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends $p{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qc extends kf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class qp extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class jp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function eu(i,e,t,n){const r=Kp(n);switch(t){case gf:return i*e;case ql:return i*e/r.components*r.byteLength;case jl:return i*e/r.components*r.byteLength;case _f:return i*e*2/r.components*r.byteLength;case Kl:return i*e*2/r.components*r.byteLength;case vf:return i*e*3/r.components*r.byteLength;case ii:return i*e*4/r.components*r.byteLength;case Zl:return i*e*4/r.components*r.byteLength;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(e,8)/2;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ll:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kp(i){switch(i){case jn:case hf:return{byteLength:1,components:1};case Or:case df:case hn:return{byteLength:2,components:1};case $l:case Yl:return{byteLength:2,components:4};case Xi:case Xl:case Vn:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);function zf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Zp(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){const g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){const v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Zm=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Jp,alphahash_pars_fragment:Qp,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:rm,aomap_pars_fragment:sm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:um,iridescence_fragment:fm,bumpmap_pars_fragment:hm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:vm,color_pars_fragment:_m,color_pars_vertex:xm,color_vertex:Mm,common:ym,cube_uv_reflection_fragment:Sm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Em,displacementmap_vertex:Tm,emissivemap_fragment:wm,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Lm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Wm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:zm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Gm,lights_toon_fragment:Xm,lights_toon_pars_fragment:$m,lights_phong_fragment:Ym,lights_phong_pars_fragment:qm,lights_physical_fragment:jm,lights_physical_pars_fragment:Km,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:Qm,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:r0,map_pars_fragment:s0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:h0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:v0,normal_pars_vertex:_0,normal_vertex:x0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:w0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:k0,skinnormal_vertex:z0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:$0,uv_pars_fragment:Y0,uv_pars_vertex:q0,uv_vertex:j0,worldpos_vertex:K0,background_vert:Z0,background_frag:J0,backgroundCube_vert:Q0,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:rg,distanceRGBA_vert:sg,distanceRGBA_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:hg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:vg,meshnormal_frag:_g,meshphong_vert:xg,meshphong_frag:Mg,meshphysical_vert:yg,meshphysical_frag:Sg,meshtoon_vert:bg,meshtoon_frag:Eg,points_vert:Tg,points_frag:wg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},Ue={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},si={basic:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Nn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Nn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Nn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Nn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Nn([Ue.points,Ue.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Nn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Nn([Ue.common,Ue.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Nn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Nn([Ue.sprite,Ue.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Nn([Ue.common,Ue.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Nn([Ue.lights,Ue.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};si.physical={uniforms:Nn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const yo={r:0,b:0,g:0},Zi=new ui,Dg=new yt;function Lg(i,e,t,n,r,s,o){const a=new Ge(0);let c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const R=g(x);R===null?p(a,c):R&&R.isColor&&(p(R,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const R=g(_);R&&(R.isCubeTexture||R.mapping===jo)?(u===void 0&&(u=new Zt(new lr(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:kr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zi.copy(_.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(Zi)),u.material.toneMapped=It.getTransfer(R.colorSpace)!==zt,(f!==R||h!==R.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=R,h=R.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Zt(new Vs(2,2),new an({name:"BackgroundMaterial",uniforms:kr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=It.getTransfer(R.colorSpace)!==zt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||h!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=R,h=R.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(yo,wf(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m,dispose:y}}function Ig(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(S,L,U,V,z){let W=!1;const $=f(V,U,L);s!==$&&(s=$,l(s.object)),W=d(S,V,U,z),W&&g(S,V,U,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(S,L,U,V),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,L,U){const V=U.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let W=z[L.id];W===void 0&&(W={},z[L.id]=W);let $=W[V];return $===void 0&&($=h(c()),W[V]=$),$}function h(S){const L=[],U=[],V=[];for(let z=0;z<t;z++)L[z]=0,U[z]=0,V[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,L,U,V){const z=s.attributes,W=L.attributes;let $=0;const se=U.getAttributes();for(const K in se)if(se[K].location>=0){const fe=z[K];let we=W[K];if(we===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),fe===void 0||fe.attribute!==we||we&&fe.data!==we.data)return!0;$++}return s.attributesNum!==$||s.index!==V}function g(S,L,U,V){const z={},W=L.attributes;let $=0;const se=U.getAttributes();for(const K in se)if(se[K].location>=0){let fe=W[K];fe===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));const we={};we.attribute=fe,fe&&fe.data&&(we.data=fe.data),z[K]=we,$++}s.attributes=z,s.attributesNum=$,s.index=V}function v(){const S=s.newAttributes;for(let L=0,U=S.length;L<U;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const U=s.newAttributes,V=s.enabledAttributes,z=s.attributeDivisors;U[S]=1,V[S]===0&&(i.enableVertexAttribArray(S),V[S]=1),z[S]!==L&&(i.vertexAttribDivisor(S,L),z[S]=L)}function y(){const S=s.newAttributes,L=s.enabledAttributes;for(let U=0,V=L.length;U<V;U++)L[U]!==S[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function x(S,L,U,V,z,W,$){$===!0?i.vertexAttribIPointer(S,L,U,z,W):i.vertexAttribPointer(S,L,U,V,z,W)}function _(S,L,U,V){v();const z=V.attributes,W=U.getAttributes(),$=L.defaultAttributeValues;for(const se in W){const K=W[se];if(K.location>=0){let ae=z[se];if(ae===void 0&&(se==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),se==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){const fe=ae.normalized,we=ae.itemSize,Pe=e.get(ae);if(Pe===void 0)continue;const Qe=Pe.buffer,ht=Pe.type,gt=Pe.bytesPerElement,te=ht===i.INT||ht===i.UNSIGNED_INT||ae.gpuType===Xl;if(ae.isInterleavedBufferAttribute){const le=ae.data,Ae=le.stride,k=ae.offset;if(le.isInstancedInterleavedBuffer){for(let ie=0;ie<K.locationSize;ie++)p(K.location+ie,le.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ie=0;ie<K.locationSize;ie++)m(K.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let ie=0;ie<K.locationSize;ie++)x(K.location+ie,we/K.locationSize,ht,fe,Ae*gt,(k+we/K.locationSize*ie)*gt,te)}else{if(ae.isInstancedBufferAttribute){for(let le=0;le<K.locationSize;le++)p(K.location+le,ae.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let le=0;le<K.locationSize;le++)m(K.location+le);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let le=0;le<K.locationSize;le++)x(K.location+le,we/K.locationSize,ht,fe,we*gt,we/K.locationSize*le*gt,te)}}else if($!==void 0){const fe=$[se];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(K.location,fe);break;case 3:i.vertexAttrib3fv(K.location,fe);break;case 4:i.vertexAttrib4fv(K.location,fe);break;default:i.vertexAttrib1fv(K.location,fe)}}}}y()}function R(){C();for(const S in n){const L=n[S];for(const U in L){const V=L[U];for(const z in V)u(V[z].object),delete V[z];delete L[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const U in L){const V=L[U];for(const z in V)u(V[z].object),delete V[z];delete L[U]}delete n[S.id]}function w(S){for(const L in n){const U=n[L];if(U[S.id]===void 0)continue;const V=U[S.id];for(const z in V)u(V[z].object),delete V[z];delete U[S.id]}}function C(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ug(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,n,1)}function c(l,u,f,h){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ng(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==ii&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==jn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vn&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Fg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new er,a=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const y=s?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=u(g,h,x,d);for(let R=0;R!==x;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==v;++x,_+=4)o.copy(f[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Og(i){let e=new WeakMap;function t(o,a){return a===Vo?o.mapping=Nr:a===rl&&(o.mapping=Fr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vo||a===rl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jd(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Pr=4,tu=[.125,.215,.35,.446,.526,.582],nr=20,Ia=new ac,nu=new Ge;let Ua=null,Na=0,Fa=0,Oa=!1;const tr=(1+Math.sqrt(5))/2,Tr=1/tr,iu=[new B(-tr,Tr,0),new B(tr,Tr,0),new B(-Tr,0,tr),new B(Tr,0,tr),new B(0,tr,-Tr),new B(0,tr,Tr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Bg=new B;class Fl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Bg}=s;Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:hn,format:ii,colorSpace:$i,depthBuffer:!1},r=ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kg(s)),this._blurMaterial=zg(s,e,t)}return r}_compileMaterial(e){const t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,r,s){const c=new Yn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(nu),f.toneMapping=Wi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new Br({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new Zt(new lr,v);let p=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,p=!0):(v.color.copy(nu),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const R=this._cubeSize;So(r,_*R,x>2?R:0,R,R),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Nr||e.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;So(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ia)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=iu[(r-s-1)%iu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Zt(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*nr-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):nr;m>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nr}`);const p=[];let y=0;for(let w=0;w<nr;++w){const C=w/v,b=Math.exp(-C*C/2);p.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const _=this._sizeLods[r],R=3*_*(r>x-Pr?r-x+Pr:0),T=4*(this._cubeSize-_);So(t,R,T,3*_,2*_),c.setRenderTarget(t),c.render(f,Ia)}}function kg(i){const e=[],t=[],n=[];let r=i;const s=i-Pr+1+tu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Pr?c=tu[o-i+Pr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){const w=T%3*2/3-1,C=T>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];y.set(b,v*g*T),x.set(h,m*g*T);const S=[T,T,T,T,T,T];_.set(S,p*g*T)}const R=new Qt;R.setAttribute("position",new Sn(y,v)),R.setAttribute("uv",new Sn(x,m)),R.setAttribute("faceIndex",new Sn(_,p)),e.push(R),r>Pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ru(i,e,t){const n=new fn(i,e,t);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function zg(i,e,t){const n=new Float32Array(nr),r=new B(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function su(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function ou(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Hg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Vo||c===rl,u=c===Nr||c===Fr;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Fl(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Fl(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Vg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gg(i,e,t,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const d=s.get(h);d&&(e.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const d in h)e.update(h[d],i.ARRAY_BUFFER)}function l(f){const h=[],d=f.index,g=f.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],T=y[x+1],w=y[x+2];h.push(R,T,T,w,w,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,T=x+1,w=x+2;h.push(R,T,T,w,w,R)}}else return;const m=new(Mf(h)?Tf:Ef)(h,1);m.version=v;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Wg(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,h*o,g),t.update(d,n,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(h,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,h,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Xg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $g(i,e,t){const n=new WeakMap,r=new nn;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const w=new Float32Array(R*T*4*f),C=new yf(w,R,T,f);C.type=Vn,C.needsUpdate=!0;const b=_*4;for(let L=0;L<f;L++){const U=p[L],V=y[L],z=x[L],W=R*T*4*L;for(let $=0;$<U.count;$++){const se=$*b;g===!0&&(r.fromBufferAttribute(U,$),w[W+se+0]=r.x,w[W+se+1]=r.y,w[W+se+2]=r.z,w[W+se+3]=0),v===!0&&(r.fromBufferAttribute(V,$),w[W+se+4]=r.x,w[W+se+5]=r.y,w[W+se+6]=r.z,w[W+se+7]=0),m===!0&&(r.fromBufferAttribute(z,$),w[W+se+8]=r.x,w[W+se+9]=r.y,w[W+se+10]=r.z,w[W+se+11]=z.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new be(R,T)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Yg(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Hf=new Pn,au=new Ko(1,1),Vf=new yf,Gf=new Cd,Wf=new Rf,lu=[],cu=[],uu=new Float32Array(16),fu=new Float32Array(9),hu=new Float32Array(4);function qr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=lu[r];if(s===void 0&&(s=new Float32Array(r),lu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=cu[e];t===void 0&&(t=new Int32Array(e),cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function Jg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),gn(t,n)}}function Qg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),gn(t,n)}}function ev(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),gn(t,n)}}function tv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function iv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function sv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function lv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function cv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(au.compareFunction=xf,s=au):s=Hf,t.setTexture2D(e||s,r)}function uv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Gf,r)}function fv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Wf,r)}function hv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vf,r)}function dv(i){switch(i){case 5126:return qg;case 35664:return jg;case 35665:return Kg;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return rv;case 5125:return sv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return hv}}function pv(i,e){i.uniform1fv(this.addr,e)}function mv(i,e){const t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function gv(i,e){const t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function vv(i,e){const t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function _v(i,e){const t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){const t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mv(i,e){const t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yv(i,e){i.uniform1iv(this.addr,e)}function Sv(i,e){i.uniform2iv(this.addr,e)}function bv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function wv(i,e){i.uniform2uiv(this.addr,e)}function Av(i,e){i.uniform3uiv(this.addr,e)}function Rv(i,e){i.uniform4uiv(this.addr,e)}function Cv(i,e,t){const n=this.cache,r=e.length,s=Jo(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Hf,s[o])}function Pv(i,e,t){const n=this.cache,r=e.length,s=Jo(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Gf,s[o])}function Dv(i,e,t){const n=this.cache,r=e.length,s=Jo(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Wf,s[o])}function Lv(i,e,t){const n=this.cache,r=e.length,s=Jo(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Vf,s[o])}function Iv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return _v;case 35675:return xv;case 35676:return Mv;case 5124:case 35670:return yv;case 35667:case 35671:return Sv;case 35668:case 35672:return bv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Lv}}class Uv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dv(t.type)}}class Nv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iv(t.type)}}class Fv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Ba=/(\w+)(\])?(\[|\.)?/g;function du(i,e){i.seq.push(e),i.map[e.id]=e}function Ov(i,e,t){const n=i.name,r=n.length;for(Ba.lastIndex=0;;){const s=Ba.exec(n),o=Ba.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){du(t,l===void 0?new Uv(a,i,e):new Nv(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Fv(a),du(t,f)),t=f}}}class Oo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ov(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function pu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Bv=37297;let kv=0;function zv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const mu=new Et;function Hv(i){It._getMatrix(mu,It.workingColorSpace,i);const e=`mat3( ${mu.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case Go:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zv(i.getShaderSource(e),a)}else return s}function Vv(i,e){const t=Hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gv(i,e){let t;switch(e){case sf:t="Linear";break;case of:t="Reinhard";break;case af:t="Cineon";break;case qo:t="ACESFilmic";break;case cf:t="AgX";break;case uf:t="Neutral";break;case lf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bo=new B;function Wv(){It.getLuminanceCoefficients(bo);const i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function $v(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ms(i){return i!==""}function vu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(qv,Kv)}const jv=new Map;function Kv(i,e){let t=wt[e];if(t===void 0){const n=jv.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ol(t)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(Zv,Jv)}function Jv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Mu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function e_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Fr:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function n_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rf:e="ENVMAP_BLENDING_MULTIPLY";break;case Yh:e="ENVMAP_BLENDING_MIX";break;case qh:e="ENVMAP_BLENDING_ADD";break}return e}function i_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Qv(t),l=e_(t),u=t_(t),f=n_(t),h=i_(t),d=Xv(t),g=$v(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(m=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Vv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),o=Ol(o),o=vu(o,t),o=_u(o,t),a=Ol(a),a=vu(a,t),a=_u(a,t),o=xu(o),a=xu(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,_=y+p+a,R=pu(r,r.VERTEX_SHADER,x),T=pu(r,r.FRAGMENT_SHADER,_);r.attachShader(v,R),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(L){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(v)||"",V=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(T)||"",W=U.trim(),$=V.trim(),se=z.trim();let K=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,T);else{const fe=gu(r,R,"vertex"),we=gu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+fe+`
`+we)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):($===""||se==="")&&(ae=!1);ae&&(L.diagnostics={runnable:K,programLog:W,vertexShader:{log:$,prefix:m},fragmentShader:{log:se,prefix:p}})}r.deleteShader(R),r.deleteShader(T),C=new Oo(r,v),b=Yv(r,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Bv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let s_=0;class o_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new a_(e),t.set(e,n)),n}}class a_{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}}function l_(i,e,t,n,r,s,o){const a=new Sf,c=new o_,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,U,V){const z=U.fog,W=V.geometry,$=b.isMeshStandardMaterial?U.environment:null,se=(b.isMeshStandardMaterial?t:e).get(b.envMap||$),K=se&&se.mapping===jo?se.image.height:null,ae=g[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const fe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=fe!==void 0?fe.length:0;let Pe=0;W.morphAttributes.position!==void 0&&(Pe=1),W.morphAttributes.normal!==void 0&&(Pe=2),W.morphAttributes.color!==void 0&&(Pe=3);let Qe,ht,gt,te;if(ae){const Lt=si[ae];Qe=Lt.vertexShader,ht=Lt.fragmentShader}else Qe=b.vertexShader,ht=b.fragmentShader,c.update(b),gt=c.getVertexShaderID(b),te=c.getFragmentShaderID(b);const le=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),k=V.isInstancedMesh===!0,ie=V.isBatchedMesh===!0,ge=!!b.map,Te=!!b.matcap,D=!!se,lt=!!b.aoMap,We=!!b.lightMap,Xe=!!b.bumpMap,Oe=!!b.normalMap,Ft=!!b.displacementMap,He=!!b.emissiveMap,dt=!!b.metalnessMap,Gt=!!b.roughnessMap,Bt=b.anisotropy>0,P=b.clearcoat>0,E=b.dispersion>0,X=b.iridescence>0,re=b.sheen>0,ue=b.transmission>0,ne=Bt&&!!b.anisotropyMap,Ye=P&&!!b.clearcoatMap,Me=P&&!!b.clearcoatNormalMap,$e=P&&!!b.clearcoatRoughnessMap,Ie=X&&!!b.iridescenceMap,pe=X&&!!b.iridescenceThicknessMap,Ee=re&&!!b.sheenColorMap,et=re&&!!b.sheenRoughnessMap,Ve=!!b.specularMap,Re=!!b.specularColorMap,ot=!!b.specularIntensityMap,N=ue&&!!b.transmissionMap,ve=ue&&!!b.thicknessMap,H=!!b.gradientMap,J=!!b.alphaMap,Z=b.alphaTest>0,Q=!!b.alphaHash,Se=!!b.extensions;let Ze=Wi;b.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ze=i.toneMapping);const Rt={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:ht,defines:b.defines,customVertexShaderID:gt,customFragmentShaderID:te,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ie,batchingColor:ie&&V._colorsTexture!==null,instancing:k,instancingColor:k&&V.instanceColor!==null,instancingMorph:k&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:$i,alphaToCoverage:!!b.alphaToCoverage,map:ge,matcap:Te,envMap:D,envMapMode:D&&se.mapping,envMapCubeUVHeight:K,aoMap:lt,lightMap:We,bumpMap:Xe,normalMap:Oe,displacementMap:h&&Ft,emissiveMap:He,normalMapObjectSpace:Oe&&b.normalMapType===Jh,normalMapTangentSpace:Oe&&b.normalMapType===Jl,metalnessMap:dt,roughnessMap:Gt,anisotropy:Bt,anisotropyMap:ne,clearcoat:P,clearcoatMap:Ye,clearcoatNormalMap:Me,clearcoatRoughnessMap:$e,dispersion:E,iridescence:X,iridescenceMap:Ie,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:Ve,specularColorMap:Re,specularIntensityMap:ot,transmission:ue,transmissionMap:N,thicknessMap:ve,gradientMap:H,opaque:b.transparent===!1&&b.blending===Ci&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:Z,alphaHash:Q,combine:b.combine,mapUv:ge&&v(b.map.channel),aoMapUv:lt&&v(b.aoMap.channel),lightMapUv:We&&v(b.lightMap.channel),bumpMapUv:Xe&&v(b.bumpMap.channel),normalMapUv:Oe&&v(b.normalMap.channel),displacementMapUv:Ft&&v(b.displacementMap.channel),emissiveMapUv:He&&v(b.emissiveMap.channel),metalnessMapUv:dt&&v(b.metalnessMap.channel),roughnessMapUv:Gt&&v(b.roughnessMap.channel),anisotropyMapUv:ne&&v(b.anisotropyMap.channel),clearcoatMapUv:Ye&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:et&&v(b.sheenRoughnessMap.channel),specularMapUv:Ve&&v(b.specularMap.channel),specularColorMapUv:Re&&v(b.specularColorMap.channel),specularIntensityMapUv:ot&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:ve&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Oe||Bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(ge||J),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ge&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:He&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===Fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(S,b),x(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const S=g[b.type];let L;if(S){const U=si[S];L=ai.clone(U.uniforms)}else L=b.uniforms;return L}function R(b,S){let L;for(let U=0,V=u.length;U<V;U++){const z=u[U];if(z.cacheKey===S){L=z,++L.usedTimes;break}}return L===void 0&&(L=new r_(i,S,b,s),u.push(L)),L}function T(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function w(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:C}}function c_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function u_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Su(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,h,d,g,v,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),e++,p}function a(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(f,h,d,g,v,m){const p=o(f,h,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||u_),n.length>1&&n.sort(h||yu),r.length>1&&r.sort(h||yu)}function u(){for(let f=e,h=i.length;f<h;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function f_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Su,i.set(n,[o])):r>=s.length?(o=new Su,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function h_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ge};break;case"SpotLight":t={position:new B,direction:new B,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function d_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let p_=0;function m_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function g_(i){const e=new h_,t=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const r=new B,s=new yt,o=new yt;function a(l){let u=0,f=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,x=0,_=0,R=0,T=0,w=0;l.sort(m_);for(let b=0,S=l.length;b<S;b++){const L=l[b],U=L.color,V=L.intensity,z=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=U.r*V,f+=U.g*V,h+=U.b*V;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],V);w++}else if(L.isDirectionalLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const se=L.shadow,K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=$,d++}else if(L.isSpotLight){const $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(V),$.distance=z,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[v]=$;const se=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,se.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[v]=se.matrix,L.castShadow){const K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=W,_++}v++}else if(L.isRectAreaLight){const $=e.get(L);$.color.copy(U).multiplyScalar(V),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const se=L.shadow,K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,K.shadowCameraNear=se.camera.near,K.shadowCameraFar=se.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(V),$.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==R||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=R,C.numLightProbes=w,n.version=p_++)}function c(l,u){let f=0,h=0,d=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function bu(i){const e=new g_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function v_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new bu(i),e.set(r,[a])):s>=o.length?(a=new bu(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,e,t){let n=new tc;const r=new be,s=new be,o=new nn,a=new Bp({depthPacking:Zh}),c=new kp,l={},u=t.maxTextureSize,f={[ci]:Fn,[Fn]:ci,[xn]:xn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:__,fragmentShader:x_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Zt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let p=this.type;this.render=function(T,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(on),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==bi&&this.type===bi,z=p===bi&&this.type!==bi;for(let W=0,$=T.length;W<$;W++){const se=T[W],K=se.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const ae=K.getFrameExtents();if(r.multiply(ae),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,K.mapSize.y=s.y)),K.map===null||V===!0||z===!0){const we=this.type!==bi?{minFilter:Wt,magFilter:Wt}:{};K.map!==null&&K.map.dispose(),K.map=new fn(r.x,r.y,we),K.map.texture.name=se.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const fe=K.getViewportCount();for(let we=0;we<fe;we++){const Pe=K.getViewport(we);o.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),U.viewport(o),K.updateMatrices(se,we),n=K.getFrustum(),_(w,C,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===bi&&y(K,C),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,L)};function y(T,w){const C=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,C,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,C,d,v,null)}function x(T,w,C,b){let S=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const U=S.uuid,V=w.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let W=z[V];W===void 0&&(W=S.clone(),z[V]=W,w.addEventListener("dispose",R)),S=W}if(S.visible=w.visible,S.wireframe=w.wireframe,b===bi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=C}return S}function _(T,w,C,b,S){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===bi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const V=e.update(T),z=T.material;if(Array.isArray(z)){const W=V.groups;for(let $=0,se=W.length;$<se;$++){const K=W[$],ae=z[K.materialIndex];if(ae&&ae.visible){const fe=x(T,ae,b,S);T.onBeforeShadow(i,T,w,C,V,fe,K),i.renderBufferDirect(C,null,V,fe,T,K),T.onAfterShadow(i,T,w,C,V,fe,K)}}}else if(z.visible){const W=x(T,z,b,S);T.onBeforeShadow(i,T,w,C,V,W,null),i.renderBufferDirect(C,null,V,W,T,null),T.onAfterShadow(i,T,w,C,V,W,null)}}const U=T.children;for(let V=0,z=U.length;V<z;V++)_(U[V],w,C,b,S)}function R(T){T.target.removeEventListener("dispose",R);for(const C in l){const b=l[C],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const y_={[Za]:Ja,[Qa]:nl,[el]:il,[Ur]:tl,[Ja]:Za,[nl]:Qa,[il]:el,[tl]:Ur};function S_(i,e){function t(){let N=!1;const ve=new nn;let H=null;const J=new nn(0,0,0,0);return{setMask:function(Z){H!==Z&&!N&&(i.colorMask(Z,Z,Z,Z),H=Z)},setLocked:function(Z){N=Z},setClear:function(Z,Q,Se,Ze,Rt){Rt===!0&&(Z*=Ze,Q*=Ze,Se*=Ze),ve.set(Z,Q,Se,Ze),J.equals(ve)===!1&&(i.clearColor(Z,Q,Se,Ze),J.copy(ve))},reset:function(){N=!1,H=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ve=!1,H=null,J=null,Z=null;return{setReversed:function(Q){if(ve!==Q){const Se=e.get("EXT_clip_control");Q?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ve=Q;const Ze=Z;Z=null,this.setClear(Ze)}},getReversed:function(){return ve},setTest:function(Q){Q?le(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Q){H!==Q&&!N&&(i.depthMask(Q),H=Q)},setFunc:function(Q){if(ve&&(Q=y_[Q]),J!==Q){switch(Q){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=Q}},setLocked:function(Q){N=Q},setClear:function(Q){Z!==Q&&(ve&&(Q=1-Q),i.clearDepth(Q),Z=Q)},reset:function(){N=!1,H=null,J=null,Z=null,ve=!1}}}function r(){let N=!1,ve=null,H=null,J=null,Z=null,Q=null,Se=null,Ze=null,Rt=null;return{setTest:function(Lt){N||(Lt?le(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Lt){ve!==Lt&&!N&&(i.stencilMask(Lt),ve=Lt)},setFunc:function(Lt,Tn,rn){(H!==Lt||J!==Tn||Z!==rn)&&(i.stencilFunc(Lt,Tn,rn),H=Lt,J=Tn,Z=rn)},setOp:function(Lt,Tn,rn){(Q!==Lt||Se!==Tn||Ze!==rn)&&(i.stencilOp(Lt,Tn,rn),Q=Lt,Se=Tn,Ze=rn)},setLocked:function(Lt){N=Lt},setClear:function(Lt){Rt!==Lt&&(i.clearStencil(Lt),Rt=Lt)},reset:function(){N=!1,ve=null,H=null,J=null,Z=null,Q=null,Se=null,Ze=null,Rt=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,T=null,w=new Ge(0,0,0),C=0,b=!1,S=null,L=null,U=null,V=null,z=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,se=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=se>=2);let ae=null,fe={};const we=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Qe=new nn().fromArray(we),ht=new nn().fromArray(Pe);function gt(N,ve,H,J){const Z=new Uint8Array(4),Q=i.createTexture();i.bindTexture(N,Q),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<H;Se++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,Z):i.texImage2D(ve+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Z);return Q}const te={};te[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(Ur),Xe(!1),Oe(gc),le(i.CULL_FACE),lt(on);function le(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ae(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function k(N,ve){return f[N]!==ve?(i.bindFramebuffer(N,ve),f[N]=ve,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ve),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function ie(N,ve){let H=d,J=!1;if(N){H=h.get(ve),H===void 0&&(H=[],h.set(ve,H));const Z=N.textures;if(H.length!==Z.length||H[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Se=Z.length;Q<Se;Q++)H[Q]=i.COLOR_ATTACHMENT0+Q;H.length=Z.length,J=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,J=!0);J&&i.drawBuffers(H)}function ge(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Te={[wi]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};Te[Lh]=i.MIN,Te[Ih]=i.MAX;const D={[Uh]:i.ZERO,[Nh]:i.ONE,[Fh]:i.SRC_COLOR,[Cs]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[Ps]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(N,ve,H,J,Z,Q,Se,Ze,Rt,Lt){if(N===on){v===!0&&(Ae(i.BLEND),v=!1);return}if(v===!1&&(le(i.BLEND),v=!0),N!==Ch){if(N!==m||Lt!==b){if((p!==wi||_!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,_=wi),Lt)switch(N){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,R=null,T=null,w.set(0,0,0),C=0,m=N,b=Lt}return}Z=Z||ve,Q=Q||H,Se=Se||J,(ve!==p||Z!==_)&&(i.blendEquationSeparate(Te[ve],Te[Z]),p=ve,_=Z),(H!==y||J!==x||Q!==R||Se!==T)&&(i.blendFuncSeparate(D[H],D[J],D[Q],D[Se]),y=H,x=J,R=Q,T=Se),(Ze.equals(w)===!1||Rt!==C)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Rt),w.copy(Ze),C=Rt),m=N,b=!1}function We(N,ve){N.side===xn?Ae(i.CULL_FACE):le(i.CULL_FACE);let H=N.side===Fn;ve&&(H=!H),Xe(H),N.blending===Ci&&N.transparent===!1?lt(on):lt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const J=N.stencilWrite;a.setTest(J),J&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),He(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Oe(N){N!==Ah?(le(i.CULL_FACE),N!==L&&(N===gc?i.cullFace(i.BACK):N===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),L=N}function Ft(N){N!==U&&($&&i.lineWidth(N),U=N)}function He(N,ve,H){N?(le(i.POLYGON_OFFSET_FILL),(V!==ve||z!==H)&&(i.polygonOffset(ve,H),V=ve,z=H)):Ae(i.POLYGON_OFFSET_FILL)}function dt(N){N?le(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Gt(N){N===void 0&&(N=i.TEXTURE0+W-1),ae!==N&&(i.activeTexture(N),ae=N)}function Bt(N,ve,H){H===void 0&&(ae===null?H=i.TEXTURE0+W-1:H=ae);let J=fe[H];J===void 0&&(J={type:void 0,texture:void 0},fe[H]=J),(J.type!==N||J.texture!==ve)&&(ae!==H&&(i.activeTexture(H),ae=H),i.bindTexture(N,ve||te[N]),J.type=N,J.texture=ve)}function P(){const N=fe[ae];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ie(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(N){Qe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Qe.copy(N))}function et(N){ht.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function Ve(N,ve){let H=l.get(ve);H===void 0&&(H=new WeakMap,l.set(ve,H));let J=H.get(N);J===void 0&&(J=i.getUniformBlockIndex(ve,N.name),H.set(N,J))}function Re(N,ve){const J=l.get(ve).get(N);c.get(ve)!==J&&(i.uniformBlockBinding(ve,J,N.__bindingPointIndex),c.set(ve,J))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,fe={},f={},h=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,x=null,_=null,R=null,T=null,w=new Ge(0,0,0),C=0,b=!1,S=null,L=null,U=null,V=null,z=null,Qe.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Ae,bindFramebuffer:k,drawBuffers:ie,useProgram:ge,setBlending:lt,setMaterial:We,setFlipSided:Xe,setCullFace:Oe,setLineWidth:Ft,setPolygonOffset:He,setScissorTest:dt,activeTexture:Gt,bindTexture:Bt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:Ie,texImage3D:pe,updateUBOMapping:Ve,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:$e,texSubImage2D:re,texSubImage3D:ue,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ye,scissor:Ee,viewport:et,reset:ot}}function b_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap;let f;const h=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):$o("canvas")}function v(P,E,X){let re=1;const ue=Bt(P);if((ue.width>X||ue.height>X)&&(re=X/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(re*ue.width),Ye=Math.floor(re*ue.height);f===void 0&&(f=g(ne,Ye));const Me=E?g(ne,Ye):f;return Me.width=ne,Me.height=Ye,Me.getContext("2d").drawImage(P,0,0,ne,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ne+"x"+Ye+")."),Me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,E,X,re,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=E;if(E===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),E===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),E===i.RGBA){const Ye=ue?Go:It.getTransfer(re);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=Ye===zt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(P,E){let X;return P?E===null||E===Xi||E===Ls?X=i.DEPTH24_STENCIL8:E===Vn?X=i.DEPTH32F_STENCIL8:E===Or&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Ls?X=i.DEPTH_COMPONENT24:E===Vn?X=i.DEPTH_COMPONENT32F:E===Or&&(X=i.DEPTH_COMPONENT16),X}function R(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Wt&&P.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),C(E),E.isVideoTexture&&u.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),S(E)}function C(P){const E=n.get(P);if(E.__webglInit===void 0)return;const X=P.source,re=h.get(X);if(re){const ue=re[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(P),Object.keys(re).length===0&&h.delete(X)}n.remove(P)}function b(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const X=P.source,re=h.get(X);delete re[E.__cacheKey],o.memory.textures--}function S(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let ue=0;ue<E.__webglFramebuffer[re].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[re][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)i.deleteFramebuffer(E.__webglFramebuffer[re]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=P.textures;for(let re=0,ue=X.length;re<ue;re++){const ne=n.get(X[re]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(X[re])}n.remove(P)}let L=0;function U(){L=0}function V(){const P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function z(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function W(P,E){const X=n.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const re=P.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,P,E);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function $(P,E){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){te(X,P,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function se(P,E){const X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){te(X,P,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function K(P,E){const X=n.get(P);if(P.version>0&&X.__version!==P.version){le(X,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}const ae={[Ds]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},fe={[Wt]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},we={[Qh]:i.NEVER,[sd]:i.ALWAYS,[ed]:i.LESS,[xf]:i.LEQUAL,[td]:i.EQUAL,[rd]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function Pe(P,E){if(E.type===Vn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===oa||E.magFilter===Zs||E.magFilter===Ri||E.minFilter===Cn||E.minFilter===oa||E.minFilter===Zs||E.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ae[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wt||E.minFilter!==Zs&&E.minFilter!==Ri||E.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Qe(P,E){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const re=E.source;let ue=h.get(re);ue===void 0&&(ue={},h.set(re,ue));const ne=z(E);if(ne!==P.__cacheKey){ue[ne]===void 0&&(ue[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[ne].usedTimes++;const Ye=ue[P.__cacheKey];Ye!==void 0&&(ue[P.__cacheKey].usedTimes--,Ye.usedTimes===0&&b(E)),P.__cacheKey=ne,P.__webglTexture=ue[ne].texture}return X}function ht(P,E,X){return Math.floor(Math.floor(P/X)/E)}function gt(P,E,X,re){const ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,re,E.data);else{ne.sort((pe,Ee)=>pe.start-Ee.start);let Ye=0;for(let pe=1;pe<ne.length;pe++){const Ee=ne[Ye],et=ne[pe],Ve=Ee.start+Ee.count,Re=ht(et.start,E.width,4),ot=ht(Ee.start,E.width,4);et.start<=Ve+1&&Re===ot&&ht(et.start+et.count-1,E.width,4)===Re?Ee.count=Math.max(Ee.count,et.start+et.count-Ee.start):(++Ye,ne[Ye]=et)}ne.length=Ye+1;const Me=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let pe=0,Ee=ne.length;pe<Ee;pe++){const et=ne[pe],Ve=Math.floor(et.start/4),Re=Math.ceil(et.count/4),ot=Ve%E.width,N=Math.floor(Ve/E.width),ve=Re,H=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,ot,N,ve,H,X,re,E.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function te(P,E,X){let re=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=i.TEXTURE_3D);const ue=Qe(P,E),ne=E.source;t.bindTexture(re,P.__webglTexture,i.TEXTURE0+X);const Ye=n.get(ne);if(ne.version!==Ye.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);const Me=It.getPrimaries(It.workingColorSpace),$e=E.colorSpace===Vi?null:It.getPrimaries(E.colorSpace),Ie=E.colorSpace===Vi||Me===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let pe=v(E.image,!1,r.maxTextureSize);pe=Gt(E,pe);const Ee=s.convert(E.format,E.colorSpace),et=s.convert(E.type);let Ve=x(E.internalFormat,Ee,et,E.colorSpace,E.isVideoTexture);Pe(re,E);let Re;const ot=E.mipmaps,N=E.isVideoTexture!==!0,ve=Ye.__version===void 0||ue===!0,H=ne.dataReady,J=R(E,pe);if(E.isDepthTexture)Ve=_(E.format===Us,E.type),ve&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ve,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,pe.width,pe.height,0,Ee,et,null));else if(E.isDataTexture)if(ot.length>0){N&&ve&&t.texStorage2D(i.TEXTURE_2D,J,Ve,ot[0].width,ot[0].height);for(let Z=0,Q=ot.length;Z<Q;Z++)Re=ot[Z],N?H&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ee,et,Re.data):t.texImage2D(i.TEXTURE_2D,Z,Ve,Re.width,Re.height,0,Ee,et,Re.data);E.generateMipmaps=!1}else N?(ve&&t.texStorage2D(i.TEXTURE_2D,J,Ve,pe.width,pe.height),H&&gt(E,pe,Ee,et)):t.texImage2D(i.TEXTURE_2D,0,Ve,pe.width,pe.height,0,Ee,et,pe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ve,ot[0].width,ot[0].height,pe.depth);for(let Z=0,Q=ot.length;Z<Q;Z++)if(Re=ot[Z],E.format!==ii)if(Ee!==null)if(N){if(H)if(E.layerUpdates.size>0){const Se=eu(Re.width,Re.height,E.format,E.type);for(const Ze of E.layerUpdates){const Rt=Re.data.subarray(Ze*Se/Re.data.BYTES_PER_ELEMENT,(Ze+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Ze,Re.width,Re.height,1,Ee,Rt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,pe.depth,Ee,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ve,Re.width,Re.height,pe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Re.width,Re.height,pe.depth,Ee,et,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ve,Re.width,Re.height,pe.depth,0,Ee,et,Re.data)}else{N&&ve&&t.texStorage2D(i.TEXTURE_2D,J,Ve,ot[0].width,ot[0].height);for(let Z=0,Q=ot.length;Z<Q;Z++)Re=ot[Z],E.format!==ii?Ee!==null?N?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?H&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Re.width,Re.height,Ee,et,Re.data):t.texImage2D(i.TEXTURE_2D,Z,Ve,Re.width,Re.height,0,Ee,et,Re.data)}else if(E.isDataArrayTexture)if(N){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ve,pe.width,pe.height,pe.depth),H)if(E.layerUpdates.size>0){const Z=eu(pe.width,pe.height,E.format,E.type);for(const Q of E.layerUpdates){const Se=pe.data.subarray(Q*Z/pe.data.BYTES_PER_ELEMENT,(Q+1)*Z/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,pe.width,pe.height,1,Ee,et,Se)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ee,et,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,pe.width,pe.height,pe.depth,0,Ee,et,pe.data);else if(E.isData3DTexture)N?(ve&&t.texStorage3D(i.TEXTURE_3D,J,Ve,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ee,et,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,pe.width,pe.height,pe.depth,0,Ee,et,pe.data);else if(E.isFramebufferTexture){if(ve)if(N)t.texStorage2D(i.TEXTURE_2D,J,Ve,pe.width,pe.height);else{let Z=pe.width,Q=pe.height;for(let Se=0;Se<J;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ve,Z,Q,0,Ee,et,null),Z>>=1,Q>>=1}}else if(ot.length>0){if(N&&ve){const Z=Bt(ot[0]);t.texStorage2D(i.TEXTURE_2D,J,Ve,Z.width,Z.height)}for(let Z=0,Q=ot.length;Z<Q;Z++)Re=ot[Z],N?H&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ee,et,Re):t.texImage2D(i.TEXTURE_2D,Z,Ve,Ee,et,Re);E.generateMipmaps=!1}else if(N){if(ve){const Z=Bt(pe);t.texStorage2D(i.TEXTURE_2D,J,Ve,Z.width,Z.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,et,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ee,et,pe);m(E)&&p(re),Ye.__version=ne.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function le(P,E,X){if(E.image.length!==6)return;const re=Qe(P,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const ne=n.get(ue);if(ue.version!==ne.__version||re===!0){t.activeTexture(i.TEXTURE0+X);const Ye=It.getPrimaries(It.workingColorSpace),Me=E.colorSpace===Vi?null:It.getPrimaries(E.colorSpace),$e=E.colorSpace===Vi||Ye===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);const Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,Ee=[];for(let Q=0;Q<6;Q++)!Ie&&!pe?Ee[Q]=v(E.image[Q],!0,r.maxCubemapSize):Ee[Q]=pe?E.image[Q].image:E.image[Q],Ee[Q]=Gt(E,Ee[Q]);const et=Ee[0],Ve=s.convert(E.format,E.colorSpace),Re=s.convert(E.type),ot=x(E.internalFormat,Ve,Re,E.colorSpace),N=E.isVideoTexture!==!0,ve=ne.__version===void 0||re===!0,H=ue.dataReady;let J=R(E,et);Pe(i.TEXTURE_CUBE_MAP,E);let Z;if(Ie){N&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,ot,et.width,et.height);for(let Q=0;Q<6;Q++){Z=Ee[Q].mipmaps;for(let Se=0;Se<Z.length;Se++){const Ze=Z[Se];E.format!==ii?Ve!==null?N?H&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ze.width,Ze.height,Ve,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,ot,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,0,0,Ze.width,Ze.height,Ve,Re,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se,ot,Ze.width,Ze.height,0,Ve,Re,Ze.data)}}}else{if(Z=E.mipmaps,N&&ve){Z.length>0&&J++;const Q=Bt(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,J,ot,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(pe){N?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ee[Q].width,Ee[Q].height,Ve,Re,Ee[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,Ee[Q].width,Ee[Q].height,0,Ve,Re,Ee[Q].data);for(let Se=0;Se<Z.length;Se++){const Rt=Z[Se].image[Q].image;N?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Rt.width,Rt.height,Ve,Re,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,ot,Rt.width,Rt.height,0,Ve,Re,Rt.data)}}else{N?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ve,Re,Ee[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ot,Ve,Re,Ee[Q]);for(let Se=0;Se<Z.length;Se++){const Ze=Z[Se];N?H&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,0,0,Ve,Re,Ze.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Se+1,ot,Ve,Re,Ze.image[Q])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ne.__version=ue.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ae(P,E,X,re,ue,ne){const Ye=s.convert(X.format,X.colorSpace),Me=s.convert(X.type),$e=x(X.internalFormat,Ye,Me,X.colorSpace),Ie=n.get(E),pe=n.get(X);if(pe.__renderTarget=E,!Ie.__hasExternalTextures){const Ee=Math.max(1,E.width>>ne),et=Math.max(1,E.height>>ne);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ne,$e,Ee,et,E.depth,0,Ye,Me,null):t.texImage2D(ue,ne,$e,Ee,et,0,Ye,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ue,pe.__webglTexture,0,Ft(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ue,pe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(P,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const re=E.depthTexture,ue=re&&re.isDepthTexture?re.type:null,ne=_(E.stencilBuffer,ue),Ye=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=Ft(E);He(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,ne,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ye,i.RENDERBUFFER,P)}else{const re=E.textures;for(let ue=0;ue<re.length;ue++){const ne=re[ue],Ye=s.convert(ne.format,ne.colorSpace),Me=s.convert(ne.type),$e=x(ne.internalFormat,Ye,Me,ne.colorSpace),Ie=Ft(E);X&&He(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,$e,E.width,E.height):He(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,$e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$e,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(E.depthTexture);re.__renderTarget=E,(!re.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const ue=re.__webglTexture,ne=Ft(E);if(E.depthTexture.format===Is)He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Us)He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ge(P){const E=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const re=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=re}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const re=P.texture.mipmaps;re&&re.length>0?ie(E.__webglFramebuffer[0],P):ie(E.__webglFramebuffer,P)}else if(X){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=i.createRenderbuffer(),k(E.__webglDepthbuffer[re],P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}else{const re=P.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),k(E.__webglDepthbuffer,P,!1);else{const ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(P,E,X){const re=n.get(P);E!==void 0&&Ae(re.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ge(P)}function D(P){const E=P.texture,X=n.get(P),re=n.get(E);P.addEventListener("dispose",w);const ue=P.textures,ne=P.isWebGLCubeRenderTarget===!0,Ye=ue.length>1;if(Ye||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=E.version,o.memory.textures++),ne){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let $e=0;$e<E.mipmaps.length;$e++)X.__webglFramebuffer[Me][$e]=i.createFramebuffer()}else X.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)X.__webglFramebuffer[Me]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ye)for(let Me=0,$e=ue.length;Me<$e;Me++){const Ie=n.get(ue[Me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&He(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){const $e=ue[Me];X.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);const Ie=s.convert($e.format,$e.colorSpace),pe=s.convert($e.type),Ee=x($e.internalFormat,Ie,pe,$e.colorSpace,P.isXRRenderTarget===!0),et=Ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),k(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,E);for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0)for(let $e=0;$e<E.mipmaps.length;$e++)Ae(X.__webglFramebuffer[Me][$e],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,$e);else Ae(X.__webglFramebuffer[Me],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Me=0,$e=ue.length;Me<$e;Me++){const Ie=ue[Me],pe=n.get(Ie);let Ee=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,pe.__webglTexture),Pe(Ee,Ie),Ae(X.__webglFramebuffer,P,Ie,i.COLOR_ATTACHMENT0+Me,Ee,0),m(Ie)&&p(Ee)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,re.__webglTexture),Pe(Me,E),E.mipmaps&&E.mipmaps.length>0)for(let $e=0;$e<E.mipmaps.length;$e++)Ae(X.__webglFramebuffer[$e],P,E,i.COLOR_ATTACHMENT0,Me,$e);else Ae(X.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Me,0);m(E)&&p(Me),t.unbindTexture()}P.depthBuffer&&ge(P)}function lt(P){const E=P.textures;for(let X=0,re=E.length;X<re;X++){const ue=E[X];if(m(ue)){const ne=y(P),Ye=n.get(ue).__webglTexture;t.bindTexture(ne,Ye),p(ne),t.unbindTexture()}}}const We=[],Xe=[];function Oe(P){if(P.samples>0){if(He(P)===!1){const E=P.textures,X=P.width,re=P.height;let ue=i.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ye=n.get(P),Me=E.length>1;if(Me)for(let Ie=0;Ie<E.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const $e=P.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ie]);const pe=n.get(E[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,ue,i.NEAREST),c===!0&&(We.length=0,Xe.length=0,We.push(i.COLOR_ATTACHMENT0+Ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(We.push(ne),Xe.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Ie=0;Ie<E.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ie]);const pe=n.get(E[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ft(P){return Math.min(r.maxSamples,P.samples)}function He(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Gt(P,E){const X=P.colorSpace,re=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==$i&&X!==Vi&&(It.getTransfer(X)===zt?(re!==ii||ue!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=K,this.rebindTextures=Te,this.setupRenderTarget=D,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=He}function E_(i,e){function t(n,r=Vi){let s;const o=It.getTransfer(r);if(n===jn)return i.UNSIGNED_BYTE;if(n===$l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hf)return i.BYTE;if(n===df)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===vf)return i.RGB;if(n===ii)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===ql)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===_f)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Zl)return i.RGBA_INTEGER;if(n===Lo||n===Io||n===Uo||n===No)if(o===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ol)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ul||n===fl)return o===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===vl||n===_l||n===xl||n===Ml||n===yl||n===Sl||n===bl||n===El||n===Tl||n===wl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===dl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Al)return o===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Dl||n===Ll||n===Il)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`;class A_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Pf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:T_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends Xr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null;const v=typeof XRWebGLBinding<"u",m=new A_,p={},y=t.getContextAttributes();let x=null,_=null;const R=[],T=[],w=new be;let C=null;const b=new Yn;b.viewport=new nn;const S=new Yn;S.viewport=new nn;const L=[b,S],U=new qp;let V=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let le=R[te];return le===void 0&&(le=new Aa,R[te]=le),le.getTargetRaySpace()},this.getControllerGrip=function(te){let le=R[te];return le===void 0&&(le=new Aa,R[te]=le),le.getGripSpace()},this.getHand=function(te){let le=R[te];return le===void 0&&(le=new Aa,R[te]=le),le.getHandSpace()};function W(te){const le=T.indexOf(te.inputSource);if(le===-1)return;const Ae=R[le];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,l||o),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",se);for(let te=0;te<R.length;te++){const le=T[te];le!==null&&(T[te]=null,R[te].disconnect(le))}V=null,z=null,m.reset();for(const te in p)delete p[te];e.setRenderTarget(x),d=null,h=null,f=null,r=null,_=null,gt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",$),r.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,k=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Us:Is,k=y.stencil?Ls:Xi);const ge={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(ge),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new fn(h.textureWidth,h.textureHeight,{format:ii,type:jn,depthTexture:new Ko(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),gt.setContext(r),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(te){for(let le=0;le<te.removed.length;le++){const Ae=te.removed[le],k=T.indexOf(Ae);k>=0&&(T[k]=null,R[k].disconnect(Ae))}for(let le=0;le<te.added.length;le++){const Ae=te.added[le];let k=T.indexOf(Ae);if(k===-1){for(let ge=0;ge<R.length;ge++)if(ge>=T.length){T.push(Ae),k=ge;break}else if(T[ge]===null){T[ge]=Ae,k=ge;break}if(k===-1)break}const ie=R[k];ie&&ie.connect(Ae)}}const K=new B,ae=new B;function fe(te,le,Ae){K.setFromMatrixPosition(le.matrixWorld),ae.setFromMatrixPosition(Ae.matrixWorld);const k=K.distanceTo(ae),ie=le.projectionMatrix.elements,ge=Ae.projectionMatrix.elements,Te=ie[14]/(ie[10]-1),D=ie[14]/(ie[10]+1),lt=(ie[9]+1)/ie[5],We=(ie[9]-1)/ie[5],Xe=(ie[8]-1)/ie[0],Oe=(ge[8]+1)/ge[0],Ft=Te*Xe,He=Te*Oe,dt=k/(-Xe+Oe),Gt=dt*-Xe;if(le.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Gt),te.translateZ(dt),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),ie[10]===-1)te.projectionMatrix.copy(le.projectionMatrix),te.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Bt=Te+dt,P=D+dt,E=Ft-Gt,X=He+(k-Gt),re=lt*D/P*Bt,ue=We*D/P*Bt;te.projectionMatrix.makePerspective(E,X,re,ue,Bt,P),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function we(te,le){le===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(le.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let le=te.near,Ae=te.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),U.near=S.near=b.near=le,U.far=S.far=b.far=Ae,(V!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,z=U.far),U.layers.mask=te.layers.mask|6,b.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const k=te.parent,ie=U.cameras;we(U,k);for(let ge=0;ge<ie.length;ge++)we(ie[ge],k);ie.length===2?fe(U,b,S):U.projectionMatrix.copy(b.projectionMatrix),Pe(te,U,k)};function Pe(te,le,Ae){Ae===null?te.matrix.copy(le.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(le.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(le.projectionMatrix),te.projectionMatrixInverse.copy(le.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ns*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(te){c=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(te){return p[te]};let Qe=null;function ht(te,le){if(u=le.getViewerPose(l||o),g=le,u!==null){const Ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let k=!1;Ae.length!==U.cameras.length&&(U.cameras.length=0,k=!0);for(let D=0;D<Ae.length;D++){const lt=Ae[D];let We=null;if(d!==null)We=d.getViewport(lt);else{const Oe=f.getViewSubImage(h,lt);We=Oe.viewport,D===0&&(e.setRenderTargetTextures(_,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(_))}let Xe=L[D];Xe===void 0&&(Xe=new Yn,Xe.layers.enable(D),Xe.viewport=new nn,L[D]=Xe),Xe.matrix.fromArray(lt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(lt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(We.x,We.y,We.width,We.height),D===0&&(U.matrix.copy(Xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),k===!0&&U.cameras.push(Xe)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const D=f.getDepthInformation(Ae[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<Ae.length;D++){const lt=Ae[D].camera;if(lt){let We=p[lt];We||(We=new Pf,p[lt]=We);const Xe=f.getCameraImage(lt);We.sourceTexture=Xe}}}}for(let Ae=0;Ae<R.length;Ae++){const k=T[Ae],ie=R[Ae];k!==null&&ie!==void 0&&ie.update(k,le,l||o)}Qe&&Qe(te,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}const gt=new zf;gt.setAnimationLoop(ht),this.setAnimationLoop=function(te){Qe=te},this.dispose=function(){}}}const Ji=new ui,C_=new yt;function P_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,wf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Ji)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function D_(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=r[y.id];_===void 0&&(g(y),_=u(y),r[y.id]=_,y.addEventListener("dispose",m));const R=x.program;n.updateUBOMapping(y,R);const T=e.render.frame;s[y.id]!==T&&(h(y),s[y.id]=T)}function u(y){const x=f();y.__bindingPointIndex=x;const _=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const x=r[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,w=_.length;T<w;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,S=C.length;b<S;b++){const L=C[b];if(d(L,T,b,R)===!0){const U=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let z=0;for(let W=0;W<V.length;W++){const $=V[W],se=v($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,U+z,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,z),z+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,_,R){const T=y.value,w=x+"_"+_;if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:R[w]=T.clone(),!0;{const C=R[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(y){const x=y.uniforms;let _=0;const R=16;for(let w=0,C=x.length;w<C;w++){const b=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,L=b.length;S<L;S++){const U=b[S],V=Array.isArray(U.value)?U.value:[U.value];for(let z=0,W=V.length;z<W;z++){const $=V[z],se=v($),K=_%R,ae=K%se.boundary,fe=K+ae;_+=ae,fe!==0&&R-fe<se.storage&&(_+=R-fe),U.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=se.storage}}}const T=_%R;return T>0&&(_+=R-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class L_{constructor(e={}){const{canvas:t=Sd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let R=!1;this._outputColorSpace=Bn;let T=0,w=0,C=null,b=-1,S=null;const L=new nn,U=new nn;let V=null;const z=new Ge(0);let W=0,$=t.width,se=t.height,K=1,ae=null,fe=null;const we=new nn(0,0,$,se),Pe=new nn(0,0,$,se);let Qe=!1;const ht=new tc;let gt=!1,te=!1;const le=new yt,Ae=new B,k=new nn,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function Te(){return C===null?K:1}let D=n;function lt(M,I){return t.getContext(M,I)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wl}`),t.addEventListener("webglcontextlost",H,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",Z,!1),D===null){const I="webgl2";if(D=lt(I,M),D===null)throw lt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let We,Xe,Oe,Ft,He,dt,Gt,Bt,P,E,X,re,ue,ne,Ye,Me,$e,Ie,pe,Ee,et,Ve,Re,ot;function N(){We=new Vg(D),We.init(),Ve=new E_(D,We),Xe=new Ng(D,We,e,Ve),Oe=new S_(D,We),Xe.reversedDepthBuffer&&h&&Oe.buffers.depth.setReversed(!0),Ft=new Xg(D),He=new c_,dt=new b_(D,We,Oe,He,Xe,Ve,Ft),Gt=new Og(_),Bt=new Hg(_),P=new Zp(D),Re=new Ig(D,P),E=new Gg(D,P,Ft,Re),X=new Yg(D,E,P,Ft),pe=new $g(D,Xe,dt),Me=new Fg(He),re=new l_(_,Gt,Bt,We,Xe,Re,Me),ue=new P_(_,He),ne=new f_,Ye=new v_(We),Ie=new Lg(_,Gt,Bt,Oe,X,d,c),$e=new M_(_,X,Xe),ot=new D_(D,Ft,Xe,Oe),Ee=new Ug(D,We,Ft),et=new Wg(D,We,Ft),Ft.programs=re.programs,_.capabilities=Xe,_.extensions=We,_.properties=He,_.renderLists=ne,_.shadowMap=$e,_.state=Oe,_.info=Ft}N();const ve=new R_(_,D);this.xr=ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(M){M!==void 0&&(K=M,this.setSize($,se,!1))},this.getSize=function(M){return M.set($,se)},this.setSize=function(M,I,Y=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,se=I,t.width=Math.floor(M*K),t.height=Math.floor(I*K),Y===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set($*K,se*K).floor()},this.setDrawingBufferSize=function(M,I,Y){$=M,se=I,K=Y,t.width=Math.floor(M*Y),t.height=Math.floor(I*Y),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(we)},this.setViewport=function(M,I,Y,q){M.isVector4?we.set(M.x,M.y,M.z,M.w):we.set(M,I,Y,q),Oe.viewport(L.copy(we).multiplyScalar(K).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,I,Y,q){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,I,Y,q),Oe.scissor(U.copy(Pe).multiplyScalar(K).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(M){Oe.setScissorTest(Qe=M)},this.setOpaqueSort=function(M){ae=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,Y=!0){let q=0;if(M){let O=!1;if(C!==null){const he=C.texture.format;O=he===Zl||he===Kl||he===jl}if(O){const he=C.texture.type,j=he===jn||he===Xi||he===Or||he===Ls||he===$l||he===Yl,me=Ie.getClearColor(),ye=Ie.getClearAlpha(),Be=me.r,je=me.g,ke=me.b;j?(g[0]=Be,g[1]=je,g[2]=ke,g[3]=ye,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Be,v[1]=je,v[2]=ke,v[3]=ye,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}I&&(q|=D.DEPTH_BUFFER_BIT),Y&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",H,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),Ie.dispose(),ne.dispose(),Ye.dispose(),He.dispose(),Gt.dispose(),Bt.dispose(),X.dispose(),Re.dispose(),ot.dispose(),re.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",rn),ve.removeEventListener("sessionend",jr),di.stop()};function H(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=Ft.autoReset,I=$e.enabled,Y=$e.autoUpdate,q=$e.needsUpdate,O=$e.type;N(),Ft.autoReset=M,$e.enabled=I,$e.autoUpdate=Y,$e.needsUpdate=q,$e.type=O}function Z(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Q(M){const I=M.target;I.removeEventListener("dispose",Q),Se(I)}function Se(M){Ze(M),He.remove(M)}function Ze(M){const I=He.get(M).programs;I!==void 0&&(I.forEach(function(Y){re.releaseProgram(Y)}),M.isShaderMaterial&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,Y,q,O,he){I===null&&(I=ie);const j=O.isMesh&&O.matrixWorld.determinant()<0,me=qe(M,I,Y,q,O);Oe.setMaterial(q,j);let ye=Y.index,Be=1;if(q.wireframe===!0){if(ye=E.getWireframeAttribute(Y),ye===void 0)return;Be=2}const je=Y.drawRange,ke=Y.attributes.position;let at=je.start*Be,ut=(je.start+je.count)*Be;he!==null&&(at=Math.max(at,he.start*Be),ut=Math.min(ut,(he.start+he.count)*Be)),ye!==null?(at=Math.max(at,0),ut=Math.min(ut,ye.count)):ke!=null&&(at=Math.max(at,0),ut=Math.min(ut,ke.count));const Tt=ut-at;if(Tt<0||Tt===1/0)return;Re.setup(O,q,me,Y,ye);let mt,Mt=Ee;if(ye!==null&&(mt=P.get(ye),Mt=et,Mt.setIndex(mt)),O.isMesh)q.wireframe===!0?(Oe.setLineWidth(q.wireframeLinewidth*Te()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(O.isLine){let Ce=q.linewidth;Ce===void 0&&(Ce=1),Oe.setLineWidth(Ce*Te()),O.isLineSegments?Mt.setMode(D.LINES):O.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else O.isPoints?Mt.setMode(D.POINTS):O.isSprite&&Mt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Mt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ce=O._multiDrawStarts,_t=O._multiDrawCounts,rt=O._multiDrawCount,$t=ye?P.get(ye).bytesPerElement:1,kn=He.get(q).currentProgram.getUniforms();for(let vt=0;vt<rt;vt++)kn.setValue(D,"_gl_DrawID",vt),Mt.render(Ce[vt]/$t,_t[vt])}else if(O.isInstancedMesh)Mt.renderInstances(at,Tt,O.count);else if(Y.isInstancedBufferGeometry){const Ce=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_t=Math.min(Y.instanceCount,Ce);Mt.renderInstances(at,Tt,_t)}else Mt.render(at,Tt)};function Rt(M,I,Y){M.transparent===!0&&M.side===xn&&M.forceSinglePass===!1?(M.side=Fn,M.needsUpdate=!0,it(M,I,Y),M.side=ci,M.needsUpdate=!0,it(M,I,Y),M.side=xn):it(M,I,Y)}this.compile=function(M,I,Y=null){Y===null&&(Y=M),p=Ye.get(Y),p.init(I),x.push(p),Y.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==Y&&M.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const q=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const he=O.material;if(he)if(Array.isArray(he))for(let j=0;j<he.length;j++){const me=he[j];Rt(me,Y,O),q.add(me)}else Rt(he,Y,O),q.add(he)}),p=x.pop(),q},this.compileAsync=function(M,I,Y=null){const q=this.compile(M,I,Y);return new Promise(O=>{function he(){if(q.forEach(function(j){He.get(j).currentProgram.isReady()&&q.delete(j)}),q.size===0){O(M);return}setTimeout(he,10)}We.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Lt=null;function Tn(M){Lt&&Lt(M)}function rn(){di.stop()}function jr(){di.start()}const di=new zf;di.setAnimationLoop(Tn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(M){Lt=M,ve.setAnimationLoop(M),M===null?di.stop():di.start()},ve.addEventListener("sessionstart",rn),ve.addEventListener("sessionend",jr),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(I),I=ve.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,I,C),p=Ye.get(M,x.length),p.init(I),x.push(p),le.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ht.setFromProjectionMatrix(le,li,I.reversedDepth),te=this.localClippingEnabled,gt=Me.init(this.clippingPlanes,te),m=ne.get(M,y.length),m.init(),y.push(m),ve.enabled===!0&&ve.isPresenting===!0){const he=_.xr.getDepthSensingMesh();he!==null&&Kr(he,I,-1/0,_.sortObjects)}Kr(M,I,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,fe),ge=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,ge&&Ie.addToRenderList(m,M),this.info.render.frame++,gt===!0&&Me.beginShadows();const Y=p.state.shadowsArray;$e.render(Y,M,I),gt===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(p.setupLights(),I.isArrayCamera){const he=I.cameras;if(O.length>0)for(let j=0,me=he.length;j<me;j++){const ye=he[j];Xs(q,O,M,ye)}ge&&Ie.render(M);for(let j=0,me=he.length;j<me;j++){const ye=he[j];Ws(m,M,ye,ye.viewport)}}else O.length>0&&Xs(q,O,M,I),ge&&Ie.render(M),Ws(m,M,I);C!==null&&w===0&&(dt.updateMultisampleRenderTarget(C),dt.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(_,M,I),Re.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],gt===!0&&Me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Kr(M,I,Y,q){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ht.intersectsSprite(M)){q&&k.setFromMatrixPosition(M.matrixWorld).applyMatrix4(le);const j=X.update(M),me=M.material;me.visible&&m.push(M,j,me,Y,k.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ht.intersectsObject(M))){const j=X.update(M),me=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),k.copy(M.boundingSphere.center)):(j.boundingSphere===null&&j.computeBoundingSphere(),k.copy(j.boundingSphere.center)),k.applyMatrix4(M.matrixWorld).applyMatrix4(le)),Array.isArray(me)){const ye=j.groups;for(let Be=0,je=ye.length;Be<je;Be++){const ke=ye[Be],at=me[ke.materialIndex];at&&at.visible&&m.push(M,j,at,Y,k.z,ke)}}else me.visible&&m.push(M,j,me,Y,k.z,null)}}const he=M.children;for(let j=0,me=he.length;j<me;j++)Kr(he[j],I,Y,q)}function Ws(M,I,Y,q){const O=M.opaque,he=M.transmissive,j=M.transparent;p.setupLightsView(Y),gt===!0&&Me.setGlobalState(_.clippingPlanes,Y),q&&Oe.viewport(L.copy(q)),O.length>0&&ce(O,I,Y),he.length>0&&ce(he,I,Y),j.length>0&&ce(j,I,Y),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Xs(M,I,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?hn:jn,minFilter:Ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const he=p.state.transmissionRenderTarget[q.id],j=q.viewport||L;he.setSize(j.z*_.transmissionResolutionScale,j.w*_.transmissionResolutionScale);const me=_.getRenderTarget(),ye=_.getActiveCubeFace(),Be=_.getActiveMipmapLevel();_.setRenderTarget(he),_.getClearColor(z),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),ge&&Ie.render(Y);const je=_.toneMapping;_.toneMapping=Wi;const ke=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),gt===!0&&Me.setGlobalState(_.clippingPlanes,q),ce(M,Y,q),dt.updateMultisampleRenderTarget(he),dt.updateRenderTargetMipmap(he),We.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let ut=0,Tt=I.length;ut<Tt;ut++){const mt=I[ut],Mt=mt.object,Ce=mt.geometry,_t=mt.material,rt=mt.group;if(_t.side===xn&&Mt.layers.test(q.layers)){const $t=_t.side;_t.side=Fn,_t.needsUpdate=!0,xe(Mt,Y,q,Ce,_t,rt),_t.side=$t,_t.needsUpdate=!0,at=!0}}at===!0&&(dt.updateMultisampleRenderTarget(he),dt.updateRenderTargetMipmap(he))}_.setRenderTarget(me,ye,Be),_.setClearColor(z,W),ke!==void 0&&(q.viewport=ke),_.toneMapping=je}function ce(M,I,Y){const q=I.isScene===!0?I.overrideMaterial:null;for(let O=0,he=M.length;O<he;O++){const j=M[O],me=j.object,ye=j.geometry,Be=j.group;let je=j.material;je.allowOverride===!0&&q!==null&&(je=q),me.layers.test(Y.layers)&&xe(me,I,Y,ye,je,Be)}}function xe(M,I,Y,q,O,he){M.onBeforeRender(_,I,Y,q,O,he),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(_,I,Y,q,M,he),O.transparent===!0&&O.side===xn&&O.forceSinglePass===!1?(O.side=Fn,O.needsUpdate=!0,_.renderBufferDirect(Y,I,q,O,M,he),O.side=ci,O.needsUpdate=!0,_.renderBufferDirect(Y,I,q,O,M,he),O.side=xn):_.renderBufferDirect(Y,I,q,O,M,he),M.onAfterRender(_,I,Y,q,O,he)}function it(M,I,Y){I.isScene!==!0&&(I=ie);const q=He.get(M),O=p.state.lights,he=p.state.shadowsArray,j=O.state.version,me=re.getParameters(M,O.state,he,I,Y),ye=re.getProgramCacheKey(me);let Be=q.programs;q.environment=M.isMeshStandardMaterial?I.environment:null,q.fog=I.fog,q.envMap=(M.isMeshStandardMaterial?Bt:Gt).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Be===void 0&&(M.addEventListener("dispose",Q),Be=new Map,q.programs=Be);let je=Be.get(ye);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===j)return tt(M,me),je}else me.uniforms=re.getUniforms(M),M.onBeforeCompile(me,_),je=re.acquireProgram(me,ye),Be.set(ye,je),q.uniforms=me.uniforms;const ke=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ke.clippingPlanes=Me.uniform),tt(M,me),q.needsLights=Ut(M),q.lightsStateVersion=j,q.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=je,q.uniformsList=null,je}function ct(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Oo.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function tt(M,I){const Y=He.get(M);Y.outputColorSpace=I.outputColorSpace,Y.batching=I.batching,Y.batchingColor=I.batchingColor,Y.instancing=I.instancing,Y.instancingColor=I.instancingColor,Y.instancingMorph=I.instancingMorph,Y.skinning=I.skinning,Y.morphTargets=I.morphTargets,Y.morphNormals=I.morphNormals,Y.morphColors=I.morphColors,Y.morphTargetsCount=I.morphTargetsCount,Y.numClippingPlanes=I.numClippingPlanes,Y.numIntersection=I.numClipIntersection,Y.vertexAlphas=I.vertexAlphas,Y.vertexTangents=I.vertexTangents,Y.toneMapping=I.toneMapping}function qe(M,I,Y,q,O){I.isScene!==!0&&(I=ie),dt.resetTextureUnits();const he=I.fog,j=q.isMeshStandardMaterial?I.environment:null,me=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$i,ye=(q.isMeshStandardMaterial?Bt:Gt).get(q.envMap||j),Be=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,je=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,ut=!!Y.morphAttributes.color;let Tt=Wi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=_.toneMapping);const mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=mt!==void 0?mt.length:0,Ce=He.get(q),_t=p.state.lights;if(gt===!0&&(te===!0||M!==S)){const qt=M===S&&q.id===b;Me.setState(q,M,qt)}let rt=!1;q.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==_t.state.version||Ce.outputColorSpace!==me||O.isBatchedMesh&&Ce.batching===!1||!O.isBatchedMesh&&Ce.batching===!0||O.isBatchedMesh&&Ce.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ce.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ce.instancing===!1||!O.isInstancedMesh&&Ce.instancing===!0||O.isSkinnedMesh&&Ce.skinning===!1||!O.isSkinnedMesh&&Ce.skinning===!0||O.isInstancedMesh&&Ce.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ce.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ce.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ce.instancingMorph===!1&&O.morphTexture!==null||Ce.envMap!==ye||q.fog===!0&&Ce.fog!==he||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Me.numPlanes||Ce.numIntersection!==Me.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==je||Ce.morphTargets!==ke||Ce.morphNormals!==at||Ce.morphColors!==ut||Ce.toneMapping!==Tt||Ce.morphTargetsCount!==Mt)&&(rt=!0):(rt=!0,Ce.__version=q.version);let $t=Ce.currentProgram;rt===!0&&($t=it(q,I,O));let kn=!1,vt=!1,Dn=!1;const Nt=$t.getUniforms(),ln=Ce.uniforms;if(Oe.useProgram($t.program)&&(kn=!0,vt=!0,Dn=!0),q.id!==b&&(b=q.id,vt=!0),kn||S!==M){Oe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Nt.setValue(D,"projectionMatrix",M.projectionMatrix),Nt.setValue(D,"viewMatrix",M.matrixWorldInverse);const jt=Nt.map.cameraPosition;jt!==void 0&&jt.setValue(D,Ae.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&Nt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Nt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,vt=!0,Dn=!0)}if(O.isSkinnedMesh){Nt.setOptional(D,O,"bindMatrix"),Nt.setOptional(D,O,"bindMatrixInverse");const qt=O.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Nt.setValue(D,"boneTexture",qt.boneTexture,dt))}O.isBatchedMesh&&(Nt.setOptional(D,O,"batchingTexture"),Nt.setValue(D,"batchingTexture",O._matricesTexture,dt),Nt.setOptional(D,O,"batchingIdTexture"),Nt.setValue(D,"batchingIdTexture",O._indirectTexture,dt),Nt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Nt.setValue(D,"batchingColorTexture",O._colorsTexture,dt));const en=Y.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&pe.update(O,Y,$t),(vt||Ce.receiveShadow!==O.receiveShadow)&&(Ce.receiveShadow=O.receiveShadow,Nt.setValue(D,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(ln.envMap.value=ye,ln.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&I.environment!==null&&(ln.envMapIntensity.value=I.environmentIntensity),vt&&(Nt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&Ne(ln,Dn),he&&q.fog===!0&&ue.refreshFogUniforms(ln,he),ue.refreshMaterialUniforms(ln,q,K,se,p.state.transmissionRenderTarget[M.id]),Oo.upload(D,ct(Ce),ln,dt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Oo.upload(D,ct(Ce),ln,dt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Nt.setValue(D,"center",O.center),Nt.setValue(D,"modelViewMatrix",O.modelViewMatrix),Nt.setValue(D,"normalMatrix",O.normalMatrix),Nt.setValue(D,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const qt=q.uniformsGroups;for(let jt=0,Gn=qt.length;jt<Gn;jt++){const Ln=qt[jt];ot.update(Ln,$t),ot.bind(Ln,$t)}}return $t}function Ne(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Ut(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,I,Y){const q=He.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),He.get(M.texture).__webglTexture=I,He.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const Y=He.get(M);Y.__webglFramebuffer=I,Y.__useDefaultFramebuffer=I===void 0};const Dt=D.createFramebuffer();this.setRenderTarget=function(M,I=0,Y=0){C=M,T=I,w=Y;let q=!0,O=null,he=!1,j=!1;if(M){const ye=He.get(M);if(ye.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(ye.__webglFramebuffer===void 0)dt.setupRenderTarget(M);else if(ye.__hasExternalTextures)dt.rebindTextures(M,He.get(M.texture).__webglTexture,He.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ke=M.depthTexture;if(ye.__boundDepthTexture!==ke){if(ke!==null&&He.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(M)}}const Be=M.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(j=!0);const je=He.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(je[I])?O=je[I][Y]:O=je[I],he=!0):M.samples>0&&dt.useMultisampledRTT(M)===!1?O=He.get(M).__webglMultisampledFramebuffer:Array.isArray(je)?O=je[Y]:O=je,L.copy(M.viewport),U.copy(M.scissor),V=M.scissorTest}else L.copy(we).multiplyScalar(K).floor(),U.copy(Pe).multiplyScalar(K).floor(),V=Qe;if(Y!==0&&(O=Dt),Oe.bindFramebuffer(D.FRAMEBUFFER,O)&&q&&Oe.drawBuffers(M,O),Oe.viewport(L),Oe.scissor(U),Oe.setScissorTest(V),he){const ye=He.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,ye.__webglTexture,Y)}else if(j){const ye=I;for(let Be=0;Be<M.textures.length;Be++){const je=He.get(M.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,je.__webglTexture,Y,ye)}}else if(M!==null&&Y!==0){const ye=He.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(M,I,Y,q,O,he,j,me=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&j!==void 0&&(ye=ye[j]),ye){Oe.bindFramebuffer(D.FRAMEBUFFER,ye);try{const Be=M.textures[me],je=Be.format,ke=Be.type;if(!Xe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-q&&Y>=0&&Y<=M.height-O&&(M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me),D.readPixels(I,Y,q,O,Ve.convert(je),Ve.convert(ke),he))}finally{const Be=C!==null?He.get(C).__webglFramebuffer:null;Oe.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(M,I,Y,q,O,he,j,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&j!==void 0&&(ye=ye[j]),ye)if(I>=0&&I<=M.width-q&&Y>=0&&Y<=M.height-O){Oe.bindFramebuffer(D.FRAMEBUFFER,ye);const Be=M.textures[me],je=Be.format,ke=Be.type;if(!Xe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.bufferData(D.PIXEL_PACK_BUFFER,he.byteLength,D.STREAM_READ),M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me),D.readPixels(I,Y,q,O,Ve.convert(je),Ve.convert(ke),0);const ut=C!==null?He.get(C).__webglFramebuffer:null;Oe.bindFramebuffer(D.FRAMEBUFFER,ut);const Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bd(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,at),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,he),D.deleteBuffer(at),D.deleteSync(Tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,Y=0){const q=Math.pow(2,-Y),O=Math.floor(M.image.width*q),he=Math.floor(M.image.height*q),j=I!==null?I.x:0,me=I!==null?I.y:0;dt.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,j,me,O,he),Oe.unbindTexture()};const Xt=D.createFramebuffer(),xt=D.createFramebuffer();this.copyTextureToTexture=function(M,I,Y=null,q=null,O=0,he=null){he===null&&(O!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=O,O=0):he=0);let j,me,ye,Be,je,ke,at,ut,Tt;const mt=M.isCompressedTexture?M.mipmaps[he]:M.image;if(Y!==null)j=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,Be=Y.min.x,je=Y.min.y,ke=Y.isBox3?Y.min.z:0;else{const en=Math.pow(2,-O);j=Math.floor(mt.width*en),me=Math.floor(mt.height*en),M.isDataArrayTexture?ye=mt.depth:M.isData3DTexture?ye=Math.floor(mt.depth*en):ye=1,Be=0,je=0,ke=0}q!==null?(at=q.x,ut=q.y,Tt=q.z):(at=0,ut=0,Tt=0);const Mt=Ve.convert(I.format),Ce=Ve.convert(I.type);let _t;I.isData3DTexture?(dt.setTexture3D(I,0),_t=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(dt.setTexture2DArray(I,0),_t=D.TEXTURE_2D_ARRAY):(dt.setTexture2D(I,0),_t=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),kn=D.getParameter(D.UNPACK_SKIP_PIXELS),vt=D.getParameter(D.UNPACK_SKIP_ROWS),Dn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ke);const Nt=M.isDataArrayTexture||M.isData3DTexture,ln=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const en=He.get(M),qt=He.get(I),jt=He.get(en.__renderTarget),Gn=He.get(qt.__renderTarget);Oe.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),Oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Ln=0;Ln<ye;Ln++)Nt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(M).__webglTexture,O,ke+Ln),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(I).__webglTexture,he,Tt+Ln)),D.blitFramebuffer(Be,je,j,me,at,ut,j,me,D.DEPTH_BUFFER_BIT,D.NEAREST);Oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||He.has(M)){const en=He.get(M),qt=He.get(I);Oe.bindFramebuffer(D.READ_FRAMEBUFFER,Xt),Oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,xt);for(let jt=0;jt<ye;jt++)Nt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,O,ke+jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,O),ln?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,he,Tt+jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,he),O!==0?D.blitFramebuffer(Be,je,j,me,at,ut,j,me,D.COLOR_BUFFER_BIT,D.NEAREST):ln?D.copyTexSubImage3D(_t,he,at,ut,Tt+jt,Be,je,j,me):D.copyTexSubImage2D(_t,he,at,ut,Be,je,j,me);Oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ln?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(_t,he,at,ut,Tt,j,me,ye,Mt,Ce,mt.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(_t,he,at,ut,Tt,j,me,ye,Mt,mt.data):D.texSubImage3D(_t,he,at,ut,Tt,j,me,ye,Mt,Ce,mt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,he,at,ut,j,me,Mt,Ce,mt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,he,at,ut,mt.width,mt.height,Mt,mt.data):D.texSubImage2D(D.TEXTURE_2D,he,at,ut,j,me,Mt,Ce,mt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kn),D.pixelStorei(D.UNPACK_SKIP_ROWS,vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dn),he===0&&I.generateMipmaps&&D.generateMipmap(_t),Oe.unbindTexture()},this.initRenderTarget=function(M){He.get(M).__webglFramebuffer===void 0&&dt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?dt.setTextureCube(M,0):M.isData3DTexture?dt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?dt.setTexture2DArray(M,0):dt.setTexture2D(M,0),Oe.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,Oe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}class I_ extends Wp{constructor(e){super(e),this.type=hn}parse(e){const o=function(C,b){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(b||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(b||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(b||""))}},f=function(C,b,S){b=b||1024;let U=C.pos,V=-1,z=0,W="",$=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));for(;0>(V=$.indexOf(`
`))&&z<b&&U<C.byteLength;)W+=$,z+=$.length,U+=128,$+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(U,U+128)));return-1<V?(C.pos+=z+V+1,W+$.slice(0,V)):!1},h=function(C){const b=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,V=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,z={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let W,$;for((C.pos>=C.byteLength||!(W=f(C)))&&o(1,"no header found"),($=W.match(b))||o(3,"bad initial token"),z.valid|=1,z.programtype=$[1],z.string+=W+`
`;W=f(C),W!==!1;){if(z.string+=W+`
`,W.charAt(0)==="#"){z.comments+=W+`
`;continue}if(($=W.match(S))&&(z.gamma=parseFloat($[1])),($=W.match(L))&&(z.exposure=parseFloat($[1])),($=W.match(U))&&(z.valid|=2,z.format=$[1]),($=W.match(V))&&(z.valid|=4,z.height=parseInt($[1],10),z.width=parseInt($[2],10)),z.valid&2&&z.valid&4)break}return z.valid&2||o(3,"missing format specifier"),z.valid&4||o(3,"missing image size specifier"),z},d=function(C,b,S){const L=b;if(L<8||L>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);L!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");const U=new Uint8Array(4*b*S);U.length||o(4,"unable to allocate buffer space");let V=0,z=0;const W=4*L,$=new Uint8Array(4),se=new Uint8Array(W);let K=S;for(;K>0&&z<C.byteLength;){z+4>C.byteLength&&o(1),$[0]=C[z++],$[1]=C[z++],$[2]=C[z++],$[3]=C[z++],($[0]!=2||$[1]!=2||($[2]<<8|$[3])!=L)&&o(3,"bad rgbe scanline format");let ae=0,fe;for(;ae<W&&z<C.byteLength;){fe=C[z++];const Pe=fe>128;if(Pe&&(fe-=128),(fe===0||ae+fe>W)&&o(3,"bad scanline data"),Pe){const Qe=C[z++];for(let ht=0;ht<fe;ht++)se[ae++]=Qe}else se.set(C.subarray(z,z+fe),ae),ae+=fe,z+=fe}const we=L;for(let Pe=0;Pe<we;Pe++){let Qe=0;U[V]=se[Pe+Qe],Qe+=L,U[V+1]=se[Pe+Qe],Qe+=L,U[V+2]=se[Pe+Qe],Qe+=L,U[V+3]=se[Pe+Qe],V+=4}K--}return U},g=function(C,b,S,L){const U=C[b+3],V=Math.pow(2,U-128)/255;S[L+0]=C[b+0]*V,S[L+1]=C[b+1]*V,S[L+2]=C[b+2]*V,S[L+3]=1},v=function(C,b,S,L){const U=C[b+3],V=Math.pow(2,U-128)/255;S[L+0]=oo.toHalfFloat(Math.min(C[b+0]*V,65504)),S[L+1]=oo.toHalfFloat(Math.min(C[b+1]*V,65504)),S[L+2]=oo.toHalfFloat(Math.min(C[b+2]*V,65504)),S[L+3]=oo.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=h(m),y=p.width,x=p.height,_=d(m.subarray(m.pos),y,x);let R,T,w;switch(this.type){case Vn:w=_.length/4;const C=new Float32Array(w*4);for(let S=0;S<w;S++)g(_,S*4,C,S*4);R=C,T=Vn;break;case hn:w=_.length/4;const b=new Uint16Array(w*4);for(let S=0;S<w;S++)v(_,S*4,b,S*4);R=b,T=hn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:x,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case Vn:case hn:o.colorSpace=$i,o.minFilter=Cn,o.magFilter=Cn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}}const A=256,ys=2,Bl=2,Eu=4,Tu=4,wu=4,Au=4,cs=4,ka=8,Bo="'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo','NanumGothic',sans-serif";function cc(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Mn(i=A,e=A){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Vt(i,e){const t=Math.round(Xo.clamp(i,0,1)*255),n=Math.round(Xo.clamp(e,0,1)*255);return`rgb(255,${t},${n})`}function zs(i,e=2.2){const t=i.width,n=i.height,r=i.getContext("2d").getImageData(0,0,t,n).data,s=Mn(t,n),o=s.getContext("2d"),a=o.createImageData(t,n),c=(l,u)=>r[((u+n)%n*t+(l+t)%t)*4];for(let l=0;l<n;l++)for(let u=0;u<t;u++){const f=(c(u+1,l)-c(u-1,l))/255,h=(c(u,l+1)-c(u,l-1))/255;let d=-f*e,g=h*e,v=1;const m=Math.hypot(d,g,v)||1;d/=m,g/=m,v/=m;const p=(l*t+u)*4;a.data[p]=Math.round((d*.5+.5)*255),a.data[p+1]=Math.round((g*.5+.5)*255),a.data[p+2]=Math.round((v*.5+.5)*255),a.data[p+3]=255}return o.putImageData(a,0,0),s}function Hi(i,e,t,n,r,s=.08,o=255,a=0){for(let c=0;c<r;c++){const l=n()*e,u=n()*t,f=.6+n()*1.8,h=n()>.5;i.fillStyle=h?`rgba(${o},${o},${o},${s*n()})`:`rgba(${a},${a},${a},${s*n()})`,i.fillRect(l,u,f,f)}}function Ei(i,e,{srgb:t=!1,repeat:n=!0}={}){const r=new np(i);return t&&(r.colorSpace=Bn),n?(r.wrapS=Ds,r.wrapT=Ds):(r.wrapS=ni,r.wrapT=ni),r.magFilter=Cn,r.minFilter=Ri,r.generateMipmaps=!0,r.anisotropy=Math.min(16,e?.capabilities?.getMaxAnisotropy?.()||1),r.needsUpdate=!0,r}function U_(){const i=Mn(),e=Mn(),t=Mn();return{A:i,H:e,O:t,a:i.getContext("2d"),h:e.getContext("2d"),o:t.getContext("2d")}}function kt(i,e,t=185,n=.86,r=0){i.a.fillStyle=e,i.a.fillRect(0,0,A,A),i.h.fillStyle=`rgb(${t},${t},${t})`,i.h.fillRect(0,0,A,A),i.o.fillStyle=Vt(n,r),i.o.fillRect(0,0,A,A)}function wr(i,e,t=32,n=16){const r=i.a,s=i.h;for(let o=0;o*n<A;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<A+t;l+=t){const u=l+c,f=e();f>.5?r.fillStyle=`rgba(255,255,255,${.02+f*.08})`:r.fillStyle=`rgba(55,40,28,${.03+(1-f)*.1})`,r.fillRect(u+1.5,a+1.5,t-3,n-3);const h=Math.round(150+e()*70);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(u+1.5,a+1.5,t-3,n-3)}r.fillStyle="rgba(52,46,40,0.5)",r.fillRect(0,a,A,2),s.fillStyle="rgb(78,78,78)",s.fillRect(0,a,A,2)}for(let o=0;o*n<A;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<A+c;l+=t)r.fillStyle="rgba(52,46,40,0.45)",r.fillRect(l,a,1.6,n),s.fillStyle="rgb(84,84,84)",s.fillRect(l,a,1.6,n)}}function Ru(i,e,t=32,n=.32){const r=i.a,s=i.h;for(let o=0;o<A;o+=t)for(let a=0;a<A;a+=t){const c=e();r.fillStyle=c>.5?`rgba(255,255,255,${.02+c*.06})`:`rgba(40,44,48,${.02+(1-c)*.08})`,r.fillRect(a+1,o+1,t-2,t-2);const l=Math.round(150+e()*60);s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(a+1,o+1,t-2,t-2)}r.fillStyle=`rgba(60,62,60,${n})`,s.fillStyle="rgb(82,82,82)";for(let o=0;o<A;o+=t)r.fillRect(0,o,A,2),s.fillRect(0,o,A,2);for(let o=0;o<A;o+=t)r.fillRect(o,0,2,A),s.fillRect(o,0,2,A)}function us(i,e,t=64,n=32){const r=i.a,s=i.h;for(let o=0;o*n<A;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<A+t;l+=t){const u=e();r.fillStyle=u>.5?`rgba(255,255,255,${.02+u*.07})`:`rgba(60,55,48,${.03+(1-u)*.09})`,r.fillRect(l+c+2,a+2,t-4,n-4);const f=Math.round(140+e()*65);s.fillStyle=`rgb(${f},${f},${f})`,s.fillRect(l+c+2,a+2,t-4,n-4)}r.fillStyle="rgba(88,82,72,0.4)",r.fillRect(0,a,A,2),s.fillStyle="rgb(72,72,72)",s.fillRect(0,a,A,2)}for(let o=0;o*n<A;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<A+c;l+=t)r.fillStyle="rgba(88,82,72,0.35)",r.fillRect(l,a,2,n),s.fillStyle="rgb(80,80,80)",s.fillRect(l,a,2,n)}}function Ar(i,e,t=128,n=!0){const r=i.a,s=i.h;for(let o=0;o<26;o++){const a=e()*A,c=e()*A,l=12+e()*38;r.fillStyle=e()>.5?"rgba(255,252,245,0.08)":"rgba(80,74,66,0.06)",r.beginPath(),r.arc(a,c,l,0,Math.PI*2),r.fill()}if(n){r.strokeStyle="rgba(92,86,76,0.32)",r.lineWidth=2,s.strokeStyle="rgb(95,95,95)",s.lineWidth=2;for(let o=0;o<A;o+=t)r.beginPath(),r.moveTo(0,o),r.lineTo(A,o),r.stroke(),r.beginPath(),r.moveTo(o,0),r.lineTo(o,A),r.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(A,o),s.stroke(),s.beginPath(),s.moveTo(o,0),s.lineTo(o,A),s.stroke()}}function Cu(i,e){const t=i.a,n=i.h;for(let r=0;r<A;r+=16)t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(r,0,6,A),t.fillStyle="rgba(30,36,40,0.18)",t.fillRect(r+10,0,5,A),n.fillStyle="rgb(226,226,226)",n.fillRect(r,0,6,A),n.fillStyle="rgb(134,134,134)",n.fillRect(r+10,0,5,A);for(let r=0;r<16;r++)t.fillStyle=`rgba(70,64,56,${.04+e()*.05})`,t.fillRect(e()*A,0,3+e()*5,A)}function $n(i,e){const t=i.a;for(let n=0;n<10;n++){const r=e()*A,s=4+e()*10,o=90+e()*110,a=t.createLinearGradient(0,o,0,A);a.addColorStop(0,"rgba(54,48,40,0)"),a.addColorStop(.3,`rgba(54,48,40,${.035+e()*.05})`),a.addColorStop(1,"rgba(40,36,30,0.02)"),t.fillStyle=a,t.fillRect(r,o,s,A-o)}}function Ct(i,e,t,n,r,s={}){const{a:o,h:a,o:c}=i,l=s.frameW??6,u=s.frame??"#4a4138",f=s.frameHi??"#8d8475",h=s.mullionsX??1,d=s.mullionsY??0,g=s.glass??["#9cb7cf","#587792","#31485c"];o.fillStyle=u,o.fillRect(e-l,t-l,n+2*l,r+2*l),o.fillStyle=f,o.fillRect(e-l,t-l,n+2*l,2),o.fillRect(e-l,t-l,2,r+2*l);const v=o.createLinearGradient(0,t,0,t+r);v.addColorStop(0,g[0]),v.addColorStop(.45,g[1]),v.addColorStop(1,g[2]),o.fillStyle=v,o.fillRect(e,t,n,r),o.save(),o.beginPath(),o.rect(e,t,n,r),o.clip(),o.globalAlpha=.16,o.fillStyle="#eaf4ff";const m=e+n*(.12+(s.streak??.18)*n);if(o.beginPath(),o.moveTo(m,t),o.lineTo(m+n*.22,t),o.lineTo(m-n*.14,t+r),o.lineTo(m-n*.36,t+r),o.closePath(),o.fill(),o.globalAlpha=.12,o.fillStyle="#0b1723",o.fillRect(e,t+r*.7,n,r*.3),s.warm){const p=o.createLinearGradient(0,t,0,t+r);p.addColorStop(0,"rgba(247,214,154,0.72)"),p.addColorStop(.5,"rgba(208,142,74,0.5)"),p.addColorStop(1,"rgba(92,58,34,0.5)"),o.fillStyle=p,o.fillRect(e,t,n,r),o.globalAlpha=.35,o.fillStyle="#3a2a1c";for(let y=t+r*.4;y<t+r;y+=26)o.fillRect(e+4,y,n-8,3)}if(o.restore(),s.blinds){const p=r*(.26+(s.blindDepth??.2)*.25);o.fillStyle=s.blindColor||"rgba(226,224,216,0.8)",o.fillRect(e,t,n,p);for(let y=t+4;y<t+p;y+=7)o.fillStyle="rgba(74,80,86,0.32)",o.fillRect(e,y,n,1.6);c.fillStyle=Vt(.55,.1),c.fillRect(e,t,n,p)}if(s.curtain){o.fillStyle=s.curtain;const p=n*.23;o.fillRect(e,t,p,r),o.fillRect(e+n-p,t,p,r),o.fillStyle="rgba(60,48,36,0.18)";for(let y=1;y<4;y++)o.fillRect(e+p*y/4,t,2,r),o.fillRect(e+n-p+p*y/4,t,2,r);c.fillStyle=Vt(.85,0),c.fillRect(e,t,p,r),c.fillRect(e+n-p,t,p,r)}o.fillStyle=u;for(let p=1;p<=h;p++){const y=e+n*p/(h+1);o.fillRect(y-l/2,t,l-1,r)}for(let p=1;p<=d;p++){const y=t+r*p/(d+1);o.fillRect(e,y-l/2,n,l-1)}a.fillStyle="rgb(54,54,54)",a.fillRect(e,t,n,r),a.fillStyle="rgb(208,208,208)",a.fillRect(e-l,t-l,n+2*l,4),a.fillRect(e-l,t-l,4,r+2*l),a.fillRect(e+n+l-4,t-l,4,r+2*l),a.fillRect(e-l,t+r+l-4,n+2*l,4);for(let p=1;p<=h;p++){const y=e+n*p/(h+1);a.fillStyle="rgb(196,196,196)",a.fillRect(y-l/2,t,l-1,r)}for(let p=1;p<=d;p++){const y=t+r*p/(d+1);a.fillStyle="rgb(196,196,196)",a.fillRect(e,y-l/2,n,l-1)}if(c.fillStyle=Vt(.08,.65),c.fillRect(e,t,n,r),c.fillStyle=Vt(.46,.38),c.fillRect(e-l,t-l,n+2*l,l),c.fillRect(e-l,t+r,n+2*l,l),s.sill!==!1&&(o.fillStyle=s.sillColor||"#b8ae9e",o.fillRect(e-l-4,t+r+l,n+2*l+8,7),o.fillStyle="rgba(36,30,24,0.24)",o.fillRect(e-l-4,t+r+l+7,n+2*l+8,5),a.fillStyle="rgb(224,224,224)",a.fillRect(e-l-4,t+r+l,n+2*l+8,7),c.fillStyle=Vt(.72,.05),c.fillRect(e-l-4,t+r+l,n+2*l+8,7)),s.ac){let x=e+n-44+4,_=t+r+l+16;if(_+32>A-8&&(_=Math.max(t+6,t+r-32-8),x=e>62?e-l-44-6:e+n+l+4),x>=4&&x+44<=A-4){o.fillStyle="rgba(30,26,22,0.25)",o.fillRect(x+3,_+4,44,32),o.fillStyle="#dddcd6",o.fillRect(x,_,44,32),o.fillStyle="#b9b9b3",o.fillRect(x+2,_+2,40,3),o.strokeStyle="rgba(70,74,78,0.6)",o.lineWidth=1.6;for(let R=_+9;R<_+32-4;R+=5)o.beginPath(),o.moveTo(x+6,R),o.lineTo(x+44-6,R),o.stroke();o.beginPath(),o.arc(x+44-12,_+32/2+1,7,0,Math.PI*2),o.stroke(),a.fillStyle="rgb(225,225,225)",a.fillRect(x,_,44,32),c.fillStyle=Vt(.42,.35),c.fillRect(x,_,44,32)}}}const Eo="#e1ddd5",Rr="#eae4dd",Pu="#e7e4dd",fs="#e7e1d6",za="#e4dfd5",Du="#d6dade";function N_(i,e,t){const n=U_(),{a:r,h:s,o}=n;if(i==="office")if(e===0)kt(n,"#4f585f",175,.46,.38),Ct(n,12,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.45,blindDepth:.2,warm:t()>.78,sill:!1,streak:t()}),Ct(n,134,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.55,blindDepth:.3,warm:t()>.74,sill:!1,streak:t()}),r.fillStyle="rgba(38,45,52,0.42)",r.fillRect(0,222,A,34),s.fillStyle="rgb(150,150,150)",s.fillRect(0,222,A,34),o.fillStyle=Vt(.32,.55),o.fillRect(0,222,A,34),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(126,0,4,222);else if(e===1)kt(n,Eo,182,.84,0),Ar(n,t,128,!0),r.fillStyle="rgba(255,255,255,0.12)",r.fillRect(0,24,A,4),Ct(n,22,70,212,112,{frame:"#454d54",frameHi:"#9aa3a8",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.35,blindDepth:.35,curtain:t()>.7?"rgba(236,228,208,0.5)":null,sillColor:"#a9a69e",ac:t()>.45,warm:t()>.86}),r.fillStyle="rgba(78,82,84,0.25)",r.fillRect(0,224,A,32),s.fillStyle="rgb(110,110,110)",s.fillRect(0,224,A,4),$n(n,t);else if(e===2){kt(n,Du,178,.5,.36);for(let a=0;a<A;a+=64)r.fillStyle="rgba(40,46,52,0.1)",r.fillRect(a,0,3,A),s.fillStyle="rgb(150,150,150)",s.fillRect(a,0,3,A);Ct(n,26,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,blindDepth:.22,warm:t()>.8,sill:!1}),Ct(n,138,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.6,blindDepth:.15,warm:t()>.72,sill:!1}),r.fillStyle="rgba(30,34,38,0.3)",r.fillRect(0,0,A,8),r.fillRect(0,A-8,A,8)}else kt(n,za,188,.82,0),us(n,t,64,32),Ct(n,40,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.55?"rgba(232,222,202,0.48)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.88}),Ct(n,150,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.35,curtain:t()>.6?"rgba(226,218,202,0.42)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.85}),$n(n,t);else if(i==="commercial")e===0?(kt(n,Rr,180,.9,0),wr(n,t,32,16),Ct(n,30,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.4,blindDepth:.3,curtain:t()>.6?"rgba(238,230,214,0.5)":null,sillColor:"#c5b8a2",ac:t()>.35,warm:t()>.86}),Ct(n,138,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.55,blindDepth:.2,curtain:t()>.5?"rgba(236,226,208,0.45)":null,sillColor:"#c5b8a2",ac:!1,warm:t()>.8}),r.fillStyle="rgba(92,84,72,0.25)",r.fillRect(0,224,A,6),$n(n,t)):e===1?(kt(n,Pu,184,.78,0),Ru(n,t,32,.32),Ct(n,28,46,196,126,{frame:"#636b70",frameHi:"#b9c0c4",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.5,blindDepth:.22,curtain:t()>.5?"rgba(240,232,214,0.45)":null,sillColor:"#b9b6ae",ac:t()>.3,warm:t()>.84}),r.fillStyle="#7c8287",r.fillRect(244,0,6,A),s.fillStyle="rgb(215,215,215)",s.fillRect(244,0,6,A),$n(n,t)):e===2?(kt(n,fs,182,.88,0),Ar(n,t,128,!1),Ct(n,30,44,96,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.6,curtain:"rgba(244,236,216,0.5)",sillColor:"#cfc5b1",ac:t()>.4,warm:t()>.86}),Ct(n,152,44,72,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,226,200,0.48)":null,sillColor:"#cfc5b1",warm:t()>.84}),r.fillStyle="rgba(110,100,84,0.16)",r.fillRect(0,11,A,5),$n(n,t)):(kt(n,"#dfddd7",182,.82,0),r.fillStyle="rgba(70,78,86,0.4)",r.fillRect(16,20,224,34),s.fillStyle="rgb(190,190,190)",s.fillRect(16,20,224,34),Ct(n,16,54,224,140,{frame:"#4e555b",frameHi:"#9a9fa4",frameW:6,mullionsX:3,mullionsY:0,blinds:t()>.4,blindDepth:.34,warm:t()>.8,curtain:t()>.65?"rgba(240,231,212,0.4)":null}),r.fillStyle="rgba(96,92,84,0.28)",r.fillRect(0,206,A,16),$n(n,t));else if(i==="apartment")if(e===0){kt(n,fs,184,.86,0),r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(0,0,A,18),r.fillStyle="rgba(92,82,68,0.22)",r.fillRect(0,A-42,A,16),s.fillStyle="rgb(220,220,220)",s.fillRect(0,0,A,14),s.fillRect(0,A-42,A,12),Ct(n,50,40,156,128,{frame:"#e4dccb",frameHi:"#faf7ee",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.35?"rgba(244,236,218,0.52)":null,blinds:!1,sillColor:"#c8bca7",ac:t()>.42,warm:t()>.87}),r.fillStyle="#7d766a",r.fillRect(8,176,A-16,4);for(let a=14;a<A-10;a+=17)r.fillRect(a,176,2.4,46);s.fillStyle="rgb(212,212,212)",s.fillRect(8,176,A-16,4)}else if(e===1)kt(n,Eo,182,.85,0),Ar(n,t,128,!0),Ct(n,18,66,220,106,{frame:"#d9d2c3",frameHi:"#f5f1e6",frameW:7,mullionsX:2,mullionsY:0,curtain:t()>.3?"rgba(240,232,212,0.48)":null,blinds:t()>.6,sillColor:"#bfb6a4",ac:t()>.4,warm:t()>.9}),r.fillStyle="rgba(86,78,66,0.2)",r.fillRect(0,0,A,14),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,A,12);else if(e===2){kt(n,Pu,182,.8,0),Ru(n,t,32,.22),Ct(n,34,40,108,132,{frame:"#e2dbce",frameHi:"#f8f5ec",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(242,234,214,0.5)",sillColor:"#c4bba8",warm:t()>.86}),Ct(n,164,40,58,184,{frame:"#5c6470",frameHi:"#a8b0b8",frameW:5,mullionsX:0,mullionsY:1,glass:["#a9c1d4","#65849c","#3c5568"],sill:!1,blinds:!1}),r.fillStyle="#8a8377",r.fillRect(12,232,A-24,4);for(let a=18;a<A-12;a+=16)r.fillRect(a,196,2.4,36);r.fillRect(12,194,A-24,4)}else kt(n,fs,184,.88,0),Ct(n,28,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(240,230,208,0.48)",sillColor:"#c7bba5",ac:t()>.3,warm:t()>.87}),Ct(n,144,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(236,228,212,0.42)":null,sillColor:"#c7bba5",warm:t()>.85}),$n(n,t);else if(i==="house")e===0?(kt(n,Rr,180,.9,0),wr(n,t,24,12),Ct(n,74,54,108,122,{frame:"#e9e4d8",frameHi:"#fbf9f2",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.5)":null,sillColor:"#cfc6b5",ac:t()>.4,warm:t()>.85}),r.fillStyle="#8a7b68",r.fillRect(58,188,140,7),s.fillStyle="rgb(220,220,220)",s.fillRect(58,188,140,7),$n(n,t)):e===1?(kt(n,fs,184,.9,0),Ar(n,t,128,!1),Ct(n,48,50,160,120,{frame:"#777c7f",frameHi:"#b9bfc2",frameW:6,mullionsX:1,mullionsY:0,blinds:t()>.5,blindDepth:.32,curtain:t()>.5?"rgba(242,232,210,0.45)":null,sillColor:"#bdb5a6",ac:t()>.35,warm:t()>.84}),r.fillStyle="rgba(84,78,68,0.2)",r.fillRect(0,A-14,A,14),$n(n,t)):e===2?(kt(n,Eo,183,.88,0),us(n,t,64,32),Ct(n,28,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,230,212,0.45)":null,sillColor:"#b9b2a4",ac:t()>.45,warm:t()>.84}),Ct(n,148,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.35,sillColor:"#b9b2a4",warm:t()>.88}),r.fillStyle="rgba(120,132,140,0.28)",r.fillRect(0,196,A,8),$n(n,t)):(kt(n,Rr,180,.9,0),wr(n,t,32,16),r.fillStyle="rgba(105,96,84,0.28)",r.fillRect(0,184,A,22),s.fillStyle="rgb(150,150,150)",s.fillRect(0,184,A,22),Ct(n,72,48,112,108,{frame:"#e4dfd3",frameHi:"#f9f6ee",frameW:6,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.55)":null,sillColor:"#c6bca9",warm:t()>.86}),r.fillStyle="#8e8371",r.fillRect(58,170,142,6),r.fillStyle="#5a6166",r.fillRect(198,196,38,56),$n(n,t));else if(i==="hanok"){kt(n,"#e8e1d3",184,.9,0);const a=e===3?"#4f3424":"#5b3c2a";if(e===0||e===3){r.fillStyle=a,r.fillRect(0,0,20,A),r.fillRect(A-20,0,20,A),r.fillStyle="#6b4630",r.fillRect(0,0,A,18),r.fillRect(0,A-22,A,22),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,20,A),s.fillRect(A-20,0,20,A),o.fillStyle=Vt(.62,.02),o.fillRect(0,0,20,A),o.fillRect(A-20,0,20,A);const c=28,l=28,u=200,f=196;r.fillStyle=a,r.fillRect(c,l,u,f),r.fillStyle="#f1e9d9",r.fillRect(c+7,l+7,u-14,f-14),r.strokeStyle=e===3?"#4a3022":"#60412c",r.lineWidth=5;for(let h=c+7;h<=c+u-7;h+=25)r.beginPath(),r.moveTo(h,l+7),r.lineTo(h,l+f-7),r.stroke();for(let h=l+7;h<=l+f-7;h+=24)r.beginPath(),r.moveTo(c+7,h),r.lineTo(c+u-7,h),r.stroke();r.fillStyle=a,r.fillRect(c+u/2-5,l,10,f),s.fillStyle="rgb(64,64,64)",s.fillRect(c+7,l+7,u-14,f-14),s.fillStyle="rgb(206,206,206)";for(let h=c+7;h<=c+u-7;h+=25)s.fillRect(h-3,l+7,6,f-14);for(let h=l+7;h<=l+f-7;h+=24)s.fillRect(c+7,h-3,u-14,6);o.fillStyle=Vt(.9,0),o.fillRect(c+9,l+9,u-18,f-18)}else r.fillStyle=a,r.fillRect(0,0,A,22),r.fillRect(0,A-24,A,16),r.fillRect(0,102,A,12),r.fillRect(0,0,16,A),r.fillRect(A-16,0,16,A),e===2&&(r.fillStyle="rgba(120,112,100,0.24)",r.fillRect(0,A-70,A,46),us(n,t,64,32),r.fillStyle="rgba(232,225,211,0.72)",r.fillRect(16,22,A-32,106)),s.fillStyle="rgb(205,205,205)",s.fillRect(0,0,A,22),s.fillRect(0,0,16,A),s.fillRect(A-16,0,16,A),Ct(n,64,132,128,84,{frame:a,frameHi:"#8a6a4e",frameW:5,mullionsX:3,mullionsY:2,glass:["#e8dfcd","#cdbfa5","#9d8c72"],sill:!1,warm:!1})}else if(i==="church")if(e===0){kt(n,za,188,.88,0),us(n,t,64,32);const a=90,c=76,l=36,u=196,f=(d,g=0)=>{d.beginPath(),d.moveTo(a-g,l+u),d.lineTo(a-g,l+c/2),d.arc(a+c/2,l+c/2,c/2+g,Math.PI,0),d.lineTo(a+c+g,l+u),d.closePath()};r.fillStyle="#6f675b",f(r,9),r.fill(),s.fillStyle="rgb(214,214,214)",f(s,9),s.fill();const h=r.createLinearGradient(a,l,a,l+u);h.addColorStop(0,"#6d8fb0"),h.addColorStop(.5,"#4a6582"),h.addColorStop(1,"#8a5560"),r.fillStyle=h,f(r,0),r.fill(),r.strokeStyle="#5f574b",r.lineWidth=4,r.beginPath(),r.moveTo(a+c/2,l+2),r.lineTo(a+c/2,l+u),r.moveTo(a,l+106),r.lineTo(a+c,l+106),r.stroke(),s.fillStyle="rgb(60,60,60)",f(s,0),s.fill(),o.fillStyle=Vt(.14,.45),f(o,0),o.fill()}else if(e===1)kt(n,"#e9e5dc",186,.9,0),r.fillStyle="rgba(92,88,78,0.35)",r.fillRect(0,0,A,12),r.fillRect(0,A-16,A,16),Ct(n,82,32,92,180,{frame:"#6f6a61",frameHi:"#a9a49a",frameW:6,mullionsX:1,mullionsY:2,glass:["#7d9db9","#4f6d8b","#6a5260"],sill:!1,warm:t()>.7}),r.fillStyle="rgba(120,110,96,0.15)",r.fillRect(0,224,A,32);else if(e===2)kt(n,Rr,181,.9,0),wr(n,t,32,16),Ct(n,80,30,96,188,{frame:"#40362f",frameHi:"#82766b",frameW:6,mullionsX:1,mullionsY:3,glass:["#85a6bf","#56728b","#3d4e5e"],sill:!1,warm:t()>.75});else{kt(n,za,188,.86,0),us(n,t,64,32),r.fillStyle="#6e675c",r.beginPath(),r.arc(128,128,74,0,Math.PI*2),r.fill(),s.fillStyle="rgb(208,208,208)",s.beginPath(),s.arc(128,128,74,0,Math.PI*2),s.fill();const a=r.createRadialGradient(128,128,8,128,128,62);a.addColorStop(0,"#8faac0"),a.addColorStop(1,"#46607a"),r.fillStyle=a,r.beginPath(),r.arc(128,128,62,0,Math.PI*2),r.fill(),r.strokeStyle="#5d574e",r.lineWidth=4,r.beginPath(),r.moveTo(128,66),r.lineTo(128,190),r.moveTo(66,128),r.lineTo(190,128),r.stroke(),s.fillStyle="rgb(58,58,58)",s.beginPath(),s.arc(128,128,62,0,Math.PI*2),s.fill(),o.fillStyle=Vt(.14,.45),o.beginPath(),o.arc(128,128,62,0,Math.PI*2),o.fill()}else if(i==="school")if(e===0)kt(n,Eo,184,.86,0),Ar(n,t,128,!0),Ct(n,20,70,216,110,{frame:"#505b62",frameHi:"#a3adb3",frameW:6,mullionsX:2,mullionsY:1,blinds:t()>.4,warm:t()>.85}),r.fillStyle="rgba(90,86,76,0.24)",r.fillRect(0,218,A,38),s.fillStyle="rgb(112,112,112)",s.fillRect(0,218,A,4);else if(e===1)kt(n,Rr,180,.9,0),wr(n,t,32,16),r.fillStyle="rgba(236,233,225,0.65)",r.fillRect(0,0,A,22),r.fillRect(0,206,A,18),s.fillStyle="rgb(196,196,196)",s.fillRect(0,0,A,22),Ct(n,30,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.45,warm:t()>.88}),Ct(n,136,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(240,232,214,0.45)":null});else if(e===2)kt(n,fs,184,.88,0),r.fillStyle="rgba(250,248,240,0.3)",r.fillRect(0,0,A,16),Ct(n,26,52,204,132,{frame:"#6d7478",frameHi:"#b4bbbf",frameW:7,mullionsX:2,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(242,234,214,0.4)":null}),r.fillStyle="rgba(104,98,86,0.22)",r.fillRect(0,222,A,34);else{kt(n,Du,180,.58,.28);for(let a=0;a<A;a+=64)r.fillStyle="rgba(50,56,62,0.12)",r.fillRect(a,0,2,A);Ct(n,32,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,warm:t()>.8,sill:!1}),Ct(n,140,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.45,warm:t()>.82,sill:!1})}else if(e===0)kt(n,"#d2d7db",182,.52,.28),Cu(n,t),Ct(n,24,46,208,56,{frame:"#3f484e",frameHi:"#8b969d",frameW:5,mullionsX:3,mullionsY:0,sillColor:"#9fa6ab",warm:t()>.85}),r.fillStyle="rgba(70,78,84,0.3)",r.fillRect(0,A-22,A,22),s.fillStyle="rgb(180,180,180)",s.fillRect(0,A-22,A,22);else if(e===1){kt(n,"#dad9d3",184,.72,.12),Ar(n,t,128,!0);for(let a=0;a<3;a++)Ct(n,28+a*70,66,54,42,{frame:"#515960",frameHi:"#a6afb4",frameW:4,mullionsX:1,mullionsY:0,sillColor:"#a8a69d",warm:t()>.88});r.fillStyle="rgba(84,86,82,0.2)",r.fillRect(0,150,A,6)}else if(e===2)kt(n,Rr,180,.9,0),wr(n,t,32,16),Ct(n,26,48,200,132,{frame:"#3f474c",frameHi:"#8b969c",frameW:6,mullionsX:4,mullionsY:2,sillColor:"#b3a999",warm:t()>.86}),$n(n,t);else{kt(n,"#d4d9dc",182,.5,.3),Cu(n,t),r.fillStyle="#7d858a",r.fillRect(60,96,136,150),r.strokeStyle="rgba(46,52,56,0.4)",r.lineWidth=2;for(let a=104;a<244;a+=10)r.beginPath(),r.moveTo(62,a),r.lineTo(194,a),r.stroke();s.fillStyle="rgb(198,198,198)",s.fillRect(60,96,136,150),r.fillStyle="rgba(30,34,38,0.4)",r.fillRect(56,90,144,7),Ct(n,30,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1}),Ct(n,154,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1})}return Hi(r,A,A,t,280,.045),n}function F_(i){const e=A*ys,t=A*Bl,n=Mn(e,t),r=Mn(e,t),s=Mn(e,t),o=n.getContext("2d"),a=r.getContext("2d"),c=s.getContext("2d");for(let u=0;u<ys*Bl;u++){const f=cc(i.charCodeAt(0)*733+i.length*59+u*1013+7),h=N_(i,u,f),d=u%ys,g=Math.floor(u/ys);o.drawImage(h.A,d*A,g*A),a.drawImage(h.H,d*A,g*A),c.drawImage(h.O,d*A,g*A)}return{albedo:n,height:r,orm:s,normalCanvas:zs(r,i==="commercial"||i==="house"||i==="office"?2.2:1.8)}}function O_(i,e,t,n,r,s,o,a,c,{warm:l=!0,shelf:u=!0}={}){i.fillStyle="#2e3336",i.fillRect(r-5,s-5,o+10,a+10);const f=i.createLinearGradient(0,s,0,s+a);if(f.addColorStop(0,"#7f9cb4"),f.addColorStop(.48,"#4d6a82"),f.addColorStop(1,"#2c4052"),i.fillStyle=f,i.fillRect(r,s,o,a),l){const d=i.createLinearGradient(0,s,0,s+a);d.addColorStop(0,"rgba(246,214,154,0.78)"),d.addColorStop(.5,"rgba(205,140,76,0.55)"),d.addColorStop(1,"rgba(78,50,30,0.62)"),i.fillStyle=d,i.fillRect(r,s,o,a)}i.save(),i.beginPath(),i.rect(r,s,o,a),i.clip(),i.globalAlpha=.18,i.fillStyle="#eef7ff";const h=r+o*(.15+c()*.25);if(i.beginPath(),i.moveTo(h,s),i.lineTo(h+o*.2,s),i.lineTo(h-o*.12,s+a),i.lineTo(h-o*.34,s+a),i.closePath(),i.fill(),i.globalAlpha=1,u){i.fillStyle="rgba(60,38,22,0.42)";for(let d=s+a*.36;d<s+a-8;d+=26){i.fillRect(r+6,d,o-12,3);for(let g=r+10;g<r+o-16;g+=14+c()*10){const v=8+c()*12,m=["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"];i.fillStyle=m[Math.floor(c()*m.length)],i.fillRect(g,d-v,8+c()*5,v)}i.fillStyle="rgba(60,38,22,0.42)"}i.fillStyle="rgba(40,28,20,0.34)",i.fillRect(r,s+a*.82,o,a*.18)}if(i.fillStyle="rgba(246,236,212,0.55)",i.fillRect(r+o*.1,s+a*.1,o*.2,a*.22),i.fillStyle="rgba(196,72,58,0.5)",i.fillRect(r+o*.12,s+a*.14,o*.16,a*.06),i.restore(),i.strokeStyle="#2e3336",i.lineWidth=6,i.strokeRect(r-2,s-2,o+4,a+4),o>90&&(i.fillStyle="#2e3336",i.fillRect(r+o/2-3,s,6,a)),e.fillStyle="rgb(54,54,54)",e.fillRect(r,s,o,a),e.fillStyle="rgb(212,212,212)",e.fillRect(r-5,s-5,o+10,5),e.fillRect(r-5,s-5,5,a+10),e.fillRect(r+o,s-5,5,a+10),e.fillRect(r-5,s+a,o+10,5),e.fillRect(r+o/2-3,s,6,a),t.fillStyle=Vt(.09,.62),t.fillRect(r,s,o,a),t.fillStyle=Vt(.44,.4),t.fillRect(r-5,s-5,o+10,5),t.fillRect(r-5,s-5,5,a+10),n){const d=n.createLinearGradient(0,s,0,s+a);d.addColorStop(0,"rgba(255,222,164,0.92)"),d.addColorStop(.55,"rgba(228,158,86,0.55)"),d.addColorStop(1,"rgba(120,74,38,0.2)"),n.fillStyle=d,n.fillRect(r,s,o,a),n.fillStyle="rgba(40,20,6,0.36)";for(let g=s+a*.36;g<s+a-8;g+=26)n.fillRect(r+6,g,o-12,3);n.fillStyle="rgba(18,16,14,0.85)",n.fillRect(r-6,s-6,6,a+12),n.fillRect(r+o,s-6,6,a+12),n.fillRect(r+o/2-3,s-6,6,a+12)}}function B_(i,e,t,n,r,s,o,a){const l=236-s;i.fillStyle="#2e3336",i.fillRect(r-4,s-4,o+8,l+6);const u=s+6,f=l*.62,h=i.createLinearGradient(0,u,0,u+f);h.addColorStop(0,"#86a4ba"),h.addColorStop(.5,"#506f88"),h.addColorStop(1,"#34495c"),i.fillStyle=h,i.fillRect(r+4,u,o-8,f),i.fillStyle="rgba(240,206,150,0.35)",i.fillRect(r+4,u,o-8,f),i.fillStyle="#4a5054",i.fillRect(r+4,u+f+3,o-8,l-f-12),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(r+8,u+f+8,o-16,4),i.fillStyle="#c9b27a",i.fillRect(r+o-16,u+f*.72,4,22),e.fillStyle="rgb(70,70,70)",e.fillRect(r+4,u,o-8,f),e.fillStyle="rgb(196,196,196)",e.fillRect(r-4,s-4,o+8,5),e.fillRect(r-4,s-4,5,l+6),t.fillStyle=Vt(.13,.5),t.fillRect(r+4,u,o-8,f),n&&(n.fillStyle="rgba(255,208,140,0.52)",n.fillRect(r+4,u,o-8,f))}function k_(i){const e=cc(700+i*37),t=Mn(),n=Mn(),r=Mn(),s=Mn(),o=t.getContext("2d"),a=n.getContext("2d"),c=r.getContext("2d"),l=s.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,A,A),o.fillStyle="#e6e1d8",o.fillRect(0,0,A,A),a.fillStyle="#b8b8b8",a.fillRect(0,0,A,A),c.fillStyle=Vt(.86,0),c.fillRect(0,0,A,A),o.fillStyle="#3c4044",o.fillRect(0,0,A,66),o.fillStyle="rgba(255,255,255,0.06)",o.fillRect(0,0,A,4),o.fillStyle="rgba(18,20,22,0.4)",o.fillRect(0,62,A,6),a.fillStyle="rgb(132,132,132)",a.fillRect(0,0,A,66),a.fillStyle="rgb(90,90,90)",a.fillRect(0,62,A,5),c.fillStyle=Vt(.52,.22),c.fillRect(0,0,A,66),o.fillStyle="#706d66",o.fillRect(0,236,A,20),o.fillStyle="rgba(34,32,28,0.28)",o.fillRect(0,232,A,5),a.fillStyle="rgb(150,150,150)",a.fillRect(0,236,A,20),c.fillStyle=Vt(.9,0),c.fillRect(0,236,A,20),o.fillStyle="#d9d4ca",o.fillRect(0,66,12,170),o.fillRect(A-12,66,12,170),a.fillStyle="rgb(196,196,196)",a.fillRect(0,66,12,170),a.fillRect(A-12,66,12,170);const u=[{panes:[[16,78,140,150]],door:[174,84,62]},{panes:[[14,80,110,148],[196,88,44,138]],door:[136,86,50]},{panes:[[12,76,182,152]],door:[204,80,40]},{panes:[[14,82,88,146],[168,84,72,146]],door:[112,86,44]}],f=u[i%u.length];for(const[h,d,g,v]of f.panes)O_(o,a,c,l,h,d,g,v,e,{warm:i!==1||e()>.3,shelf:!0});if(B_(o,a,c,l,f.door[0],f.door[1],f.door[2]),i===1){o.fillStyle="rgba(150,96,78,0.32)",o.fillRect(12,214,116,18),o.fillStyle="rgba(70,50,40,0.35)";for(let h=214;h<232;h+=6)o.fillRect(12,h,116,1.5)}if(i===2){o.fillStyle="rgba(38,32,26,0.55)",o.fillRect(36,92,36,48),o.fillStyle="rgba(238,214,160,0.62)";for(let h=100;h<136;h+=10)o.fillRect(40,h,28,4)}return Hi(o,A,A,e,260,.045),{albedo:t,height:n,orm:r,emissive:s}}const Lu=["카페","커피","치킨","분식","식당","미용실","약국","편의점","부동산","노래방","PC방","안경","휴대폰","꽃집","베이커리","피자","고기","국밥","디저트","세탁","마트","헤어샵","네일","사진관","문구","서점","떡볶이","순대","족발","호프","맥주","삼겹살","와인","스터디카페","코인노래방","건강원","한의원","치과","의원","학원","태권도","철물","수선","당구장","만화카페","아이스크림","과일","정육"],Iu=["OPEN","24H","SINCE 2014","COFFEE","FOOD","BEST","HONGDAE","SHOP","카페","영업중"],Uu=["#c9382c","#1e4c93","#e0a72b","#1f7449","#dd6526","#23272c","#f1ede2","#0f6772","#bb3a6e","#58398a","#74472a","#2a68ad","#b8432e","#d8b437","#2c7557","#1d2126","#8c2e2e","#38507c","#efe8da","#a83a45","#e37b24","#3b7d4f","#2c4e8a","#6b2d55"],kl=["#fff7e8","#fff1c9","#ffffff","#ffe14a"],zl=["#1c222a","#2c2118"];function Xf(i){const e=i.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*n+.114*r)/255}function z_(i,e,t,n,r,s="900"){let o=n;for(;o>r&&(i.font=`${s} ${o}px ${Bo}`,!(i.measureText(e).width<=t));)o-=2;return o}function $f(i,e,t,n,r,s,o){const a=s.bg,c=Xf(a)>.62,l=s.fg||(c?zl[0]:kl[0]);i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle=a,i.fillRect(e,t,n,r);const u=i.createLinearGradient(0,t,0,t+r);if(u.addColorStop(0,"rgba(255,255,255,0.16)"),u.addColorStop(.45,"rgba(255,255,255,0)"),u.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=u,i.fillRect(e,t,n,r),i.strokeStyle=s.border||(c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)"),i.lineWidth=Math.max(2,r*.03),i.strokeRect(e+4,t+4,n-8,r-8),s.accent&&(i.fillStyle=s.accent,o?i.fillRect(e+8,t+8,n-16,6):i.fillRect(e+8,t+r*.18,8,r*.64)),i.fillStyle=l,i.textAlign="center",i.textBaseline="middle",o){const f=[...String(s.word)].slice(0,4),h=Math.max(f.length,1),d=r-26,g=Math.min(n*.7,d/h*.86);i.font=`900 ${g}px ${Bo}`;const v=t+r/2-(h-1)*g*1.03/2;for(let m=0;m<h;m++)i.fillText(f[m],e+n/2,v+m*g*1.03)}else{const f=s.word,h=z_(i,f,n*.78,r*.52,20,"900");i.font=`900 ${h}px ${Bo}`,i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2,i.fillText(f,e+n*(s.accent?.54:.5),t+r*(s.sub?.44:.5)),i.shadowColor="transparent",s.sub&&(i.globalAlpha=.88,i.font=`700 ${Math.max(12,r*.16)}px ${Bo}`,i.fillText(s.sub,e+n*.54,t+r*.83),i.globalAlpha=1)}i.globalAlpha=.12,i.fillStyle="#1a1510";for(let f=0;f<5;f++){const h=e+(f*53+17)%n;i.fillRect(h,t,2,r)}i.globalAlpha=1,i.restore()}function Yf(i,e,t=null){const n=t??Lu[i%Lu.length],r=Uu[(i*7+(e?5:0))%Uu.length],s=Xf(r)>.62;return{word:n,bg:r,fg:s?zl[i%zl.length]:kl[i%kl.length],sub:e?"":Iu[i*3%Iu.length],accent:i%4===0?s?"#3a2b20":"#ffe14a":null,style:i%3}}function Nu(i,e,t){const n=i?128:256,r=i?256:128,s=Mn(e*n,t*r),o=s.getContext("2d"),a=e*t;for(let c=0;c<a;c++){const l=c%e,u=Math.floor(c/e),f=Yf(c+(i?3:0),i);$f(o,l*n,u*r,n,r,f,i)}return s}function H_(i,e){const t=(Array.isArray(e)?e:[]).map(c=>String(c??"").trim()).filter(c=>c.length>0).slice(0,cs*ka);if(!t.length)return null;const n=256,r=128,s=Mn(cs*n,ka*r),o=s.getContext("2d");for(let c=0;c<t.length;c++){const l=c%cs,u=Math.floor(c/cs),f=Yf(c+11,!1,t[c]);f.sub=c%3===0?"OPEN":c%3===1?"":"SINCE",$f(o,l*n,u*r,n,r,f,!1)}return{texture:Ei(s,i,{srgb:!0,repeat:!1}),cols:cs,rows:ka,count:t.length}}function Fu(i){const e=cc(i.length*977+i.charCodeAt(0)*31),t=Mn(),n=Mn(),r=Mn(),s=t.getContext("2d"),o=n.getContext("2d"),a=r.getContext("2d");if(i==="asphalt"){s.fillStyle="#44484e",s.fillRect(0,0,A,A),o.fillStyle="#808080",o.fillRect(0,0,A,A),a.fillStyle=Vt(.84,0),a.fillRect(0,0,A,A);for(let l=0;l<9e3;l++){const u=e()*A,f=e()*A,h=1+e()*2,d=40+e()*62;s.fillStyle=`rgba(${d},${d},${d+2},${.25+e()*.35})`,s.fillRect(u,f,h,h);const g=Math.round(100+e()*80);o.fillStyle=`rgba(${g},${g},${g},0.4)`,o.fillRect(u,f,h,h)}s.strokeStyle="rgba(18,20,22,0.5)",s.lineWidth=1.6,o.strokeStyle="rgba(44,44,44,0.65)",o.lineWidth=1.6;for(let l=0;l<4;l++){let u=e()*A,f=0;for(s.beginPath(),o.beginPath(),s.moveTo(u,f),o.moveTo(u,f);f<A;)u+=(e()-.5)*18,f+=12+e()*22,s.lineTo(u,f),o.lineTo(u,f);s.stroke(),o.stroke()}for(let l=0;l<180;l++){const u=e()*38;s.fillStyle=`rgba(${u},${u},${u},0.24)`,s.beginPath(),s.arc(e()*A,e()*A,2+e()*10,0,Math.PI*2),s.fill()}}else if(i==="ground"){s.fillStyle="#76746e",s.fillRect(0,0,A,A),o.fillStyle="#aeaeae",o.fillRect(0,0,A,A),a.fillStyle=Vt(.9,0),a.fillRect(0,0,A,A),Hi(s,A,A,e,3e3,.11),Hi(o,A,A,e,1600,.22),s.strokeStyle="rgba(40,36,30,0.55)",s.lineWidth=4,o.strokeStyle="rgba(70,70,70,0.75)",o.lineWidth=4;for(let l=0;l<=A;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,A),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(A,l),s.stroke(),o.beginPath(),o.moveTo(l,0),o.lineTo(l,A),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(A,l),o.stroke();for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(50,46,40,0.14)":"rgba(160,152,136,0.1)",s.beginPath(),s.arc(e()*A,e()*A,16+e()*46,0,Math.PI*2),s.fill();s.strokeStyle="rgba(26,24,20,0.4)",s.lineWidth=1.4;for(let l=0;l<3;l++){let u=e()*A,f=e()*A;s.beginPath(),s.moveTo(u,f);for(let h=0;h<6;h++)u+=(e()-.5)*40,f+=(e()-.5)*40,s.lineTo(u,f);s.stroke()}}else if(i==="sidewalk"){s.fillStyle="#5f5b54",s.fillRect(0,0,A,A),o.fillStyle="#3c3c3c",o.fillRect(0,0,A,A),a.fillStyle=Vt(.88,0),a.fillRect(0,0,A,A);for(let l=0;l<4;l++){const u=l%2?64:0;for(let f=-128;f<A+64;f+=128){const h=122+e()*78,d=e()*16;s.fillStyle=`rgb(${Math.round(h+d)},${Math.round(h-1)},${Math.round(h-13-d*.3)})`,s.fillRect(f+u+3,l*64+4,122,56),s.fillStyle="rgba(255,250,238,0.16)",s.fillRect(f+u+3,l*64+4,122,3),s.fillStyle="rgba(30,26,20,0.22)",s.fillRect(f+u+3,l*64+57,122,3);const g=Math.round(125+e()*100);o.fillStyle=`rgb(${g},${g},${g})`,o.fillRect(f+u+3,l*64+4,122,56),e()>.55&&(s.fillStyle=`rgba(58,48,36,${.08+e()*.18})`,s.fillRect(f+u+3,l*64+4,122,56)),e()>.7&&(s.fillStyle="rgba(250,244,232,0.22)",s.fillRect(f+u+6,l*64+8,24+e()*30,3));for(let v=0;v<22;v++){const m=f+u+4+e()*116,p=l*64+5+e()*52,y=e()>.5;s.fillStyle=y?"rgba(255,250,240,0.16)":"rgba(28,24,20,0.16)",s.fillRect(m,p,1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(28,25,20,0.8)",o.fillStyle="rgb(24,24,24)";for(let l=0;l<A;l+=64)s.fillRect(0,l,A,4),o.fillRect(0,l,A,5);for(let l=0;l<4;l++){const u=l%2?64:0;s.fillStyle="rgba(28,25,20,0.76)";for(let f=u;f<A+u;f+=128)s.fillRect((f%A+A)%A,l*64,4,64),o.fillStyle="rgb(26,26,26)",o.fillRect((f%A+A)%A,l*64,5,64)}for(let l=0;l<12;l++){const u=e()*A,f=e()*A,h=16+e()*40,d=s.createRadialGradient(u,f,2,u,f,h);d.addColorStop(0,e()>.5?"rgba(40,34,26,0.18)":"rgba(90,84,72,0.16)"),d.addColorStop(1,"rgba(60,54,46,0)"),s.fillStyle=d,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()}Hi(s,A,A,e,1100,.08)}else if(i==="pedestrian"){s.fillStyle="#4d4a44",s.fillRect(0,0,A,A),o.fillStyle="#323232",o.fillRect(0,0,A,A),a.fillStyle=Vt(.82,0),a.fillRect(0,0,A,A);const l=64,u=32;for(let f=0;f<8;f++){const h=f%2?32:0;for(let d=-l;d<A+l;d+=l){const g=d+h,v=112+e()*78,m=4+e()*18,p=e(),y=Math.round(v+m+(p>.82?10:0)),x=Math.round(v+m*.4-(p>.9?10:0)),_=Math.round(v-8-m*.2+(p>.82?14:0));s.fillStyle=`rgb(${y},${x},${_})`,s.fillRect(g+2,f*u+2,l-4,u-4),s.fillStyle="rgba(255,250,238,0.14)",s.fillRect(g+2,f*u+2,l-4,2.5),s.fillStyle="rgba(28,24,20,0.2)",s.fillRect(g+2,f*u+u-4,l-4,2.5);const R=Math.round(130+e()*100);o.fillStyle=`rgb(${R},${R},${R})`,o.fillRect(g+2,f*u+2,l-4,u-4);for(let T=0;T<14;T++){const w=e()>.5;s.fillStyle=w?"rgba(255,250,240,0.14)":"rgba(26,22,18,0.16)",s.fillRect(g+3+e()*(l-8),f*u+3+e()*(u-8),1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(26,23,18,0.85)",o.fillStyle="rgb(20,20,20)";for(let f=0;f<A;f+=u)s.fillRect(0,f,A,3.4),o.fillRect(0,f,A,4.5);for(let f=0;f<8;f++){const h=f%2?32:0;s.fillStyle="rgba(26,23,18,0.82)";for(let d=h;d<A+h;d+=l){const g=(d%A+A)%A;s.fillRect(g,f*u,3.2,u),o.fillStyle="rgb(22,22,22)",o.fillRect(g,f*u,4,u)}}for(let f=0;f<14;f++){const h=e()*A,d=e()*A,g=18+e()*42,v=s.createRadialGradient(h,d,2,h,d,g);v.addColorStop(0,e()>.5?"rgba(36,30,24,0.2)":"rgba(92,84,72,0.14)"),v.addColorStop(1,"rgba(50,44,38,0)"),s.fillStyle=v,s.beginPath(),s.arc(h,d,g,0,Math.PI*2),s.fill()}Hi(s,A,A,e,900,.07)}else if(i==="grass"){s.fillStyle="#688654",s.fillRect(0,0,A,A),o.fillStyle="#909090",o.fillRect(0,0,A,A),a.fillStyle=Vt(.9,0),a.fillRect(0,0,A,A);for(let l=0;l<5200;l++){const u=e()*A,f=e()*A,h=90+e()*80;s.fillStyle=`rgba(${h*.62},${h},${h*.5},${.25+e()*.5})`,s.fillRect(u,f,1.4,3+e()*4);const d=Math.round(90+e()*120);o.fillStyle=`rgba(${d},${d},${d},0.5)`,o.fillRect(u,f,1.5,2.5)}for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(40,64,32,0.16)":"rgba(150,176,104,0.15)",s.beginPath(),s.arc(e()*A,e()*A,16+e()*42,0,Math.PI*2),s.fill()}else if(i==="roof_flat"){s.fillStyle="#5b5d59",s.fillRect(0,0,A,A),o.fillStyle="#9a9a9a",o.fillRect(0,0,A,A),a.fillStyle=Vt(.9,0),a.fillRect(0,0,A,A);for(let l=0;l<6500;l++){const u=52+e()*76;s.fillStyle=`rgba(${u},${u},${u-2},0.42)`;const f=e()*A,h=e()*A;s.fillRect(f,h,1.5+e()*2,1.5+e()*2);const d=Math.round(100+e()*120);o.fillStyle=`rgba(${d},${d},${d},0.5)`,o.fillRect(f,h,2,2)}s.strokeStyle="rgba(22,23,22,0.42)",s.lineWidth=2.4;for(let l=0;l<=A;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,A),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(A,l),s.stroke();o.strokeStyle="rgb(88,88,88)",o.lineWidth=2.4;for(let l=0;l<=A;l+=128)o.beginPath(),o.moveTo(l,0),o.lineTo(l,A),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(A,l),o.stroke();V_(s,e)}else if(i==="roof_tile"){s.fillStyle="#303438",s.fillRect(0,0,A,A),o.fillStyle="#8a8a8a",o.fillRect(0,0,A,A),a.fillStyle=Vt(.68,.04),a.fillRect(0,0,A,A);for(let l=0;l<8;l++){const u=l*32;for(let f=0;f<8;f++){const h=f*32+(l%2?16:0),d=38+e()*24,g=s.createLinearGradient(h,u,h+32,u);g.addColorStop(0,`rgba(${d},${d+2},${d+5},1)`),g.addColorStop(.5,`rgba(${d+46},${d+50},${d+56},1)`),g.addColorStop(1,`rgba(${d},${d+2},${d+5},1)`),s.fillStyle=g,s.fillRect(h,u+2,31,29);const v=Math.round(110+e()*130);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u+2,31,29)}s.fillStyle="rgba(12,13,15,0.65)",s.fillRect(0,u,A,3),o.fillStyle="rgb(42,42,42)",o.fillRect(0,u,A,4)}}else if(i==="bark"){s.fillStyle="#755a44",s.fillRect(0,0,A,A),o.fillStyle="#8e8e8e",o.fillRect(0,0,A,A),a.fillStyle=Vt(.92,0),a.fillRect(0,0,A,A);for(let l=0;l<60;l++){const u=e()*A;s.strokeStyle=e()>.5?"rgba(50,34,22,0.42)":"rgba(170,142,110,0.28)",s.lineWidth=1+e()*3,s.beginPath(),s.moveTo(u,0);for(let f=0;f<A;f+=16)s.lineTo(u+(e()-.5)*10,f);s.stroke()}}else if(i==="metal"){s.fillStyle="#8f979e",s.fillRect(0,0,A,A),o.fillStyle="#a4a4a4",o.fillRect(0,0,A,A),a.fillStyle=Vt(.4,.62),a.fillRect(0,0,A,A);for(let l=0;l<A;l+=32)s.fillStyle="rgba(255,255,255,0.13)",s.fillRect(l,0,12,A),s.fillStyle="rgba(24,28,32,0.18)",s.fillRect(l+20,0,12,A),o.fillStyle="#e0e0e0",o.fillRect(l,0,12,A),o.fillStyle="#707070",o.fillRect(l+20,0,12,A);s.fillStyle="rgba(26,30,34,0.28)";for(let l=0;l<A;l+=64)s.fillRect(0,l,A,3)}else if(i==="trim")s.fillStyle="#d3ccbe",s.fillRect(0,0,A,A),o.fillStyle="#b6b6b6",o.fillRect(0,0,A,A),a.fillStyle=Vt(.78,0),a.fillRect(0,0,A,A),Hi(s,A,A,e,1400,.06),Hi(o,A,A,e,900,.15),s.fillStyle="rgba(120,110,96,0.24)",s.fillRect(0,0,A,6),s.fillRect(0,A-10,A,10);else if(i==="water_normal"){o.fillStyle="#808080",o.fillRect(0,0,A,A);const l=o.createImageData?o.getImageData(0,0,A,A):null;if(l){for(let u=0;u<A;u++)for(let f=0;f<A;f++){const h=f/A*Math.PI*2,d=u/A*Math.PI*2,g=.5+.16*Math.sin(h*3+d*2)+.11*Math.sin(h*5-d*3+1.2)+.07*Math.sin(h*8+d*5)+.05*Math.sin(h*13-d*7+2.1),v=Math.round(Xo.clamp(g,0,1)*255),m=(u*A+f)*4;l.data[m]=v,l.data[m+1]=v,l.data[m+2]=v,l.data[m+3]=255}return o.putImageData(l,0,0),{normalCanvas:zs(o.canvas,1.5)}}}return{albedo:t,normalCanvas:zs(n,i==="roof_tile"||i==="bark"?2.6:i==="sidewalk"||i==="pedestrian"||i==="asphalt"?2.2:1.6),orm:r}}function V_(i,e){for(let t=0;t<14;t++)i.fillStyle=e()>.5?"rgba(75,66,52,0.1)":"rgba(250,246,236,0.12)",i.beginPath(),i.arc(e()*A,e()*A,14+e()*48,0,Math.PI*2),i.fill()}function G_(i){const e=[],t=p=>(p&&e.push(p),p),n=(p,{srgb:y=!0}={})=>{const x=t(Ei(p.albedo,i,{srgb:y})),_=p.normalCanvas||zs(p.height,2.2),R=t(Ei(_,i,{srgb:!1})),T=t(Ei(p.orm,i,{srgb:!1})),w={map:x,normalMap:R,ormMap:T};return p.emissive&&(w.emissiveMap=t(Ei(p.emissive,i,{srgb:!0}))),w},r=["office","commercial","apartment","house","hanok","church","school","industrial"],s={};for(const p of r){const y=F_(p);s[p]={...n(y),cols:ys,rows:Bl}}const o=[];for(let p=0;p<4;p++)o.push(n(k_(p)));const a={};for(const p of["asphalt","ground","sidewalk","pedestrian","grass","roof_flat","roof_tile","bark","metal","trim"]){const y=Fu(p);a[p]=n(y)}const c=Nu(!1,Eu,Tu),l=Nu(!0,wu,Au),u={horizontal:{map:t(Ei(c,i,{srgb:!0,repeat:!1})),cols:Eu,rows:Tu},vertical:{map:t(Ei(l,i,{srgb:!0,repeat:!1})),cols:wu,rows:Au}},h=Fu("water_normal").normalCanvas||zs(W_(),1.5),d=t(Ei(h,i,{srgb:!1})),g=Mn(64,64),v=g.getContext("2d");v.fillStyle="#d8e4cc",v.fillRect(0,0,64,64);for(let p=0;p<600;p++){const y=150+p%80;v.fillStyle=`rgba(${y},${y+20},${y-20},0.4)`,v.fillRect(p*37%64,p*53%64,2,3)}const m=t(Ei(g,i,{srgb:!0}));return{facades:s,storefronts:o,surfaces:a,signs:u,waterNormal:d,leafMap:m,dispose(){for(const p of e)p.dispose()}}}function W_(){const i=Mn(64,64),e=i.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let r=0;r<64;r++){const s=r/64*Math.PI*2,o=n/64*Math.PI*2,a=.5+.2*Math.sin(s*2+o)+.14*Math.sin(s*3-o*2+1.1),c=Math.round(Xo.clamp(a,0,1)*255),l=(n*64+r)*4;t.data[l]=c,t.data[l+1]=c,t.data[l+2]=c,t.data[l+3]=255}return e.putImageData(t,0,0),i}const ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class hi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const X_=new ac(-1,1,1,-1,0,1);class $_ extends Qt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const Y_=new $_;class Gs{constructor(e){this._mesh=new Zt(Y_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class q_ extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ai.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ou extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class j_ extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class K_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new q_(ir),this.copyPass.material.blending=on,this.clock=new jp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ou!==void 0&&(o instanceof Ou?n=!0:o instanceof j_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ri={defines:{MAX_STEP:0,PERSPECTIVE_CAMERA:!0,DISTANCE_ATTENUATION:!0,FRESNEL:!0,INFINITE_THICK:!1,SELECTIVE:!1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tMetalness:{value:null},tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new be},cameraProjectionMatrix:{value:new yt},cameraInverseProjectionMatrix:{value:new yt},opacity:{value:.5},maxDistance:{value:180},cameraRange:{value:0},thickness:{value:.018}},vertexShader:`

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
	`},To={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`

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

	`},Oi={uniforms:{tDiffuse:{value:null},resolution:{value:new be},opacity:{value:.5}},vertexShader:`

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
	`};class oi extends hi{constructor({renderer:e,scene:t,camera:n,width:r=512,height:s=512,selects:o=null,bouncing:a=!1,groundReflector:c=null}){super(),this.width=r,this.height=s,this.clear=!0,this.renderer=e,this.scene=t,this.camera=n,this.groundReflector=c,this.opacity=ri.uniforms.opacity.value,this.output=0,this.maxDistance=ri.uniforms.maxDistance.value,this.thickness=ri.uniforms.thickness.value,this.tempColor=new Ge,this._selects=o,this._resolutionScale=1,this.selective=Array.isArray(this._selects),Object.defineProperty(this,"selects",{get(){return this._selects},set(u){this._selects!==u&&(this._selects=u,Array.isArray(u)?(this.selective=!0,this.ssrMaterial.defines.SELECTIVE=!0,this.ssrMaterial.needsUpdate=!0):(this.selective=!1,this.ssrMaterial.defines.SELECTIVE=!1,this.ssrMaterial.needsUpdate=!0))}}),this._bouncing=a,Object.defineProperty(this,"bouncing",{get(){return this._bouncing},set(u){this._bouncing!==u&&(this._bouncing=u,u?this.ssrMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture:this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture)}}),this.blur=!0,this._distanceAttenuation=ri.defines.DISTANCE_ATTENUATION,Object.defineProperty(this,"distanceAttenuation",{get(){return this._distanceAttenuation},set(u){this._distanceAttenuation!==u&&(this._distanceAttenuation=u,this.ssrMaterial.defines.DISTANCE_ATTENUATION=u,this.ssrMaterial.needsUpdate=!0)}}),this._fresnel=ri.defines.FRESNEL,Object.defineProperty(this,"fresnel",{get(){return this._fresnel},set(u){this._fresnel!==u&&(this._fresnel=u,this.ssrMaterial.defines.FRESNEL=u,this.ssrMaterial.needsUpdate=!0)}}),this._infiniteThick=ri.defines.INFINITE_THICK,Object.defineProperty(this,"infiniteThick",{get(){return this._infiniteThick},set(u){this._infiniteThick!==u&&(this._infiniteThick=u,this.ssrMaterial.defines.INFINITE_THICK=u,this.ssrMaterial.needsUpdate=!0)}});const l=new Ko;l.type=Or,l.minFilter=Wt,l.magFilter=Wt,this.beautyRenderTarget=new fn(this.width,this.height,{minFilter:Wt,magFilter:Wt,type:hn,depthTexture:l,depthBuffer:!0}),this.prevRenderTarget=new fn(this.width,this.height,{minFilter:Wt,magFilter:Wt}),this.normalRenderTarget=new fn(this.width,this.height,{minFilter:Wt,magFilter:Wt,type:hn}),this.metalnessRenderTarget=new fn(this.width,this.height,{minFilter:Wt,magFilter:Wt,type:hn}),this.ssrRenderTarget=new fn(this.width,this.height,{minFilter:Wt,magFilter:Wt}),this.blurRenderTarget=this.ssrRenderTarget.clone(),this.blurRenderTarget2=this.ssrRenderTarget.clone(),this.ssrMaterial=new an({defines:Object.assign({},ri.defines,{MAX_STEP:Math.sqrt(this.width*this.width+this.height*this.height)}),uniforms:ai.clone(ri.uniforms),vertexShader:ri.vertexShader,fragmentShader:ri.fragmentShader,blending:on}),this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssrMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssrMaterial.defines.SELECTIVE=this.selective,this.ssrMaterial.needsUpdate=!0,this.ssrMaterial.uniforms.tMetalness.value=this.metalnessRenderTarget.texture,this.ssrMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.ssrMaterial.uniforms.cameraNear.value=this.camera.near,this.ssrMaterial.uniforms.cameraFar.value=this.camera.far,this.ssrMaterial.uniforms.thickness.value=this.thickness,this.ssrMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Op,this.normalMaterial.blending=on,this.metalnessOnMaterial=new Br({color:"white"}),this.metalnessOffMaterial=new Br({color:"black"}),this.blurMaterial=new an({defines:Object.assign({},Oi.defines),uniforms:ai.clone(Oi.uniforms),vertexShader:Oi.vertexShader,fragmentShader:Oi.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.blurMaterial2=new an({defines:Object.assign({},Oi.defines),uniforms:ai.clone(Oi.uniforms),vertexShader:Oi.vertexShader,fragmentShader:Oi.fragmentShader}),this.blurMaterial2.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.blurMaterial2.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new an({defines:Object.assign({},To.defines),uniforms:ai.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new an({uniforms:ai.clone(ir.uniforms),vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Cs,blendDst:Ps,blendEquation:wi,blendSrcAlpha:Cs,blendDstAlpha:Ps,blendEquationAlpha:wi}),this.fsQuad=new Gs(null),this.originalClearColor=new Ge}get resolutionScale(){return this._resolutionScale}set resolutionScale(e){this._resolutionScale=e,this.setSize(this.width,this.height)}dispose(){this.beautyRenderTarget.dispose(),this.prevRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.metalnessRenderTarget.dispose(),this.ssrRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.blurRenderTarget2.dispose(),this.normalMaterial.dispose(),this.metalnessOnMaterial.dispose(),this.metalnessOffMaterial.dispose(),this.blurMaterial.dispose(),this.blurMaterial2.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t){switch(e.setRenderTarget(this.beautyRenderTarget),e.clear(),this.groundReflector&&(this.groundReflector.visible=!1,this.groundReflector.doRender(this.renderer,this.scene,this.camera),this.groundReflector.visible=!0),e.render(this.scene,this.camera),this.groundReflector&&(this.groundReflector.visible=!1),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,0,0),this.selective&&this._renderMetalness(e,this.metalnessOnMaterial,this.metalnessRenderTarget,0,0),this.ssrMaterial.uniforms.opacity.value=this.opacity,this.ssrMaterial.uniforms.maxDistance.value=this.maxDistance,this.ssrMaterial.uniforms.thickness.value=this.thickness,this._renderPass(e,this.ssrMaterial,this.ssrRenderTarget),this.blur&&(this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this._renderPass(e,this.blurMaterial2,this.blurRenderTarget2)),this.output){case oi.OUTPUT.Default:this.bouncing?(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Ci,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t)):(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Ci,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t));break;case oi.OUTPUT.SSR:this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.bouncing&&(this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Ci,this._renderPass(e,this.copyMaterial,this.prevRenderTarget));break;case oi.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Metalness:this.copyMaterial.uniforms.tDiffuse.value=this.metalnessRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSRPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t;const n=Math.round(this.resolutionScale*e),r=Math.round(this.resolutionScale*t);this.ssrMaterial.defines.MAX_STEP=Math.sqrt(n*n+r*r),this.ssrMaterial.needsUpdate=!0,this.beautyRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.metalnessRenderTarget.setSize(e,t),this.ssrRenderTarget.setSize(n,r),this.prevRenderTarget.setSize(n,r),this.blurRenderTarget.setSize(n,r),this.blurRenderTarget2.setSize(n,r),this.ssrMaterial.uniforms.resolution.value.set(n,r),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(n,r),this.blurMaterial2.uniforms.resolution.value.set(n,r)}_renderPass(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderMetalness(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear,c=this.scene.background,l=this.scene.fog;e.setRenderTarget(n),e.autoClear=!1,this.scene.background=null,this.scene.fog=null,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.traverseVisible(u=>{u._SSRPassBackupMaterial=u.material,this._selects.includes(u)?u.material=this.metalnessOnMaterial:u.material=this.metalnessOffMaterial}),e.render(this.scene,this.camera),this.scene.traverseVisible(u=>{u.material=u._SSRPassBackupMaterial}),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o),this.scene.background=c,this.scene.fog=l}}oi.OUTPUT={Default:0,SSR:1,Beauty:3,Depth:4,Normal:5,Metalness:7};const Z_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Hr extends hi{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(s,o,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new fn(s,o,{type:hn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new fn(s,o,{type:hn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=Z_;this.highPassUniforms=ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ai.clone(ir.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader,blending:Ka,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Br,this._fsQuad=new Gs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new be(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Hr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Hr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Hr.BlurDirectionX=new be(1,0);Hr.BlurDirectionY=new be(0,1);const wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class J_ extends hi{constructor(){super(),this.uniforms=ai.clone(wo.uniforms),this.material=new Np({name:wo.name,uniforms:this.uniforms,vertexShader:wo.vertexShader,fragmentShader:wo.fragmentShader}),this._fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},It.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===af?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Q_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function Vr(i,e,t={}){return new an({defines:t,uniforms:e,vertexShader:Q_,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:on})}function Gr(i){return new Gs(i)}function Wr(i,e,t){i.setRenderTarget(t),e.render(i)}function Bu(i,e){let t=0,n=1/e,r=i;for(;r>0;)t+=n*(r%e),r=Math.floor(r/e),n/=e;return t}const ex=`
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
`,tx=`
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
`;class nx extends hi{constructor(e,t,n){super(),this.camera=e,this.needsSwap=!1,this.renderToScreen=!1,this.scale=.5,this.depthTexture=null;const r=Math.max(2,Math.round(t*this.scale)),s=Math.max(2,Math.round(n*this.scale)),o={type:jn,depthBuffer:!1,stencilBuffer:!1};this.rtA=new fn(r,s,o),this.rtB=new fn(r,s,o),this.material=Vr(ex,{tDepth:{value:null},uInvProj:{value:new yt},uProj:{value:new yt},uFullRes:{value:new be(t,n)},uNear:{value:.3},uFar:{value:2e3}}),this.blurMaterial=Vr(tx,{tDiffuse:{value:null},uTexel:{value:new be(1/r,1/s)}}),this.quad=Gr(this.material),this.blurQuad=Gr(this.blurMaterial),this.texture=this.rtB.texture}setSize(e,t){const n=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(t*this.scale));this.rtA.setSize(n,r),this.rtB.setSize(n,r),this.material.uniforms.uFullRes.value.set(e,t),this.blurMaterial.uniforms.uTexel.value.set(1/n,1/r)}render(e){this.depthTexture&&(this.material.uniforms.tDepth.value=this.depthTexture,Wr(e,this.quad,this.rtA),this.blurMaterial.uniforms.tDiffuse.value=this.rtA.texture,Wr(e,this.blurQuad,this.rtB))}dispose(){this.rtA.dispose(),this.rtB.dispose(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose(),this.blurQuad.dispose()}}const ix=`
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

  vec3 sanitizeColor(vec3 c) {
    c.r = (isnan(c.r) || isinf(c.r)) ? 0.0 : c.r;
    c.g = (isnan(c.g) || isinf(c.g)) ? 0.0 : c.g;
    c.b = (isnan(c.b) || isinf(c.b)) ? 0.0 : c.b;
    return clamp(c, vec3(0.0), vec3(64.0));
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
    if (d >= 0.9999) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    // Depth was rasterized with this frame's jittered projection, so reconstruct
    // the world position through the jittered inverse current VP.
    vec3 world = worldFromDepth(vUv, d);
    // History was rasterized with the previous frame's jittered projection, so
    // project with the previous frame's jittered VP to match its texel grid.
    vec4 prevHistClip = uPrevViewProj * vec4(world, 1.0);
    if (!(prevHistClip.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 prevUv = prevHistClip.xy / prevHistClip.w * 0.5 + 0.5;
    if (!(prevUv.x >= 0.001 && prevUv.x <= 0.999 && prevUv.y >= 0.001 && prevUv.y <= 0.999)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    // Motion vectors use unjittered matrices on both frames so sub-pixel jitter
    // is not mistaken for camera motion.
    vec4 currMotionClip = uCurrViewProjUnjittered * vec4(world, 1.0);
    vec4 prevMotionClip = uPrevViewProjUnjittered * vec4(world, 1.0);
    if (!(currMotionClip.w > 0.0) || !(prevMotionClip.w > 0.0)) {
      gl_FragColor = vec4(cur, 1.0);
      return;
    }
    vec2 currUv = currMotionClip.xy / currMotionClip.w * 0.5 + 0.5;
    vec2 prevMotionUv = prevMotionClip.xy / prevMotionClip.w * 0.5 + 0.5;
    vec3 hist = sanitizeColor(texture2D(tPrev, prevUv).rgb);
    hist = clamp(hist, vec3(0.0), vec3(16.0));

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
    float motionPx = length((currUv - prevMotionUv) * uResolution);
    float currentWeight = mix(uBaseWeight, 0.9, smoothstep(1.0, 22.0, motionPx));
    vec3 col = sanitizeColor(mix(hist, cur, currentWeight));
    gl_FragColor = vec4(col, 1.0);
  }
`;class rx extends hi{constructor(e,t,n=hn){super(),this.needsSwap=!0,this.historyValid=!1,this.rtHistory=new fn(e,t,{type:n}),this.material=Vr(ix,{tDiffuse:{value:null},tDepth:{value:null},tPrev:{value:null},uResolution:{value:new be(e,t)},uCurrInvViewProj:{value:new yt},uPrevViewProj:{value:new yt},uCurrViewProjUnjittered:{value:new yt},uPrevViewProjUnjittered:{value:new yt},uSkipHistory:{value:1},uBaseWeight:{value:.1}}),this.copyMaterial=Vr(`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        void main() { gl_FragColor = texture2D(tDiffuse, vUv); }
      `,{tDiffuse:{value:null}}),this.quad=Gr(this.material),this.copyQuad=Gr(this.copyMaterial)}reset(){this.historyValid=!1}setSize(e,t){const n=Math.max(2,Math.round(e)),r=Math.max(2,Math.round(t));this.rtHistory.width===n&&this.rtHistory.height===r||(this.rtHistory.setSize(n,r),this.material.uniforms.uResolution.value.set(n,r),this.historyValid=!1)}render(e,t,n){const r=this.material.uniforms;r.tDiffuse.value=n.texture,r.tPrev.value=this.rtHistory.texture,r.uSkipHistory.value=this.historyValid?0:1;const s=this.renderToScreen?null:t;Wr(e,this.quad,s),this.renderToScreen||(this.copyMaterial.uniforms.tDiffuse.value=t.texture,Wr(e,this.copyQuad,this.rtHistory),this.historyValid=!0)}dispose(){this.rtHistory.dispose(),this.material.dispose(),this.copyMaterial.dispose(),this.quad.dispose(),this.copyQuad.dispose()}}const sx=`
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
`;class ox extends hi{constructor(e,t){super(),this.needsSwap=!0,this.material=Vr(sx,{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new be(e,t)},uCurrInvViewProj:{value:new yt},uCurrViewProj:{value:new yt},uPrevViewProj:{value:new yt},uNear:{value:.5},uFar:{value:2600},uStrength:{value:.55}}),this.quad=Gr(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;Wr(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}const ax=`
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
`;class lx extends hi{constructor(e,t){super(),this.needsSwap=!0,this.material=Vr(ax,{tDiffuse:{value:null},tDepth:{value:null},tAO:{value:null},uInvProj:{value:new yt},uResolution:{value:new be(e,t)},uTime:{value:0},uNear:{value:.3},uFar:{value:2e3},uAerialDensity:{value:27e-5},uAOStrength:{value:1},uHazeColor:{value:new Ge(.33,.46,.63)},uHazeWarm:{value:new Ge(.78,.71,.6)}}),this.quad=Gr(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;Wr(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}function cx({renderer:i,scene:e,camera:t,width:n,height:r,mobile:s=!1}){i.toneMapping=qo,i.toneMappingExposure=1;const a=i.extensions?.has?.("EXT_color_buffer_float")||i.extensions?.has?.("EXT_color_buffer_half_float")?hn:jn,c=new fn(n,r,{type:a});c.texture.name="EffectComposer.rt1";const l=new K_(i,c);l.setPixelRatio(1);const u={renderer:i,scene:e,camera:t,width:n,height:r,selects:[]},f=new oi(u);f.output=oi.OUTPUT.Default,f.opacity=.48,f.maxDistance=130,f.thickness=.022,f.blur=!0,f.resolutionScale=s?.5:.75,f.needsSwap=!0,a!==hn&&(f.beautyRenderTarget.texture.type=a,f.normalRenderTarget.texture.type=a,f.metalnessRenderTarget.texture.type=a);for(const fe of[f.blurMaterial,f.blurMaterial2])fe&&typeof fe.fragmentShader=="string"&&(fe.fragmentShader=fe.fragmentShader.replace(/\/\s*a\s*;/g,"/ max(a, 1e-4);"),fe.needsUpdate=!0);f.ssrMaterial&&typeof f.ssrMaterial.fragmentShader=="string"&&(f.ssrMaterial.fragmentShader=f.ssrMaterial.fragmentShader.replace("void main(){","void main(){ gl_FragColor = vec4(0.0);"),f.ssrMaterial.needsUpdate=!0);const h=f.beautyRenderTarget.depthTexture;h&&h.dispose();const d=new Ko(n,r);d.type=Xi,d.minFilter=Wt,d.magFilter=Wt,f.beautyRenderTarget.depthTexture=d,f.ssrMaterial.uniforms.tDepth.value=d,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.tDepth.value=d),l.addPass(f);const g=new nx(t,n,r);g.depthTexture=d,l.addPass(g);const v=new rx(n,r,a);v.material.uniforms.tDepth.value=d,l.addPass(v);const m=new ox(n,r);m.material.uniforms.tDepth.value=d,l.addPass(m);const p=new Hr(new be(n,r),s?.055:.07,.46,.86);if(a!==hn)for(const fe of[p.renderTargetBright,...p.renderTargetsHorizontal,...p.renderTargetsVertical])fe?.texture&&(fe.texture.type=a);l.addPass(p);const y=new lx(n,r);y.material.uniforms.tDepth.value=d,y.material.uniforms.tAO.value=g.texture,l.addPass(y);const x=new J_;l.addPass(x);let _=!1,R=0,T=!0,w=!1,C=Math.max(2,Math.round(n)),b=Math.max(2,Math.round(r));const S=new yt,L=new yt,U=new yt,V=new yt,z=new yt;function W(fe,we){if(_)return;const Pe=Math.max(2,Math.round(fe)),Qe=Math.max(2,Math.round(we));if(w&&Pe===C&&Qe===b)return;const ht=Pe!==C||Qe!==b;C=Pe,b=Qe,l.setSize(C,b),f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(t.projectionMatrix),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),(ht||!w)&&(T=!0,v.reset()),w=!0}function $(fe){f.selects=Array.isArray(fe)?fe:[]}function se(){T=!0,R=0,S.identity(),L.identity(),U.identity(),V.identity(),z.identity(),v.reset(),g.depthTexture=d}function K(fe=.016,we=0){if(_)return;t.updateMatrixWorld(!0);const Pe=C,Qe=b,ht=t.projectionMatrix;V.multiplyMatrices(ht,t.matrixWorldInverse);const gt=T?V:z,te=Bu(R+1,2)-.5,le=Bu(R+1,3)-.5;R=(R+1)%8;const Ae=2*te/Pe,k=2*le/Qe;ht.elements[8]-=Ae,ht.elements[9]-=k,t.projectionMatrixInverse.copy(ht).invert(),L.multiplyMatrices(ht,t.matrixWorldInverse),U.copy(L).invert();const ie=T?L:S;f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(ht),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),g.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),g.material.uniforms.uProj.value.copy(ht),g.material.uniforms.uNear.value=t.near,g.material.uniforms.uFar.value=t.far,g.depthTexture=d;const ge=v.material.uniforms;ge.tDepth.value=d,ge.uCurrInvViewProj.value.copy(U),ge.uPrevViewProj.value.copy(ie),ge.uCurrViewProjUnjittered.value.copy(V),ge.uPrevViewProjUnjittered.value.copy(gt),ge.uBaseWeight.value=s?.13:.1,y.material.uniforms.tDepth.value=d,y.material.uniforms.tAO.value=g.texture,y.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),y.material.uniforms.uNear.value=t.near,y.material.uniforms.uFar.value=t.far,y.material.uniforms.uTime.value=we/1e3;const Te=m.material.uniforms;Te.tDepth.value=d,Te.uCurrInvViewProj.value.copy(U),Te.uCurrViewProj.value.copy(V),Te.uPrevViewProj.value.copy(gt),Te.uNear.value=t.near,Te.uFar.value=t.far,Te.uStrength.value=s?.45:.55,f.ssrMaterial.uniforms.tDepth.value=d;const D=new Ge;i.getClearColor(D);const lt=i.getClearAlpha(),We=i.getRenderTarget();i.setRenderTarget(f.ssrRenderTarget),i.setClearColor(0,0),i.clear(),i.setClearColor(D,lt),i.setRenderTarget(We);try{l.render(fe)}finally{ht.elements[8]+=Ae,ht.elements[9]+=k,t.projectionMatrixInverse.copy(ht).invert()}S.copy(L),z.copy(V),T=!1}function ae(){_||(_=!0,f.beautyRenderTarget&&(f.beautyRenderTarget.depthTexture=null),l.dispose(),f.ssrMaterial?.dispose?.(),f.dispose?.(),g.dispose(),v.dispose(),p.dispose(),y.dispose(),m.dispose(),x.dispose?.(),d.dispose())}return{composer:l,ssrPass:f,aoPass:g,taaPass:v,bloomPass:p,gradePass:y,motionBlurPass:m,outputPass:x,resize:W,setSSRSelects:$,reset:se,render:K,dispose:ae,get depthTexture(){return d}}}const Ao=2600,ux=1500,ku=1.5,fx=320,hx={office:[3.5,4.1],commercial:[3.15,4.05],apartment:[2.9,3.25],house:[2.85,3.4],hanok:[2.75,3.2],church:[4,5],school:[3.45,3.9],industrial:[4.3,5.2]},dx={office:[2.3,3.2],commercial:[2.6,4.3],apartment:[2.8,3.6],house:[2.2,3.4],hanok:[2,2.8],church:[3,4],school:[3.8,5.2],industrial:[3.8,5.2]},px={unknown:9,commercial:12,retail:9,office:18,house:6,apartments:28,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4},mx=[11101522,10246731,11890264,9326143,11827811,12614234,11897186,13210987,14206888,14865853,13219994,14074528,12562068,12169893,10986138,13619920,10068390,9410203,15000284,14277334,11056546,10399928,12042953,12826025,13216162,13944497,10530481,8678488,7363917,7301731,8363944,10135679,12755066,11569524].map(i=>new Ge(i)),gx=[10405080,15185849,12179106,15324570,12824788,15785152,11126720,15115661].map(i=>new Ge(i)),vx=[10131343,8684412,7633522,6254179,6976636,10720386,9142901,8159098].map(i=>new Ge(i)),_x=[4541006,3948354,5200482,5917250,7229766,4608090].map(i=>new Ge(i)),xx=[14209734,13090994,12038306,13617339,10462374,14605268,9407104].map(i=>new Ge(i)),Mx=[16777215,15789284,14868698,14207928,13423317,14930884,12831942,13615288].map(i=>new Ge(i)),yx=[14263361,13224645,5997731,15131092,12086076,9083516].map(i=>new Ge(i)),Sx=[14868956,13619663,12172994,15262936].map(i=>new Ge(i)),bx=[12170408,10920602,13090994,9343380].map(i=>new Ge(i)),Ex={motorway:"major",motorway_link:"major",trunk:"major",trunk_link:"major",primary:"major",primary_link:"major",secondary:"secondary",secondary_link:"secondary",tertiary:"secondary",tertiary_link:"secondary",residential:"minor",unclassified:"minor",living_street:"minor",service:"minor",pedestrian:"paved",footway:"paved",path:"paved",steps:"paved",cycleway:"paved",track:"minor"},Tx=new Set(["pedestrian","footway","path","steps","cycleway"]),wx=new Set(["quarter","neighbourhood","neighborhood","suburb","city","town","village","hamlet","locality","isolated_dwelling","road","street","residential","pedestrian_street","footway"]),Ro=new B(.42,.8,.34).normalize();function En(i,e,t){return i<e?e:i>t?t:i}function Si(i,e){const t=En(Math.floor(e*i.length),0,i.length-1);return i[t]}function Ax(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],r=i[(t+1)%i.length],s=n[0],o=-n[1],a=r[0],c=-r[1];e+=s*c-a*o}return e/2}function Ht(i){const e=String(i);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}function Ha(i){if(!Array.isArray(i)||i.length<3)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return null;const n=e[e.length-1];n&&n[0]===t[0]&&n[1]===t[1]||e.push([t[0],t[1]])}if(e.length>1){const t=e[0],n=e[e.length-1];Math.abs(t[0]-n[0])<1e-6&&Math.abs(t[1]-n[1])<1e-6&&e.pop()}return e.length>=3?e:null}function ko(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function sr(i){if(!Array.isArray(i)||i.length<2)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;const n=e[e.length-1];n&&Math.hypot(n[0]-t[0],n[1]-t[1])<1e-4||e.push([t[0],t[1]])}return e.length>=2?e:null}function Co(i,e,t){const n=i.getAttribute("uv");if(!n)return i;for(let r=0;r<n.count;r++)n.setXY(r,n.getX(r)*e,n.getY(r)*t);return n.needsUpdate=!0,i}function Va(i){const e=i.index?i.toNonIndexed():i;return e!==i&&i.dispose(),e}function Rx(i,e,t=null){const n=i.index?i.toNonIndexed():i;n!==i&&i.dispose();const r=n.getAttribute("position").count,s=new Float32Array(r*3);for(let o=0;o<r;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;if(n.setAttribute("color",new Sn(s,3)),t){const o=new Float32Array(r*4);for(let a=0;a<r;a++)o[a*4]=t[0],o[a*4+1]=t[1],o[a*4+2]=t[2],o[a*4+3]=t[3];n.setAttribute("aAtlas",new Sn(o,4))}else n.getAttribute("aAtlas")&&n.deleteAttribute("aAtlas");return n}const Cx={position:3,normal:3,uv:2,color:3,aAtlas:4};function Bi(i){if(!i.length)return null;const e=[];let t=0;for(const o of i){if(!o)continue;const a=o.index?o.toNonIndexed():o;a!==o&&o.dispose(),e.push(a),t+=a.getAttribute("position").count}if(!e.length||t===0){for(const o of e)o.dispose();return null}const n=e[0],r=["position","normal","uv","color","aAtlas"].filter(o=>n.getAttribute(o)),s=new Qt;for(const o of r){const a=Cx[o],c=new Float32Array(t*a),l=o==="color"?[1,1,1]:o==="aAtlas"?[0,0,1,1]:o==="normal"?[0,1,0]:[0,0];let u=0;for(const f of e){const h=f.getAttribute("position").count,d=f.getAttribute(o);if(d&&d.array.length===h*a)c.set(d.array,u*a);else if(d)for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=d.array[g*d.itemSize+v]??l[v];else for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=l[v];u+=h}s.setAttribute(o,new Sn(c,a))}for(const o of e)o.dispose();return s}function Px(i){const e=String(i?.name||""),t=i?.center||{},n=(o,a,c=.03)=>{const l=Number(t.lat),u=Number(t.lon);return Number.isFinite(l)&&Number.isFinite(u)&&Math.abs(l-o)<c&&Math.abs(u-a)<c},r=/홍대/.test(e)||n(37.5563,126.9236,.04),s=/명동/.test(e)||n(37.5636,126.985,.03);return{hanok:/전주|한옥|hanok/i.test(e)||n(35.8159,127.153),gamcheon:/감천/.test(e)||n(35.0975,129.0105),hongdae:r,myeongdong:s}}function hs(i,e){let t=0;for(let n=0;n<e.length;n++)if(t+=e[n],i<=t)return n+1;return e.length}function Dx(i,e,t,n,r,s){const o=String(i?.kind||"unknown").toLowerCase(),a=`${i?.id??""}:${i?.kind??""}`,c=T=>Ht(`${a}:${T}`);let l=o,u=Number(i?.height);const f=Number.isFinite(u)&&u>0,h=px[l]??-1,d=!f||h>0&&Math.abs(u-h)<.05,g=ko(e),v=t.nearMajor?t.nearMajor(r,s,16):!1;if(l==="unknown")if(t.hongdae)if(v){const T=g,w=c("hk");T>=260&&w>.78?l=c("hk2")>.35?"office":"apartments":w>.965?l="hotel":T<70&&w>.86?l="house":l=c("hk3")>.28?"commercial":"retail"}else{const T=c("hk");g<42?l=T<.48?"house":T<.78?"commercial":T<.9?"hanok":T<.96?"industrial":"commercial":g<120?l=T<.42?"house":T<.74?"commercial":T<.83?"retail":T<.91?"hanok":T<.96?"industrial":T<.985?"office":"apartments":g<280?l=T<.52?"commercial":T<.7?"house":T<.83?"office":T<.93?"apartments":T<.975?"retail":"industrial":l=T<.45?"commercial":T<.68?"office":T<.92?"apartments":"industrial"}else if(t.myeongdong)if(v){const T=c("mk");g>=320&&T>.8?l="office":T>.96?l="hotel":l=c("mk2")>.3?"commercial":"retail"}else{const T=c("mk");g<60?l=T<.42?"house":T<.72?"commercial":T<.84?"hanok":T<.92?"industrial":"retail":g<220?l=T<.5?"commercial":T<.68?"house":T<.82?"office":T<.92?"apartments":"retail":l=T<.55?"commercial":T<.78?"office":T<.95?"apartments":"industrial"}else{const T=c("uk");g<55?l=T<.48?"house":T<.86?"commercial":T<.94?"hanok":"industrial":g<160?l=T<.42?"house":T<.8?"commercial":T<.9?"office":T<.96?"apartments":"industrial":g<420?l=T<.6?"commercial":T<.76?"office":T<.9?"apartments":"industrial":g<1e3?l=T<.45?"office":T<.78?"apartments":T<.92?"commercial":"industrial":l=T<.5?"apartments":"office"}else t.hongdae&&(l==="roof"?l=c("rk")<.6?"commercial":"house":l==="commercial"&&!v&&g<85&&c("rc")<.32&&(l="house"));let m;switch(l){case"office":m="office";break;case"apartments":m="apartment";break;case"hotel":m=u>28?"office":"commercial";break;case"commercial":case"retail":case"roof":m="commercial";break;case"house":m=t.hanok&&g<240?"hanok":"house";break;case"church":m="church";break;case"school":case"hospital":m="school";break;case"industrial":m="industrial";break;default:m="commercial"}t.hongdae&&l==="house"&&c("hkh")<.12&&(m="hanok");const p=hx[m]||[3,3.6],y=dx[m]||[2.4,3.6];let x=p[0]+c("fh")*(p[1]-p[0]);const _=y[0]+c("bw")*(y[1]-y[0]);if(d){const T=t.hongdae||t.myeongdong;if(t.hongdae){let w=2;switch(l){case"commercial":case"retail":if(v)w=hs(c("fl"),[.18,.36,.28,.18]),x=3.35+c("fh2")*.85;else{const C=c("fl");g<55?w=C<.35?1:2:g<180?w=C<.18?1:C<.68?2:3:w=C<.12?1:C<.5?2:C<.84?3:4,x=3.05+c("fh2")*.9}l==="retail"&&(w=Math.min(w,3));break;case"house":w=hs(c("fl"),[.24,.49,.27]),x=2.85+c("fh2")*.55;break;case"hanok":w=c("fl")<.14?2:1,x=2.75+c("fh2")*.45;break;case"office":w=v?hs(c("fl"),[.18,.28,.28,.18,.08])+4:hs(c("fl"),[.35,.35,.2,.1])+2,x=3.55+c("fh2")*.45;break;case"apartments":w=v?8+Math.floor(c("fl")*7):4+Math.floor(c("fl")*6),x=2.9+c("fh2")*.25;break;case"hotel":w=4+Math.floor(c("fl")*5),x=3.3+c("fh2")*.4;break;case"industrial":w=c("fl")<.75?1:2,x=4.5+c("fh2")*.9;break;case"church":w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8;break;case"school":case"hospital":w=2+Math.floor(c("fl")*3),x=3.5+c("fh2")*.35;break;default:w=2+Math.floor(c("fl")*2)}u=w*x}else if(T){let w=3;l==="commercial"||l==="retail"?(w=v?hs(c("fl"),[.2,.33,.27,.14,.06])+1:2+Math.floor(c("fl")*4),x=3.25+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.55):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*6),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*9),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.7?1:2,x=4.4+c("fh2")*.9):w=2+Math.floor(c("fl")*3),u=w*x}else{let w=3;l==="commercial"||l==="retail"?(w=2+Math.floor(c("fl")*(g>300?5:4)),x=3.2+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.5):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*8),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*10),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.72?1:2,x=4.4+c("fh2")*.9):l==="church"?(w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8):l==="school"||l==="hospital"?(w=2+Math.floor(c("fl")*4),x=3.5+c("fh2")*.35):w=2+Math.floor(c("fl")*3),u=w*x}}u=En(u,3,fx);let R=Number(i?.minHeight);return(!Number.isFinite(R)||R<0)&&(R=0),R>u-1.4&&(R=Math.max(0,u-1.4)),u-R>.6?{kind:l,style:m,height:u,minHeight:R,area:g,hash:n,floorHeight:x,bayWidth:_,defaultish:d,key:a}:null}function ds(i,e,t,n=.25,r=.25,s=0){const o=sr(i);if(!o)return null;const a=[],c=[],l=[],u=o.length,f=new Array(u),h=new Array(u),d=new Array(u).fill(0);for(let v=0;v<u;v++){const m=o[v];v>0&&(d[v]=d[v-1]+Math.hypot(m[0]-o[v-1][0],m[1]-o[v-1][1]));const p=o[Math.max(0,v-1)],y=o[Math.min(u-1,v+1)];let x=y[0]-p[0],_=y[1]-p[1];const R=Math.hypot(x,_);if(!(R>1e-6))return null;x/=R,_/=R;const T=_,w=-x;f[v]=[m[0]+T*e,m[1]+w*e],h[v]=[m[0]-T*e,m[1]-w*e]}for(let v=0;v<u-1;v++){const m=f[v],p=h[v],y=f[v+1],x=h[v+1];if(!m||!p||!y||!x)continue;const _=0,R=2*e*n,T=(d[v]+s)*r,w=(d[v+1]+s)*r,C=[[m,_,T],[x,R,w],[p,R,T],[m,_,T],[y,_,w],[x,R,w]];for(const[b,S,L]of C)a.push(b[0],t,-b[1]),c.push(0,1,0),l.push(S,L)}if(!a.length)return null;const g=new Qt;return g.setAttribute("position",new pt(a,3)),g.setAttribute("normal",new pt(c,3)),g.setAttribute("uv",new pt(l,2)),g}function zu(i,e){const t=sr(i);if(!t)return null;const n=[];for(let r=0;r<t.length;r++){const s=t[r],o=t[Math.max(0,r-1)],a=t[Math.min(t.length-1,r+1)];let c=a[0]-o[0],l=a[1]-o[1];const u=Math.hypot(c,l);u>1e-6&&(c/=u,l/=u,n.push([s[0]+l*e,s[1]-c*e]))}return n.length>=2?n:null}function Lx(i,e,t,n,r,s=0){const o=sr(i);if(!o)return null;const a=e/2,c=[],l=[],u=t+n,f=(s%u+u)%u;let h=f<t,d=h?t-f:u-f;for(let p=0;p<o.length-1;p++){const y=o[p],x=o[p+1];let _=Math.hypot(x[0]-y[0],x[1]-y[1]);if(_<1e-5)continue;let R=y[0],T=y[1];const w=(x[0]-y[0])/_,C=(x[1]-y[1])/_;let b=_;for(;b>1e-4;){const S=Math.min(d,b),L=R+w*S,U=T+C*S;if(h){const V=C,z=-w,W=[R+V*a,T+z*a],$=[R-V*a,T-z*a],se=[L+V*a,U+z*a],K=[L-V*a,U-z*a];for(const ae of[W,K,$,W,se,K])c.push(ae[0],r,-ae[1]),l.push(0,0)}R=L,T=U,b-=S,d-=S,d<=1e-4&&(h=!h,d=h?t:n)}}if(!c.length)return null;const g=new Qt;g.setAttribute("position",new pt(c,3));const v=c.length/3,m=new Float32Array(v*3);for(let p=0;p<v;p++)m[p*3+1]=1;return g.setAttribute("normal",new Sn(m,3)),g.setAttribute("uv",new pt(l,2)),g}function Ix(i,e,t,n,r){const s=sr(i);if(!s)return null;const o=[],a=[],c=[];let l=0;for(let f=0;f<s.length-1;f++){const h=s[f],d=s[f+1],g=Math.hypot(d[0]-h[0],d[1]-h[1]);if(g<1e-4)continue;const v=(d[0]-h[0])/g,p=(d[1]-h[1])/g,y=-v,x=h[0]+p*e*r,_=h[1]+y*e*r,R=d[0]+p*e*r,T=d[1]+y*e*r,w=-p*r,C=-y*r,b=l*.58,S=(l+g)*.58,L=[[x,t,-_,b,0],[R,t,-T,S,0],[R,n,-T,S,.09],[x,t,-_,b,0],[R,n,-T,S,.09],[x,n,-_,b,.09]];for(const[U,V,z,W,$]of L)o.push(U,V,z),a.push(w,0,-C),c.push(W,$);l+=g}if(!o.length)return null;const u=new Qt;return u.setAttribute("position",new pt(o,3)),u.setAttribute("normal",new pt(a,3)),u.setAttribute("uv",new pt(c,2)),u}function Hu(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c<1e-9)return{dist:Math.hypot(i-t,e-n),x:t,y:n};const l=En(((i-t)*o+(e-n)*a)/c,0,1),u=t+o*l,f=n+a*l;return{dist:Math.hypot(i-u,e-f),x:u,y:f}}function ps(i,e,t=0){const n=sr(i);if(!n)return[];const r=[];let s=t,o=0;for(let a=0;a<n.length-1;a++){const c=n[a],l=n[a+1],u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<1e-4)continue;const f=(l[0]-c[0])/u,h=(l[1]-c[1])/u;let d=s;for(;d<=u;)r.push({e:c[0]+f*d,n:c[1]+h*d,de:f,dn:h,dist:o+d}),d+=e;s=d-u,o+=u}return r}function qf(i,e,t,n,r,s,o=null,a=.25){const c=[e,t,n,r].map(u=>[u[0],s,-u[1]]),l=[[0,1,2],[0,2,3]];for(let u=0;u<2;u++){let[f,h,d]=l[u];const g=c[f],v=c[h],m=c[d],p=v[0]-g[0];v[1]-g[1];const y=v[2]-g[2],x=m[0]-g[0];m[1]-g[1];const _=m[2]-g[2];if(y*x-p*_<0){const T=h;h=d,d=T}for(const T of[f,h,d]){const w=c[T];i.positions.push(w[0],w[1],w[2]),i.normals.push(0,1,0),i.uvs.push(w[0]*a,-w[2]*a),o&&i.colors&&i.colors.push(o.r,o.g,o.b)}}}function Ux(i,e,t=.25){if(!i.length)return null;const n={positions:[],normals:[],uvs:[]};for(const s of i)qf(n,s[0],s[1],s[2],s[3],e,null,t);const r=new Qt;return r.setAttribute("position",new pt(n.positions,3)),r.setAttribute("normal",new pt(n.normals,3)),r.setAttribute("uv",new pt(n.uvs,2)),r}function Nx(i){if(!i.length)return null;const e={positions:[],normals:[],uvs:[],colors:[]};for(const n of i)qf(e,n.corners[0],n.corners[1],n.corners[2],n.corners[3],n.y,n.color,.26);if(!e.positions.length)return null;const t=new Qt;return t.setAttribute("position",new pt(e.positions,3)),t.setAttribute("normal",new pt(e.normals,3)),t.setAttribute("uv",new pt(e.uvs,2)),t.setAttribute("color",new pt(e.colors,3)),t}function Po(i,e,t,n,r,s){const o=new lr(n,r,s);return o.translate(i,t+r/2,-e),o}function ms(i,e,t,n,r,s,o=0){const a=new lr(n,r,s);return o&&a.rotateY(o),a.translate(i,t,-e),a}function ei(i,e,t,n,r,s,o=8){const a=new Zo(n,r,s,o,1,!1);return a.translate(i,t+s/2,-e),a}function uc(i){let e=0,t=0;for(const d of i)e+=d[0],t+=d[1];e/=i.length,t/=i.length;let n=0,r=1,s=0;for(let d=0;d<i.length;d++){const g=i[d],v=i[(d+1)%i.length],m=Math.hypot(v[0]-g[0],v[1]-g[1]);m>n&&(n=m,r=(v[0]-g[0])/m,s=(v[1]-g[1])/m)}const o=-s,a=r;let c=1/0,l=-1/0,u=1/0,f=-1/0;for(const d of i){const g=(d[0]-e)*r+(d[1]-t)*s,v=(d[0]-e)*o+(d[1]-t)*a;g<c&&(c=g),g>l&&(l=g),v<u&&(u=v),v>f&&(f=v)}return{cx:e,cy:t,de:r,dn:s,pe:o,pn:a,minU:c,maxU:l,minV:u,maxV:f,toWorld:(d,g,v)=>{const m=e+d*r+g*o,p=t+d*s+g*a;return[m,v,-p]}}}function Fx(i,e,t,n){const r=uc(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=(a+c)/2,u=e+n,f=[],h=[],d=[],g=r.toWorld(s,a,e),v=r.toWorld(o,a,e),m=r.toWorld(o,c,e),p=r.toWorld(s,c,e),y=r.toWorld(s,l,u),x=r.toWorld(o,l,u),_=(W,$,se,K,ae,fe,we)=>{let Pe=$,Qe=se,ht=ae,gt=fe;const te=Pe[0]-W[0],le=Pe[1]-W[1],Ae=Pe[2]-W[2],k=Qe[0]-W[0],ie=Qe[1]-W[1],ge=Qe[2]-W[2];let Te=le*ge-Ae*ie,D=Ae*k-te*ge,lt=te*ie-le*k,We=Math.hypot(Te,D,lt)||1;Te/=We,D/=We,lt/=We,(we==="up"?D<0:Te*we[0]+lt*we[2]<0)&&(Pe=se,Qe=$,ht=fe,gt=ae,Te=-Te,D=-D,lt=-lt);for(const[Xe,Oe]of[[W,K],[Pe,ht],[Qe,gt]])f.push(Xe[0],Xe[1],Xe[2]),h.push(Te,D,lt),d.push(Oe[0],Oe[1])},R=Math.hypot(l-a,n)/2.2,T=(o-s)/2.2,w=e/2.2,C=[0,0],b=[T,0],S=[T,R],L=[0,R];_(g,v,x,C,b,S,"up"),_(g,x,y,C,S,L,"up"),_(p,y,x,[0,0],[0,R],[T,R],"up"),_(p,x,m,[0,0],[T,R],[T,0],"up");const U=r.toWorld(s-1,(a+c)/2,e),V=r.toWorld(o+1,(a+c)/2,e);_(g,p,y,[0,w],[0,w+(c-a)/2.2],[(c-a)/4.4,w+n/2.2],[U[0]-r.cx,0,U[2]+r.cy]),_(v,x,m,[0,w],[(c-a)/4.4,w+n/2.2],[0,w+(c-a)/2.2],[V[0]-r.cx,0,V[2]+r.cy]);const z=new Qt;return z.setAttribute("position",new pt(f,3)),z.setAttribute("normal",new pt(h,3)),z.setAttribute("uv",new pt(d,2)),z}function Ox(i,e,t,n){const r=uc(i),s=r.minU-.2,o=r.maxU+.2,a=r.minV-.2,c=r.maxV+.2,l=[],u=[],f=[],h=(v,m,p)=>{const y=m[0]-v[0],x=m[1]-v[1],_=m[2]-v[2],R=p[0]-v[0],T=p[1]-v[1],w=p[2]-v[2];let C=x*w-_*T,b=_*R-y*w,S=y*T-x*R;const L=Math.hypot(C,b,S)||1;C/=L,b/=L,S/=L;for(const U of[v,m,p])l.push(U[0],U[1],U[2]),u.push(C,b,S),f.push(U[0]/2.6,-U[2]/2.6)},d=En(Math.round(t),2,5);for(let v=0;v<d;v++){const m=s+(o-s)*v/d,p=s+(o-s)*(v+1)/d,y=r.toWorld(m,a,e),x=r.toWorld(m,c,e),_=r.toWorld(p,c,e+n),R=r.toWorld(p,a,e+n),T=r.toWorld(p,a,e),w=r.toWorld(p,c,e);h(y,x,_),h(y,_,R),h(R,_,w),h(R,w,T)}const g=new Qt;return g.setAttribute("position",new pt(l,3)),g.setAttribute("normal",new pt(u,3)),g.setAttribute("uv",new pt(f,2)),g}function Bx({canvas:i}={}){if(!i)throw new Error("createStreetScene: canvas is required");const e=typeof window<"u"&&window.matchMedia?.("(max-width: 720px)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0&&window.innerWidth<900,t=new L_({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=Bn,t.toneMapping=qo,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=nf,t.shadowMap.autoUpdate=!1;const n=new Zd;n.background=new Ge(12046308),n.fog=null;const r=new Yn(58,1,.5,2600);r.position.set(0,1.7,0),r.lookAt(0,1.7,-1);const s=G_(t),o=new Map,a=[],c=new _s;c.name="world",n.add(c);let l=null,u=null;function f(ce,xe){if(!o.has(ce)){const it=xe();o.set(ce,it)}return o.get(ce)}function h(ce){return ce.onBeforeCompile=xe=>{xe.vertexShader=`attribute vec4 aAtlas;
varying vec4 vAtlas;
`+xe.vertexShader,xe.vertexShader=xe.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vAtlas = aAtlas;`),xe.fragmentShader=`varying vec4 vAtlas;
`+xe.fragmentShader,xe.fragmentShader=xe.fragmentShader.replace("void main() {",`vec2 atlasTileUv( vec2 tile ) {
          vec2 t = fract( tile );
          return vAtlas.xy + t * vAtlas.zw;
        }
        void main() {`),xe.fragmentShader=xe.fragmentShader.replace("texture2D( map, vMapUv )","texture2D( map, atlasTileUv( vMapUv ) )").replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture2D( normalMap, atlasTileUv( vMapUv ) )").replace("texture2D( roughnessMap, vRoughnessMapUv )","texture2D( roughnessMap, atlasTileUv( vMapUv ) )").replace("texture2D( metalnessMap, vMetalnessMapUv )","texture2D( metalnessMap, atlasTileUv( vMapUv ) )")},ce.customProgramCacheKey=()=>"facade-atlas-v1",ce}function d(ce,xe={}){const{color:it=16777215,normalScale:ct=1,roughness:tt=1,metalness:qe=1,envMapIntensity:Ne=1,side:Ut=ci,transparent:Dt=!1,opacity:Xt=1,vertexColors:xt=!1,emissive:M=0,emissiveMap:I=null,emissiveIntensity:Y=1}=xe,q={color:it,map:ce.map,normalMap:ce.normalMap,normalScale:new be(ct,ct),roughnessMap:ce.ormMap,metalnessMap:ce.ormMap,roughness:tt,metalness:qe,envMapIntensity:Ne,side:Ut,transparent:Dt,opacity:Xt,vertexColors:xt};return I&&(q.emissive=new Ge(M),q.emissiveMap=I,q.emissiveIntensity=Y),new zi(q)}const g={office:1.18,commercial:1.12,apartment:.98,house:.85,hanok:.8,church:.88,school:.92,industrial:.98};function v(ce){const xe=`wall:${ce}`;return f(xe,()=>{const it=s.facades[ce],ct=d(it,{normalScale:1.55,envMapIntensity:g[ce]||1,vertexColors:!0});return h(ct),ct})}function m(ce){const xe=`store:${ce}`;return f(xe,()=>{const it=s.storefronts[ce];return d(it,{normalScale:1.2,envMapIntensity:.95,vertexColors:!0,emissive:16777215,emissiveMap:it.emissiveMap,emissiveIntensity:.48})})}function p(ce){const xe=`roof:${ce}`;return f(xe,()=>d(s.surfaces[ce],{normalScale:ce==="roof_tile"?1.7:1.15,envMapIntensity:.72,vertexColors:!0,side:xn}))}function y(){return f("trim",()=>d(s.surfaces.trim,{normalScale:1,envMapIntensity:.66,vertexColors:!0}))}function x(){return f("prop:concrete",()=>d(s.surfaces.trim,{normalScale:.9,envMapIntensity:.55,vertexColors:!0}))}function _(){return f("metal",()=>d(s.surfaces.metal,{normalScale:1.2,envMapIntensity:1.1,vertexColors:!0}))}function R(){return f("prop:paint",()=>new zi({color:16777215,vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.55}))}function T(){return f("prop:foliage",()=>new zi({color:16777215,vertexColors:!0,roughness:.86,metalness:0,envMapIntensity:.5}))}function w(ce){const xe=`sign:${ce}`;return f(xe,()=>{const it=s.signs[ce];return new zi({map:it.map,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:it.map,emissiveIntensity:.3,envMapIntensity:.55,side:ci})})}function C(){return f("ground",()=>d(s.surfaces.ground,{normalScale:1.25,envMapIntensity:.6,side:xn}))}function b(ce){return f(`asphalt:${ce}`,()=>{const xe=ce==="major"?16777215:ce==="secondary"?15329250:14605268;return d(s.surfaces.asphalt,{color:xe,normalScale:1.65,envMapIntensity:.55,side:xn})})}function S(){return f("asphalt:patch",()=>{const ce=d(s.surfaces.asphalt,{normalScale:1.4,envMapIntensity:.5,vertexColors:!0,side:xn});return ce.polygonOffset=!0,ce.polygonOffsetFactor=-1,ce.polygonOffsetUnits=-1,ce})}function L(){return f("sidewalk",()=>d(s.surfaces.sidewalk,{color:15920612,normalScale:1.85,envMapIntensity:.55,side:xn}))}function U(){return f("pedestrian",()=>d(s.surfaces.pedestrian,{color:15920870,normalScale:1.9,envMapIntensity:.55,side:xn}))}function V(ce=0){return f(`grass:${ce}`,()=>{const xe=d(s.surfaces.grass,{normalScale:1.25,envMapIntensity:.5,side:xn});return xe.color.setHex(ce===1?14280904:16777215),xe})}function z(){return f("water",()=>new Fp({color:3235192,roughness:.07,metalness:.08,normalMap:s.waterNormal,normalScale:new be(.75,.75),clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,side:xn}))}function W(ce){return f(`lane:${ce}`,()=>new zi({color:ce,roughness:.58,metalness:0,envMapIntensity:.4,side:xn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function $(){return f("bark",()=>d(s.surfaces.bark,{normalScale:1.4,envMapIntensity:.45}))}function se(){return f("leaf",()=>new zi({color:16777215,map:s.leafMap,roughness:.86,metalness:0,envMapIntensity:.55}))}const K=new Xp(15135231,9340277,.16),ae=new Qc(16773336,3.35);ae.castShadow=!0;const fe=e?1024:2048;ae.shadow.mapSize.set(fe,fe),ae.shadow.camera.left=-140,ae.shadow.camera.right=140,ae.shadow.camera.top=140,ae.shadow.camera.bottom=-140,ae.shadow.camera.near=10,ae.shadow.camera.far=700,ae.shadow.camera.updateProjectionMatrix(),ae.shadow.bias=-35e-5,ae.shadow.normalBias=.07;const we=new yn;ae.target=we,n.add(K,ae,we);const Pe=Ro.clone().multiplyScalar(260),Qe=new Vs(Ao,Ao,1,1);Qe.rotateX(-Math.PI/2),Co(Qe,Ao/6,Ao/6);const ht=C(),gt=new Zt(Qe,ht);gt.name="ground",gt.receiveShadow=!0,n.add(gt);const te=new sc(1800,48,24);{const ce=te.getAttribute("position"),xe=new Float32Array(ce.count*3),it=new Ge(5802429),ct=new Ge(14673900),tt=new Ge(15850688),qe=new B,Ne=new Ge,Ut=(Dt,Xt,xt)=>{const M=En((xt-Dt)/(Xt-Dt),0,1);return M*M*(3-2*M)};for(let Dt=0;Dt<ce.count;Dt++){qe.set(ce.getX(Dt),ce.getY(Dt),ce.getZ(Dt)).normalize();const Xt=En(qe.y,0,1),xt=Math.pow(Ut(0,.72,Xt),.82);Ne.copy(ct).lerp(it,xt);const M=Math.max(qe.x*Ro.x+qe.y*Ro.y+qe.z*Ro.z,0),I=1-Ut(.02,.18,qe.y);Ne.lerp(tt,I*.32*(.35+.65*M)),Ne.r+=M**24*.55,Ne.g+=M**24*.42,Ne.b+=M**24*.26,qe.y<0&&Ne.multiplyScalar(.78),xe[Dt*3]=Ne.r,xe[Dt*3+1]=Ne.g,xe[Dt*3+2]=Ne.b}te.setAttribute("color",new Sn(xe,3))}const le=new Br({vertexColors:!0,side:Fn,depthWrite:!1,fog:!1}),Ae=new Zt(te,le);Ae.name="sky-dome",Ae.frustumCulled=!1,n.add(Ae);let k=null,ie=null,ge;const Te=new Promise(ce=>{ge=ce});let D=!1;const lt=()=>{D||(D=!0,ge())};let We=!1;const Xe=()=>{if(!We){We=!0;try{Oe.dispose()}catch{}}},Oe=new Fl(t);Oe.compileEquirectangularShader();const Ft=new URL("hdri/sky.hdr",document.baseURI).href;new I_().load(Ft,ce=>{if(pe){ce.dispose(),Xe(),lt();return}try{ce.mapping=Vo,ce.colorSpace=$i,k=ce,ie=Oe.fromEquirectangular(ce),n.environment=ie.texture,n.environmentIntensity=.8,n.background=ce,n.backgroundIntensity=.42,n.backgroundBlurriness=0}catch(xe){console.warn("HDRI setup failed",xe),n.background=new Ge(12046308)}finally{Xe(),lt()}},void 0,ce=>{if(pe){Xe(),lt();return}console.warn("HDRI load failed",ce),n.background=new Ge(12046308),Xe(),lt()});const He=new Qc(14674687,.3);He.position.set(-140,90,-110),n.add(He);let dt=1,Gt=1,Bt=1,P=1,E=0,X=!1,ue=e?.8:1;const ne=e?.55:.7;let Ye=0,Me=0,$e=0;const Ie=cx({renderer:t,scene:n,camera:r,width:2,height:2,mobile:e});let pe=!1,Ee=!0,et=NaN,Ve=NaN;function Re(ce,xe){if(pe)return;const it=Math.max(1,Math.floor(Number(ce)||1)),ct=Math.max(1,Math.floor(Number(xe)||1)),tt=Math.min(globalThis.devicePixelRatio||1,e?1.5:2),qe=1920;let Ne=it*tt*ue,Ut=ct*tt*ue;if(Ne>qe){const xt=qe/Ne;Ne*=xt,Ut*=xt}const Dt=Math.max(2,Math.round(Ne)),Xt=Math.max(2,Math.round(Ut));X&&it===dt&&ct===Gt&&tt===E&&Dt===Bt&&Xt===P||(dt=it,Gt=ct,E=tt,Bt=Dt,P=Xt,X=!0,t.setPixelRatio(E),t.setSize(dt,Gt,!1),r.aspect=dt/Gt,r.updateProjectionMatrix(),Ie.resize(Bt,P))}let ot=null;function N(){for(const ce of[...c.children])c.remove(ce),ve(ce);a.length=0,ot=null,u&&(u.dispose(),u=null),l&&(l.dispose(),l=null),et=NaN,Ve=NaN,Ee=!0,Ie.setSSRSelects([])}function ve(ce){ce.traverse(xe=>{xe.geometry&&xe.geometry.dispose(),xe.isInstancedMesh&&xe.dispose()})}function H(ce,xe,it,{castShadow:ct=!0,receiveShadow:tt=!0}={}){if(!ce)return null;const qe=Bi(ce.geometries);if(!qe)return null;const Ne=new Zt(qe,it);return Ne.castShadow=ct,Ne.receiveShadow=tt,Ne.name=xe,c.add(Ne),ce.mesh=Ne,Ne}function J(ce,xe,it,ct,tt,qe=null){const Ne=Rx(ct,tt,qe);let Ut=ce.get(xe);Ut||(Ut={material:it,geometries:[]},ce.set(xe,Ut)),Ut.geometries.push(Ne)}function Z(ce,xe,it,ct){let tt=ce.get(xe);tt||(tt={material:it,geometries:[]},ce.set(xe,tt)),tt.geometries.push(ct)}function Q(ce,xe,it,ct,tt,qe,Ne,Ut,Dt,Xt,xt,M,I,Y,q=null,O=null){if(Y){const Ce=ct;ct=qe,qe=Ce;const _t=tt;tt=Ne,Ne=_t}const he=qe-ct;let me=-(Ne-tt),ye=he;const Be=Math.hypot(me,ye)||1;me/=Be,ye/=Be;const je=[ct,Ut,tt,qe,Ut,Ne,qe,Dt,Ne,ct,Ut,tt,qe,Dt,Ne,ct,Dt,tt],ke=[me,0,ye,me,0,ye,me,0,ye,me,0,ye,me,0,ye,me,0,ye],at=[Xt,M,xt,M,xt,I,Xt,M,xt,I,Xt,I],ut=new Qt;ut.setAttribute("position",new pt(je,3)),ut.setAttribute("normal",new pt(ke,3)),ut.setAttribute("uv",new pt(at,2));const Tt=q||new Ge(1,1,1),mt=new Float32Array(18);for(let Ce=0;Ce<6;Ce++)mt[Ce*3]=Tt.r,mt[Ce*3+1]=Tt.g,mt[Ce*3+2]=Tt.b;if(ut.setAttribute("color",new Sn(mt,3)),O){const Ce=new Float32Array(24);for(let _t=0;_t<6;_t++)Ce[_t*4]=O[0],Ce[_t*4+1]=O[1],Ce[_t*4+2]=O[2],Ce[_t*4+3]=O[3];ut.setAttribute("aAtlas",new Sn(Ce,4))}let Mt=ce.get(xe);Mt||(Mt={material:it,geometries:[]},ce.set(xe,Mt)),Mt.geometries.push(ut)}function Se(ce,xe,it,ct){const tt=ct%xe,qe=Math.floor(ct/xe)%it;return{u0:tt/xe,u1:(tt+1)/xe,v0:1-(qe+1)/it,v1:1-qe/it}}function Ze(ce,xe,it,ct,tt,qe,Ne,Ut,Dt,Xt,xt,M,I,Y=.075){if(I){const Mt=ct;ct=qe,qe=Mt;const Ce=tt;tt=Ne,Ne=Ce}const q=qe-ct,O=Ne-tt,he=Math.hypot(q,O)||1,j=-O/he,me=q/he,ye=ct+q*Ut+j*Y,Be=tt+O*Ut+me*Y,je=ct+q*Dt+j*Y,ke=tt+O*Dt+me*Y,at=[ye,Xt,Be,je,Xt,ke,je,xt,ke,ye,Xt,Be,je,xt,ke,ye,xt,Be],ut=[j,0,me,j,0,me,j,0,me,j,0,me,j,0,me,j,0,me],Tt=[M.u0,M.v0,M.u1,M.v0,M.u1,M.v1,M.u0,M.v0,M.u1,M.v1,M.u0,M.v1],mt=new Qt;mt.setAttribute("position",new pt(at,3)),mt.setAttribute("normal",new pt(ut,3)),mt.setAttribute("uv",new pt(Tt,2)),Z(ce,xe,it,mt)}function Rt(ce,xe,it,ct,tt,qe,Ne,Ut=.85){const Dt=Math.hypot(it,ct)||1,Xt=it/Dt,xt=ct/Dt,M=ce+Xt*.08,I=xe+xt*.08,Y=M+Xt*Ut,q=I+xt*Ut,O=[M,tt,-I],he=[Y,tt,-q],j=[Y,qe,-q],me=[M,qe,-I],ye=[],Be=[],je=[],ke=(ut,Tt,mt,Mt,Ce,_t)=>{const rt=Tt[0]-ut[0],$t=Tt[1]-ut[1],kn=Tt[2]-ut[2],vt=mt[0]-ut[0],Dn=mt[1]-ut[1],Nt=mt[2]-ut[2];let ln=$t*Nt-kn*Dn,en=kn*vt-rt*Nt,qt=rt*Dn-$t*vt;const jt=Math.hypot(ln,en,qt)||1;ln/=jt,en/=jt,qt/=jt;for(const[Gn,Ln]of[[ut,Mt],[Tt,Ce],[mt,_t]])ye.push(Gn[0],Gn[1],Gn[2]),Be.push(ln,en,qt),je.push(Ln[0],Ln[1])};ke(O,he,j,[Ne.u0,Ne.v0],[Ne.u1,Ne.v0],[Ne.u1,Ne.v1]),ke(O,j,me,[Ne.u0,Ne.v0],[Ne.u1,Ne.v1],[Ne.u0,Ne.v1]),ke(O,j,he,[Ne.u1,Ne.v1],[Ne.u0,Ne.v1],[Ne.u0,Ne.v0]),ke(O,me,j,[Ne.u1,Ne.v0],[Ne.u1,Ne.v1],[Ne.u0,Ne.v1]);const at=new Qt;return at.setAttribute("position",new pt(ye,3)),at.setAttribute("normal",new pt(Be,3)),at.setAttribute("uv",new pt(je,2)),at}function Lt(ce,xe,it,ct){const{building:tt,ring:qe,area:Ne,cx:Ut,cy:Dt}=ce,Xt=Ht(`${tt?.id??""}:${tt?.kind??""}`),xt=Dx(tt,qe,xe,Xt,Ut,Dt);if(!xt)return;const{style:M,height:I,minHeight:Y,floorHeight:q,bayWidth:O,key:he}=xt,j=St=>Ht(`${he}:${St}`),me=Ax(qe)>0,{wallGroups:ye,roofGroups:Be,storeGroups:je,trimGroups:ke,propGroups:at,signGroups:ut}=it;let Tt=Si(mx,j("color"));xe.gamcheon&&(M==="house"||M==="apartment")&&j("gc")<.78&&(Tt=Si(gx,j("gccolor")));const mt=Si(xx,j("trim")),Mt=Si(vx,j("roofflat")),Ce=Si(_x,j("rooftile"));let _t=M==="commercial"||M==="office";if(M==="house"&&(xe.hongdae||xe.myeongdong)){const St=xe.hongdae?.52:.35;j("shop")<St&&(_t=!0)}let rt=0;if(Y<.5&&_t&&I>=2.8){const St=2.9+j("fh1")*1.5;I<=St+1.55?rt=I:rt=Math.min(St,I-2)}const $t=I-rt>.45,kn=3+j("shopw")*1.6,vt=s.facades[M],Dn=vt.cols*vt.rows,Nt=Math.floor(j("cell")*Dn)%Dn,ln=Nt%vt.cols,en=Math.floor(Nt/vt.cols),qt=[ln/vt.cols,1-(en+1)/vt.rows,1/vt.cols,1/vt.rows],jt=v(M),Gn=`wall:${M}`,Ln=Math.floor(j("store")*4)%4,$s=m(Ln),Ys=`store:${Ln}`,qs=Si(Mx,j("storecolor")),Qo=rt>0?rt:Math.max(.02,Y),ea=Math.max(1,Math.round((I-Qo)/q)),ta=Math.max(1,Math.round((I-Math.max(.02,Y))/q)),Zr=j("rooftype");let Wn="flat";M==="hanok"?Wn="gable":M==="church"?Wn=Zr<.72?"gable":"flat":M==="house"?Wn=I<=11.5&&Zr<.62?"gable":"flat":M==="commercial"&&I<=5.4&&j("lowroof")<.4?Wn="gable":M==="industrial"&&Zr<.55&&(Wn="sawtooth");let pi=.25+j("parapet")*.4;Wn==="gable"?pi=.1+j("parapet")*.12:M==="house"?pi=.15+j("parapet")*.25:M==="office"?pi=.45+j("parapet")*.45:M==="commercial"?pi=.3+j("parapet")*.45:M==="industrial"&&(pi=.2+j("parapet")*.25);const js=y(),Jr=xe.labelCellByBuilding?xe.labelCellByBuilding.get(ct):void 0,Qr=w("horizontal"),na=w("vertical"),cr=xe.hongdae||xe.myeongdong,ia=cr?.94:.78,es=cr?.62:.28,ts=cr?.48:.14;let ur=!1;for(let St=0;St<qe.length;St++){const dn=qe[St],vn=qe[(St+1)%qe.length];if(!dn||!vn)continue;const bn=dn[0],cn=-dn[1],In=vn[0],bt=-vn[1],st=Math.hypot(In-bn,bt-cn);if(st<.3)continue;let sn=1;if(rt>0?(sn=Math.max(1,Math.round(st/kn)),Q(je,Ys,$s,bn,cn,In,bt,.02,rt,0,sn,0,1,me,qs,null),$t&&Q(ye,Gn,jt,bn,cn,In,bt,rt,I,0,Math.max(1,Math.round(st/O)),0,ea,me,Tt,qt)):Q(ye,Gn,jt,bn,cn,In,bt,Math.max(.02,Y),I,0,Math.max(1,Math.round(st/O)),0,ta,me,Tt,qt),Q(ke,"trim",js,bn,cn,In,bt,I,I+pi,0,Math.max(1,st/2.4),0,Math.max(.12,pi/2),me,mt,null),rt>0){const G=st/sn,F=En(rt*(.26+j(`sh${St}`)*.06),.78,1.25),ee=rt-.17,de=Math.max(.42,ee-F);for(let oe=0;oe<sn;oe++){const De=j(`sg${St}:${oe}`),_e=!ur&&oe===0&&Jr!==void 0&&xe.labelAtlas&&u;if(!_e&&De>ia)continue;const Ke=G*.06,Je=(oe*G+Ke)/st,nt=((oe+1)*G-Ke)/st;if(_e){ur=!0;const ze=Se(xe.labelAtlas,xe.labelAtlas.cols,xe.labelAtlas.rows,Jr);Ze(ut,"sign:label",u,bn,cn,In,bt,Je,nt,de,ee,ze,me)}else{const ze=s.signs.horizontal,Le=ze.cols*ze.rows,Fe=Math.floor(j(`sch${St}:${oe}`)*Le)%Le,ft=Se(ze,ze.cols,ze.rows,Fe);Ze(ut,"sign:h",Qr,bn,cn,In,bt,Je,nt,de,ee,ft,me)}}if($t&&I-rt>=2.6&&(M==="commercial"||M==="office")&&j(`s2${St}`)<es){const oe=Math.max(1,Math.round(st/3.7)),De=st/oe,_e=Math.min(I-.55,rt+1),Ke=En(.68+j(`s2h${St}`)*.28,.58,.98),Je=_e-Ke,nt=s.signs.horizontal,ze=nt.cols*nt.rows;if(_e-Je>.4)for(let Le=0;Le<oe;Le++){if(j(`s2k${St}:${Le}`)>.74)continue;const Fe=De*.05,ft=(Le*De+Fe)/st,Pt=((Le+1)*De-Fe)/st,Ot=Math.floor(j(`s2c${St}:${Le}`)*ze)%ze,Yt=Se(nt,nt.cols,nt.rows,Ot);Ze(ut,"sign:h",Qr,bn,cn,In,bt,ft,Pt,Je,_e,Yt,me,.07)}}if((M==="commercial"||M==="office")&&st>3&&I>rt+2.1&&j(`vs${St}`)<ts){const oe=j(`vsp${St}`)<.5?.12:.88;let De=bn,_e=cn,Ke=In,Je=bt;if(me){const Kn=De;De=Ke,Ke=Kn;const Ks=_e;_e=Je,Je=Ks}const nt=Ke-De,ze=Je-_e,Le=Math.hypot(nt,ze)||1,Fe=-ze/Le,ft=nt/Le,Pt=De+nt*oe,Ot=-(_e+ze*oe),Yt=Fe,tn=-ft,pn=rt+.95+j(`vsy${St}`)*1.25,wn=En(1.9+j(`vsh${St}`)*.9,1.6,3),mi=Math.min(I-.2,pn+wn);if(mi-pn>1.2){const Kn=s.signs.vertical,Ks=Kn.cols*Kn.rows,Kf=Math.floor(j(`vsc${St}`)*Ks)%Ks,Zf=Se(Kn,Kn.cols,Kn.rows,Kf),Jf=Rt(Pt,Ot,Yt,tn,pn,mi,Zf,.68+j(`vsw${St}`)*.28);Z(ut,"sign:v",na,Jf)}}}}if(Wn==="gable"){const St=uc(qe),dn=St.maxV-St.minV,vn=M==="hanok"?.55+j("ov")*.25:M==="church"?.3:.32+j("ov")*.18,bn=M==="church"?En(dn*.45,1.4,4.2):M==="hanok"?En(dn*.32,1,2.6):En(dn*.28,.7,2.2),cn=Fx(qe,I+.02,vn,bn);J(Be,"roof:roof_tile",p("roof_tile"),cn,Ce)}else if(Wn==="sawtooth"){const St=Ox(qe,I+.04,2+Math.floor(j("teeth")*3),.9+j("sawr")*.7);J(Be,"roof:roof_flat",p("roof_flat"),St,Mt)}else try{const St=new Fo;St.moveTo(qe[0][0],qe[0][1]);for(let vn=1;vn<qe.length;vn++)St.lineTo(qe[vn][0],qe[vn][1]);St.closePath();const dn=new Rs(St,1);dn.rotateX(-Math.PI/2),dn.translate(0,I+.1,0),Co(dn,1/(M==="hanok"||M==="house"?2.8:6.5),1/(M==="hanok"||M==="house"?2.8:6.5)),J(Be,"roof:roof_flat",p("roof_flat"),dn,Mt)}catch{}if(Wn==="flat"&&Ne>=40){const St=_(),dn=x(),vn=I+.14,bn=(bt,st,sn,G)=>{const F=sn/2,ee=G/2,de=[[bt,st],[bt-F,st-ee],[bt+F,st-ee],[bt+F,st+ee],[bt-F,st+ee],[bt-F,st],[bt+F,st],[bt,st-ee],[bt,st+ee]];for(const[oe,De]of de)if(!Dr(oe,De,qe))return!1;return!0},cn=(bt,st,sn)=>{if(bn(Ut,Dt,bt,st))return{e:Ut,n:Dt,bw:bt,bd:st};const G=.27*Math.sqrt(Ne);for(let F=0;F<8;F++){const ee=j(`${sn}:a${F}`)*Math.PI*2,de=Math.sqrt(j(`${sn}:r${F}`))*G,oe=Ut+Math.cos(ee)*de,De=Dt+Math.sin(ee)*de;for(const _e of[1,.62,.4])if(bn(oe,De,bt*_e,st*_e))return{e:oe,n:De,bw:bt*_e,bd:st*_e}}return null};if(Ne>=120&&I>=7&&j("pent")<.52){const bt=cn(1.8+j("pw")*1.2,1.5+j("pd")*1,"pent");if(bt){const st=2.1+j("ph")*.8,sn=Po(bt.e,bt.n,vn,bt.bw,st,bt.bd);J(at,"prop:concrete",dn,sn,Si(bx,j("pentc")))}}const In=M==="office"||M==="apartment"?.46:.32;if(j("tank")<In){const bt=1.3+j("td")*.7,st=cn(bt,bt,"tank");if(st){const sn=1.05+j("th")*1,G=Math.min(st.bw,st.bd)*.5,F=ei(st.e,st.n,vn,G,G,sn,10);J(at,"prop:metal",St,F,Si(yx,j("tc")))}}if(Ne>=70){const bt=En(Math.round(Ne/130+j("acn")*1.2),1,4);for(let st=0;st<bt;st++){const sn=.85+j(`acw${st}`)*.55,G=.6+j(`acd${st}`)*.4,F=cn(sn,G,`ac${st}`);if(!F)continue;const ee=.55+j(`ach${st}`)*.35,de=Po(F.e,F.n,vn,F.bw,ee,F.bd);J(at,"prop:metal",St,de,Si(Sx,j(`acc${st}`)))}}if(j("vent")<.4){const bt=1+Math.floor(j("ventn")*2);for(let st=0;st<bt;st++){const sn=cn(.36,.36,`vent${st}`);if(!sn)continue;const G=.55+j(`vh${st}`)*.55,F=ei(sn.e,sn.n,vn,.09,.11,G,6);J(at,"prop:metal",St,F,new Ge(10133668))}}}}function Tn(ce){if(pe)return;if(N(),!ce||typeof ce!="object"){Ie.reset();return}const xe=Px(ce),it=[],ct=[];for(const G of ce.roads||[])try{const F=sr(G?.points);if(!F)continue;const ee=String(G?.type||"").toLowerCase(),de=Number(G?.width);let oe=Number.isFinite(de)&&de>0?de:6;const De=Tx.has(ee);De?oe=En(oe,2.5,9):oe=En(oe,4.5,24);const _e=Ex[ee]||"minor",Ke={road:G,id:G?.id,pts:F,type:ee,width:oe,half:oe/2,ped:De,matKey:_e};if(it.push(Ke),!De&&oe>=6.4&&(_e==="major"||_e==="secondary"))for(let Je=0;Je<F.length-1;Je++){const nt=F[Je],ze=F[Je+1];ct.push({ax:nt[0],ay:nt[1],bx:ze[0],by:ze[1]})}}catch{}xe.roadInfos=it,xe.nearMajor=(G,F,ee=16)=>{for(let de=0;de<ct.length;de++){const oe=ct[de],De=Math.min(oe.ax,oe.bx)-ee,_e=Math.max(oe.ax,oe.bx)+ee;if(G<De||G>_e)continue;const Ke=Math.min(oe.ay,oe.by)-ee,Je=Math.max(oe.ay,oe.by)+ee;if(!(F<Ke||F>Je)&&Hu(G,F,oe.ax,oe.ay,oe.bx,oe.by).dist<=ee)return!0}return!1};const tt=[];for(let G=0;G<(ce.buildings||[]).length;G++)try{const F=ce.buildings[G],ee=Ha(F?.outline);if(!ee)continue;const de=ko(ee);if(de<ku)continue;let oe=0,De=0,_e=1/0,Ke=-1/0,Je=1/0,nt=-1/0;for(const ze of ee)oe+=ze[0],De+=ze[1],ze[0]<_e&&(_e=ze[0]),ze[0]>Ke&&(Ke=ze[0]),ze[1]<Je&&(Je=ze[1]),ze[1]>nt&&(nt=ze[1]);tt.push({index:G,building:F,ring:ee,area:de,cx:oe/ee.length,cy:De/ee.length,minE:_e,maxE:Ke,minN:Je,maxN:nt})}catch{}const qe=new Map;if(xe.labelByBuilding=qe,xe.labelCellByBuilding=qe,xe.labelAtlas=null,ce.labels?.length&&tt.length){const G=[],F=new Set;for(const ee of ce.labels)try{const de=String(ee?.name||"").trim();if(!de||de.length>26)continue;const oe=String(ee?.kind||"").toLowerCase();if(wx.has(oe))continue;const De=Number(ee?.x),_e=Number(ee?.y);if(!Number.isFinite(De)||!Number.isFinite(_e))continue;let Ke=-1,Je=1/0,nt=-1,ze=14;for(let Fe=0;Fe<tt.length;Fe++){const ft=tt[Fe];if(De<ft.minE-14||De>ft.maxE+14||_e<ft.minN-14||_e>ft.maxN+14)continue;De>=ft.minE&&De<=ft.maxE&&_e>=ft.minN&&_e<=ft.maxN&&Dr(De,_e,ft.ring)&&ft.area<Je&&(Je=ft.area,Ke=Fe);const Pt=Math.hypot(De-ft.cx,_e-ft.cy);Pt<ze&&(ze=Pt,nt=Fe)}const Le=Ke>=0?Ke:nt;if(Le<0||F.has(Le))continue;F.add(Le),G.push({ei:Le,name:de})}catch{}if(G.length){const ee=[],de=new Map;for(const oe of G)if(!de.has(oe.name)){if(ee.length>=32)continue;de.set(oe.name,ee.length),ee.push(oe.name)}if(ee.length){const oe=H_(t,ee);if(oe){xe.labelAtlas=oe,l=oe.texture,u=new zi({map:oe.texture,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:oe.texture,emissiveIntensity:.3,envMapIntensity:.55});for(const De of G){const _e=de.get(De.name);_e!==void 0&&_e<oe.count&&qe.set(De.ei,_e)}}}}}const Ne=new Map,Ut=new Map,Dt=new Map,Xt=new Map,xt=new Map,M=new Map,I={wallGroups:Ne,roofGroups:Ut,storeGroups:Dt,trimGroups:Xt,propGroups:xt,signGroups:M};for(let G=0;G<tt.length;G++)try{Lt(tt[G],xe,I,G)}catch{}const Y=new Map,q=[],O=[],he=[],j=[],me=[],ye=[],Be=[],je=e?70:170;for(const G of it)try{const{pts:F,width:ee,half:de,ped:oe,matKey:De,id:_e}=G;if(oe){const Je=ds(F,de,.085,.72,.72);Je&&O.push(Je);continue}const Ke=ds(F,de,.03,.24,.24);if(Ke){let Je=Y.get(De);Je||(Je={material:b(De),geometries:[]}),Je.geometries.push(Ke),Y.set(De,Je)}for(const Je of[-1,1]){const nt=zu(F,Je*(de+.75)),ze=nt?ds(nt,.75,.14,.58,.52):null;ze&&q.push(ze);const Le=Ix(F,de,.03,.14,Je);Le&&q.push(Le)}if(ee>=6.4){const Je=Lx(F,.16,2.6,2.8,.042,Ht(_e)*4);Je&&he.push(Je)}if(ee>=10.5)for(const Je of[-1,1]){const nt=zu(F,Je*(de-.55)),ze=nt?ds(nt,.065,.042,1,1):null;ze&&j.push(ze)}if(ee>=6&&me.length<je){const Je=e?64:36,nt=ps(F,Je,Ht(`${_e}:patch`)*Je);for(let ze=0;ze<nt.length&&me.length<je;ze++){const Le=nt[ze];if(Le.dist<6||Ht(`${_e}:ph:${ze}`)>.55)continue;const Fe=Le.dn,ft=-Le.de,Pt=ee*(.18+Ht(`${_e}:pw:${ze}`)*.26),Ot=2+Ht(`${_e}:pl:${ze}`)*4.5,Yt=Le.e+Fe*(Ht(`${_e}:po:${ze}`)-.5)*ee*.34,tn=Le.n+ft*(Ht(`${_e}:po:${ze}`)-.5)*ee*.34,pn=[[Yt-Le.de*Ot/2-Fe*Pt/2,tn-Le.dn*Ot/2-ft*Pt/2],[Yt+Le.de*Ot/2-Fe*Pt/2,tn+Le.dn*Ot/2-ft*Pt/2],[Yt+Le.de*Ot/2+Fe*Pt/2,tn+Le.dn*Ot/2+ft*Pt/2],[Yt-Le.de*Ot/2+Fe*Pt/2,tn-Le.dn*Ot/2+ft*Pt/2]],wn=.72+Ht(`${_e}:ps:${ze}`)*.34,mi=Ht(`${_e}:pd:${ze}`)>.5,Kn=new Ge(wn*(mi?1.02:.87),wn*(mi?1:.87),wn*(mi?.97:.9));me.push({corners:pn,y:.036,color:Kn})}}}catch{}const ke=it.filter(G=>!G.ped&&G.width>=5.5),at=(G,F,ee,de,oe)=>{if(!(Be.length>=(e?40:90))){for(const De of Be)if(Math.hypot(De.e-G,De.n-F)<11)return;Be.push({e:G,n:F,de:ee,dn:de,width:oe})}};for(const G of ke){if(G.width<6)continue;const F=G.pts;for(let ee=0;ee<F.length;ee++){const de=F[ee],oe=F[Math.max(0,ee-1)],De=F[Math.min(F.length-1,ee+1)];let _e=De[0]-oe[0],Ke=De[1]-oe[1];const Je=Math.hypot(_e,Ke);if(Je<1e-5)continue;_e/=Je,Ke/=Je;let nt=null,ze=3.6;for(const Le of ke)if(Le!==G)for(let Fe=0;Fe<Le.pts.length-1;Fe++){const ft=Le.pts[Fe],Pt=Le.pts[Fe+1];if(de[0]<Math.min(ft[0],Pt[0])-4||de[0]>Math.max(ft[0],Pt[0])+4||de[1]<Math.min(ft[1],Pt[1])-4||de[1]>Math.max(ft[1],Pt[1])+4)continue;const Ot=Hu(de[0],de[1],ft[0],ft[1],Pt[0],Pt[1]);if(Ot.dist<ze){const Yt=Pt[0]-ft[0],tn=Pt[1]-ft[1],pn=Math.hypot(Yt,tn)||1;Math.abs(_e*(tn/pn)-Ke*(Yt/pn))>.4&&(ze=Ot.dist,nt={width:Le.width})}}if(nt){const Le=Ht(`${G.id}:cs:${ee}`)>.5?1:-1,Fe=nt.width*.5+2.6;at(de[0]+_e*Fe*Le,de[1]+Ke*Fe*Le,_e,Ke,G.width)}}}const ut=Number(ce.radius)||300;for(const G of ke)if(!(G.width<7))for(const F of[0,G.pts.length-1]){const ee=G.pts[F];if(Math.hypot(ee[0],ee[1])<ut*.78)continue;const de=G.pts[F===0?1:G.pts.length-2],oe=ee[0]-de[0],De=ee[1]-de[1],_e=Math.hypot(oe,De)||1;at(ee[0]-oe/_e*5,ee[1]-De/_e*5,-oe/_e,-De/_e,G.width)}for(const G of Be){const F=-G.dn,ee=G.de,de=G.width*.84,oe=.5,De=.5,_e=3,Ke=Math.max(2,Math.floor((de+De)/(oe+De))),Je=Ke*oe+(Ke-1)*De;for(let nt=0;nt<Ke;nt++){const ze=-Je/2+oe/2+nt*(oe+De),Le=G.e+F*ze,Fe=G.n+ee*ze;ye.push([[Le-G.de*_e/2-F*oe/2,Fe-G.dn*_e/2-ee*oe/2],[Le+G.de*_e/2-F*oe/2,Fe+G.dn*_e/2-ee*oe/2],[Le+G.de*_e/2+F*oe/2,Fe+G.dn*_e/2+ee*oe/2],[Le-G.de*_e/2+F*oe/2,Fe-G.dn*_e/2+ee*oe/2]])}}const Tt=Ux(ye,.046,.4);Tt&&j.push(Tt);const mt=24,Mt=new Map;for(let G=0;G<tt.length;G++){const F=tt[G],ee=Math.floor(F.minE/mt),de=Math.floor(F.maxE/mt),oe=Math.floor(F.minN/mt),De=Math.floor(F.maxN/mt);for(let _e=ee;_e<=de;_e++)for(let Ke=oe;Ke<=De;Ke++){const Je=`${_e}:${Ke}`;let nt=Mt.get(Je);nt||(nt=[],Mt.set(Je,nt)),nt.push(G)}}const Ce=(G,F)=>{const ee=Mt.get(`${Math.floor(G/mt)}:${Math.floor(F/mt)}`);if(!ee)return!1;for(const de of ee)if(Dr(G,F,tt[de].ring))return!0;return!1},_t=_(),rt=x(),$t=R(),kn=T(),vt=G=>new Ge(G),Dn=vt(4541523),Nt=vt(15261640),ln=vt(9407620),en=vt(5593695),qt=vt(4015178),jt=vt(13082938),Gn=vt(9998984),Ln=vt(8025452),$s=[vt(3103301),vt(3693170),vt(5922659),vt(8010547)],Ys=[vt(2842536),vt(11745838),vt(15263456),vt(3109965)],qs=[vt(6193224),vt(7311963),vt(5402945),vt(8034914)],Qo=(G,F,ee,de)=>{J(xt,"prop:metal",_t,ei(G,F,.1,.065,.095,5.4,6),Dn),J(xt,"prop:metal",_t,ei(G,F,.1,.115,.13,.32,6),Dn);const oe=Math.atan2(de,ee);J(xt,"prop:metal",_t,ms(G+ee*.62,F+de*.62,5.42,1.3,.075,.075,oe),Dn),J(xt,"prop:paint",$t,ms(G+ee*1.25,F+de*1.25,5.34,.5,.14,.22,oe),Nt)},ea=(G,F,ee)=>{J(xt,"prop:concrete",rt,ei(G,F,.1,.1,.15,8,7),ln),J(xt,"prop:metal",_t,ms(G,F,7.1,1.9,.1,.1,ee),en),J(xt,"prop:metal",_t,ms(G,F,7.55,1.3,.08,.08,ee),en),J(xt,"prop:metal",_t,ei(G,F,6,.2,.2,.5,7),vt(9278617))},ta=(G,F,ee)=>{J(xt,"prop:paint",$t,ei(G,F,.08,.07,.085,.78,6),ee?jt:qt),ee||J(xt,"prop:paint",$t,ei(G,F,.62,.079,.079,.1,6),jt)},Zr=(G,F,ee)=>{J(xt,"prop:concrete",rt,Po(G,F,.1,1,.52,.56),Gn),J(xt,"prop:concrete",rt,Po(G,F,.56,1.06,.07,.62),Ln);for(let de=0;de<2;de++){const oe=new Yo(.25+ee*.1,0);oe.scale(1,.82,1),oe.translate(G+(de?.18:-.16),.85+ee*.14,-F+(de?-.05:.05)),J(xt,"prop:foliage",kn,oe,qs[(Math.floor(ee*37)+de)%qs.length])}},Wn=(G,F,ee)=>{J(xt,"prop:paint",$t,ei(G,F,.1,.2,.22,.82,8),$s[ee%$s.length]),J(xt,"prop:paint",$t,ei(G,F,.9,.23,.23,.08,8),vt(4080455))},pi=(G,F,ee,de)=>{J(xt,"prop:metal",_t,ei(G,F,.1,.045,.055,2.85,6),en),J(xt,"prop:paint",$t,ms(G,F,2.72,.62,.62,.045,ee),Ys[de%Ys.length])},js=e?110:240,Jr=e?90:200,Qr=e?150:340,na=e?45:110,cr=e?35:80,ia=e?20:48;let es=0,ts=0,ur=0,St=0,dn=0,vn=0;for(const G of it){const{pts:F,width:ee,half:de,ped:oe,matKey:De,type:_e,id:Ke}=G;if(oe){if(_e==="pedestrian"&&ee>=3&&ur<Qr)for(const nt of[-1,1]){const ze=ps(F,e?8.5:5.8,Ht(`${Ke}:b${nt}`)*5);for(let Le=0;Le<ze.length&&ur<Qr;Le++){const Fe=ze[Le];if(Fe.dist<2.5)continue;const ft=Fe.dn,Pt=-Fe.de,Ot=Fe.e+ft*nt*(de-.35),Yt=Fe.n+Pt*nt*(de-.35);Ce(Ot,Yt)||(ta(Ot,Yt,Ht(`${Ke}:by:${Le}`)>.72),ur++)}}if(_e==="pedestrian"||_e==="footway"){const nt=e?26:17,ze=ps(F,nt,Ht(`${Ke}:pf`)*nt);for(let Le=0;Le<ze.length;Le++){const Fe=ze[Le];if(Fe.dist<4)continue;const ft=Le%2?1:-1,Pt=Fe.dn,Ot=-Fe.de,Yt=Math.max(.65,de-.85),tn=Fe.e+Pt*ft*Yt,pn=Fe.n+Ot*ft*Yt;if(Ce(tn,pn))continue;const wn=Ht(`${Ke}:pfr:${Le}`);wn<.5&&St<na&&ee>=3.4?(Zr(tn,pn,Ht(`${Ke}:pl:${Le}`)),St++):wn<.78&&dn<cr&&(Wn(tn,pn,Le),dn++)}}continue}const Je=De==="major"||De==="secondary"||_e==="tertiary";if(Je&&ee>=6&&es<js){const nt=e?42:28,ze=ps(F,nt,Ht(`${Ke}:lp`)*nt);for(let Le=0;Le<ze.length&&es<js;Le++){const Fe=ze[Le];if(Fe.dist<6)continue;const ft=Le%2?1:-1,Pt=Fe.dn,Ot=-Fe.de,Yt=Fe.e+Pt*ft*(de+.55),tn=Fe.n+Ot*ft*(de+.55);if(!Ce(Yt,tn)&&(Qo(Yt,tn,-ft*Pt,-ft*Ot),es++,Ht(`${Ke}:bin:${Le}`)>.78&&dn<cr)){const pn=Fe.e+Pt*ft*(de+1.15),wn=Fe.n+Ot*ft*(de+1.15);Ce(pn,wn)||(Wn(pn,wn,Le),dn++)}}}if(!Je&&De==="minor"&&ee>=4&&ts<Jr){const nt=(e?52:34)+Ht(`${Ke}:pol`)*12,ze=ps(F,nt,Ht(`${Ke}:polp`)*10);for(let Le=0;Le<ze.length&&ts<Jr;Le++){const Fe=ze[Le];if(Fe.dist<5)continue;const ft=Le%2?1:-1,Pt=Fe.dn,Ot=-Fe.de,Yt=Fe.e+Pt*ft*(de+.62),tn=Fe.n+Ot*ft*(de+.62);if(Ce(Yt,tn))continue;const pn=Math.atan2(Fe.dn,Fe.de)+Math.PI/2;ea(Yt,tn,pn),ts++}}}for(let G=0;G<Be.length&&vn<ia;G++){if(G%2===1)continue;const F=Be[G],ee=-F.dn,de=F.de,oe=G%4===0?1:-1,De=F.width*.5+.65,_e=F.e+ee*oe*De-F.de*2.4,Ke=F.n+de*oe*De-F.dn*2.4;Ce(_e,Ke)||(pi(_e,Ke,Math.atan2(F.dn,F.de)+Math.PI/2,G),vn++)}const bn=[];for(const[G,F]of Ne){const ee=H(F,G,F.material,{castShadow:!0,receiveShadow:!0});ee&&bn.push({key:G,mesh:ee})}for(const[G,F]of Dt){const ee=H(F,G,F.material,{castShadow:!0,receiveShadow:!0});ee&&(a.push(ee),ee.userData.storefront=!0)}for(const[G,F]of Ut)H(F,G,F.material,{castShadow:!0,receiveShadow:!0});for(const[G,F]of Xt)H(F,G,F.material,{castShadow:!1,receiveShadow:!0});for(const[G,F]of xt)H(F,G,F.material,{castShadow:!0,receiveShadow:!0});for(const[G,F]of M)H(F,G,F.material,{castShadow:!1,receiveShadow:!1});for(const{key:G,mesh:F}of bn)(G==="wall:office"||G==="wall:commercial")&&a.push(F);const cn=new Map;for(const G of ce.parks||[])try{const F=Ha(G?.outline);if(!F||ko(F)<ku)continue;const ee=new Fo;ee.moveTo(F[0][0],F[0][1]);for(let _e=1;_e<F.length;_e++)ee.lineTo(F[_e][0],F[_e][1]);ee.closePath();const de=new Rs(ee,1);de.rotateX(-Math.PI/2),de.translate(0,.05,0),Co(de,1/5.5,1/5.5);const oe=Math.floor(Ht(G?.id??F.length)*2);let De=cn.get(oe);De||(De={material:V(oe),geometries:[]}),De.geometries.push(Va(de)),cn.set(oe,De)}catch{}for(const[G,F]of cn){const ee=Bi(F.geometries);if(!ee)continue;const de=new Zt(ee,F.material);de.receiveShadow=!0,de.name=`parks-${G}`,c.add(de)}ot=z();const In=[];for(const G of ce.water||[])try{const F=Ha(G?.outline);if(!F||ko(F)<4)continue;const ee=new Fo;ee.moveTo(F[0][0],F[0][1]);for(let oe=1;oe<F.length;oe++)ee.lineTo(F[oe][0],F[oe][1]);ee.closePath();const de=new Rs(ee,1);de.rotateX(-Math.PI/2),de.translate(0,.04,0),Co(de,1/9,1/9),In.push(Va(de))}catch{}if(In.length){const G=Bi(In);if(G){const F=new Zt(G,ot);F.name="water",F.receiveShadow=!0,c.add(F),a.push(F)}}for(const[G,F]of Y){const ee=H(F,`road:${G}`,F.material,{castShadow:!1,receiveShadow:!0});ee&&(ee.renderOrder=1)}if(q.length){const G=Bi(q);if(G){const F=new Zt(G,L());F.receiveShadow=!0,F.name="sidewalks",c.add(F)}}if(O.length){const G=Bi(O);if(G){const F=new Zt(G,U());F.receiveShadow=!0,F.name="pedestrian-streets",c.add(F)}}if(me.length){const G=Nx(me);if(G){const F=new Zt(G,S());F.receiveShadow=!0,F.name="road-patches",F.renderOrder=1,c.add(F)}}if(he.length){const G=Bi(he);if(G){const F=new Zt(G,W(14267212));F.name="lanes-yellow",F.receiveShadow=!0,F.renderOrder=2,c.add(F)}}if(j.length){const G=Bi(j);if(G){const F=new Zt(G,W(14210766));F.name="lanes-white",F.receiveShadow=!0,F.renderOrder=2,c.add(F)}}const bt=[];for(const G of ce.waterways||[])try{const F=sr(G?.points);if(!F)continue;const ee=Number(G?.width),de=En(Number.isFinite(ee)&&ee>0?ee:8,1.5,48),oe=ds(F,de/2,.035,.12,.12);if(oe){const De=Va(oe),_e=De.getAttribute("uv");if(_e)for(let Ke=0;Ke<_e.count;Ke++)_e.setXY(Ke,_e.getX(Ke)*4,_e.getY(Ke)*4);bt.push(De)}}catch{}if(bt.length){const G=Bi(bt);if(G){const F=new Zt(G,ot);F.name="waterways",F.receiveShadow=!0,c.add(F),a.push(F)}}const st=[],sn=e?1e3:ux;for(const G of ce.trees||[]){if(st.length>=sn)break;const F=Number(G?.x),ee=Number(G?.y);!Number.isFinite(F)||!Number.isFinite(ee)||st.push([F,ee])}if(st.length){const G=st.length,F=new Zo(.13,.22,1,6,1,!1);F.translate(0,.5,0);const ee=new Yo(1,0),de=new Gc(F,$(),G),oe=new Gc(ee,se(),G);de.name="tree-trunks",oe.name="tree-leaves",de.castShadow=!0,de.receiveShadow=!0,oe.castShadow=!0,oe.receiveShadow=!0;const De=new yt,_e=new B,Ke=new $r,Je=new B,nt=new B(0,1,0),ze=new Ge,Le=[7311963,8234341,9088115,6390865,10139261];for(let Fe=0;Fe<G;Fe++){const[ft,Pt]=st[Fe],Ot=4.2+Ht(`tree:h:${Fe}`)*4.2,Yt=Ot*.42,tn=.85+Ht(`tree:t:${Fe}`)*.4,pn=Ht(`tree:y:${Fe}`)*Math.PI*2;Ke.setFromAxisAngle(nt,pn),_e.set(ft,0,-Pt),Je.set(tn,Yt,tn),De.compose(_e,Ke,Je),de.setMatrixAt(Fe,De);const wn=Ot*(.27+Ht(`tree:r:${Fe}`)*.06),mi=wn*1.12,Kn=Math.max(Yt*.92,Ot-mi);_e.set(ft,Kn,-Pt),Je.set(wn,mi,wn*(.88+Ht(`tree:w:${Fe}`)*.24)),De.compose(_e,Ke,Je),oe.setMatrixAt(Fe,De),ze.setHex(Le[Fe%Le.length]),oe.setColorAt(Fe,ze)}de.instanceMatrix.needsUpdate=!0,oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),c.add(de,oe)}Ie.setSSRSelects(a),Ie.reset(),et=NaN,Ve=NaN,jr(),Ee=!0}const rn=new B;function jr(){r.getWorldDirection(rn);let xe=55;rn.y<-.04&&(xe=En(r.position.y/-rn.y,0,280));const it=r.position.x+rn.x*xe,ct=r.position.z+rn.z*xe,tt=Math.round(it/8)*8,qe=Math.round(ct/8)*8;(tt!==et||qe!==Ve)&&(et=tt,Ve=qe,Ee=!0),we.position.set(tt,0,qe),ae.position.set(tt+Pe.x,Pe.y,qe+Pe.z),we.updateMatrixWorld()}function di(ce,xe){if(!pe){if(ot){const it=ot.normalMap;it&&(it.offset.x=xe/1e3*.018,it.offset.y=xe/1e3*.011)}jr()}}function Kr(ce=.016,xe=0){if(pe)return;const it=performance.now();if($e>0){const ct=it-$e;ct<500&&(Ye+=ct,Me++)}if($e=it,Me>=120){const ct=Ye/Me;Ye=0,Me=0,ct>34&&ue>ne&&(ue=Math.max(ne,ue*.86),Re(dt,Gt))}Ee&&(t.shadowMap.needsUpdate=!0,Ee=!1),Ie.render(ce,xe)}function Ws(){if(!pe){pe=!0,N(),Qe.dispose();for(const ce of o.values())ce.dispose();o.clear(),s.dispose(),Ie.dispose(),te.dispose(),le.dispose(),n.remove(gt,K,ae,we,He,Ae),ae.dispose?.(),He.dispose?.(),ie&&ie.dispose(),k&&k.dispose(),Xe(),t.dispose()}}function Xs(){Ie.reset()}return{renderer:t,scene:n,camera:r,resize:Re,resetTemporal:Xs,setWorld:Tn,clearWorld:N,update:di,render:Kr,dispose:Ws,ready:Te,get isMobile(){return e},get renderSize(){return{width:Bt,height:P,cssWidth:dt,cssHeight:Gt}},postfx:Ie}}const kx=1.7,zx=4,Hx=8,Vx=.1,Vu=.45,Gu=.0025,Wu=1.45,Xu=175,Gx=25,Wx=320,$u=.84,Xx=.15,$x=1.45,Yu=0,Ga=2,qu=.005,Yx=.001,qx=16,jx=100,Wa=120,Xa=52,ju={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run"},Ku={w:"forward",arrowup:"forward",s:"back",arrowdown:"back",a:"left",arrowleft:"left",d:"right",arrowright:"right",shift:"run"};function Ss(i,e,t){return i<e?e:i>t?t:i}function Zu(i){if(i.code&&ju[i.code])return{id:i.code,action:ju[i.code]};const e=typeof i.key=="string"?i.key.toLowerCase():"";return Ku[e]?{id:`key:${e}`,action:Ku[e]}:null}function Kx(i){if(!i||typeof i!="object")return!1;if(i.isContentEditable===!0)return!0;const e=typeof i.tagName=="string"?i.tagName.toUpperCase():"";return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"}function Zx(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c===0){const g=i-t,v=e-n;return g*g+v*v}let l=((i-t)*o+(e-n)*a)/c;l=Ss(l,0,1);const u=t+l*o,f=n+l*a,h=i-u,d=e-f;return h*h+d*d}function Jx(i,e,t){let n=1/0;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[s][0],a=t[s][1],c=t[r][0],l=t[r][1],u=Zx(i,e,o,a,c,l);u<n&&(n=u)}return n}function Qx(i){const e=Array.isArray(i)?i:[],t=[];for(const n of e){const r=n&&Array.isArray(n.outline)?n.outline:null;if(!r||r.length<3)continue;let s=1/0,o=-1/0,a=1/0,c=-1/0;for(const l of r){if(!l||l.length<2)continue;const u=Number(l[0]),f=Number(l[1]);!Number.isFinite(u)||!Number.isFinite(f)||(u<s&&(s=u),u>o&&(o=u),f<a&&(a=f),f>c&&(c=f))}!Number.isFinite(s)||!Number.isFinite(a)||t.push({outline:r,minE:s,maxE:o,minN:a,maxN:c})}return t}function eM({camera:i,domElement:e}){let t="walk",n=!1;const r={x:0,z:0,yaw:0,pitch:0},s={target:{x:0,y:Ga,z:0},distance:Xu,polar:$u,azimuth:Yu};let o=[],a=!1;const c=new Map;let l=null,u=0,f=0;const h={base:null,knob:null,pointerId:null,centerX:0,centerY:0,max:1,x:0,y:0};let d=!1;typeof window<"u"&&(d="ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0);const g=[];function v(k,ie,ge,Te){!k||typeof k.addEventListener!="function"||(k.addEventListener(ie,ge,Te),g.push([k,ie,ge,Te]))}function m(){for(const[k,ie,ge,Te]of g)try{k.removeEventListener(ie,ge,Te)}catch{}g.length=0}const p=e&&e.style?e.style.touchAction:null;e&&e.style&&(e.style.touchAction="none");function y(){i.position.set(r.x,kx,r.z),i.rotation.order="YXZ",i.rotation.x=r.pitch,i.rotation.y=r.yaw,i.rotation.z=0}function x(){const k=Math.sin(s.polar),ie=Math.cos(s.polar),ge=Math.sin(s.azimuth),Te=Math.cos(s.azimuth);i.position.set(s.target.x+s.distance*k*ge,s.target.y+s.distance*ie,s.target.z+s.distance*k*Te),i.lookAt(s.target.x,s.target.y,s.target.z)}function _(k,ie){const ge=-ie;for(const Te of o)if(!(k<Te.minE||k>Te.maxE||ge<Te.minN||ge>Te.maxN)&&Dr(k,ge,Te.outline))return!0;return!1}function R(k,ie,ge=Vu){const Te=-ie;for(const D of o)if(!(k<D.minE-ge||k>D.maxE+ge||Te<D.minN-ge||Te>D.maxN+ge)&&(Dr(k,Te,D.outline)||ge>0&&Jx(k,Te,D.outline)<ge*ge))return!0;return!1}function T(k,ie){if(k===0&&ie===0)return;const ge=r.x,Te=r.z,D=ge+k,lt=Te+ie;if(a||_(ge,Te)){r.x=D,r.z=lt,a=_(r.x,r.z)||R(r.x,r.z,Vu);return}a=!1,R(D,lt)?R(D,Te)?R(ge,lt)||(r.z=lt):r.x=D:(r.x=D,r.z=lt)}function w(k){if(n)return;const ie=Ss(Number.isFinite(k)?k:0,0,Vx);if(t==="walk"){let ge=0,Te=0,D=!1;for(const We of c.values())We==="forward"?ge+=1:We==="back"?ge-=1:We==="right"?Te+=1:We==="left"?Te-=1:We==="run"&&(D=!0);ge-=h.y,Te+=h.x;const lt=Math.hypot(ge,Te);if(lt>1&&(ge/=lt,Te/=lt),lt>1e-4){const We=D?Hx:zx,Xe=Math.sin(r.yaw),Oe=Math.cos(r.yaw),Ft=(-Xe*ge+Oe*Te)*We*ie,He=(-Oe*ge-Xe*Te)*We*ie;T(Ft,He)}y()}else x()}function C(k){return k!=="walk"&&k!=="orbit"||(t=k,t==="orbit"?(s.target.x=r.x,s.target.y=Ga,s.target.z=r.z,te(),x()):y(),we()),t}function b(){return t}function S(k){return o=Qx(k),a=!1,o.length}function L(k={}){const ie=Number.isFinite(k&&k.x)?k.x:0,ge=Number.isFinite(k&&k.z)?k.z:0,Te=Number.isFinite(k&&k.yaw)?k.yaw:0;r.x=ie,r.z=ge,r.yaw=Te,r.pitch=0,a=!1,s.target.x=0,s.target.y=Ga,s.target.z=0,s.distance=Xu,s.polar=$u,s.azimuth=Yu,te(),t==="orbit"?x():y()}function U(k){if(!n&&!(k.pointerType==="mouse"&&k.button!==0)&&(k.pointerType==="touch"&&(d||(d=!0),le(),we()),l===null)){l=k.pointerId,u=k.clientX,f=k.clientY;try{typeof e.setPointerCapture=="function"&&e.setPointerCapture(k.pointerId)}catch{}k.cancelable!==!1&&typeof k.preventDefault=="function"&&k.preventDefault()}}function V(k){if(n||k.pointerId!==l)return;const ie=k.clientX-u,ge=k.clientY-f;u=k.clientX,f=k.clientY,!(ie===0&&ge===0)&&(t==="walk"?(r.yaw-=ie*Gu,r.pitch=Ss(r.pitch-ge*Gu,-Wu,Wu),y()):(s.azimuth-=ie*qu,s.polar=Ss(s.polar-ge*qu,Xx,$x),x()))}function z(k){if(l===null||k&&k.pointerId!==void 0&&k.pointerId!==l)return;const ie=l;l=null;try{typeof e.hasPointerCapture=="function"&&e.hasPointerCapture(ie)&&typeof e.releasePointerCapture=="function"&&e.releasePointerCapture(ie)}catch{}}function W(k){k.pointerId===l&&z(k)}function $(k){if(n||t!=="orbit")return;typeof k.preventDefault=="function"&&k.preventDefault();let ie=Number(k.deltaY)||0;k.deltaMode===1?ie*=qx:k.deltaMode===2&&(ie*=jx),s.distance=Ss(s.distance*Math.exp(ie*Yx),Gx,Wx),x()}function se(k){typeof k.preventDefault=="function"&&k.preventDefault()}function K(k){if(n||Kx(k.target)||k.ctrlKey||k.metaKey||k.altKey)return;const ie=Zu(k);ie&&(c.set(ie.id,ie.action),t==="walk"&&ie.action!=="run"&&k.cancelable!==!1&&typeof k.preventDefault=="function"&&k.preventDefault())}function ae(k){const ie=Zu(k);ie&&c.delete(ie.id)}function fe(){c.clear(),z(),te()}function we(){h.base&&(h.base.style.display=d&&t==="walk"&&!n?"block":"none")}function Pe(k){if(n||t!=="walk"||k.pointerType==="mouse"&&k.button!==0||h.pointerId!==null)return;const ie=h.base.getBoundingClientRect(),ge=ie.width||Wa;h.centerX=ie.left+ie.width/2,h.centerY=ie.top+ie.height/2,h.max=Math.max(1,ge/2-Xa/2),h.pointerId=k.pointerId;try{typeof h.base.setPointerCapture=="function"&&h.base.setPointerCapture(k.pointerId)}catch{}typeof k.stopPropagation=="function"&&k.stopPropagation(),typeof k.preventDefault=="function"&&k.preventDefault(),gt(k.clientX,k.clientY)}function Qe(k){n||k.pointerId!==h.pointerId||(typeof k.preventDefault=="function"&&k.preventDefault(),gt(k.clientX,k.clientY))}function ht(k){if(k.pointerId!==h.pointerId)return;const ie=h.pointerId;h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)");try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(ie)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(ie)}catch{}}function gt(k,ie){let ge=k-h.centerX,Te=ie-h.centerY;const D=Math.hypot(ge,Te);D>h.max&&(ge=ge/D*h.max,Te=Te/D*h.max),h.x=ge/h.max,h.y=Te/h.max,h.knob&&(h.knob.style.transform=`translate(-50%, -50%) translate(${ge}px, ${Te}px)`)}function te(){const k=h.pointerId;if(h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)"),k!==null&&h.base)try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(k)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(k)}catch{}}function le(){if(h.base||n||typeof document>"u"||!document.body)return;const k=document.createElement("div");k.className="walk-joystick",k.setAttribute("aria-hidden","true"),k.style.cssText=["position:fixed","left:24px","bottom:24px",`width:${Wa}px`,`height:${Wa}px`,"border-radius:50%","background:rgba(16,20,28,0.35)","border:1px solid rgba(255,255,255,0.35)","box-shadow:0 6px 18px rgba(0,0,0,0.25)","touch-action:none","user-select:none","-webkit-user-select:none","z-index:5","display:none","pointer-events:auto"].join(";");const ie=document.createElement("div");ie.style.cssText=["position:absolute","left:50%","top:50%","transform:translate(-50%, -50%)",`width:${Xa}px`,`height:${Xa}px`,"border-radius:50%","background:rgba(255,255,255,0.78)","box-shadow:0 2px 8px rgba(0,0,0,0.3)","pointer-events:none"].join(";"),k.appendChild(ie),(document.getElementById("app")||document.body).appendChild(k),h.base=k,h.knob=ie,v(k,"pointerdown",Pe),v(k,"pointermove",Qe),v(k,"pointerup",ht),v(k,"pointercancel",ht),v(k,"lostpointercapture",ht),we()}v(e,"pointerdown",U),v(e,"pointermove",V),v(e,"pointerup",W),v(e,"pointercancel",W),v(e,"lostpointercapture",W),v(e,"wheel",$,{passive:!1}),v(e,"contextmenu",se),typeof window<"u"&&(v(window,"keydown",K),v(window,"keyup",ae),v(window,"blur",fe)),d&&le(),y();function Ae(){n||(z(),te(),c.clear(),m(),h.base&&h.base.parentNode&&h.base.parentNode.removeChild(h.base),h.base=null,h.knob=null,e&&e.style&&p!==null&&(e.style.touchAction=p),n=!0)}return{update:w,setMode:C,getMode:b,setColliders:S,resetPose:L,dispose:Ae}}const tM=`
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
          <button class="search-submit" id="search-submit" type="submit" aria-label="검색">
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

  <div class="loading-overlay" id="loading-overlay" role="status" aria-live="polite" aria-atomic="true" aria-hidden="false">
    <div class="loading-card">
      <div class="loader" aria-hidden="true"></div>
      <p class="loading-eyebrow">Korea Street Walk</p>
      <p class="loading-title">한국 거리 산책</p>
      <p class="loading-msg" id="loading-msg">거리를 준비하는 중…</p>
      <div class="loading-bar" aria-hidden="true"><span></span></div>
    </div>
  </div>
`,nM=`
  <svg class="landmark-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
`,iM=new Set(["ok","warn","error"]),rM="검색에 실패했어요. 잠시 뒤 다시 시도해 주세요.";function ki(i,e){const t=document.createElement("span");return t.className=i,e!=null&&(t.textContent=String(e)),t}function jf(i){return new DOMParser().parseFromString(`<body>${i}</body>`,"text/html").body}function sM(i){return document.importNode(jf(i).firstElementChild,!0)}function oM(i){const e=jf(i),t=document.createDocumentFragment();for(;e.firstChild;){const n=e.firstChild;t.appendChild(document.importNode(n,!0)),e.removeChild(n)}return t}function aM(i){const e=i&&typeof i.message=="string"?i.message.trim():"";return/[가-힣]/.test(e)?e:""}function lM(i){switch(i&&i.code){case 1:return"위치 권한이 거부됐어요. 브라우저 설정에서 이 사이트의 위치 권한을 허용해 주세요.";case 2:return"현재 위치를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.";case 3:return"위치를 찾는 데 시간이 오래 걸려요. 다시 시도해 주세요.";default:return"현재 위치를 가져오지 못했어요."}}function cM(){const i=document.createElement("div");return i.id="ui",document.body.appendChild(i),i}function uM(i={}){const{landmarks:e=[],onSelectLandmark:t,onSearch:n,onPickResult:r,onCoord:s,onModeChange:o,onRetry:a}=i||{},c=document.getElementById("ui")||cM();c.replaceChildren(oM(tM)),typeof window<"u"&&("ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)&&(c.dataset.touch="true");const u=c.querySelector("#panel"),f=c.querySelector("#panel-body"),h=c.querySelector("#sheet-toggle"),d=c.querySelector("#sheet-toggle-label"),g=c.querySelector("#help-btn"),v=c.querySelector("#search-form"),m=c.querySelector("#search-input"),p=c.querySelector("#search-submit"),y=c.querySelector("#status-line"),x=c.querySelector("#search-results"),_=c.querySelector("#loc-btn"),R=c.querySelector("#loc-label"),T=Array.from(c.querySelectorAll(".mode-btn")),w=c.querySelector("#quick-count"),C=c.querySelector("#landmark-list"),b=c.querySelector("#info-card"),S=c.querySelector("#info-name"),L=c.querySelector("#info-buildings"),U=c.querySelector("#info-roads"),V=c.querySelector("#info-source"),z=c.querySelector("#error-box"),W=c.querySelector("#error-msg"),$=c.querySelector("#error-retry"),se=c.querySelector("#place-chip-name"),K=c.querySelector(".place-chip"),ae=c.querySelector("#hint-bar"),fe=c.querySelector("#hint-drag-label"),we=c.querySelector("#toast"),Pe=c.querySelector("#welcome-backdrop"),Qe=c.querySelector("#welcome-sheet"),ht=c.querySelector("#welcome-close"),gt=c.querySelector("#welcome-start"),te=c.querySelector("#loading-overlay"),le=c.querySelector("#loading-msg"),Ae=new Map;let k="walk",ie=0,ge=!1,Te=!1,D=null,lt=0;function We(H){const J=H==null?"":String(H);Ae.forEach((Z,Q)=>{const Se=J!==""&&Q===J;Z.classList.toggle("is-active",Se),Se?Z.setAttribute("aria-current","true"):Z.removeAttribute("aria-current")})}function Xe(){Ee()&&!Te&&et(!0)}function Oe(){Ee()&&Te&&et(!1)}function Ft(H){We(H),P(),Xe(),typeof t=="function"&&t(H)}function He(H){C.replaceChildren(),Ae.clear();const J=Array.isArray(H)?H:[];w.textContent=`${J.length}곳`,J.forEach((Z,Q)=>{if(!Z||Z.id==null)return;const Se=String(Z.id),Ze=document.createElement("li"),Rt=document.createElement("button");Rt.type="button",Rt.className="landmark-card",Rt.dataset.id=Se;const Lt=ki("landmark-index",String(Q+1).padStart(2,"0"));Lt.setAttribute("aria-hidden","true");const Tn=document.createElement("span");Tn.className="landmark-main";const rn=document.createElement("span");rn.className="landmark-top",rn.appendChild(ki("landmark-name",Z.name||"이름 없는 장소")),Z.region&&rn.appendChild(ki("landmark-region",Z.region)),Tn.appendChild(rn),Z.blurb&&Tn.appendChild(ki("landmark-blurb",Z.blurb)),Rt.append(Lt,Tn,sM(nM)),Rt.addEventListener("click",()=>Ft(Se)),Ae.set(Se,Rt),Ze.appendChild(Rt),C.appendChild(Ze)})}function dt(H){p.disabled=H,p.classList.toggle("is-busy",H),p.setAttribute("aria-busy",H?"true":"false"),p.setAttribute("aria-label",H?"검색 중":"검색"),m.setAttribute("aria-busy",H?"true":"false")}function Gt(){x.hidden=!1,x.setAttribute("aria-busy","true");const H=document.createElement("div");H.className="result-pending";const J=ki("mini-spinner");J.setAttribute("aria-hidden","true"),H.append(J,document.createTextNode("장소를 찾는 중…")),x.replaceChildren(H)}function Bt(H,J){const Z=Array.isArray(H)?H:[];x.setAttribute("aria-busy","false"),x.replaceChildren(),x.hidden=!1;const Q=typeof J=="function"?J:typeof r=="function"?r:null;if(!Z.length){x.appendChild(ki("result-empty","검색 결과가 없어요. 다른 이름으로 검색해 보세요."));return}Z.forEach(Se=>{if(!Se)return;const Ze=document.createElement("button");Ze.type="button",Ze.className="result-item";const Rt=Se.name||Se.displayName||"이름 없는 장소";Ze.appendChild(ki("result-name",Rt)),Se.displayName&&String(Se.displayName)!==String(Rt)&&Ze.appendChild(ki("result-detail",Se.displayName)),Ze.addEventListener("click",()=>{P(),Q&&Q(Se)}),x.appendChild(Ze)})}function P(){ie+=1,dt(!1),x.hidden=!0,x.setAttribute("aria-busy","false"),x.replaceChildren()}function E(H){H&&(H.name&&(m.value=String(H.name)),m.blur(),Xe(),typeof r=="function"&&r(H))}v.addEventListener("submit",async H=>{H.preventDefault();const J=m.value.trim();if(!J){Ie("검색어를 입력해 주세요."),m.focus();return}const Z=++ie;dt(!0),Gt();try{const Q=typeof n=="function"?await n(J):[];if(Z!==ie)return;dt(!1),Bt(Array.isArray(Q)?Q:[],E)}catch(Q){if(Z!==ie)return;P(),Ie(aM(Q)||rM)}}),m.addEventListener("keydown",H=>{H.key==="Escape"&&!x.hidden&&(H.preventDefault(),P())}),m.addEventListener("search",()=>{m.value.trim()===""&&!x.hidden&&P()});function X(H){ge=H,_.disabled=H,_.classList.toggle("is-busy",H),_.setAttribute("aria-busy",H?"true":"false"),R.textContent=H?"위치 찾는 중…":"내 위치로"}function re(){if(!ge){if(!navigator.geolocation||typeof navigator.geolocation.getCurrentPosition!="function"){Ie("이 브라우저에서는 위치 기능을 사용할 수 없어요.");return}X(!0);try{navigator.geolocation.getCurrentPosition(H=>{X(!1);const J=H&&H.coords,Z=J?J.latitude:NaN,Q=J?J.longitude:NaN;if(!Number.isFinite(Z)||!Number.isFinite(Q)){Ie("현재 위치를 가져오지 못했어요.");return}Xe(),typeof s=="function"&&s(Z,Q)},H=>{X(!1),Ie(lM(H))},{enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}catch{X(!1),Ie("현재 위치를 가져오지 못했어요.")}}}_.addEventListener("click",re);function ue(H){k=H==="orbit"?"orbit":"walk",T.forEach(J=>{const Z=J.dataset.mode===k;J.setAttribute("aria-pressed",Z?"true":"false"),J.classList.toggle("is-active",Z)}),ae.dataset.mode=k,fe.textContent=k==="orbit"?"회전":"둘러보기"}T.forEach(H=>{H.addEventListener("click",()=>{const J=H.dataset.mode==="orbit"?"orbit":"walk";J!==k&&(ue(J),typeof o=="function"&&o(J))})});function ne(H,J){const Z=H==null?"":String(H);y.textContent=Z,y.dataset.kind=iM.has(J)?J:""}function Ye(H,J){const Z=!!H;Z&&(typeof J=="string"&&J.trim()&&(le.textContent=J),z.hidden=!0),te.classList.toggle("is-hidden",!Z),te.setAttribute("aria-hidden",Z?"false":"true"),ot()}function Me(H){if(!H)return;b.hidden=!1,S.textContent=H.name?String(H.name):"선택한 장소";const J=Number(H.buildings),Z=Number(H.roads);L.textContent=Number.isFinite(J)?J.toLocaleString("ko-KR"):"0",U.textContent=Number.isFinite(Z)?Z.toLocaleString("ko-KR"):"0",V.textContent=H.source?String(H.source):"OpenStreetMap"}function $e(H){te.classList.add("is-hidden"),te.setAttribute("aria-hidden","true"),ot(),W.textContent=H==null||H===""?"알 수 없는 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.":String(H),z.hidden=!1,Oe(),f.scrollTop=f.scrollHeight;try{$.focus({preventScroll:!0})}catch{$.focus()}}function Ie(H){if(H==null||H==="")return;const J=String(H);we.textContent=J,we.classList.add("is-visible"),window.clearTimeout(lt),lt=window.setTimeout(()=>{we.classList.remove("is-visible")},Math.min(5200,2800+J.length*25))}function pe(H){const J=H==null?"":String(H).trim();se.textContent=J||"장소를 고르세요"}$.addEventListener("click",()=>{z.hidden=!0,typeof a=="function"&&a()});function Ee(){return typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 720px)").matches}function et(H){Te=!!H,u.classList.toggle("is-collapsed",Te),c.classList.toggle("is-sheet-collapsed",Te),h.setAttribute("aria-expanded",Te?"false":"true"),d.textContent=Te?"펼치기":"접기"}h.addEventListener("click",()=>{et(!Te)});const Ve=new Map;function Re(H){const J=[document.getElementById("scene"),u,ae,K];for(const Z of J)if(Z){if("inert"in Z&&(Z.inert=H),H)Ve.has(Z)||Ve.set(Z,Z.getAttribute("aria-hidden")),Z.setAttribute("aria-hidden","true");else if(Ve.has(Z)){const Q=Ve.get(Z);Ve.delete(Z),Q===null?Z.removeAttribute("aria-hidden"):Z.setAttribute("aria-hidden",Q)}}}function ot(){const H=!te.classList.contains("is-hidden")&&te.getAttribute("aria-hidden")!=="true";Re(H||!Pe.hidden)}function N(){if(!Pe.hidden){gt.focus({preventScroll:!0});return}D=document.activeElement&&document.activeElement!==document.body?document.activeElement:null,Pe.hidden=!1,ot(),window.requestAnimationFrame(()=>{Pe.hidden||gt.focus({preventScroll:!0})})}function ve(){Pe.hidden||(Pe.hidden=!0,ot(),D&&document.contains(D)&&typeof D.focus=="function"&&D.focus({preventScroll:!0}),D=null)}return ht.addEventListener("click",ve),gt.addEventListener("click",ve),Pe.addEventListener("click",H=>{H.target===Pe&&ve()}),Pe.addEventListener("keydown",H=>{if(Pe.hidden)return;if(H.key==="Escape"){H.preventDefault(),ve();return}if(H.key!=="Tab")return;const J=Array.from(Qe.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(Ze=>Ze.offsetParent!==null);if(!J.length)return;const Z=J[0],Q=J[J.length-1],Se=document.activeElement;H.shiftKey&&(Se===Z||!Qe.contains(Se))?(H.preventDefault(),Q.focus()):!H.shiftKey&&Se===Q&&(H.preventDefault(),Z.focus())}),g.addEventListener("click",N),He(e),ue("walk"),et(Ee()),We(null),N(),{setStatus:ne,setLoading:Ye,setReady:Me,showSearchResults:Bt,clearSearchResults:P,setMode:ue,setActiveLandmark:We,showError:$e,toast:Ie,showWelcome:N,hideWelcome:ve,setCurrentPlace:pe}}const Ju=document.getElementById("scene");let On,Ti,Kt,Hl=null,zo=null,$a=0,Ir=null,Vl=0,Do=!0,Ya=0,Qi=0,Qu=!1;function Gl(){Vl+=1,Ir&&(Ir.abort(),Ir=null)}async function fM(i,e){const t=i.trim();if(!t)return[];const n=new URL(eh);n.searchParams.set("format","jsonv2"),n.searchParams.set("q",t),n.searchParams.set("countrycodes","kr"),n.searchParams.set("limit","6"),n.searchParams.set("accept-language","ko");const r=await fetch(n,{headers:{Accept:"application/json"},signal:e});if(!r.ok)throw new Error("장소 검색 서버가 응답하지 않아요.");return(await r.json()).map(o=>{const a=String(o.display_name||"").split(",").map(l=>l.trim());return{name:o.name||a[0]||t,lat:Number(o.lat),lon:Number(o.lon),displayName:a.slice(0,4).join(", ")}})}function hM(i){if(i.kind==="landmark"){const e=vs.find(t=>t.id===i.id);return e?`${e.name}`:i.id}return i.name||"선택한 장소"}function dM(i){return i.live?"OpenStreetMap · 실시간":"OpenStreetMap · 미리 받은 데이터"}async function gs(i,{fromRetry:e=!1}={}){Hl=i,Gl(),zo&&zo.abort();const t=new AbortController;zo=t;const n=++$a,r=hM(i);Kt.clearSearchResults(),Kt.setCurrentPlace(r),i.kind==="landmark"?Kt.setActiveLandmark(i.id):Kt.setActiveLandmark(null),Kt.setLoading(!0,i.kind==="landmark"?`${r} 거리를 준비하는 중…`:`${r} 주변 지도를 불러오는 중…`),Kt.setStatus("지도 데이터를 요청했어요","");try{const s=await wh({lat:i.lat,lon:i.lon,radius:i.radius||qa,signal:t.signal,file:i.kind==="landmark"?i.id:void 0});if(n!==$a)return;On.setWorld(s),Ti.setColliders(s.buildings||[]),Ti.setMode("walk");const o=rh(s);Ti.resetPose(o),On.resetTemporal?.(),Kt.setMode("walk"),Kt.setReady({name:r,buildings:s.buildings?.length||0,roads:s.roads?.length||0,source:dM(s)}),Kt.setLoading(!1);const a=s.buildings?.length?`건물 ${s.buildings.length}채를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.`:"지도 데이터를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.";Kt.setStatus(a,"ok"),Kt.toast(`${r} 도착! 걸어보거나 조감으로 넓게 볼 수 있어요.`)}catch(s){if(n!==$a||s?.name==="AbortError")return;console.error(s),Kt.setLoading(!1),Kt.setStatus("장소를 불러오지 못했어요","error"),Kt.showError(`${r} 데이터를 불러오지 못했어요. ${s?.message?`(${s.message})`:""}
잠시 뒤 다시 시도하거나 다른 장소를 골라보세요.`)}}async function pM(){On=Bx({canvas:Ju}),Ti=eM({camera:On.camera,domElement:Ju}),Ti.setMode("walk"),Ti.resetPose({x:0,z:0,yaw:0});const i=()=>{Do&&On.resize(window.innerWidth,window.innerHeight)},e=()=>{Qi&&clearTimeout(Qi),Qi=setTimeout(()=>{Qi=0,i()},120)};i(),window.addEventListener("resize",e),Kt=uM({landmarks:vs,onSelectLandmark:o=>{const a=vs.find(c=>c.id===o);a&&gs({kind:"landmark",id:o,lat:a.lat,lon:a.lon,radius:a.radius,name:a.name})},onSearch:async o=>{if(!o.trim())return[];Gl();const a=Vl,c=new AbortController;Ir=c;let l=!1;const u=setTimeout(()=>{l=!0,c.abort()},9e3),f=()=>a!==Vl;Kt.setStatus("검색 중…","");try{const h=await fM(o,c.signal);if(f())return[];if(l)throw new Error("timeout");return h.length?Kt.setStatus(`후보 ${h.length}곳을 찾았어요`,""):(Kt.setStatus("검색 결과가 없어요. 다른 이름을 넣어보세요.","warn"),Kt.toast("검색 결과가 없어요.")),h}catch{if(f())return[];throw l?(Kt.setStatus("검색 서버가 응답하지 않아요","error"),new Error("검색 서버가 응답하지 않아요. 잠시 뒤 다시 시도해 주세요.")):(Kt.setStatus("검색 서버에 연결하지 못했어요","error"),new Error("검색 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요."))}finally{clearTimeout(u),Ir===c&&(Ir=null)}},onPickResult:o=>{gs({kind:"coord",lat:o.lat,lon:o.lon,name:o.name,radius:qa})},onCoord:(o,a)=>{gs({kind:"coord",lat:o,lon:a,name:"내 주변",radius:qa})},onModeChange:o=>{Ti.setMode(o),On.resetTemporal?.(),Kt.setMode(o)},onRetry:()=>{Hl&&gs(Hl,{fromRetry:!0})}}),Kt.hideWelcome?.();const t=vs.find(o=>o.id==="myeongdong")||vs[0];try{await Promise.race([On.ready.catch(()=>{}),new Promise(o=>setTimeout(o,2500))])}catch{}if(!Do)return;gs({kind:"landmark",id:t.id,lat:t.lat,lon:t.lon,radius:t.radius,name:t.name});let n=performance.now();function r(o){if(!Do)return;const a=Math.min(.05,Math.max(.001,(o-n)/1e3));n=o,Ti.update(a),On.update?.(a,o),typeof On.render=="function"?On.render(a,o):On.renderer.render(On.scene,On.camera),Ya=requestAnimationFrame(r)}Ya=requestAnimationFrame(r);const s=()=>{Qu||(Qu=!0,Do=!1,Qi&&(clearTimeout(Qi),Qi=0),cancelAnimationFrame(Ya),Gl(),zo?.abort(),window.removeEventListener("resize",e),Ti?.dispose?.(),On?.dispose?.())};window.addEventListener("beforeunload",s),window.addEventListener("pagehide",s)}pM();
