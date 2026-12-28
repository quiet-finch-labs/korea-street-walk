(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Ls=[{id:"gwanghwamun",name:"광화문",region:"서울 종로",lat:37.5759,lon:126.9768,radius:300,blurb:"궁궐과 대로가 맞닿은 서울의 중심"},{id:"myeongdong",name:"명동",region:"서울 중구",lat:37.5636,lon:126.985,radius:300,blurb:"상점과 골목이 빽빽한 번화가"},{id:"gangnam",name:"강남역",region:"서울 강남",lat:37.4979,lon:127.0276,radius:320,blurb:"높은 빌딩과 넓은 교차로"},{id:"hongdae",name:"홍대입구",region:"서울 마포",lat:37.5572,lon:126.9245,radius:300,blurb:"젊은 가게와 공연장이 모인 거리"},{id:"haeundae",name:"해운대 해변",region:"부산 해운대",lat:35.1587,lon:129.1604,radius:350,blurb:"바다와 고층 아파트가 마주한 해변"},{id:"jeonju",name:"전주 한옥마을",region:"전북 전주",lat:35.8159,lon:127.153,radius:300,blurb:"낮은 기와지붕이 이어지는 골목"},{id:"gamcheon",name:"감천문화마을",region:"부산 사하",lat:35.0975,lon:129.0105,radius:280,blurb:"계단과 언덕을 따라 붙은 집들"}],Sh=["https://overpass-api.de/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],bh="https://nominatim.openstreetmap.org/search",vl=300,Eh=110540,Th=111320;function wh(i,e){const t=Math.cos(i*Math.PI/180),n=Th*t,r=Eh;return{lat0:i,lon0:e,toXY(s,o){return[(o-e)*n,(s-i)*r]},toLatLon(s,o){return[i+o/r,e+s/n]}}}function Er(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[r][0],a=t[r][1],c=t[s][0],l=t[s][1];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function Ah(i){const e=i?.buildings||[],t=[];for(const l of e){const u=l?.outline;if(!u||u.length<3)continue;let f=1/0,h=-1/0,p=1/0,g=-1/0,v=!0;for(const m of u){const d=m?.[0],M=m?.[1];if(!Number.isFinite(d)||!Number.isFinite(M)){v=!1;break}d<f&&(f=d),d>h&&(h=d),M<p&&(p=M),M>g&&(g=M)}v&&t.push({minE:f,maxE:h,minN:p,maxN:g,outline:u})}const n=(l,u)=>{for(const f of t)if(!(l<f.minE||l>f.maxE||u<f.minN||u>f.maxN)&&Er(l,u,f.outline))return!0;return!1},r=(l,u,f=3.2)=>{if(n(l,u))return!1;for(let h=0;h<8;h++){const p=h*Math.PI/4;if(n(l+Math.cos(p)*f,u+Math.sin(p)*f))return!1}return!0},s=(l,u,f)=>{const h=-Math.sin(f),p=Math.cos(f);for(const g of[4,8,14,24])if(n(l+h*g,u+p*g))return!1;return!0},o=[];for(const l of e){const u=l?.outline;if(!u||!u.length)continue;let f=0,h=0;for(const[p,g]of u)f+=p,h+=g;f/=u.length,h/=u.length,Number.isFinite(f)&&Number.isFinite(h)&&o.push({cx:f,cy:h,height:Number(l.height)||8})}const a=new Set(["footway","steps","path","cycleway"]);let c=null;for(const l of i?.roads||[]){if(!l?.points||l.points.length<2||a.has(l.type))continue;const u=l.type||"",f=u==="motorway"||u==="trunk"?45:u==="primary"?12:0;for(let h=0;h<l.points.length;h++){const[p,g]=l.points[h];if(!Number.isFinite(p)||!Number.isFinite(g))continue;const v=Math.hypot(p,g);if(v>230||!r(p,g))continue;const m=l.points[Math.max(0,h-1)],d=l.points[Math.min(l.points.length-1,h+1)],M=d[0]-m[0],x=d[1]-m[1],_=Math.hypot(M,x);if(!(_>.5))continue;const A=Math.atan2(-M/_,x/_),b=s(p,g,A),w=s(p,g,A+Math.PI);if(!b&&!w)continue;const C=b?A:A+Math.PI;let S=0,y=0;const D=-Math.sin(C),L=Math.cos(C);for(const F of o){const O=F.cx-p,Z=F.cy-g,j=Math.hypot(O,Z);if(j<7||j>85)continue;const ve=(O*D+Z*L)/Math.max(j,.001)>.2?1.15:1;S+=ve,y+=Math.min(F.height,34)*ve}const U=u==="residential"||u==="pedestrian"||u==="tertiary"?18:0,k=S*13+y*.4-v*.14-f+U;(!c||k>c.score)&&(c={score:k,e:p,n:g,yaw:C})}}return c?{x:c.e,z:-c.n,yaw:c.yaw}:{x:0,z:0,yaw:0}}const Rh="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",Ch=120,Ph={apartments:"apartments",apartment:"apartments",residential:"house",house:"house",detached:"house",semidetached_house:"house",terrace:"house",bungalow:"house",hut:"house",cabin:"house",commercial:"commercial",retail:"retail",shop:"retail",kiosk:"retail",office:"office",hotel:"hotel",motel:"hotel",hostel:"hotel",guest_house:"hotel",school:"school",university:"school",college:"school",kindergarten:"school",hospital:"hospital",clinic:"hospital",church:"church",chapel:"church",cathedral:"church",mosque:"church",temple:"church",buddhist_temple:"church",place_of_worship:"church",religious:"church",industrial:"industrial",warehouse:"industrial",factory:"industrial",manufacture:"industrial",roof:"roof",garage:"industrial",garages:"industrial"},Lc={apartments:28,house:6,commercial:12,retail:9,office:18,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4,unknown:9},Dh={motorway:16,trunk:14,primary:12,secondary:10,tertiary:9,residential:7,living_street:5,service:5,pedestrian:5,footway:2.5,path:2,steps:2,cycleway:2.5},Lh=6,Ih=new Set(["park","garden","pitch"]),Uh=new Set(["grass","forest","meadow","recreation_ground"]),Nh=new Set(["riverbank","dock"]),Fh=new Set(["river","stream","canal","drain"]),Oh={river:12,canal:8,stream:4,drain:2},_l=["place","amenity","tourism","historic","shop"];function Ea(i,e,t){return Math.min(t,Math.max(e,i))}function si(i,e=2){const t=10**e;return Math.round(i*t)/t}function ra(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^(\d+(?:\.\d+)?)/);if(!e)return null;const t=Number(e[1]);return Number.isFinite(t)?t:null}function Sf(i){const e=String(i??"").trim().toLowerCase();return!e||e==="yes"||e==="default"?"unknown":Ph[e]||"unknown"}function Bh(i={},e="unknown"){const t=ra(i.height);if(t!=null&&t>0)return si(Ea(t,3,180));const n=ra(i["building:levels"]);if(n!=null&&n>0)return si(Ea(n*3.3,3,180));const r=Sf(e),s=Lc[r]??Lc.unknown;return si(Ea(s,3,180))}function kh(i={},e=1/0){let t=ra(i.min_height);if(t==null){const n=ra(i["building:min_level"]);n!=null&&n>0&&(t=n*3.3)}return t==null||t<0?0:si(Math.min(t,Number.isFinite(e)?e:t))}function Ic(i){const e=[];for(const t of i)!t||!Number.isFinite(t[0])||!Number.isFinite(t[1])||e.push([t[0],t[1]]);return e}function zh(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function Ta(i,e){const t=i.map(([o,a])=>e.toXY(o,a));if(t.length<3)return null;const n=t[0],r=t[t.length-1];Math.hypot(n[0]-r[0],n[1]-r[1])<1e-6&&t.pop();const s=[];for(const[o,a]of t){const c=si(o),l=si(a),u=s[s.length-1];u&&Math.abs(u[0]-c)<1e-6&&Math.abs(u[1]-l)<1e-6||s.push([c,l])}if(s.length>=2){const o=s[0],a=s[s.length-1];Math.abs(o[0]-a[0])<1e-6&&Math.abs(o[1]-a[1])<1e-6&&s.pop()}return s.length<3||zh(s)<1?null:s}function Uc(i,e){const t=[];for(const[n,r]of i){const[s,o]=e.toXY(n,r),a=si(s),c=si(o),l=t[t.length-1];l&&Math.abs(l[0]-a)<1e-6&&Math.abs(l[1]-c)<1e-6||t.push([a,c])}return t.length>=2?t:null}function Hh(i,e){if(Array.isArray(i.geometry)&&i.geometry.length)return Ic(i.geometry.map(t=>[t&&t.lat,t&&t.lon]));if(Array.isArray(i.nodes)&&i.nodes.length){const t=[];for(const n of i.nodes){const r=e.get(n);r&&t.push([r.lat,r.lon])}return Ic(t)}return[]}function Nc(i){return i.type!=="node"}function Fc(i){for(const e of _l){const t=i[e];if(t!=null&&String(t).trim())return String(t).trim().toLowerCase()}return null}function vs(i){return i.id!=null?i.id:null}function Vh(i,e,t){const n=Array.isArray(i)?i:[],r=wh(e.lat,e.lon),s=new Map;for(const v of n)v&&v.type==="node"&&v.id!=null&&s.set(v.id,v);const o=[],a=[],c=[],l=[],u=[],f=[],h=[],p=new Set,g=(v,m,d,M)=>{if(h.length>=Ch)return;const x=String(v??"").trim();if(!x)return;const _=x.toLowerCase();p.has(_)||(p.add(_),h.push({name:x,kind:m||"unknown",x:si(d),y:si(M)}))};for(const v of n){if(!v)continue;const m=v.tags||{};if(v.type==="node"){const _=Number(v.lat),A=Number(v.lon);if(!Number.isFinite(_)||!Number.isFinite(A))continue;const[b,w]=r.toXY(_,A);m.natural==="tree"&&f.push({x:si(b),y:si(w)});const C=Fc(m);m.name&&C&&g(m.name,C,b,w);continue}if(v.type!=="way"&&v.type!=="relation")continue;const d=Hh(v,s);if(!d.length)continue;if(m.building){const _=Ta(d,r);if(_){const A=Sf(m.building),b=Bh(m,A);o.push({id:vs(v),outline:_,height:b,minHeight:kh(m,b),kind:A})}}if(m.highway){const _=String(m.highway).trim().toLowerCase();if(_!=="proposed"&&_!=="construction"){const A=Uc(d,r);A&&a.push({id:vs(v),name:String(m.name??"").trim(),type:_,width:Dh[_]??Lh,points:A})}}if(m.waterway&&Fh.has(m.waterway)){const _=Uc(d,r);if(_){const A=String(m.waterway).trim().toLowerCase();c.push({id:vs(v),points:_,width:Oh[A]??4})}}if((m.leisure&&Ih.has(m.leisure)||m.landuse&&Uh.has(m.landuse))&&Nc(v)){const _=Ta(d,r);_&&l.push({id:vs(v),outline:_})}if((m.natural==="water"||m.waterway&&Nh.has(m.waterway)||m.leisure==="swimming_pool")&&Nc(v)){const _=Ta(d,r);_&&u.push({id:vs(v),outline:_})}if(m.name){const _=Fc(m);if(_){let A=0,b=0,w=0;const C=d.slice();if(C.length>1){const S=C[0],y=C[C.length-1];Math.abs(S[0]-y[0])<1e-9&&Math.abs(S[1]-y[1])<1e-9&&C.pop()}for(const[S,y]of C){const[D,L]=r.toXY(S,y);A+=D,b+=L,w++}w&&g(m.name,_,A/w,b/w)}}}return{version:1,center:{lat:e.lat,lon:e.lon},radius:t,fetchedAt:new Date().toISOString(),source:"OpenStreetMap",buildings:o,roads:a,waterways:c,parks:l,water:u,trees:f,labels:h}}function Gh(i,e,t){return`(around:${Math.max(1,Math.round(t))},${Number(i).toFixed(6)},${Number(e).toFixed(6)})`}function Wh(i,e,t){const n=Gh(i,e,t),r=_l.map(a=>`  node["${a}"]${n};`).join(`
`),s=_l.map(a=>`  way["${a}"]${n};`).join(`
`);return`[out:json][timeout:30];
(
${[`  way["building"]${n};`,`  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|living_street|service|pedestrian|footway|path|steps|cycleway|unclassified|road|track|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${n};`,`  way["waterway"~"^(river|stream|canal|drain)$"]${n};`,`  way["waterway"~"^(riverbank|dock)$"]${n};`,`  way["natural"="water"]${n};`,`  way["leisure"~"^(park|garden|pitch|swimming_pool)$"]${n};`,`  way["landuse"~"^(grass|forest|meadow|recreation_ground)$"]${n};`,`  node["natural"="tree"]${n};`,r,s].join(`
`)}
);
out geom;`}function cr(i){if(i&&i.name==="AbortError")return i;const e=new Error("요청이 취소되었어요.");return e.name="AbortError",e}async function Xh(i,e,t,n,r){const s=new AbortController;let o=!1;const a=()=>s.abort();if(n){if(n.aborted)throw cr(n.reason);n.addEventListener("abort",a,{once:!0})}const c=setTimeout(()=>{o=!0,s.abort()},r);try{const l=await i(e,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json","User-Agent":Rh},body:`data=${encodeURIComponent(t)}`,signal:s.signal});if(!l||!l.ok){const f=l?l.status:"network";let h="";try{l&&typeof l.text=="function"&&(h=(await l.text()).replace(/\s+/g," ").trim().slice(0,160))}catch{}const p=new Error(`HTTP ${f}${l?.statusText?` ${l.statusText}`:""}${h?` · ${h}`:""}`);throw p.status=f,p}return await l.text()}catch(l){throw n?.aborted?cr(n.reason):o?new Error(`요청 시간이 초과됐어요 (${Math.round(r/1e3)}초)`):l}finally{clearTimeout(c),n&&n.removeEventListener("abort",a)}}function $h(i){try{return new URL(i).host}catch{return String(i)}}async function Yh({lat:i,lon:e,radius:t,signal:n,fetchImpl:r,endpoints:s=Sh,timeoutMs:o=3e4}){const a=r||globalThis.fetch;if(typeof a!="function")throw new Error("fetch를 사용할 수 없어요.");if(!Number.isFinite(Number(i))||!Number.isFinite(Number(e)))throw new Error("좌표가 올바르지 않아요.");if(n?.aborted)throw cr(n.reason);const c=Wh(i,e,t),l=[];for(const u of s){if(n?.aborted)throw cr(n.reason);try{const f=await Xh(a,u,c,n,o);let h;try{h=JSON.parse(f)}catch{throw new Error("응답이 JSON 형식이 아니에요.")}if(!h||!Array.isArray(h.elements))throw new Error("응답에 elements 배열이 없어요.");if(h.elements.length===0&&h.remark&&/error|timeout/i.test(h.remark))throw new Error(`Overpass: ${h.remark}`);return h.elements}catch(f){if(n?.aborted)throw cr(n?.reason);l.push(`${$h(u)}: ${f?.message||f}`)}}throw new Error(`Overpass 데이터를 가져오지 못했어요. (${l.join(" / ")})`)}async function qh(i,{fetchImpl:e,baseUrl:t,signal:n}){const r=e||globalThis.fetch;if(typeof r!="function")throw new Error("fetch를 사용할 수 없어요.");if(n?.aborted)throw cr(n.reason);const s=t||typeof document<"u"&&document.baseURI||typeof location<"u"&&location.href||"http://localhost/",o=new URL(`data/${encodeURIComponent(i)}.json`,s).href,a=await r(o,{method:"GET",headers:{Accept:"application/json"},signal:n});if(!a||!a.ok)throw new Error(`번들 데이터 HTTP ${a?a.status:"network"}`);const c=await a.json();if(!c||typeof c!="object"||!Array.isArray(c.buildings))throw new Error("번들 데이터 형식이 올바르지 않아요.");return{...c,live:!1}}async function jh({lat:i,lon:e,radius:t=300,signal:n,file:r,fetchImpl:s,baseUrl:o}={}){if(r){if(n?.aborted)throw cr(n.reason);try{return await qh(r,{fetchImpl:s,baseUrl:o,signal:n})}catch(l){if(n?.aborted||l?.name==="AbortError")throw cr(n?.reason)}}const a=await Yh({lat:i,lon:e,radius:t,signal:n,fetchImpl:s}),c=Vh(a,{lat:i,lon:e},t);return c.live=!0,c}const fc="180",Kh=0,Oc=1,Zh=2,bf=1,Ef=2,Oi=3,Si=0,Xn=1,Pn=2,_n=0,Xi=1,xl=2,Bc=3,kc=4,Jh=5,Hi=100,Qh=101,ed=102,td=103,nd=104,id=200,rd=201,sd=202,od=203,Gs=204,Ws=205,ad=206,ld=207,cd=208,ud=209,fd=210,hd=211,dd=212,pd=213,md=214,Ml=0,yl=1,Sl=2,ts=3,bl=4,El=5,Tl=6,wl=7,Tf=0,gd=1,vd=2,ur=0,wf=1,Af=2,Rf=3,ha=4,Cf=5,Pf=6,Df=7,Lf=300,ns=301,is=302,sa=303,Al=304,da=306,Xs=1e3,di=1001,Rl=1002,tn=1003,_d=1004,mo=1005,Dn=1006,wa=1007,Wi=1008,Wn=1009,If=1010,Uf=1011,rs=1012,hc=1013,fr=1014,ei=1015,pn=1016,dc=1017,pc=1018,$s=1020,Nf=35902,Ff=35899,Of=1021,Bf=1022,pi=1023,Ys=1026,qs=1027,mc=1028,gc=1029,kf=1030,vc=1031,_c=1033,qo=33776,jo=33777,Ko=33778,Zo=33779,Cl=35840,Pl=35841,Dl=35842,Ll=35843,Il=36196,Ul=37492,Nl=37496,Fl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,$l=37818,Yl=37819,ql=37820,jl=37821,Kl=36492,Zl=36494,Jl=36495,Ql=36283,ec=36284,tc=36285,nc=36286,xd=3200,Md=3201,xc=0,yd=1,lr="",Kn="srgb",hr="srgb-linear",oa="linear",Kt="srgb",Lr=7680,zc=519,Sd=512,bd=513,Ed=514,zf=515,Td=516,wd=517,Ad=518,Rd=519,Hc=35044,Vc="300 es",yi=2e3,aa=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const Os=Math.PI/180,js=180/Math.PI;function Ar(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function Mc(i,e){return(i%e+e)%e}function Cd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function Dd(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function Ld(i,e=1){return e-Math.abs(Mc(i,e*2)-e)}function Id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Nd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fd(i,e){return i+Math.random()*(e-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Gc=i);let e=Gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kd(i){return i*Os}function zd(i){return i*js}function Hd(i){return(i&i-1)===0&&i!==0}function Vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const la={DEG2RAD:Os,RAD2DEG:js,generateUUID:Ar,clamp:Lt,euclideanModulo:Mc,mapLinear:Cd,inverseLerp:Pd,lerp:Bs,damp:Dd,pingpong:Ld,smoothstep:Id,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:kd,radToDeg:zd,isPowerOfTwo:Hd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:Vn,denormalize:Kr};class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fs{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*v,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,d*M);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const _=a*M;if(c=c*m+h*_,l=l*m+p*_,u=u*m+g*_,f=f*m+v*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new G,Wc=new fs;class Rt{constructor(e,t,n,r,s,o,a,c,l){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],v=r[0],m=r[3],d=r[6],M=r[1],x=r[4],_=r[7],A=r[2],b=r[5],w=r[8];return s[0]=o*v+a*M+c*A,s[3]=o*m+a*x+c*b,s[6]=o*d+a*_+c*w,s[1]=l*v+u*M+f*A,s[4]=l*m+u*x+f*b,s[7]=l*d+u*_+f*w,s[2]=h*v+p*M+g*A,s[5]=h*m+p*x+g*b,s[8]=h*d+p*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,p=l*s-o*c,g=t*f+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ra=new Rt;function Hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){const i=ca("canvas");return i.style.display="block",i}const Xc={};function Ks(i){i in Xc||(Xc[i]=!0,console.warn(i))}function $d(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const $c=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const i={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Kt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===lr?oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hr]:{primaries:e,whitePoint:n,transfer:oa,toXYZ:$c,fromXYZ:Yc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:$c,fromXYZ:Yc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}const Ht=Yd();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ir;class qd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=ca("canvas")),Ir.width=e.width,Ir.height=e.height;const r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ca("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ca(r[o].image)):s.push(Ca(r[o]))}else s=Ca(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kd=0;const Pa=new G;class Hn extends us{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,n=di,r=di,s=Dn,o=Wi,a=pi,c=Wn,l=Hn.DEFAULT_ANISOTROPY,u=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ar(),this.name="",this.source=new yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Lf;Hn.DEFAULT_ANISOTROPY=1;class mn{constructor(e=0,t=0,n=0,r=1){mn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(p+1)/2,A=(d+1)/2,b=(u+h)/4,w=(f+v)/4,C=(g+m)/4;return x>_&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=b/n,s=w/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=C/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=C/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mn(0,0,e,t),this.scissorTest=!1,this.viewport=new mn(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Hn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new yc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Zd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vf extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(s,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_s),vo.subVectors(this.max,_s),Ur.subVectors(e.a,_s),Nr.subVectors(e.b,_s),Fr.subVectors(e.c,_s),Ki.subVectors(Nr,Ur),Zi.subVectors(Fr,Nr),pr.subVectors(Ur,Fr);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-pr.z,pr.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,pr.z,0,-pr.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-pr.y,pr.x,0];return!Da(t,Ur,Nr,Fr,vo)||(t=[1,0,0,0,1,0,0,0,1],!Da(t,Ur,Nr,Fr,vo))?!1:(_o.crossVectors(Ki,Zi),t=[_o.x,_o.y,_o.z],Da(t,Ur,Nr,Fr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Pi=[new G,new G,new G,new G,new G,new G,new G,new G],li=new G,go=new Rr,Ur=new G,Nr=new G,Fr=new G,Ki=new G,Zi=new G,pr=new G,_s=new G,vo=new G,_o=new G,mr=new G;function Da(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mr.fromArray(i,s);const a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),u=n.dot(mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Qd=new Rr,xs=new G,La=new G;class no{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(La)),this.expandByPoint(xs.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Di=new G,Ia=new G,xo=new G,Ji=new G,Ua=new G,Mo=new G,Na=new G;class ep{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ia.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Ia);const s=e.distanceTo(t)*.5,o=-this.direction.dot(xo),a=Ji.dot(this.direction),c=-Ji.dot(xo),l=Ji.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ia).addScaledVector(xo,h),p}intersectSphere(e,t){Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),r=Di.dot(Di)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,r,s){Ua.subVectors(t,e),Mo.subVectors(n,e),Na.crossVectors(Ua,Mo);let o=this.direction.dot(Na),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);const c=a*this.direction.dot(Mo.crossVectors(Ji,Mo));if(c<0)return null;const l=a*this.direction.dot(Ua.cross(Ji));if(l<0||c+l>o)return null;const u=-a*Ji.dot(Na);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Or.setFromMatrixColumn(e,0).length(),s=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,v=l*f;t[0]=h+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,n){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Qi.crossVectors(n,Zn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Qi.crossVectors(n,Zn)),Qi.normalize(),yo.crossVectors(Zn,Qi),r[0]=Qi.x,r[4]=yo.x,r[8]=Zn.x,r[1]=Qi.y,r[5]=yo.y,r[9]=Zn.y,r[2]=Qi.z,r[6]=yo.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],x=n[7],_=n[11],A=n[15],b=r[0],w=r[4],C=r[8],S=r[12],y=r[1],D=r[5],L=r[9],U=r[13],k=r[2],F=r[6],O=r[10],Z=r[14],j=r[3],ce=r[7],ve=r[11],Ae=r[15];return s[0]=o*b+a*y+c*k+l*j,s[4]=o*w+a*D+c*F+l*ce,s[8]=o*C+a*L+c*O+l*ve,s[12]=o*S+a*U+c*Z+l*Ae,s[1]=u*b+f*y+h*k+p*j,s[5]=u*w+f*D+h*F+p*ce,s[9]=u*C+f*L+h*O+p*ve,s[13]=u*S+f*U+h*Z+p*Ae,s[2]=g*b+v*y+m*k+d*j,s[6]=g*w+v*D+m*F+d*ce,s[10]=g*C+v*L+m*O+d*ve,s[14]=g*S+v*U+m*Z+d*Ae,s[3]=M*b+x*y+_*k+A*j,s[7]=M*w+x*D+_*F+A*ce,s[11]=M*C+x*L+_*O+A*ve,s[15]=M*S+x*U+_*Z+A*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*p-n*c*p)+v*(+t*c*p-t*l*h+s*o*h-r*o*p+r*l*u-s*c*u)+m*(+t*l*f-t*a*p-s*o*f+n*o*p+s*a*u-n*l*u)+d*(-r*a*u-t*c*f+t*a*h+r*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],M=f*m*l-v*h*l+v*c*p-a*m*p-f*c*d+a*h*d,x=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,_=u*v*l-g*f*l+g*a*p-o*v*p-u*a*d+o*f*d,A=g*f*c-u*v*c-g*a*h+o*v*h+u*a*m-o*f*m,b=t*M+n*x+r*_+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=M*w,e[1]=(v*h*s-f*m*s-v*r*p+n*m*p+f*r*d-n*h*d)*w,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*d+n*c*d)*w,e[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*p-n*c*p)*w,e[4]=x*w,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*d+t*h*d)*w,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*w,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*p+t*c*p)*w,e[8]=_*w,e[9]=(g*f*s-u*v*s-g*n*p+t*v*p+u*n*d-t*f*d)*w,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*d+t*a*d)*w,e[11]=(u*a*s-o*f*s-u*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=A*w,e[13]=(u*v*r-g*f*r+g*n*h-t*v*h-u*n*m+t*f*m)*w,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,p=s*u,g=s*f,v=o*u,m=o*f,d=a*f,M=c*l,x=c*u,_=c*f,A=n.x,b=n.y,w=n.z;return r[0]=(1-(v+d))*A,r[1]=(p+_)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(h+d))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(g+x)*w,r[9]=(m-M)*w,r[10]=(1-(h+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Or.set(r[0],r[1],r[2]).length();const o=Or.set(r[4],r[5],r[6]).length(),a=Or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);const l=1/s,u=1/o,f=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,t.setFromRotationMatrix(ci),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=yi,c=!1){const l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===yi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===aa)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=yi,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===yi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===aa)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Or=new G,ci=new Mt,tp=new G(0,0,0),np=new G(1,1,1),Qi=new G,yo=new G,Zn=new G,qc=new Mt,jc=new fs;class bi{constructor(e=0,t=0,n=0,r=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ip=0;const Kc=new G,Br=new fs,Li=new Mt,So=new G,Ms=new G,rp=new G,sp=new fs,Zc=new G(1,0,0),Jc=new G(0,1,0),Qc=new G(0,0,1),eu={type:"added"},op={type:"removed"},kr={type:"childadded",child:null},Fa={type:"childremoved",child:null};class In extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new G,t=new bi,n=new fs,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Rt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?So.copy(e):So.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Ms,So,this.up):Li.lookAt(So,Ms,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),Br.setFromRotationMatrix(Li),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eu),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),Fa.child=e,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eu),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}In.DEFAULT_UP=new G(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new G,Ii=new G,Oa=new G,Ui=new G,zr=new G,Hr=new G,tu=new G,Ba=new G,ka=new G,za=new G,Ha=new mn,Va=new mn,Ga=new mn;class hi{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Ii.subVectors(n,t),Oa.subVectors(e,t);const o=ui.dot(ui),a=ui.dot(Ii),c=ui.dot(Oa),l=Ii.dot(Ii),u=Ii.dot(Oa),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ha.setScalar(0),Va.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ha,s.x),o.addScaledVector(Va,s.y),o.addScaledVector(Ga,s.z),o}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Ii.subVectors(e,t),ui.cross(Ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ui.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;zr.subVectors(r,n),Hr.subVectors(s,n),Ba.subVectors(e,n);const c=zr.dot(Ba),l=Hr.dot(Ba);if(c<=0&&l<=0)return t.copy(n);ka.subVectors(e,r);const u=zr.dot(ka),f=Hr.dot(ka);if(u>=0&&f<=u)return t.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(zr,o);za.subVectors(e,s);const p=zr.dot(za),g=Hr.dot(za);if(g>=0&&p<=g)return t.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Hr,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return tu.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(tu,a);const d=1/(m+v+h);return o=v*d,a=h*d,t.copy(n).addScaledVector(zr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Wa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ht.workingColorSpace){if(e=Mc(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wa(o,s,e+1/3),this.g=Wa(o,s,e),this.b=Wa(o,s,e-1/3)}return Ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const n=Wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Ht.workingToColorSpace(kn.copy(this),e),Math.round(Lt(kn.r*255,0,255))*65536+Math.round(Lt(kn.g*255,0,255))*256+Math.round(Lt(kn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(kn.copy(this),t);const n=kn.r,r=kn.g,s=kn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Kn){Ht.workingToColorSpace(kn.copy(this),e);const t=kn.r,n=kn.g,r=kn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(bo);const n=Bs(er.h,bo.h,t),r=Bs(er.s,bo.s,t),s=Bs(er.l,bo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new et;et.NAMES=Wf;let ap=0;class hs extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Xi,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Ws,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Zs extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vi=lp();function lp(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function cp(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Lt(i,-65504,65504),Vi.floatView[0]=i;const e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function up(i){const e=i>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(i&1023)]+Vi.exponentTable[e],Vi.floatView[0]}class Eo{static toHalfFloat(e){return cp(e)}static fromHalfFloat(e){return up(e)}}const yn=new G,To=new Pe;let fp=0;class Nn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),r=Vn(r,this.array),s=Vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}}class Xf extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $f extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let hp=0;const ti=new Mt,Xa=new In,Vr=new G,Jn=new Rr,ys=new Rr,Cn=new G;class fn extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hf(e)?$f:Xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Rt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Cn.addVectors(Jn.min,ys.min),Jn.expandByPoint(Cn),Cn.addVectors(Jn.max,ys.max),Jn.expandByPoint(Cn)):(Jn.expandByPoint(ys.min),Jn.expandByPoint(ys.max))}Jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Cn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Cn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(e,l),Cn.add(Vr)),r=Math.max(r,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new G,c[C]=new G;const l=new G,u=new G,f=new G,h=new Pe,p=new Pe,g=new Pe,v=new G,m=new G;function d(C,S,y){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),a[C].add(v),a[S].add(v),a[y].add(v),c[C].add(m),c[S].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,S=M.length;C<S;++C){const y=M[C],D=y.start,L=y.count;for(let U=D,k=D+L;U<k;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new G,_=new G,A=new G,b=new G;function w(C){A.fromBufferAttribute(r,C),b.copy(A);const S=a[C];x.copy(S),x.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);const D=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,S=M.length;C<S;++C){const y=M[C],D=y.start,L=y.count;for(let U=D,k=D+L;U<k;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new G,s=new G,o=new G,a=new G,c=new G,l=new G,u=new G,f=new G;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new Nn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nu=new Mt,gr=new ep,wo=new no,iu=new G,Ao=new G,Ro=new G,Co=new G,$a=new G,Po=new G,ru=new G,Do=new G;class cn extends In{constructor(e=new fn,t=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Po.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&($a.fromBufferAttribute(f,e),o?Po.addScaledVector($a,u):Po.addScaledVector($a.sub(t),u))}t.add(Po)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),gr.copy(e.ray).recast(e.near),!(wo.containsPoint(gr.origin)===!1&&(gr.intersectSphere(wo,iu)===null||gr.origin.distanceToSquared(iu)>(e.far-e.near)**2))&&(nu.copy(s).invert(),gr.copy(e.ray).applyMatrix4(nu),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=x;_<A;_+=3){const b=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);r=Lo(this,d,e,n,l,u,f,b,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=Lo(this,o,e,n,l,u,f,M,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=x;_<A;_+=3){const b=_,w=_+1,C=_+2;r=Lo(this,d,e,n,l,u,f,b,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=m,x=m+1,_=m+2;r=Lo(this,o,e,n,l,u,f,M,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function dp(i,e,t,n,r,s,o,a){let c;if(e.side===Xn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Si,a),c===null)return null;Do.copy(a),Do.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Do);return l<t.near||l>t.far?null:{distance:l,point:Do.clone(),object:i}}function Lo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ao),i.getVertexPosition(c,Ro),i.getVertexPosition(l,Co);const u=dp(i,e,t,n,Ao,Ro,Co,ru);if(u){const f=new G;hi.getBarycoord(ru,Ao,Ro,Co,f),r&&(u.uv=hi.getInterpolatedAttribute(r,a,c,l,f,new Pe)),s&&(u.uv1=hi.getInterpolatedAttribute(s,a,c,l,f,new Pe)),o&&(u.normal=hi.getInterpolatedAttribute(o,a,c,l,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new G,materialIndex:0};hi.getNormal(Ao,Ro,Co,h.normal),u.face=h,u.barycoord=f}return u}class Cr extends fn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function g(v,m,d,M,x,_,A,b,w,C,S){const y=_/w,D=A/C,L=_/2,U=A/2,k=b/2,F=w+1,O=C+1;let Z=0,j=0;const ce=new G;for(let ve=0;ve<O;ve++){const Ae=ve*D-U;for(let ze=0;ze<F;ze++){const tt=ze*y-L;ce[v]=tt*M,ce[m]=Ae*x,ce[d]=k,l.push(ce.x,ce.y,ce.z),ce[v]=0,ce[m]=0,ce[d]=b>0?1:-1,u.push(ce.x,ce.y,ce.z),f.push(ze/w),f.push(1-ve/C),Z+=1}}for(let ve=0;ve<C;ve++)for(let Ae=0;Ae<w;Ae++){const ze=h+Ae+F*ve,tt=h+Ae+F*(ve+1),yt=h+(Ae+1)+F*(ve+1),mt=h+(Ae+1)+F*ve;c.push(ze,tt,mt),c.push(tt,yt,mt),j+=6}a.addGroup(p,j,S),p+=j,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ss(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gn(i){const e={};for(let t=0;t<i.length;t++){const n=ss(i[t]);for(const r in n)e[r]=n[r]}return e}function pp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}const xi={clone:ss,merge:Gn};var mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gn extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class qf extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const tr=new G,su=new Pe,ou=new Pe;class ri extends qf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,su,ou),t.subVectors(ou,su)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gr=-90,Wr=1;class vp extends In{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ri(Gr,Wr,e,t);r.layers=this.layers,this.add(r);const s=new ri(Gr,Wr,e,t);s.layers=this.layers,this.add(s);const o=new ri(Gr,Wr,e,t);o.layers=this.layers,this.add(o);const a=new ri(Gr,Wr,e,t);a.layers=this.layers,this.add(a);const c=new ri(Gr,Wr,e,t);c.layers=this.layers,this.add(c);const l=new ri(Gr,Wr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jf extends Hn{constructor(e=[],t=ns,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _p extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new jf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cr(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:_n});s.uniforms.tEquirect.value=t;const o=new cn(r,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Dn),new vp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Is extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xp={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Is;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Mp extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kf extends Hn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=tn,u=tn,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class au extends Nn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xr=new Mt,lu=new Mt,Io=[],cu=new Rr,yp=new Mt,Ss=new cn,bs=new no;class uu extends cn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new au(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),cu.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),bs.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xr),lu.multiplyMatrices(n,Xr),Ss.matrixWorld=lu,Ss.raycast(e,Io);for(let o=0,a=Io.length;o<a;o++){const c=Io[o];c.instanceId=s,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new au(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kf(new Float32Array(r*this.count),r,this.count,mc,ei));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new G,Sp=new G,bp=new Rt;class yr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=qa.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(qa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vr=new no,Ep=new Pe(.5,.5),Uo=new G;class Sc{constructor(e=new yr,t=new yr,n=new yr,r=new yr,s=new yr,o=new yr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],v=s[9],m=s[10],d=s[11],M=s[12],x=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,p-u,d-g,A-M).normalize(),r[1].setComponents(l+o,p+u,d+g,A+M).normalize(),r[2].setComponents(l+a,p+f,d+v,A+x).normalize(),r[3].setComponents(l-a,p-f,d-v,A-x).normalize(),n)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,p-h,d-m,A-_).normalize();else if(r[4].setComponents(l-c,p-h,d-m,A-_).normalize(),t===yi)r[5].setComponents(l+c,p+h,d+m,A+_).normalize();else if(t===aa)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);const t=Ep.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tp extends Hn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pa extends Hn{constructor(e,t,n=fr,r,s,o,a=tn,c=tn,l,u=Ys,f=1){if(u!==Ys&&u!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zf extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ma extends fn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let g=0;const v=[],m=n/2;let d=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2));function M(){const _=new G,A=new G;let b=0;const w=(t-e)/n;for(let C=0;C<=s;C++){const S=[],y=C/s,D=y*(t-e)+e;for(let L=0;L<=r;L++){const U=L/r,k=U*c+a,F=Math.sin(k),O=Math.cos(k);A.x=D*F,A.y=-y*n+m,A.z=D*O,f.push(A.x,A.y,A.z),_.set(F,w,O).normalize(),h.push(_.x,_.y,_.z),p.push(U,1-y),S.push(g++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const y=v[S][C],D=v[S+1][C],L=v[S+1][C+1],U=v[S][C+1];(e>0||S!==0)&&(u.push(y,D,U),b+=3),(t>0||S!==s-1)&&(u.push(D,L,U),b+=3)}l.addGroup(d,b,0),d+=b}function x(_){const A=g,b=new Pe,w=new G;let C=0;const S=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,m*y,0),h.push(0,y,0),p.push(.5,.5),g++;const D=g;for(let L=0;L<=r;L++){const k=L/r*c+a,F=Math.cos(k),O=Math.sin(k);w.x=S*O,w.y=m*y,w.z=S*F,f.push(w.x,w.y,w.z),h.push(0,y,0),b.x=F*.5+.5,b.y=O*.5*y+.5,p.push(b.x,b.y),g++}for(let L=0;L<r;L++){const U=A+L,k=D+L;_===!0?u.push(k,k+1,U):u.push(k+1,k,U),C+=3}l.addGroup(d,C,_===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends fn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new G,_=new G,A=new G;for(let b=0;b<t.length;b+=3)p(t[b+0],x),p(t[b+1],_),p(t[b+2],A),c(x,_,A,M)}function c(M,x,_,A){const b=A+1,w=[];for(let C=0;C<=b;C++){w[C]=[];const S=M.clone().lerp(_,C/b),y=x.clone().lerp(_,C/b),D=b-C;for(let L=0;L<=D;L++)L===0&&C===b?w[C][L]=S:w[C][L]=S.clone().lerp(y,L/D)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const y=Math.floor(S/2);S%2===0?(h(w[C][y+1]),h(w[C+1][y]),h(w[C][y])):(h(w[C][y+1]),h(w[C+1][y+1]),h(w[C+1][y]))}}function l(M){const x=new G;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(M),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){const M=new G;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const _=m(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const x=o[M+0],_=o[M+2],A=o[M+4],b=Math.max(x,_,A),w=Math.min(x,_,A);b>.9&&w<.1&&(x<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,x){const _=M*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const M=new G,x=new G,_=new G,A=new G,b=new Pe,w=new Pe,C=new Pe;for(let S=0,y=0;S<s.length;S+=9,y+=6){M.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),b.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),A.copy(M).add(x).add(_).divideScalar(3);const D=m(A);v(b,y+0,M,D),v(w,y+2,x,D),v(C,y+4,_,D)}}function v(M,x,_,A){A<0&&M.x===1&&(o[x]=M.x-1),_.x===0&&_.z===0&&(o[x]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.vertices,e.indices,e.radius,e.details)}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Pe:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,r=[],s=[],o=[],a=new G,c=new Mt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new G)}s[0]=new G,o[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Lt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Lt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ec extends Ei{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Pe){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wp extends Ec{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Tc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const No=new G,ja=new Tc,Ka=new Tc,Za=new Tc;class Ap extends Ei{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(No.subVectors(r[0],r[1]).add(r[0]),l=No);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(No.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=No),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,m),Ka.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,m),Za.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Ka.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Za.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ja.calc(c),Ka.calc(c),Za.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fu(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Rp(i,e){const t=1-i;return t*t*e}function Cp(i,e){return 2*(1-i)*i*e}function Pp(i,e){return i*i*e}function ks(i,e,t,n){return Rp(i,e)+Cp(i,t)+Pp(i,n)}function Dp(i,e){const t=1-i;return t*t*t*e}function Lp(i,e){const t=1-i;return 3*t*t*i*e}function Ip(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function zs(i,e,t,n,r){return Dp(i,e)+Lp(i,t)+Ip(i,n)+Up(i,r)}class Jf extends Ei{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,r.x,s.x,o.x,a.x),zs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Np extends Ei{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,r.x,s.x,o.x,a.x),zs(e,r.y,s.y,o.y,a.y),zs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qf extends Ei{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fp extends Ei{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eh extends Ei{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Op extends Ei{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y),ks(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(fu(a,c.x,l.x,u.x,f.x),fu(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}}var hu=Object.freeze({__proto__:null,ArcCurve:wp,CatmullRomCurve3:Ap,CubicBezierCurve:Jf,CubicBezierCurve3:Np,EllipseCurve:Ec,LineCurve:Qf,LineCurve3:Fp,QuadraticBezierCurve:eh,QuadraticBezierCurve3:Op,SplineCurve:th});class Bp extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new hu[r.type]().fromJSON(r))}return this}}class du extends Bp{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qf(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new eh(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Jf(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new th(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new Ec(e,t,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jo extends du{constructor(e){super(e),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new du().fromJSON(r))}return this}}function kp(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=nh(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Wp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const p=i[h],g=i[h+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Js(s,o,t,a,c,l,0),o}function nh(i,e,t,n,r){let s;if(r===tm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=pu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=pu(o/n|0,i[o],i[o+1],s);return s&&os(s,s.next)&&(eo(s),s=s.next),s}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(os(t,t.next)||un(t.prev,t,t.next)===0)){if(eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Js(i,e,t,n,r,s,o){if(!i)return;!o&&s&&jp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Hp(i,n,r,s):zp(i)){e.push(c.i,i.i,l.i),eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Vp(wr(i),e),Js(i,e,t,n,r,s,2)):o===2&&Gp(i,e,t,n,r,s):Js(wr(i),e,t,n,r,s,1);break}}}function zp(i){const e=i.prev,t=i,n=i.next;if(un(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),p=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Us(r,a,s,c,o,l,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hp(i,e,t,n){const r=i.prev,s=i,o=i.next;if(un(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,c,l),g=Math.min(u,f,h),v=Math.max(a,c,l),m=Math.max(u,f,h),d=ic(p,g,e,t,n),M=ic(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=d&&_&&_.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Us(a,u,c,f,l,h,x.x,x.y)&&un(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Us(a,u,c,f,l,h,_.x,_.y)&&un(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Us(a,u,c,f,l,h,x.x,x.y)&&un(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Us(a,u,c,f,l,h,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Vp(i,e){let t=i;do{const n=t.prev,r=t.next.next;!os(n,r)&&rh(n,t,t.next,r)&&Qs(n,r)&&Qs(r,n)&&(e.push(n.i,t.i,r.i),eo(t),eo(t.next),t=i=r),t=t.next}while(t!==i);return wr(t)}function Gp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jp(o,a)){let c=sh(o,a);o=wr(o,o.next),c=wr(c,c.next),Js(o,e,t,n,r,s,0),Js(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Wp(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=nh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Zp(l))}r.sort(Xp);for(let s=0;s<r.length;s++)t=$p(r[s],t);return t}function Xp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function $p(i,e){const t=Yp(i,e);if(!t)return e;const n=sh(t,i);return wr(n,n.next),wr(t,t.next)}function Yp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(os(i,t))return t;do{if(os(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ih(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Qs(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&qp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function qp(i,e){return un(i.prev,i,e.prev)<0&&un(e.next,i,i.next)<0}function jp(i,e,t,n){let r=i;do r.z===0&&(r.z=ic(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Kp(r)}function Kp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ic(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ih(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Us(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&ih(i,e,t,n,r,s,o,a)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qp(i,e)&&(Qs(i,e)&&Qs(e,i)&&em(i,e)&&(un(i.prev,i,e.prev)||un(i,e.prev,e))||os(i,e)&&un(i.prev,i,i.next)>0&&un(e.prev,e,e.next)>0)}function un(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function os(i,e){return i.x===e.x&&i.y===e.y}function rh(i,e,t,n){const r=Oo(un(i,e,t)),s=Oo(un(i,e,n)),o=Oo(un(t,n,i)),a=Oo(un(t,n,e));return!!(r!==s&&o!==a||r===0&&Fo(i,t,e)||s===0&&Fo(i,n,e)||o===0&&Fo(t,i,n)||a===0&&Fo(t,e,n))}function Fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function Qp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qs(i,e){return un(i.prev,i,i.next)<0?un(i,e,i.next)>=0&&un(i,i.prev,e)>=0:un(i,e,i.prev)<0||un(i,i.next,e)<0}function em(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sh(i,e){const t=rc(i.i,i.x,i.y),n=rc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pu(i,e,t,n){const r=rc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class nm{static triangulate(e,t,n=2){return kp(e,t,n)}}class Hs{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Hs.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];mu(e),gu(n,e);let o=e.length;t.forEach(mu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,gu(n,t[c]);const a=nm.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function mu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ua extends bc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ua(e.radius,e.detail)}}class io extends fn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const M=d*h-o;for(let x=0;x<l;x++){const _=x*f-s;g.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const x=M+l*d,_=M+l*(d+1),A=M+1+l*(d+1),b=M+1+l*d;p.push(x,_,b),p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vs extends fn{constructor(e=new Jo([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(s,3)),this.setAttribute("uv",new ht(o,2));function l(u){const f=r.length/3,h=u.extractPoints(t);let p=h.shape;const g=h.holes;Hs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const M=g[m];Hs.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Hs.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){const M=p[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,d=v.length;m<d;m++){const M=v[m],x=M[0]+f,_=M[1]+f,A=M[2]+f;n.push(x,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return im(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new Vs(n,e.curveSegments)}}function im(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class wc extends fn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new G,h=new G,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const M=[],x=d/n;let _=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const b=A/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(b+_,1-x),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){const x=u[d][M+1],_=u[d][M],A=u[d+1][M],b=u[d+1][M+1];(d!==0||o>0)&&p.push(x,_,b),(d!==n-1||c<Math.PI)&&p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rm extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class or extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sm extends or{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class om extends hs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class am extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lm extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class oh{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const cm=new oh;class Ac{constructor(e){this.manager=e!==void 0?e:cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ni={};class um extends Error{constructor(e,t){super(e),this.response=t}}class fm extends Ac{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=vu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:r});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Ni[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let v=0;const m=new ReadableStream({start(d){M();function M(){f.read().then(({done:x,value:_})=>{if(x)d.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let b=0,w=u.length;b<w;b++){const C=u[b];C.onProgress&&C.onProgress(A)}d.enqueue(_),M()}},x=>{d.error(x)})}}});return new Response(m)}else throw new um(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{vu.add(`file:${e}`,l);const u=Ni[e];delete Ni[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ni[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hm extends Ac{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Kf,a=new fm(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:di,o.wrapT=l.wrapT!==void 0?l.wrapT:di,o.magFilter=l.magFilter!==void 0?l.magFilter:Dn,o.minFilter=l.minFilter!==void 0?l.minFilter:Dn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Wi),l.mipmapCount===1&&(o.minFilter=Dn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}}class ah extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dm extends ah{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ja=new Mt,_u=new G,xu=new G;class pm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Rc extends qf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mm extends pm{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mu extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new mm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class gm extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class vm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function yu(i,e,t,n){const r=_m(n);switch(t){case Of:return i*e;case mc:return i*e/r.components*r.byteLength;case gc:return i*e/r.components*r.byteLength;case kf:return i*e*2/r.components*r.byteLength;case vc:return i*e*2/r.components*r.byteLength;case Bf:return i*e*3/r.components*r.byteLength;case pi:return i*e*4/r.components*r.byteLength;case _c:return i*e*4/r.components*r.byteLength;case qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Dl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(i){switch(i){case Wn:case If:return{byteLength:1,components:1};case rs:case Uf:case pn:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case fr:case hc:case ei:return{byteLength:4,components:1};case Nf:case Ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);function lh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function xm(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,_0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,kg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Mm,alphahash_pars_fragment:ym,alphamap_fragment:Sm,alphamap_pars_fragment:bm,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:wm,aomap_pars_fragment:Am,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Pm,beginnormal_vertex:Dm,bsdfs:Lm,iridescence_fragment:Im,bumpmap_pars_fragment:Um,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Bm,color_fragment:km,color_pars_fragment:zm,color_pars_vertex:Hm,color_vertex:Vm,common:Gm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:$m,displacementmap_vertex:Ym,emissivemap_fragment:qm,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Zm,envmap_fragment:Jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:h0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:r0,fog_fragment:s0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:v0,lights_physical_pars_fragment:_0,lights_fragment_begin:x0,lights_fragment_maps:M0,lights_fragment_end:y0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:T0,map_fragment:w0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:D0,morphinstance_vertex:L0,morphcolor_vertex:I0,morphnormal_vertex:U0,morphtarget_pars_vertex:N0,morphtarget_vertex:F0,normal_fragment_begin:O0,normal_fragment_maps:B0,normal_pars_fragment:k0,normal_pars_vertex:z0,normal_vertex:H0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:$0,opaque_fragment:Y0,packing:q0,premultiplied_alpha_fragment:j0,project_vertex:K0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:rg,skinbase_vertex:sg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:lg,specularmap_fragment:cg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:hg,transmission_fragment:dg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:vg,worldpos_vertex:_g,background_vert:xg,background_frag:Mg,backgroundCube_vert:yg,backgroundCube_frag:Sg,cube_vert:bg,cube_frag:Eg,depth_vert:Tg,depth_frag:wg,distanceRGBA_vert:Ag,distanceRGBA_frag:Rg,equirect_vert:Cg,equirect_frag:Pg,linedashed_vert:Dg,linedashed_frag:Lg,meshbasic_vert:Ig,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:Og,meshmatcap_frag:Bg,meshnormal_vert:kg,meshnormal_frag:zg,meshphong_vert:Hg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:$g,points_vert:Yg,points_frag:qg,shadow_vert:jg,shadow_frag:Kg,sprite_vert:Zg,sprite_frag:Jg},Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},vi={basic:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Gn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Gn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Gn([Oe.points,Oe.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Gn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Gn([Oe.common,Oe.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Gn([Oe.sprite,Oe.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Gn([Oe.common,Oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Gn([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};vi.physical={uniforms:Gn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const Bo={r:0,b:0,g:0},_r=new bi,Qg=new Mt;function ev(i,e,t,n,r,s,o){const a=new et(0);let c=s===!0?0:1,l,u,f=null,h=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const A=g(x);A===null?d(a,c):A&&A.isColor&&(d(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===da)?(u===void 0&&(u=new cn(new Cr(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ss(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),_r.copy(_.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(_r)),u.material.toneMapped=Ht.getTransfer(A.colorSpace)!==Kt,(f!==A||h!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new cn(new io(2,2),new gn({name:"BackgroundMaterial",uniforms:ss(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(A.colorSpace)!==Kt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(Bo,Yf(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:v,addToRenderList:m,dispose:M}}function tv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(y,D,L,U,k){let F=!1;const O=f(U,L,D);s!==O&&(s=O,l(s.object)),F=p(y,U,L,k),F&&g(y,U,L,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(y,D,L,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function f(y,D,L){const U=L.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let F=k[D.id];F===void 0&&(F={},k[D.id]=F);let O=F[U];return O===void 0&&(O=h(c()),F[U]=O),O}function h(y){const D=[],L=[],U=[];for(let k=0;k<t;k++)D[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function p(y,D,L,U){const k=s.attributes,F=D.attributes;let O=0;const Z=L.getAttributes();for(const j in Z)if(Z[j].location>=0){const ve=k[j];let Ae=F[j];if(Ae===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor)),ve===void 0||ve.attribute!==Ae||Ae&&ve.data!==Ae.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function g(y,D,L,U){const k={},F=D.attributes;let O=0;const Z=L.getAttributes();for(const j in Z)if(Z[j].location>=0){let ve=F[j];ve===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ve=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ve=y.instanceColor));const Ae={};Ae.attribute=ve,ve&&ve.data&&(Ae.data=ve.data),k[j]=Ae,O++}s.attributes=k,s.attributesNum=O,s.index=U}function v(){const y=s.newAttributes;for(let D=0,L=y.length;D<L;D++)y[D]=0}function m(y){d(y,0)}function d(y,D){const L=s.newAttributes,U=s.enabledAttributes,k=s.attributeDivisors;L[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),k[y]!==D&&(i.vertexAttribDivisor(y,D),k[y]=D)}function M(){const y=s.newAttributes,D=s.enabledAttributes;for(let L=0,U=D.length;L<U;L++)D[L]!==y[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function x(y,D,L,U,k,F,O){O===!0?i.vertexAttribIPointer(y,D,L,k,F):i.vertexAttribPointer(y,D,L,U,k,F)}function _(y,D,L,U){v();const k=U.attributes,F=L.getAttributes(),O=D.defaultAttributeValues;for(const Z in F){const j=F[Z];if(j.location>=0){let ce=k[Z];if(ce===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(ce=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(ce=y.instanceColor)),ce!==void 0){const ve=ce.normalized,Ae=ce.itemSize,ze=e.get(ce);if(ze===void 0)continue;const tt=ze.buffer,yt=ze.type,mt=ze.bytesPerElement,X=yt===i.INT||yt===i.UNSIGNED_INT||ce.gpuType===hc;if(ce.isInterleavedBufferAttribute){const ne=ce.data,me=ne.stride,We=ce.offset;if(ne.isInstancedInterleavedBuffer){for(let Ee=0;Ee<j.locationSize;Ee++)d(j.location+Ee,ne.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ee=0;Ee<j.locationSize;Ee++)m(j.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ee=0;Ee<j.locationSize;Ee++)x(j.location+Ee,Ae/j.locationSize,yt,ve,me*mt,(We+Ae/j.locationSize*Ee)*mt,X)}else{if(ce.isInstancedBufferAttribute){for(let ne=0;ne<j.locationSize;ne++)d(j.location+ne,ce.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ne=0;ne<j.locationSize;ne++)m(j.location+ne);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let ne=0;ne<j.locationSize;ne++)x(j.location+ne,Ae/j.locationSize,yt,ve,Ae*mt,Ae/j.locationSize*ne*mt,X)}}else if(O!==void 0){const ve=O[Z];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(j.location,ve);break;case 3:i.vertexAttrib3fv(j.location,ve);break;case 4:i.vertexAttrib4fv(j.location,ve);break;default:i.vertexAttrib1fv(j.location,ve)}}}}M()}function A(){C();for(const y in n){const D=n[y];for(const L in D){const U=D[L];for(const k in U)u(U[k].object),delete U[k];delete D[L]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const L in D){const U=D[L];for(const k in U)u(U[k].object),delete U[k];delete D[L]}delete n[y.id]}function w(y){for(const D in n){const L=n[D];if(L[y.id]===void 0)continue;const U=L[y.id];for(const k in U)u(U[k].object),delete U[k];delete L[y.id]}}function C(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function nv(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function iv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==pi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Wn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ei&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function rv(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new yr,a=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const M=s?0:n,x=M*4;let _=d.clippingState||null;c.value=_,_=u(g,h,x,p);for(let A=0;A!==x;++A)_[A]=t[A];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=p+v*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)o.copy(f[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function sv(i){let e=new WeakMap;function t(o,a){return a===sa?o.mapping=ns:a===Al&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===sa||a===Al)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _p(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Jr=4,Su=[.125,.215,.35,.446,.526,.582],br=20,Qa=new Rc,bu=new et;let el=null,tl=0,nl=0,il=!1;const Sr=(1+Math.sqrt(5))/2,$r=1/Sr,Eu=[new G(-Sr,$r,0),new G(Sr,$r,0),new G(-$r,0,Sr),new G($r,0,Sr),new G(0,Sr,-$r),new G(0,Sr,$r),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ov=new G;class sc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=ov}=s;el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=il,e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:pn,format:pi,colorSpace:hr,depthBuffer:!1},r=Tu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=av(s)),this._blurMaterial=lv(s,e,t)}return r}_compileMaterial(e){const t=new cn(this._lodPlanes[0],e);this._renderer.compile(t,Qa)}_sceneToCubeUV(e,t,n,r,s){const c=new ri(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(bu),f.toneMapping=ur,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new Zs({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),m=new cn(new Cr,v);let d=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,d=!0):(v.color.copy(bu),d=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const A=this._cubeSize;ko(r,_*A,x>2?A:0,A,A),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ns||e.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new cn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;ko(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Qa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Eu[(r-s-1)%Eu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new cn(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*br-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):br;m>br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);const d=[];let M=0;for(let w=0;w<br;++w){const C=w/v,S=Math.exp(-C*C/2);d.push(S),w===0?M+=S:w<m&&(M+=2*S)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const _=this._sizeLods[r],A=3*_*(r>x-Jr?r-x+Jr:0),b=4*(this._cubeSize-_);ko(t,A,b,3*_,2*_),c.setRenderTarget(t),c.render(f,Qa)}}function av(i){const e=[],t=[],n=[];let r=i;const s=i-Jr+1+Su.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Jr?c=Su[o-i+Jr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,C=b>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(S,v*g*b),x.set(h,m*g*b);const y=[b,b,b,b,b,b];_.set(y,d*g*b)}const A=new fn;A.setAttribute("position",new Nn(M,v)),A.setAttribute("uv",new Nn(x,m)),A.setAttribute("faceIndex",new Nn(_,d)),e.push(A),r>Jr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tu(i,e,t){const n=new Sn(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lv(i,e,t){const n=new Float32Array(br),r=new G(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function wu(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Au(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_n,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function cv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===sa||c===Al,u=c===ns||c===is;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new sc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new sc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function uv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function fv(i,e,t,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],i.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let x=0,_=M.length;x<_;x+=3){const A=M[x+0],b=M[x+1],w=M[x+2];h.push(A,b,b,w,w,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const A=x+0,b=x+1,w=x+2;h.push(A,b,b,w,w,A)}}else return;const m=new(Hf(h)?$f:Xf)(h,1);m.version=v;const d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function hv(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*v[M];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function dv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function pv(i,e,t){const n=new WeakMap,r=new mn;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*b*4*f),C=new Vf(w,A,b,f);C.type=ei,C.needsUpdate=!0;const S=_*4;for(let D=0;D<f;D++){const L=d[D],U=M[D],k=x[D],F=A*b*4*D;for(let O=0;O<L.count;O++){const Z=O*S;g===!0&&(r.fromBufferAttribute(L,O),w[F+Z+0]=r.x,w[F+Z+1]=r.y,w[F+Z+2]=r.z,w[F+Z+3]=0),v===!0&&(r.fromBufferAttribute(U,O),w[F+Z+4]=r.x,w[F+Z+5]=r.y,w[F+Z+6]=r.z,w[F+Z+7]=0),m===!0&&(r.fromBufferAttribute(k,O),w[F+Z+8]=r.x,w[F+Z+9]=r.y,w[F+Z+10]=r.z,w[F+Z+11]=k.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new Pe(A,b)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function mv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const ch=new Hn,Ru=new pa(1,1),uh=new Vf,fh=new Jd,hh=new jf,Cu=[],Pu=[],Du=new Float32Array(16),Lu=new Float32Array(9),Iu=new Float32Array(4);function ds(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Cu[r];if(s===void 0&&(s=new Float32Array(r),Cu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ga(i,e){let t=Pu[e];t===void 0&&(t=new Int32Array(e),Pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function Mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),wn(t,n)}}function yv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),wn(t,n)}}function Sv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),wn(t,n)}}function bv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function Av(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function Cv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function Pv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function Dv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ru.compareFunction=zf,s=Ru):s=ch,t.setTexture2D(e||s,r)}function Lv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||fh,r)}function Iv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||hh,r)}function Uv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||uh,r)}function Nv(i){switch(i){case 5126:return gv;case 35664:return vv;case 35665:return _v;case 35666:return xv;case 35674:return Mv;case 35675:return yv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return wv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Uv}}function Fv(i,e){i.uniform1fv(this.addr,e)}function Ov(i,e){const t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Bv(i,e){const t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function kv(i,e){const t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function zv(i,e){const t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hv(i,e){const t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vv(i,e){const t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gv(i,e){i.uniform1iv(this.addr,e)}function Wv(i,e){i.uniform2iv(this.addr,e)}function Xv(i,e){i.uniform3iv(this.addr,e)}function $v(i,e){i.uniform4iv(this.addr,e)}function Yv(i,e){i.uniform1uiv(this.addr,e)}function qv(i,e){i.uniform2uiv(this.addr,e)}function jv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){const n=this.cache,r=e.length,s=ga(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ch,s[o])}function Jv(i,e,t){const n=this.cache,r=e.length,s=ga(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fh,s[o])}function Qv(i,e,t){const n=this.cache,r=e.length,s=ga(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||hh,s[o])}function e_(i,e,t){const n=this.cache,r=e.length,s=ga(t,r);Tn(n,s)||(i.uniform1iv(this.addr,s),wn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||uh,s[o])}function t_(i){switch(i){case 5126:return Fv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return zv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Gv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return $v;case 5125:return Yv;case 36294:return qv;case 36295:return jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return e_}}class n_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nv(t.type)}}class i_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}}class r_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function Uu(i,e){i.seq.push(e),i.map[e.id]=e}function s_(i,e,t){const n=i.name,r=n.length;for(rl.lastIndex=0;;){const s=rl.exec(n),o=rl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Uu(t,l===void 0?new n_(a,i,e):new i_(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new r_(a),Uu(t,f)),t=f}}}class Qo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);s_(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Nu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const o_=37297;let a_=0;function l_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Fu=new Rt;function c_(i){Ht._getMatrix(Fu,Ht.workingColorSpace,i);const e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case oa:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+l_(i.getShaderSource(e),a)}else return s}function u_(i,e){const t=c_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f_(i,e){let t;switch(e){case wf:t="Linear";break;case Af:t="Reinhard";break;case Rf:t="Cineon";break;case ha:t="ACESFilmic";break;case Pf:t="AgX";break;case Df:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zo=new G;function h_(){Ht.getLuminanceCoefficients(zo);const i=zo.x.toFixed(4),e=zo.y.toFixed(4),t=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function p_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ns(i){return i!==""}function Bu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(g_,__)}const v_=new Map;function __(i,e){let t=Dt[e];if(t===void 0){const n=v_.get(e);if(n!==void 0)t=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oc(t)}const x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(x_,M_)}function M_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function y_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function S_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===is&&(e="ENVMAP_MODE_REFRACTION"),e}function E_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tf:e="ENVMAP_BLENDING_MULTIPLY";break;case gd:e="ENVMAP_BLENDING_MIX";break;case vd:e="ENVMAP_BLENDING_ADD";break}return e}function T_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function w_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=y_(t),l=S_(t),u=b_(t),f=E_(t),h=T_(t),p=d_(t),g=p_(s),v=r.createProgram();let m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ns).join(`
`),d.length>0&&(d+=`
`)):(m=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),d=[Hu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ur?"#define TONE_MAPPING":"",t.toneMapping!==ur?Dt.tonemapping_pars_fragment:"",t.toneMapping!==ur?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),h_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),o=oc(o),o=Bu(o,t),o=ku(o,t),a=oc(a),a=Bu(a,t),a=ku(a,t),o=zu(o),a=zu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+m+o,_=M+d+a,A=Nu(r,r.VERTEX_SHADER,x),b=Nu(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(D){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(A)||"",k=r.getShaderInfoLog(b)||"",F=L.trim(),O=U.trim(),Z=k.trim();let j=!0,ce=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,b);else{const ve=Ou(r,A,"vertex"),Ae=Ou(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+ve+`
`+Ae)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||Z==="")&&(ce=!1);ce&&(D.diagnostics={runnable:j,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:Z,prefix:d}})}r.deleteShader(A),r.deleteShader(b),C=new Qo(r,v),S=m_(r,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,o_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let A_=0;class R_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new C_(e),t.set(e,n)),n}}class C_{constructor(e){this.id=A_++,this.code=e,this.usedTimes=0}}function P_(i,e,t,n,r,s,o){const a=new Gf,c=new R_,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,L,U){const k=L.fog,F=U.geometry,O=S.isMeshStandardMaterial?L.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),j=Z&&Z.mapping===da?Z.image.height:null,ce=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ve=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ae=ve!==void 0?ve.length:0;let ze=0;F.morphAttributes.position!==void 0&&(ze=1),F.morphAttributes.normal!==void 0&&(ze=2),F.morphAttributes.color!==void 0&&(ze=3);let tt,yt,mt,X;if(ce){const St=vi[ce];tt=St.vertexShader,yt=St.fragmentShader}else tt=S.vertexShader,yt=S.fragmentShader,c.update(S),mt=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const ne=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),We=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,W=!!S.map,Se=!!S.matcap,P=!!Z,De=!!S.aoMap,Ie=!!S.lightMap,Ve=!!S.bumpMap,Te=!!S.normalMap,vt=!!S.displacementMap,He=!!S.emissiveMap,at=!!S.metalnessMap,sn=!!S.roughnessMap,Zt=S.anisotropy>0,I=S.clearcoat>0,E=S.dispersion>0,$=S.iridescence>0,ie=S.sheen>0,le=S.transmission>0,ee=Zt&&!!S.anisotropyMap,qe=I&&!!S.clearcoatMap,_e=I&&!!S.clearcoatNormalMap,Ze=I&&!!S.clearcoatRoughnessMap,Xe=$&&!!S.iridescenceMap,de=$&&!!S.iridescenceThicknessMap,Ue=ie&&!!S.sheenColorMap,nt=ie&&!!S.sheenRoughnessMap,je=!!S.specularMap,Re=!!S.specularColorMap,dt=!!S.specularIntensityMap,z=le&&!!S.transmissionMap,ue=le&&!!S.thicknessMap,Ce=!!S.gradientMap,Be=!!S.alphaMap,fe=S.alphaTest>0,oe=!!S.alphaHash,Ge=!!S.extensions;let ke=ur;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ke=i.toneMapping);const kt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:yt,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:We,instancingColor:We&&U.instanceColor!==null,instancingMorph:We&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:W,matcap:Se,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:j,aoMap:De,lightMap:Ie,bumpMap:Ve,normalMap:Te,displacementMap:h&&vt,emissiveMap:He,normalMapObjectSpace:Te&&S.normalMapType===yd,normalMapTangentSpace:Te&&S.normalMapType===xc,metalnessMap:at,roughnessMap:sn,anisotropy:Zt,anisotropyMap:ee,clearcoat:I,clearcoatMap:qe,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ze,dispersion:E,iridescence:$,iridescenceMap:Xe,iridescenceThicknessMap:de,sheen:ie,sheenColorMap:Ue,sheenRoughnessMap:nt,specularMap:je,specularColorMap:Re,specularIntensityMap:dt,transmission:le,transmissionMap:z,thicknessMap:ue,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===Xi&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:fe,alphaHash:oe,combine:S.combine,mapUv:W&&v(S.map.channel),aoMapUv:De&&v(S.aoMap.channel),lightMapUv:Ie&&v(S.lightMap.channel),bumpMapUv:Ve&&v(S.bumpMap.channel),normalMapUv:Te&&v(S.normalMap.channel),displacementMapUv:vt&&v(S.displacementMap.channel),emissiveMapUv:He&&v(S.emissiveMap.channel),metalnessMapUv:at&&v(S.metalnessMap.channel),roughnessMapUv:sn&&v(S.roughnessMap.channel),anisotropyMapUv:ee&&v(S.anisotropyMap.channel),clearcoatMapUv:qe&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:nt&&v(S.sheenRoughnessMap.channel),specularMapUv:je&&v(S.specularMap.channel),specularColorMapUv:Re&&v(S.specularColorMap.channel),specularIntensityMapUv:dt&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:ue&&v(S.thicknessMap.channel),alphaMapUv:Be&&v(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Te||Zt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(W||Be),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:ze,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:W&&S.map.isVideoTexture===!0&&Ht.getTransfer(S.map.colorSpace)===Kt,decodeVideoTextureEmissive:He&&S.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(S.emissiveMap.colorSpace)===Kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pn,flipSided:S.side===Xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function d(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(y,S),x(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let D;if(y){const L=vi[y];D=xi.clone(L.uniforms)}else D=S.uniforms;return D}function A(S,y){let D;for(let L=0,U=u.length;L<U;L++){const k=u[L];if(k.cacheKey===y){D=k,++D.usedTimes;break}}return D===void 0&&(D=new w_(i,y,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function w(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:C}}function D_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function L_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,h,p,g,v,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),e++,d}function a(f,h,p,g,v,m){const d=o(f,h,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(f,h,p,g,v,m){const d=o(f,h,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||L_),n.length>1&&n.sort(h||Vu),r.length>1&&r.sort(h||Vu)}function u(){for(let f=e,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function I_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Gu,i.set(n,[o])):r>=s.length?(o=new Gu,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function U_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new et};break;case"SpotLight":t={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function N_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let F_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B_(i){const e=new U_,t=N_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);const r=new G,s=new Mt,o=new Mt;function a(l){let u=0,f=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,M=0,x=0,_=0,A=0,b=0,w=0;l.sort(O_);for(let S=0,y=l.length;S<y;S++){const D=l[S],L=D.color,U=D.intensity,k=D.distance,F=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=L.r*U,f+=L.g*U,h+=L.b*U;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],U);w++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,j=t.get(D);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=O,p++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(L).multiplyScalar(U),O.distance=k,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[v]=O;const Z=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,Z.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[v]=Z.matrix,D.castShadow){const j=t.get(D);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=F,_++}v++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(L).multiplyScalar(U),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=O,m++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const Z=D.shadow,j=t.get(D);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=O,g++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(U),O.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[d]=O,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=w,n.version=F_++)}function c(l,u){let f=0,h=0,p=0,g=0,v=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const x=l[d];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Wu(i){const e=new B_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function k_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Wu(i),e.set(r,[a])):s>=o.length?(a=new Wu(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`;function V_(i,e,t){let n=new Sc;const r=new Pe,s=new Pe,o=new mn,a=new am({depthPacking:Md}),c=new lm,l={},u=t.maxTextureSize,f={[Si]:Xn,[Xn]:Si,[Pn]:Pn},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:z_,fragmentShader:H_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new cn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let d=this.type;this.render=function(b,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(_n),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const U=d!==Oi&&this.type===Oi,k=d===Oi&&this.type!==Oi;for(let F=0,O=b.length;F<O;F++){const Z=b[F],j=Z.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);const ce=j.getFrameExtents();if(r.multiply(ce),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,j.mapSize.y=s.y)),j.map===null||U===!0||k===!0){const Ae=this.type!==Oi?{minFilter:tn,magFilter:tn}:{};j.map!==null&&j.map.dispose(),j.map=new Sn(r.x,r.y,Ae),j.map.texture.name=Z.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const ve=j.getViewportCount();for(let Ae=0;Ae<ve;Ae++){const ze=j.getViewport(Ae);o.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),L.viewport(o),j.updateMatrices(Z,Ae),n=j.getFrustum(),_(w,C,j.camera,Z,this.type)}j.isPointLightShadow!==!0&&this.type===Oi&&M(j,C),j.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,D)};function M(b,w){const C=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Sn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,C,h,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,C,p,v,null)}function x(b,w,C,S){let y=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)y=D;else if(y=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const L=y.uuid,U=w.uuid;let k=l[L];k===void 0&&(k={},l[L]=k);let F=k[U];F===void 0&&(F=y.clone(),k[U]=F,w.addEventListener("dispose",A)),y=F}if(y.visible=w.visible,y.wireframe=w.wireframe,S===Oi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=i.properties.get(y);L.light=C}return y}function _(b,w,C,S,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=e.update(b),k=b.material;if(Array.isArray(k)){const F=U.groups;for(let O=0,Z=F.length;O<Z;O++){const j=F[O],ce=k[j.materialIndex];if(ce&&ce.visible){const ve=x(b,ce,S,y);b.onBeforeShadow(i,b,w,C,U,ve,j),i.renderBufferDirect(C,null,U,ve,b,j),b.onAfterShadow(i,b,w,C,U,ve,j)}}}else if(k.visible){const F=x(b,k,S,y);b.onBeforeShadow(i,b,w,C,U,F,null),i.renderBufferDirect(C,null,U,F,b,null),b.onAfterShadow(i,b,w,C,U,F,null)}}const L=b.children;for(let U=0,k=L.length;U<k;U++)_(L[U],w,C,S,y)}function A(b){b.target.removeEventListener("dispose",A);for(const C in l){const S=l[C],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const G_={[Ml]:yl,[Sl]:Tl,[bl]:wl,[ts]:El,[yl]:Ml,[Tl]:Sl,[wl]:bl,[El]:ts};function W_(i,e){function t(){let z=!1;const ue=new mn;let Ce=null;const Be=new mn(0,0,0,0);return{setMask:function(fe){Ce!==fe&&!z&&(i.colorMask(fe,fe,fe,fe),Ce=fe)},setLocked:function(fe){z=fe},setClear:function(fe,oe,Ge,ke,kt){kt===!0&&(fe*=ke,oe*=ke,Ge*=ke),ue.set(fe,oe,Ge,ke),Be.equals(ue)===!1&&(i.clearColor(fe,oe,Ge,ke),Be.copy(ue))},reset:function(){z=!1,Ce=null,Be.set(-1,0,0,0)}}}function n(){let z=!1,ue=!1,Ce=null,Be=null,fe=null;return{setReversed:function(oe){if(ue!==oe){const Ge=e.get("EXT_clip_control");oe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ue=oe;const ke=fe;fe=null,this.setClear(ke)}},getReversed:function(){return ue},setTest:function(oe){oe?ne(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(oe){Ce!==oe&&!z&&(i.depthMask(oe),Ce=oe)},setFunc:function(oe){if(ue&&(oe=G_[oe]),Be!==oe){switch(oe){case Ml:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=oe}},setLocked:function(oe){z=oe},setClear:function(oe){fe!==oe&&(ue&&(oe=1-oe),i.clearDepth(oe),fe=oe)},reset:function(){z=!1,Ce=null,Be=null,fe=null,ue=!1}}}function r(){let z=!1,ue=null,Ce=null,Be=null,fe=null,oe=null,Ge=null,ke=null,kt=null;return{setTest:function(St){z||(St?ne(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(St){ue!==St&&!z&&(i.stencilMask(St),ue=St)},setFunc:function(St,Q,Fe){(Ce!==St||Be!==Q||fe!==Fe)&&(i.stencilFunc(St,Q,Fe),Ce=St,Be=Q,fe=Fe)},setOp:function(St,Q,Fe){(oe!==St||Ge!==Q||ke!==Fe)&&(i.stencilOp(St,Q,Fe),oe=St,Ge=Q,ke=Fe)},setLocked:function(St){z=St},setClear:function(St){kt!==St&&(i.clearStencil(St),kt=St)},reset:function(){z=!1,ue=null,Ce=null,Be=null,fe=null,oe=null,Ge=null,ke=null,kt=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,x=null,_=null,A=null,b=null,w=new et(0,0,0),C=0,S=!1,y=null,D=null,L=null,U=null,k=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(j)[1]),O=Z>=1):j.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),O=Z>=2);let ce=null,ve={};const Ae=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),tt=new mn().fromArray(Ae),yt=new mn().fromArray(ze);function mt(z,ue,Ce,Be){const fe=new Uint8Array(4),oe=i.createTexture();i.bindTexture(z,oe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Ce;Ge++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ue+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return oe}const X={};X[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(i.DEPTH_TEST),o.setFunc(ts),Ve(!1),Te(Oc),ne(i.CULL_FACE),De(_n);function ne(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function me(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function We(z,ue){return f[z]!==ue?(i.bindFramebuffer(z,ue),f[z]=ue,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ue),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ee(z,ue){let Ce=p,Be=!1;if(z){Ce=h.get(ue),Ce===void 0&&(Ce=[],h.set(ue,Ce));const fe=z.textures;if(Ce.length!==fe.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ge=fe.length;oe<Ge;oe++)Ce[oe]=i.COLOR_ATTACHMENT0+oe;Ce.length=fe.length,Be=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Ce)}function W(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const Se={[Hi]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};Se[td]=i.MIN,Se[nd]=i.MAX;const P={[id]:i.ZERO,[rd]:i.ONE,[sd]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[ad]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function De(z,ue,Ce,Be,fe,oe,Ge,ke,kt,St){if(z===_n){v===!0&&(me(i.BLEND),v=!1);return}if(v===!1&&(ne(i.BLEND),v=!0),z!==Jh){if(z!==m||St!==S){if((d!==Hi||_!==Hi)&&(i.blendEquation(i.FUNC_ADD),d=Hi,_=Hi),St)switch(z){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,x=null,A=null,b=null,w.set(0,0,0),C=0,m=z,S=St}return}fe=fe||ue,oe=oe||Ce,Ge=Ge||Be,(ue!==d||fe!==_)&&(i.blendEquationSeparate(Se[ue],Se[fe]),d=ue,_=fe),(Ce!==M||Be!==x||oe!==A||Ge!==b)&&(i.blendFuncSeparate(P[Ce],P[Be],P[oe],P[Ge]),M=Ce,x=Be,A=oe,b=Ge),(ke.equals(w)===!1||kt!==C)&&(i.blendColor(ke.r,ke.g,ke.b,kt),w.copy(ke),C=kt),m=z,S=!1}function Ie(z,ue){z.side===Pn?me(i.CULL_FACE):ne(i.CULL_FACE);let Ce=z.side===Xn;ue&&(Ce=!Ce),Ve(Ce),z.blending===Xi&&z.transparent===!1?De(_n):De(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);const Be=z.stencilWrite;a.setTest(Be),Be&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),He(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function Te(z){z!==Kh?(ne(i.CULL_FACE),z!==D&&(z===Oc?i.cullFace(i.BACK):z===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),D=z}function vt(z){z!==L&&(O&&i.lineWidth(z),L=z)}function He(z,ue,Ce){z?(ne(i.POLYGON_OFFSET_FILL),(U!==ue||k!==Ce)&&(i.polygonOffset(ue,Ce),U=ue,k=Ce)):me(i.POLYGON_OFFSET_FILL)}function at(z){z?ne(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function sn(z){z===void 0&&(z=i.TEXTURE0+F-1),ce!==z&&(i.activeTexture(z),ce=z)}function Zt(z,ue,Ce){Ce===void 0&&(ce===null?Ce=i.TEXTURE0+F-1:Ce=ce);let Be=ve[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},ve[Ce]=Be),(Be.type!==z||Be.texture!==ue)&&(ce!==Ce&&(i.activeTexture(Ce),ce=Ce),i.bindTexture(z,ue||X[z]),Be.type=z,Be.texture=ue)}function I(){const z=ve[ce];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ze(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(z){tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function nt(z){yt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),yt.copy(z))}function je(z,ue){let Ce=l.get(ue);Ce===void 0&&(Ce=new WeakMap,l.set(ue,Ce));let Be=Ce.get(z);Be===void 0&&(Be=i.getUniformBlockIndex(ue,z.name),Ce.set(z,Be))}function Re(z,ue){const Be=l.get(ue).get(z);c.get(ue)!==Be&&(i.uniformBlockBinding(ue,Be,z.__bindingPointIndex),c.set(ue,Be))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ce=null,ve={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,x=null,_=null,A=null,b=null,w=new et(0,0,0),C=0,S=!1,y=null,D=null,L=null,U=null,k=null,tt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:me,bindFramebuffer:We,drawBuffers:Ee,useProgram:W,setBlending:De,setMaterial:Ie,setFlipSided:Ve,setCullFace:Te,setLineWidth:vt,setPolygonOffset:He,setScissorTest:at,activeTexture:sn,bindTexture:Zt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:$,texImage2D:Xe,texImage3D:de,updateUBOMapping:je,uniformBlockBinding:Re,texStorage2D:_e,texStorage3D:Ze,texSubImage2D:ie,texSubImage3D:le,compressedTexSubImage2D:ee,compressedTexSubImage3D:qe,scissor:Ue,viewport:nt,reset:dt}}function X_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):ca("canvas")}function v(I,E,$){let ie=1;const le=Zt(I);if((le.width>$||le.height>$)&&(ie=$/Math.max(le.width,le.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ee=Math.floor(ie*le.width),qe=Math.floor(ie*le.height);f===void 0&&(f=g(ee,qe));const _e=E?g(ee,qe):f;return _e.width=ee,_e.height=qe,_e.getContext("2d").drawImage(I,0,0,ee,qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ee+"x"+qe+")."),_e}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,E,$,ie,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=E;if(E===i.RED&&($===i.FLOAT&&(ee=i.R32F),$===i.HALF_FLOAT&&(ee=i.R16F),$===i.UNSIGNED_BYTE&&(ee=i.R8)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.R8UI),$===i.UNSIGNED_SHORT&&(ee=i.R16UI),$===i.UNSIGNED_INT&&(ee=i.R32UI),$===i.BYTE&&(ee=i.R8I),$===i.SHORT&&(ee=i.R16I),$===i.INT&&(ee=i.R32I)),E===i.RG&&($===i.FLOAT&&(ee=i.RG32F),$===i.HALF_FLOAT&&(ee=i.RG16F),$===i.UNSIGNED_BYTE&&(ee=i.RG8)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RG8UI),$===i.UNSIGNED_SHORT&&(ee=i.RG16UI),$===i.UNSIGNED_INT&&(ee=i.RG32UI),$===i.BYTE&&(ee=i.RG8I),$===i.SHORT&&(ee=i.RG16I),$===i.INT&&(ee=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),$===i.UNSIGNED_INT&&(ee=i.RGB32UI),$===i.BYTE&&(ee=i.RGB8I),$===i.SHORT&&(ee=i.RGB16I),$===i.INT&&(ee=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),$===i.UNSIGNED_INT&&(ee=i.RGBA32UI),$===i.BYTE&&(ee=i.RGBA8I),$===i.SHORT&&(ee=i.RGBA16I),$===i.INT&&(ee=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),E===i.RGBA){const qe=le?oa:Ht.getTransfer(ie);$===i.FLOAT&&(ee=i.RGBA32F),$===i.HALF_FLOAT&&(ee=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ee=qe===Kt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(I,E){let $;return I?E===null||E===fr||E===$s?$=i.DEPTH24_STENCIL8:E===ei?$=i.DEPTH32F_STENCIL8:E===rs&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fr||E===$s?$=i.DEPTH_COMPONENT24:E===ei?$=i.DEPTH_COMPONENT32F:E===rs&&($=i.DEPTH_COMPONENT16),$}function A(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==Dn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function b(I){const E=I.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&u.delete(E)}function w(I){const E=I.target;E.removeEventListener("dispose",w),y(E)}function C(I){const E=n.get(I);if(E.__webglInit===void 0)return;const $=I.source,ie=h.get($);if(ie){const le=ie[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&S(I),Object.keys(ie).length===0&&h.delete($)}n.remove(I)}function S(I){const E=n.get(I);i.deleteTexture(E.__webglTexture);const $=I.source,ie=h.get($);delete ie[E.__cacheKey],o.memory.textures--}function y(I){const E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let le=0;le<E.__webglFramebuffer[ie].length;le++)i.deleteFramebuffer(E.__webglFramebuffer[ie][le]);else i.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[ie]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const $=I.textures;for(let ie=0,le=$.length;ie<le;ie++){const ee=n.get($[ie]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove($[ie])}n.remove(I)}let D=0;function L(){D=0}function U(){const I=D;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),D+=1,I}function k(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function F(I,E){const $=n.get(I);if(I.isVideoTexture&&at(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){const ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,I,E);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function O(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){X($,I,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Z(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){X($,I,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function j(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){ne($,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}const ce={[Xs]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},ve={[tn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Ae={[Sd]:i.NEVER,[Rd]:i.ALWAYS,[bd]:i.LESS,[zf]:i.LEQUAL,[Ed]:i.EQUAL,[Ad]:i.GEQUAL,[Td]:i.GREATER,[wd]:i.NOTEQUAL};function ze(I,E){if(E.type===ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Dn||E.magFilter===wa||E.magFilter===mo||E.magFilter===Wi||E.minFilter===Dn||E.minFilter===wa||E.minFilter===mo||E.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ce[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ce[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ce[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ve[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==mo&&E.minFilter!==Wi||E.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function tt(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",b));const ie=E.source;let le=h.get(ie);le===void 0&&(le={},h.set(ie,le));const ee=k(E);if(ee!==I.__cacheKey){le[ee]===void 0&&(le[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[ee].usedTimes++;const qe=le[I.__cacheKey];qe!==void 0&&(le[I.__cacheKey].usedTimes--,qe.usedTimes===0&&S(E)),I.__cacheKey=ee,I.__webglTexture=le[ee].texture}return $}function yt(I,E,$){return Math.floor(Math.floor(I/$)/E)}function mt(I,E,$,ie){const ee=I.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,ie,E.data);else{ee.sort((de,Ue)=>de.start-Ue.start);let qe=0;for(let de=1;de<ee.length;de++){const Ue=ee[qe],nt=ee[de],je=Ue.start+Ue.count,Re=yt(nt.start,E.width,4),dt=yt(Ue.start,E.width,4);nt.start<=je+1&&Re===dt&&yt(nt.start+nt.count-1,E.width,4)===Re?Ue.count=Math.max(Ue.count,nt.start+nt.count-Ue.start):(++qe,ee[qe]=nt)}ee.length=qe+1;const _e=i.getParameter(i.UNPACK_ROW_LENGTH),Ze=i.getParameter(i.UNPACK_SKIP_PIXELS),Xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let de=0,Ue=ee.length;de<Ue;de++){const nt=ee[de],je=Math.floor(nt.start/4),Re=Math.ceil(nt.count/4),dt=je%E.width,z=Math.floor(je/E.width),ue=Re,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,dt,z,ue,Ce,$,ie,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xe)}}function X(I,E,$){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);const le=tt(I,E),ee=E.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+$);const qe=n.get(ee);if(ee.version!==qe.__version||le===!0){t.activeTexture(i.TEXTURE0+$);const _e=Ht.getPrimaries(Ht.workingColorSpace),Ze=E.colorSpace===lr?null:Ht.getPrimaries(E.colorSpace),Xe=E.colorSpace===lr||_e===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let de=v(E.image,!1,r.maxTextureSize);de=sn(E,de);const Ue=s.convert(E.format,E.colorSpace),nt=s.convert(E.type);let je=x(E.internalFormat,Ue,nt,E.colorSpace,E.isVideoTexture);ze(ie,E);let Re;const dt=E.mipmaps,z=E.isVideoTexture!==!0,ue=qe.__version===void 0||le===!0,Ce=ee.dataReady,Be=A(E,de);if(E.isDepthTexture)je=_(E.format===qs,E.type),ue&&(z?t.texStorage2D(i.TEXTURE_2D,1,je,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,je,de.width,de.height,0,Ue,nt,null));else if(E.isDataTexture)if(dt.length>0){z&&ue&&t.texStorage2D(i.TEXTURE_2D,Be,je,dt[0].width,dt[0].height);for(let fe=0,oe=dt.length;fe<oe;fe++)Re=dt[fe],z?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,Ue,nt,Re.data):t.texImage2D(i.TEXTURE_2D,fe,je,Re.width,Re.height,0,Ue,nt,Re.data);E.generateMipmaps=!1}else z?(ue&&t.texStorage2D(i.TEXTURE_2D,Be,je,de.width,de.height),Ce&&mt(E,de,Ue,nt)):t.texImage2D(i.TEXTURE_2D,0,je,de.width,de.height,0,Ue,nt,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,je,dt[0].width,dt[0].height,de.depth);for(let fe=0,oe=dt.length;fe<oe;fe++)if(Re=dt[fe],E.format!==pi)if(Ue!==null)if(z){if(Ce)if(E.layerUpdates.size>0){const Ge=yu(Re.width,Re.height,E.format,E.type);for(const ke of E.layerUpdates){const kt=Re.data.subarray(ke*Ge/Re.data.BYTES_PER_ELEMENT,(ke+1)*Ge/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,ke,Re.width,Re.height,1,Ue,kt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,de.depth,Ue,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,je,Re.width,Re.height,de.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,de.depth,Ue,nt,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,je,Re.width,Re.height,de.depth,0,Ue,nt,Re.data)}else{z&&ue&&t.texStorage2D(i.TEXTURE_2D,Be,je,dt[0].width,dt[0].height);for(let fe=0,oe=dt.length;fe<oe;fe++)Re=dt[fe],E.format!==pi?Ue!==null?z?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,Ue,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Re.width,Re.height,Ue,nt,Re.data):t.texImage2D(i.TEXTURE_2D,fe,je,Re.width,Re.height,0,Ue,nt,Re.data)}else if(E.isDataArrayTexture)if(z){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,je,de.width,de.height,de.depth),Ce)if(E.layerUpdates.size>0){const fe=yu(de.width,de.height,E.format,E.type);for(const oe of E.layerUpdates){const Ge=de.data.subarray(oe*fe/de.data.BYTES_PER_ELEMENT,(oe+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,Ue,nt,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ue,nt,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,de.width,de.height,de.depth,0,Ue,nt,de.data);else if(E.isData3DTexture)z?(ue&&t.texStorage3D(i.TEXTURE_3D,Be,je,de.width,de.height,de.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ue,nt,de.data)):t.texImage3D(i.TEXTURE_3D,0,je,de.width,de.height,de.depth,0,Ue,nt,de.data);else if(E.isFramebufferTexture){if(ue)if(z)t.texStorage2D(i.TEXTURE_2D,Be,je,de.width,de.height);else{let fe=de.width,oe=de.height;for(let Ge=0;Ge<Be;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,je,fe,oe,0,Ue,nt,null),fe>>=1,oe>>=1}}else if(dt.length>0){if(z&&ue){const fe=Zt(dt[0]);t.texStorage2D(i.TEXTURE_2D,Be,je,fe.width,fe.height)}for(let fe=0,oe=dt.length;fe<oe;fe++)Re=dt[fe],z?Ce&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ue,nt,Re):t.texImage2D(i.TEXTURE_2D,fe,je,Ue,nt,Re);E.generateMipmaps=!1}else if(z){if(ue){const fe=Zt(de);t.texStorage2D(i.TEXTURE_2D,Be,je,fe.width,fe.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,nt,de)}else t.texImage2D(i.TEXTURE_2D,0,je,Ue,nt,de);m(E)&&d(ie),qe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ne(I,E,$){if(E.image.length!==6)return;const ie=tt(I,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);const ee=n.get(le);if(le.version!==ee.__version||ie===!0){t.activeTexture(i.TEXTURE0+$);const qe=Ht.getPrimaries(Ht.workingColorSpace),_e=E.colorSpace===lr?null:Ht.getPrimaries(E.colorSpace),Ze=E.colorSpace===lr||qe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);const Xe=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,Ue=[];for(let oe=0;oe<6;oe++)!Xe&&!de?Ue[oe]=v(E.image[oe],!0,r.maxCubemapSize):Ue[oe]=de?E.image[oe].image:E.image[oe],Ue[oe]=sn(E,Ue[oe]);const nt=Ue[0],je=s.convert(E.format,E.colorSpace),Re=s.convert(E.type),dt=x(E.internalFormat,je,Re,E.colorSpace),z=E.isVideoTexture!==!0,ue=ee.__version===void 0||ie===!0,Ce=le.dataReady;let Be=A(E,nt);ze(i.TEXTURE_CUBE_MAP,E);let fe;if(Xe){z&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,dt,nt.width,nt.height);for(let oe=0;oe<6;oe++){fe=Ue[oe].mipmaps;for(let Ge=0;Ge<fe.length;Ge++){const ke=fe[Ge];E.format!==pi?je!==null?z?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,0,0,ke.width,ke.height,je,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,dt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,0,0,ke.width,ke.height,je,Re,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge,dt,ke.width,ke.height,0,je,Re,ke.data)}}}else{if(fe=E.mipmaps,z&&ue){fe.length>0&&Be++;const oe=Zt(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,dt,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue[oe].width,Ue[oe].height,je,Re,Ue[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,Ue[oe].width,Ue[oe].height,0,je,Re,Ue[oe].data);for(let Ge=0;Ge<fe.length;Ge++){const kt=fe[Ge].image[oe].image;z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,0,0,kt.width,kt.height,je,Re,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,dt,kt.width,kt.height,0,je,Re,kt.data)}}else{z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,je,Re,Ue[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,dt,je,Re,Ue[oe]);for(let Ge=0;Ge<fe.length;Ge++){const ke=fe[Ge];z?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,0,0,je,Re,ke.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ge+1,dt,je,Re,ke.image[oe])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),ee.__version=le.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function me(I,E,$,ie,le,ee){const qe=s.convert($.format,$.colorSpace),_e=s.convert($.type),Ze=x($.internalFormat,qe,_e,$.colorSpace),Xe=n.get(E),de=n.get($);if(de.__renderTarget=E,!Xe.__hasExternalTextures){const Ue=Math.max(1,E.width>>ee),nt=Math.max(1,E.height>>ee);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ee,Ze,Ue,nt,E.depth,0,qe,_e,null):t.texImage2D(le,ee,Ze,Ue,nt,0,qe,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,le,de.__webglTexture,0,vt(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,le,de.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(I,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){const ie=E.depthTexture,le=ie&&ie.isDepthTexture?ie.type:null,ee=_(E.stencilBuffer,le),qe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=vt(E);He(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ee,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qe,i.RENDERBUFFER,I)}else{const ie=E.textures;for(let le=0;le<ie.length;le++){const ee=ie[le],qe=s.convert(ee.format,ee.colorSpace),_e=s.convert(ee.type),Ze=x(ee.internalFormat,qe,_e,ee.colorSpace),Xe=vt(E);$&&He(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ze,E.width,E.height):He(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ze,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ze,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ee(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(E.depthTexture);ie.__renderTarget=E,(!ie.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const le=ie.__webglTexture,ee=vt(E);if(E.depthTexture.format===Ys)He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(E.depthTexture.format===qs)He(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function W(I){const E=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ie=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){const le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",le)};ie.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=ie}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const ie=I.texture.mipmaps;ie&&ie.length>0?Ee(E.__webglFramebuffer[0],I):Ee(E.__webglFramebuffer,I)}else if($){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),We(E.__webglDepthbuffer[ie],I,!1);else{const le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ee)}}else{const ie=I.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),We(E.__webglDepthbuffer,I,!1);else{const le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(I,E,$){const ie=n.get(I);E!==void 0&&me(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&W(I)}function P(I){const E=I.texture,$=n.get(I),ie=n.get(E);I.addEventListener("dispose",w);const le=I.textures,ee=I.isWebGLCubeRenderTarget===!0,qe=le.length>1;if(qe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,o.memory.textures++),ee){$.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer[_e]=[];for(let Ze=0;Ze<E.mipmaps.length;Ze++)$.__webglFramebuffer[_e][Ze]=i.createFramebuffer()}else $.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){$.__webglFramebuffer=[];for(let _e=0;_e<E.mipmaps.length;_e++)$.__webglFramebuffer[_e]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(qe)for(let _e=0,Ze=le.length;_e<Ze;_e++){const Xe=n.get(le[_e]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&He(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _e=0;_e<le.length;_e++){const Ze=le[_e];$.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[_e]);const Xe=s.convert(Ze.format,Ze.colorSpace),de=s.convert(Ze.type),Ue=x(Ze.internalFormat,Xe,de,Ze.colorSpace,I.isXRRenderTarget===!0),nt=vt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,Ue,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,$.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),We($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ze(i.TEXTURE_CUBE_MAP,E);for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)me($.__webglFramebuffer[_e][Ze],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze);else me($.__webglFramebuffer[_e],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(E)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(qe){for(let _e=0,Ze=le.length;_e<Ze;_e++){const Xe=le[_e],de=n.get(Xe);let Ue=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ue,de.__webglTexture),ze(Ue,Xe),me($.__webglFramebuffer,I,Xe,i.COLOR_ATTACHMENT0+_e,Ue,0),m(Xe)&&d(Ue)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_e=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ie.__webglTexture),ze(_e,E),E.mipmaps&&E.mipmaps.length>0)for(let Ze=0;Ze<E.mipmaps.length;Ze++)me($.__webglFramebuffer[Ze],I,E,i.COLOR_ATTACHMENT0,_e,Ze);else me($.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,_e,0);m(E)&&d(_e),t.unbindTexture()}I.depthBuffer&&W(I)}function De(I){const E=I.textures;for(let $=0,ie=E.length;$<ie;$++){const le=E[$];if(m(le)){const ee=M(I),qe=n.get(le).__webglTexture;t.bindTexture(ee,qe),d(ee),t.unbindTexture()}}}const Ie=[],Ve=[];function Te(I){if(I.samples>0){if(He(I)===!1){const E=I.textures,$=I.width,ie=I.height;let le=i.COLOR_BUFFER_BIT;const ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qe=n.get(I),_e=E.length>1;if(_e)for(let Xe=0;Xe<E.length;Xe++)t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer);const Ze=I.texture.mipmaps;Ze&&Ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Xe=0;Xe<E.length;Xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Xe]);const de=n.get(E[Xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,$,ie,0,0,$,ie,le,i.NEAREST),c===!0&&(Ie.length=0,Ve.length=0,Ie.push(i.COLOR_ATTACHMENT0+Xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ie.push(ee),Ve.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Xe=0;Xe<E.length;Xe++){t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.RENDERBUFFER,qe.__webglColorRenderbuffer[Xe]);const de=n.get(E[Xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function vt(I){return Math.min(r.maxSamples,I.samples)}function He(I){const E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function at(I){const E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function sn(I,E){const $=I.colorSpace,ie=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==hr&&$!==lr&&(Ht.getTransfer($)===Kt?(ie!==pi||le!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),E}function Zt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=j,this.rebindTextures=Se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=me,this.useMultisampledRTT=He}function $_(i,e){function t(n,r=lr){let s;const o=Ht.getTransfer(r);if(n===Wn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ff)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===If)return i.BYTE;if(n===Uf)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===fr)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Of)return i.ALPHA;if(n===Bf)return i.RGB;if(n===pi)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===qs)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===kf)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===qo||n===jo||n===Ko||n===Zo)if(o===Kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Dl||n===Ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ul||n===Nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Il||n===Ul)return o===Kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===$l||n===Yl||n===ql||n===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Zl||n===Jl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Kl)return o===Kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===tc||n===nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ql)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`;class j_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gn({vertexShader:Y_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new io(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K_ extends us{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new j_,d={},M=t.getContextAttributes();let x=null,_=null;const A=[],b=[],w=new Pe;let C=null;const S=new ri;S.viewport=new mn;const y=new ri;y.viewport=new mn;const D=[S,y],L=new gm;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=A[X];return ne===void 0&&(ne=new Ya,A[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=A[X];return ne===void 0&&(ne=new Ya,A[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=A[X];return ne===void 0&&(ne=new Ya,A[X]=ne),ne.getHandSpace()};function F(X){const ne=b.indexOf(X.inputSource);if(ne===-1)return;const me=A[ne];me!==void 0&&(me.update(X.inputSource,X.frame,l||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let X=0;X<A.length;X++){const ne=b[X];ne!==null&&(b[X]=null,A[X].disconnect(ne))}U=null,k=null,m.reset();for(const X in d)delete d[X];e.setRenderTarget(x),p=null,h=null,f=null,r=null,_=null,mt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,We=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?qs:Ys,We=M.stencil?$s:fr);const W={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(W),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Sn(h.textureWidth,h.textureHeight,{format:pi,type:Wn,depthTexture:new pa(h.textureWidth,h.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Sn(p.framebufferWidth,p.framebufferHeight,{format:pi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),mt.setContext(r),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let ne=0;ne<X.removed.length;ne++){const me=X.removed[ne],We=b.indexOf(me);We>=0&&(b[We]=null,A[We].disconnect(me))}for(let ne=0;ne<X.added.length;ne++){const me=X.added[ne];let We=b.indexOf(me);if(We===-1){for(let W=0;W<A.length;W++)if(W>=b.length){b.push(me),We=W;break}else if(b[W]===null){b[W]=me,We=W;break}if(We===-1)break}const Ee=A[We];Ee&&Ee.connect(me)}}const j=new G,ce=new G;function ve(X,ne,me){j.setFromMatrixPosition(ne.matrixWorld),ce.setFromMatrixPosition(me.matrixWorld);const We=j.distanceTo(ce),Ee=ne.projectionMatrix.elements,W=me.projectionMatrix.elements,Se=Ee[14]/(Ee[10]-1),P=Ee[14]/(Ee[10]+1),De=(Ee[9]+1)/Ee[5],Ie=(Ee[9]-1)/Ee[5],Ve=(Ee[8]-1)/Ee[0],Te=(W[8]+1)/W[0],vt=Se*Ve,He=Se*Te,at=We/(-Ve+Te),sn=at*-Ve;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(sn),X.translateZ(at),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ee[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Zt=Se+at,I=P+at,E=vt-sn,$=He+(We-sn),ie=De*P/I*Zt,le=Ie*P/I*Zt;X.projectionMatrix.makePerspective(E,$,ie,le,Zt,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ae(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ne=X.near,me=X.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),L.near=y.near=S.near=ne,L.far=y.far=S.far=me,(U!==L.near||k!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=X.layers.mask|6,S.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;const We=X.parent,Ee=L.cameras;Ae(L,We);for(let W=0;W<Ee.length;W++)Ae(Ee[W],We);Ee.length===2?ve(L,S,y):L.projectionMatrix.copy(S.projectionMatrix),ze(X,L,We)};function ze(X,ne,me){me===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(X){return d[X]};let tt=null;function yt(X,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){const me=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let We=!1;me.length!==L.cameras.length&&(L.cameras.length=0,We=!0);for(let P=0;P<me.length;P++){const De=me[P];let Ie=null;if(p!==null)Ie=p.getViewport(De);else{const Te=f.getViewSubImage(h,De);Ie=Te.viewport,P===0&&(e.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(_))}let Ve=D[P];Ve===void 0&&(Ve=new ri,Ve.layers.enable(P),Ve.viewport=new mn,D[P]=Ve),Ve.matrix.fromArray(De.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(De.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),P===0&&(L.matrix.copy(Ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),We===!0&&L.cameras.push(Ve)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const P=f.getDepthInformation(me[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<me.length;P++){const De=me[P].camera;if(De){let Ie=d[De];Ie||(Ie=new Zf,d[De]=Ie);const Ve=f.getCameraImage(De);Ie.sourceTexture=Ve}}}}for(let me=0;me<A.length;me++){const We=b[me],Ee=A[me];We!==null&&Ee!==void 0&&Ee.update(We,ne,l||o)}tt&&tt(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const mt=new lh;mt.setAnimationLoop(yt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}}const xr=new bi,Z_=new Mt;function J_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Yf(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,xr.copy(_),xr.x*=-1,xr.y*=-1,xr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(xr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Q_(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=r[M.id];_===void 0&&(g(M),_=u(M),r[M.id]=_,M.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(M,A);const b=e.render.frame;s[M.id]!==b&&(h(M),s[M.id]=b)}function u(M){const x=f();M.__bindingPointIndex=x;const _=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=r[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,y=C.length;S<y;S++){const D=C[S];if(p(D,b,S,A)===!0){const L=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let k=0;for(let F=0;F<U.length;F++){const O=U[F],Z=v(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+k,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,x,_,A){const b=M.value,w=x+"_"+_;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const C=A[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return A[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){const x=M.uniforms;let _=0;const A=16;for(let w=0,C=x.length;w<C;w++){const S=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,D=S.length;y<D;y++){const L=S[y],U=Array.isArray(L.value)?L.value:[L.value];for(let k=0,F=U.length;k<F;k++){const O=U[k],Z=v(O),j=_%A,ce=j%Z.boundary,ve=j+ce;_+=ce,ve!==0&&A-ve<Z.storage&&(_+=A-ve),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=Z.storage}}}const b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class ex{constructor(e={}){const{canvas:t=Xd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Kn;let b=0,w=0,C=null,S=-1,y=null;const D=new mn,L=new mn;let U=null;const k=new et(0);let F=0,O=t.width,Z=t.height,j=1,ce=null,ve=null;const Ae=new mn(0,0,O,Z),ze=new mn(0,0,O,Z);let tt=!1;const yt=new Sc;let mt=!1,X=!1;const ne=new Mt,me=new G,We=new mn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function Se(){return C===null?j:1}let P=n;function De(T,B){return t.getContext(T,B)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fc}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){const B="webgl2";if(P=De(B,T),P===null)throw De(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ie,Ve,Te,vt,He,at,sn,Zt,I,E,$,ie,le,ee,qe,_e,Ze,Xe,de,Ue,nt,je,Re,dt;function z(){Ie=new uv(P),Ie.init(),je=new $_(P,Ie),Ve=new iv(P,Ie,e,je),Te=new W_(P,Ie),Ve.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),vt=new dv(P),He=new D_,at=new X_(P,Ie,Te,He,Ve,je,vt),sn=new sv(_),Zt=new cv(_),I=new xm(P),Re=new tv(P,I),E=new fv(P,I,vt,Re),$=new mv(P,E,I,vt),de=new pv(P,Ve,at),_e=new rv(He),ie=new P_(_,sn,Zt,Ie,Ve,Re,_e),le=new J_(_,He),ee=new I_,qe=new k_(Ie),Xe=new ev(_,sn,Zt,Te,$,p,c),Ze=new V_(_,$,Ve),dt=new Q_(P,vt,Ve,Te),Ue=new nv(P,Ie,vt),nt=new hv(P,Ie,vt),vt.programs=ie.programs,_.capabilities=Ve,_.extensions=Ie,_.properties=He,_.renderLists=ee,_.shadowMap=Ze,_.state=Te,_.info=vt}z();const ue=new K_(_,P);this.xr=ue,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(O,Z,!1))},this.getSize=function(T){return T.set(O,Z)},this.setSize=function(T,B,Y=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,Z=B,t.width=Math.floor(T*j),t.height=Math.floor(B*j),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(O*j,Z*j).floor()},this.setDrawingBufferSize=function(T,B,Y){O=T,Z=B,j=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,B,Y,q){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,B,Y,q),Te.viewport(D.copy(Ae).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(ze)},this.setScissor=function(T,B,Y,q){T.isVector4?ze.set(T.x,T.y,T.z,T.w):ze.set(T,B,Y,q),Te.scissor(L.copy(ze).multiplyScalar(j).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(T){Te.setScissorTest(tt=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){ve=T},this.getClearColor=function(T){return T.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let q=0;if(T){let N=!1;if(C!==null){const te=C.texture.format;N=te===_c||te===vc||te===gc}if(N){const te=C.texture.type,xe=te===Wn||te===fr||te===rs||te===$s||te===dc||te===pc,he=Xe.getClearColor(),be=Xe.getClearAlpha(),Je=he.r,re=he.g,ye=he.b;xe?(g[0]=Je,g[1]=re,g[2]=ye,g[3]=be,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Je,v[1]=re,v[2]=ye,v[3]=be,P.clearBufferiv(P.COLOR,0,v))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),Y&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Xe.dispose(),ee.dispose(),qe.dispose(),He.dispose(),sn.dispose(),Zt.dispose(),$.dispose(),Re.dispose(),dt.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Fe),ue.removeEventListener("sessionend",it),Xt.stop()};function Ce(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=vt.autoReset,B=Ze.enabled,Y=Ze.autoUpdate,q=Ze.needsUpdate,N=Ze.type;z(),vt.autoReset=T,Ze.enabled=B,Ze.autoUpdate=Y,Ze.needsUpdate=q,Ze.type=N}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function oe(T){const B=T.target;B.removeEventListener("dispose",oe),Ge(B)}function Ge(T){ke(T),He.remove(T)}function ke(T){const B=He.get(T).programs;B!==void 0&&(B.forEach(function(Y){ie.releaseProgram(Y)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,q,N,te){B===null&&(B=Ee);const xe=N.isMesh&&N.matrixWorld.determinant()<0,he=ge(T,B,Y,q,N);Te.setMaterial(q,xe);let be=Y.index,Je=1;if(q.wireframe===!0){if(be=E.getWireframeAttribute(Y),be===void 0)return;Je=2}const re=Y.drawRange,ye=Y.attributes.position;let Qe=re.start*Je,gt=(re.start+re.count)*Je;te!==null&&(Qe=Math.max(Qe,te.start*Je),gt=Math.min(gt,(te.start+te.count)*Je)),be!==null?(Qe=Math.max(Qe,0),gt=Math.min(gt,be.count)):ye!=null&&(Qe=Math.max(Qe,0),gt=Math.min(gt,ye.count));const Ut=gt-Qe;if(Ut<0||Ut===1/0)return;Re.setup(N,q,he,Y,be);let _t,xt=Ue;if(be!==null&&(_t=I.get(be),xt=nt,xt.setIndex(_t)),N.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*Se()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(N.isLine){let Le=q.linewidth;Le===void 0&&(Le=1),Te.setLineWidth(Le*Se()),N.isLineSegments?xt.setMode(P.LINES):N.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else N.isPoints?xt.setMode(P.POINTS):N.isSprite&&xt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))xt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Le=N._multiDrawStarts,wt=N._multiDrawCounts,st=N._multiDrawCount,Jt=be?I.get(be).bytesPerElement:1,Qt=He.get(q).currentProgram.getUniforms();for(let $t=0;$t<st;$t++)Qt.setValue(P,"_gl_DrawID",$t),xt.render(Le[$t]/Jt,wt[$t])}else if(N.isInstancedMesh)xt.renderInstances(Qe,Ut,N.count);else if(Y.isInstancedBufferGeometry){const Le=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,wt=Math.min(Y.instanceCount,Le);xt.renderInstances(Qe,Ut,wt)}else xt.render(Qe,Ut)};function kt(T,B,Y){T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=Xn,T.needsUpdate=!0,oi(T,B,Y),T.side=Si,T.needsUpdate=!0,oi(T,B,Y),T.side=Pn):oi(T,B,Y)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),d=qe.get(Y),d.init(B),x.push(d),Y.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),T!==Y&&T.traverseVisible(function(N){N.isLight&&N.layers.test(B.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const q=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let xe=0;xe<te.length;xe++){const he=te[xe];kt(he,Y,N),q.add(he)}else kt(te,Y,N),q.add(te)}),d=x.pop(),q},this.compileAsync=function(T,B,Y=null){const q=this.compile(T,B,Y);return new Promise(N=>{function te(){if(q.forEach(function(xe){He.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){N(T);return}setTimeout(te,10)}Ie.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let St=null;function Q(T){St&&St(T)}function Fe(){Xt.stop()}function it(){Xt.start()}const Xt=new lh;Xt.setAnimationLoop(Q),typeof self<"u"&&Xt.setContext(self),this.setAnimationLoop=function(T){St=T,ue.setAnimationLoop(T),T===null?Xt.stop():Xt.start()},ue.addEventListener("sessionstart",Fe),ue.addEventListener("sessionend",it),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,C),d=qe.get(T,x.length),d.init(B),x.push(d),ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),yt.setFromProjectionMatrix(ne,yi,B.reversedDepth),X=this.localClippingEnabled,mt=_e.init(this.clippingPlanes,X),m=ee.get(T,M.length),m.init(),M.push(m),ue.enabled===!0&&ue.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&on(te,B,-1/0,_.sortObjects)}on(T,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ce,ve),W=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,W&&Xe.addToRenderList(m,T),this.info.render.frame++,mt===!0&&_e.beginShadows();const Y=d.state.shadowsArray;Ze.render(Y,T,B),mt===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,N=m.transmissive;if(d.setupLights(),B.isArrayCamera){const te=B.cameras;if(N.length>0)for(let xe=0,he=te.length;xe<he;xe++){const be=te[xe];Fn(q,N,T,be)}W&&Xe.render(T);for(let xe=0,he=te.length;xe<he;xe++){const be=te[xe];xn(m,T,be,be.viewport)}}else N.length>0&&Fn(q,N,T,B),W&&Xe.render(T),xn(m,T,B);C!==null&&w===0&&(at.updateMultisampleRenderTarget(C),at.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,B),Re.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(d=x[x.length-1],mt===!0&&_e.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function on(T,B,Y,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||yt.intersectsSprite(T)){q&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);const xe=$.update(T),he=T.material;he.visible&&m.push(T,xe,he,Y,We.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||yt.intersectsObject(T))){const xe=$.update(T),he=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),We.copy(xe.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(he)){const be=xe.groups;for(let Je=0,re=be.length;Je<re;Je++){const ye=be[Je],Qe=he[ye.materialIndex];Qe&&Qe.visible&&m.push(T,xe,Qe,Y,We.z,ye)}}else he.visible&&m.push(T,xe,he,Y,We.z,null)}}const te=T.children;for(let xe=0,he=te.length;xe<he;xe++)on(te[xe],B,Y,q)}function xn(T,B,Y,q){const N=T.opaque,te=T.transmissive,xe=T.transparent;d.setupLightsView(Y),mt===!0&&_e.setGlobalState(_.clippingPlanes,Y),q&&Te.viewport(D.copy(q)),N.length>0&&wi(N,B,Y),te.length>0&&wi(te,B,Y),xe.length>0&&wi(xe,B,Y),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Fn(T,B,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Sn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?pn:Wn,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));const te=d.state.transmissionRenderTarget[q.id],xe=q.viewport||D;te.setSize(xe.z*_.transmissionResolutionScale,xe.w*_.transmissionResolutionScale);const he=_.getRenderTarget(),be=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(k),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),W&&Xe.render(Y);const re=_.toneMapping;_.toneMapping=ur;const ye=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),mt===!0&&_e.setGlobalState(_.clippingPlanes,q),wi(T,Y,q),at.updateMultisampleRenderTarget(te),at.updateRenderTargetMipmap(te),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let gt=0,Ut=B.length;gt<Ut;gt++){const _t=B[gt],xt=_t.object,Le=_t.geometry,wt=_t.material,st=_t.group;if(wt.side===Pn&&xt.layers.test(q.layers)){const Jt=wt.side;wt.side=Xn,wt.needsUpdate=!0,Ai(xt,Y,q,Le,wt,st),wt.side=Jt,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(at.updateMultisampleRenderTarget(te),at.updateRenderTargetMipmap(te))}_.setRenderTarget(he,be,Je),_.setClearColor(k,F),ye!==void 0&&(q.viewport=ye),_.toneMapping=re}function wi(T,B,Y){const q=B.isScene===!0?B.overrideMaterial:null;for(let N=0,te=T.length;N<te;N++){const xe=T[N],he=xe.object,be=xe.geometry,Je=xe.group;let re=xe.material;re.allowOverride===!0&&q!==null&&(re=q),he.layers.test(Y.layers)&&Ai(he,B,Y,be,re,Je)}}function Ai(T,B,Y,q,N,te){T.onBeforeRender(_,B,Y,q,N,te),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(_,B,Y,q,T,te),N.transparent===!0&&N.side===Pn&&N.forceSinglePass===!1?(N.side=Xn,N.needsUpdate=!0,_.renderBufferDirect(Y,B,q,N,T,te),N.side=Si,N.needsUpdate=!0,_.renderBufferDirect(Y,B,q,N,T,te),N.side=Pn):_.renderBufferDirect(Y,B,q,N,T,te),T.onAfterRender(_,B,Y,q,N,te)}function oi(T,B,Y){B.isScene!==!0&&(B=Ee);const q=He.get(T),N=d.state.lights,te=d.state.shadowsArray,xe=N.state.version,he=ie.getParameters(T,N.state,te,B,Y),be=ie.getProgramCacheKey(he);let Je=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?Zt:sn).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",oe),Je=new Map,q.programs=Je);let re=Je.get(be);if(re!==void 0){if(q.currentProgram===re&&q.lightsStateVersion===xe)return se(T,he),re}else he.uniforms=ie.getUniforms(T),T.onBeforeCompile(he,_),re=ie.acquireProgram(he,be),Je.set(be,re),q.uniforms=he.uniforms;const ye=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ye.clippingPlanes=_e.uniform),se(T,he),q.needsLights=ut(T),q.lightsStateVersion=xe,q.needsLights&&(ye.ambientLightColor.value=N.state.ambient,ye.lightProbe.value=N.state.probe,ye.directionalLights.value=N.state.directional,ye.directionalLightShadows.value=N.state.directionalShadow,ye.spotLights.value=N.state.spot,ye.spotLightShadows.value=N.state.spotShadow,ye.rectAreaLights.value=N.state.rectArea,ye.ltc_1.value=N.state.rectAreaLTC1,ye.ltc_2.value=N.state.rectAreaLTC2,ye.pointLights.value=N.state.point,ye.pointLightShadows.value=N.state.pointShadow,ye.hemisphereLights.value=N.state.hemi,ye.directionalShadowMap.value=N.state.directionalShadowMap,ye.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ye.spotShadowMap.value=N.state.spotShadowMap,ye.spotLightMatrix.value=N.state.spotLightMatrix,ye.spotLightMap.value=N.state.spotLightMap,ye.pointShadowMap.value=N.state.pointShadowMap,ye.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=re,q.uniformsList=null,re}function so(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=Qo.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function se(T,B){const Y=He.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ge(T,B,Y,q,N){B.isScene!==!0&&(B=Ee),at.resetTextureUnits();const te=B.fog,xe=q.isMeshStandardMaterial?B.environment:null,he=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hr,be=(q.isMeshStandardMaterial?Zt:sn).get(q.envMap||xe),Je=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ye=!!Y.morphAttributes.position,Qe=!!Y.morphAttributes.normal,gt=!!Y.morphAttributes.color;let Ut=ur;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ut=_.toneMapping);const _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xt=_t!==void 0?_t.length:0,Le=He.get(q),wt=d.state.lights;if(mt===!0&&(X===!0||T!==y)){const rn=T===y&&q.id===S;_e.setState(q,T,rn)}let st=!1;q.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==wt.state.version||Le.outputColorSpace!==he||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==be||q.fog===!0&&Le.fog!==te||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==_e.numPlanes||Le.numIntersection!==_e.numIntersection)||Le.vertexAlphas!==Je||Le.vertexTangents!==re||Le.morphTargets!==ye||Le.morphNormals!==Qe||Le.morphColors!==gt||Le.toneMapping!==Ut||Le.morphTargetsCount!==xt)&&(st=!0):(st=!0,Le.__version=q.version);let Jt=Le.currentProgram;st===!0&&(Jt=oi(q,B,N));let Qt=!1,$t=!1,Wt=!1;const zt=Jt.getUniforms(),nn=Le.uniforms;if(Te.useProgram(Jt.program)&&(Qt=!0,$t=!0,Wt=!0),q.id!==S&&(S=q.id,$t=!0),Qt||y!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),zt.setValue(P,"projectionMatrix",T.projectionMatrix),zt.setValue(P,"viewMatrix",T.matrixWorldInverse);const en=zt.map.cameraPosition;en!==void 0&&en.setValue(P,me.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&zt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&zt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,$t=!0,Wt=!0)}if(N.isSkinnedMesh){zt.setOptional(P,N,"bindMatrix"),zt.setOptional(P,N,"bindMatrixInverse");const rn=N.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),zt.setValue(P,"boneTexture",rn.boneTexture,at))}N.isBatchedMesh&&(zt.setOptional(P,N,"batchingTexture"),zt.setValue(P,"batchingTexture",N._matricesTexture,at),zt.setOptional(P,N,"batchingIdTexture"),zt.setValue(P,"batchingIdTexture",N._indirectTexture,at),zt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&zt.setValue(P,"batchingColorTexture",N._colorsTexture,at));const Vt=Y.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&de.update(N,Y,Jt),($t||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,zt.setValue(P,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(nn.envMap.value=be,nn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),$t&&(zt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&$e(nn,Wt),te&&q.fog===!0&&le.refreshFogUniforms(nn,te),le.refreshMaterialUniforms(nn,q,j,Z,d.state.transmissionRenderTarget[T.id]),Qo.upload(P,so(Le),nn,at)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Qo.upload(P,so(Le),nn,at),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&zt.setValue(P,"center",N.center),zt.setValue(P,"modelViewMatrix",N.modelViewMatrix),zt.setValue(P,"normalMatrix",N.normalMatrix),zt.setValue(P,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const rn=q.uniformsGroups;for(let en=0,ai=rn.length;en<ai;en++){const Ot=rn[en];dt.update(Ot,Jt),dt.bind(Ot,Jt)}}return Jt}function $e(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ut(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,B,Y){const q=He.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=B,He.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){const Y=He.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};const lt=P.createFramebuffer();this.setRenderTarget=function(T,B=0,Y=0){C=T,b=B,w=Y;let q=!0,N=null,te=!1,xe=!1;if(T){const be=He.get(T);if(be.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(be.__webglFramebuffer===void 0)at.setupRenderTarget(T);else if(be.__hasExternalTextures)at.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ye=T.depthTexture;if(be.__boundDepthTexture!==ye){if(ye!==null&&He.has(ye)&&(T.width!==ye.image.width||T.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(T)}}const Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(xe=!0);const re=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(re[B])?N=re[B][Y]:N=re[B],te=!0):T.samples>0&&at.useMultisampledRTT(T)===!1?N=He.get(T).__webglMultisampledFramebuffer:Array.isArray(re)?N=re[Y]:N=re,D.copy(T.viewport),L.copy(T.scissor),U=T.scissorTest}else D.copy(Ae).multiplyScalar(j).floor(),L.copy(ze).multiplyScalar(j).floor(),U=tt;if(Y!==0&&(N=lt),Te.bindFramebuffer(P.FRAMEBUFFER,N)&&q&&Te.drawBuffers(T,N),Te.viewport(D),Te.scissor(L),Te.setScissorTest(U),te){const be=He.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Y)}else if(xe){const be=B;for(let Je=0;Je<T.textures.length;Je++){const re=He.get(T.textures[Je]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Je,re.__webglTexture,Y,be)}}else if(T!==null&&Y!==0){const be=He.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,be.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(T,B,Y,q,N,te,xe,he=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be){Te.bindFramebuffer(P.FRAMEBUFFER,be);try{const Je=T.textures[he],re=Je.format,ye=Je.type;if(!Ve.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&Y>=0&&Y<=T.height-N&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he),P.readPixels(B,Y,q,N,je.convert(re),je.convert(ye),te))}finally{const Je=C!==null?He.get(C).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,q,N,te,xe,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be)if(B>=0&&B<=T.width-q&&Y>=0&&Y<=T.height-N){Te.bindFramebuffer(P.FRAMEBUFFER,be);const Je=T.textures[he],re=Je.format,ye=Je.type;if(!Ve.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he),P.readPixels(B,Y,q,N,je.convert(re),je.convert(ye),0);const gt=C!==null?He.get(C).__webglFramebuffer:null;Te.bindFramebuffer(P.FRAMEBUFFER,gt);const Ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $d(P,Ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Qe),P.deleteSync(Ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){const q=Math.pow(2,-Y),N=Math.floor(T.image.width*q),te=Math.floor(T.image.height*q),xe=B!==null?B.x:0,he=B!==null?B.y:0;at.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,xe,he,N,te),Te.unbindTexture()};const ct=P.createFramebuffer(),Ke=P.createFramebuffer();this.copyTextureToTexture=function(T,B,Y=null,q=null,N=0,te=null){te===null&&(N!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let xe,he,be,Je,re,ye,Qe,gt,Ut;const _t=T.isCompressedTexture?T.mipmaps[te]:T.image;if(Y!==null)xe=Y.max.x-Y.min.x,he=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,re=Y.min.y,ye=Y.isBox3?Y.min.z:0;else{const Vt=Math.pow(2,-N);xe=Math.floor(_t.width*Vt),he=Math.floor(_t.height*Vt),T.isDataArrayTexture?be=_t.depth:T.isData3DTexture?be=Math.floor(_t.depth*Vt):be=1,Je=0,re=0,ye=0}q!==null?(Qe=q.x,gt=q.y,Ut=q.z):(Qe=0,gt=0,Ut=0);const xt=je.convert(B.format),Le=je.convert(B.type);let wt;B.isData3DTexture?(at.setTexture3D(B,0),wt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(at.setTexture2DArray(B,0),wt=P.TEXTURE_2D_ARRAY):(at.setTexture2D(B,0),wt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);const st=P.getParameter(P.UNPACK_ROW_LENGTH),Jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Qt=P.getParameter(P.UNPACK_SKIP_PIXELS),$t=P.getParameter(P.UNPACK_SKIP_ROWS),Wt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Je),P.pixelStorei(P.UNPACK_SKIP_ROWS,re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ye);const zt=T.isDataArrayTexture||T.isData3DTexture,nn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){const Vt=He.get(T),rn=He.get(B),en=He.get(Vt.__renderTarget),ai=He.get(rn.__renderTarget);Te.bindFramebuffer(P.READ_FRAMEBUFFER,en.__webglFramebuffer),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Ot=0;Ot<be;Ot++)zt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(T).__webglTexture,N,ye+Ot),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.get(B).__webglTexture,te,Ut+Ot)),P.blitFramebuffer(Je,re,xe,he,Qe,gt,xe,he,P.DEPTH_BUFFER_BIT,P.NEAREST);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||He.has(T)){const Vt=He.get(T),rn=He.get(B);Te.bindFramebuffer(P.READ_FRAMEBUFFER,ct),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ke);for(let en=0;en<be;en++)zt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,N,ye+en):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,N),nn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rn.__webglTexture,te,Ut+en):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,rn.__webglTexture,te),N!==0?P.blitFramebuffer(Je,re,xe,he,Qe,gt,xe,he,P.COLOR_BUFFER_BIT,P.NEAREST):nn?P.copyTexSubImage3D(wt,te,Qe,gt,Ut+en,Je,re,xe,he):P.copyTexSubImage2D(wt,te,Qe,gt,Je,re,xe,he);Te.bindFramebuffer(P.READ_FRAMEBUFFER,null),Te.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else nn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(wt,te,Qe,gt,Ut,xe,he,be,xt,Le,_t.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(wt,te,Qe,gt,Ut,xe,he,be,xt,_t.data):P.texSubImage3D(wt,te,Qe,gt,Ut,xe,he,be,xt,Le,_t):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Qe,gt,xe,he,xt,Le,_t.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Qe,gt,_t.width,_t.height,xt,_t.data):P.texSubImage2D(P.TEXTURE_2D,te,Qe,gt,xe,he,xt,Le,_t);P.pixelStorei(P.UNPACK_ROW_LENGTH,st),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Qt),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Wt),te===0&&B.generateMipmaps&&P.generateMipmap(wt),Te.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&at.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?at.setTextureCube(T,0):T.isData3DTexture?at.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?at.setTexture2DArray(T,0):at.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,Te.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}}class tx extends hm{constructor(e){super(e),this.type=pn}parse(e){const o=function(C,S){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(S||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(S||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(S||""))}},f=function(C,S,y){S=S||1024;let L=C.pos,U=-1,k=0,F="",O=String.fromCharCode.apply(null,new Uint16Array(C.subarray(L,L+128)));for(;0>(U=O.indexOf(`
`))&&k<S&&L<C.byteLength;)F+=O,k+=O.length,L+=128,O+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(L,L+128)));return-1<U?(C.pos+=k+U+1,F+O.slice(0,U)):!1},h=function(C){const S=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,k={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let F,O;for((C.pos>=C.byteLength||!(F=f(C)))&&o(1,"no header found"),(O=F.match(S))||o(3,"bad initial token"),k.valid|=1,k.programtype=O[1],k.string+=F+`
`;F=f(C),F!==!1;){if(k.string+=F+`
`,F.charAt(0)==="#"){k.comments+=F+`
`;continue}if((O=F.match(y))&&(k.gamma=parseFloat(O[1])),(O=F.match(D))&&(k.exposure=parseFloat(O[1])),(O=F.match(L))&&(k.valid|=2,k.format=O[1]),(O=F.match(U))&&(k.valid|=4,k.height=parseInt(O[1],10),k.width=parseInt(O[2],10)),k.valid&2&&k.valid&4)break}return k.valid&2||o(3,"missing format specifier"),k.valid&4||o(3,"missing image size specifier"),k},p=function(C,S,y){const D=S;if(D<8||D>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);D!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");const L=new Uint8Array(4*S*y);L.length||o(4,"unable to allocate buffer space");let U=0,k=0;const F=4*D,O=new Uint8Array(4),Z=new Uint8Array(F);let j=y;for(;j>0&&k<C.byteLength;){k+4>C.byteLength&&o(1),O[0]=C[k++],O[1]=C[k++],O[2]=C[k++],O[3]=C[k++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=D)&&o(3,"bad rgbe scanline format");let ce=0,ve;for(;ce<F&&k<C.byteLength;){ve=C[k++];const ze=ve>128;if(ze&&(ve-=128),(ve===0||ce+ve>F)&&o(3,"bad scanline data"),ze){const tt=C[k++];for(let yt=0;yt<ve;yt++)Z[ce++]=tt}else Z.set(C.subarray(k,k+ve),ce),ce+=ve,k+=ve}const Ae=D;for(let ze=0;ze<Ae;ze++){let tt=0;L[U]=Z[ze+tt],tt+=D,L[U+1]=Z[ze+tt],tt+=D,L[U+2]=Z[ze+tt],tt+=D,L[U+3]=Z[ze+tt],U+=4}j--}return L},g=function(C,S,y,D){const L=C[S+3],U=Math.pow(2,L-128)/255;y[D+0]=C[S+0]*U,y[D+1]=C[S+1]*U,y[D+2]=C[S+2]*U,y[D+3]=1},v=function(C,S,y,D){const L=C[S+3],U=Math.pow(2,L-128)/255;y[D+0]=Eo.toHalfFloat(Math.min(C[S+0]*U,65504)),y[D+1]=Eo.toHalfFloat(Math.min(C[S+1]*U,65504)),y[D+2]=Eo.toHalfFloat(Math.min(C[S+2]*U,65504)),y[D+3]=Eo.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const d=h(m),M=d.width,x=d.height,_=p(m.subarray(m.pos),M,x);let A,b,w;switch(this.type){case ei:w=_.length/4;const C=new Float32Array(w*4);for(let y=0;y<w;y++)g(_,y*4,C,y*4);A=C,b=ei;break;case pn:w=_.length/4;const S=new Uint16Array(w*4);for(let y=0;y<w;y++)v(_,y*4,S,y*4);A=S,b=pn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:x,data:A,header:d.string,gamma:d.gamma,exposure:d.exposure,type:b}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case ei:case pn:o.colorSpace=hr,o.minFilter=Dn,o.magFilter=Dn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}}const R=256,Zr=2,ea=2,Xu=4,$u=4,Yu=4,qu=4,Es=4,sl=8,Bi="'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo','NanumGothic',sans-serif";function Pc(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Ln(i=R,e=R){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Ft(i,e){const t=Math.round(la.clamp(i,0,1)*255),n=Math.round(la.clamp(e,0,1)*255);return`rgb(255,${t},${n})`}function to(i,e=2.2,t=null){const n=i.width,r=i.height,s=i.getContext("2d").getImageData(0,0,n,r).data,o=Ln(n,r),a=o.getContext("2d"),c=a.createImageData(n,r),l=t?.cols||1,u=t?.rows||1,f=n/l,h=r/u,p=(g,v)=>(g%v+v)%v;for(let g=0;g<r;g++){const v=g*n,m=Math.min(u-1,Math.floor(g/h)),d=t?Math.floor(m*h):0,M=t?Math.floor((m+1)*h)-1:r-1,x=Math.max(d,g-1)*n,_=Math.min(M,g+1)*n;for(let A=0;A<n;A++){let b,w;if(t){const U=Math.min(l-1,Math.floor(A/f)),k=Math.floor(U*f),F=Math.floor((U+1)*f)-1,O=Math.max(k,A-1),Z=Math.min(F,A+1);b=(s[(v+Z)*4]-s[(v+O)*4])/255,w=(s[(_+A)*4]-s[(x+A)*4])/255}else{const U=p(A+1,n),k=p(A-1,n),F=p(g+1,r),O=p(g-1,r);b=(s[(v+U)*4]-s[(v+k)*4])/255,w=(s[(F*n+A)*4]-s[(O*n+A)*4])/255}let C=-b*e,S=w*e,y=1;const D=Math.hypot(C,S,y)||1;C/=D,S/=D,y/=D;const L=(g*n+A)*4;c.data[L]=Math.round((C*.5+.5)*255),c.data[L+1]=Math.round((S*.5+.5)*255),c.data[L+2]=Math.round((y*.5+.5)*255),c.data[L+3]=255}}return a.putImageData(c,0,0),o}function ar(i,e,t,n,r,s=.08,o=255,a=0){for(let c=0;c<r;c++){const l=n()*e,u=n()*t,f=.6+n()*1.8,h=n()>.5;i.fillStyle=h?`rgba(${o},${o},${o},${s*n()})`:`rgba(${a},${a},${a},${s*n()})`,i.fillRect(l,u,f,f)}}function ki(i,e,{srgb:t=!1,repeat:n=!0}={}){const r=new Tp(i);return t&&(r.colorSpace=Kn),n?(r.wrapS=Xs,r.wrapT=Xs):(r.wrapS=di,r.wrapT=di),r.magFilter=Dn,r.minFilter=Wi,r.generateMipmaps=!0,r.anisotropy=Math.min(16,e?.capabilities?.getMaxAnisotropy?.()||1),r.needsUpdate=!0,r}function nx(){const i=Ln(),e=Ln(),t=Ln();return{A:i,H:e,O:t,a:i.getContext("2d"),h:e.getContext("2d"),o:t.getContext("2d")}}function jt(i,e,t=185,n=.86,r=0){i.a.fillStyle=e,i.a.fillRect(0,0,R,R),i.h.fillStyle=`rgb(${t},${t},${t})`,i.h.fillRect(0,0,R,R),i.o.fillStyle=Ft(n,r),i.o.fillRect(0,0,R,R)}function Yr(i,e,t=32,n=16){const r=i.a,s=i.h;for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<R+t;l+=t){const u=l+c,f=e();f>.5?r.fillStyle=`rgba(255,255,255,${.02+f*.08})`:r.fillStyle=`rgba(55,40,28,${.03+(1-f)*.1})`,r.fillRect(u+1.5,a+1.5,t-3,n-3);const h=Math.round(150+e()*70);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(u+1.5,a+1.5,t-3,n-3)}r.fillStyle="rgba(52,46,40,0.5)",r.fillRect(0,a,R,2),s.fillStyle="rgb(78,78,78)",s.fillRect(0,a,R,2)}for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<R+c;l+=t)r.fillStyle="rgba(52,46,40,0.45)",r.fillRect(l,a,1.6,n),s.fillStyle="rgb(84,84,84)",s.fillRect(l,a,1.6,n)}}function ju(i,e,t=32,n=.32){const r=i.a,s=i.h;for(let o=0;o<R;o+=t)for(let a=0;a<R;a+=t){const c=e();r.fillStyle=c>.5?`rgba(255,255,255,${.02+c*.06})`:`rgba(40,44,48,${.02+(1-c)*.08})`,r.fillRect(a+1,o+1,t-2,t-2);const l=Math.round(150+e()*60);s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(a+1,o+1,t-2,t-2)}r.fillStyle=`rgba(60,62,60,${n})`,s.fillStyle="rgb(82,82,82)";for(let o=0;o<R;o+=t)r.fillRect(0,o,R,2),s.fillRect(0,o,R,2);for(let o=0;o<R;o+=t)r.fillRect(o,0,2,R),s.fillRect(o,0,2,R)}function Ts(i,e,t=64,n=32){const r=i.a,s=i.h;for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<R+t;l+=t){const u=e();r.fillStyle=u>.5?`rgba(255,255,255,${.02+u*.07})`:`rgba(60,55,48,${.03+(1-u)*.09})`,r.fillRect(l+c+2,a+2,t-4,n-4);const f=Math.round(140+e()*65);s.fillStyle=`rgb(${f},${f},${f})`,s.fillRect(l+c+2,a+2,t-4,n-4)}r.fillStyle="rgba(88,82,72,0.4)",r.fillRect(0,a,R,2),s.fillStyle="rgb(72,72,72)",s.fillRect(0,a,R,2)}for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<R+c;l+=t)r.fillStyle="rgba(88,82,72,0.35)",r.fillRect(l,a,2,n),s.fillStyle="rgb(80,80,80)",s.fillRect(l,a,2,n)}}function qr(i,e,t=128,n=!0){const r=i.a,s=i.h;for(let o=0;o<26;o++){const a=e()*R,c=e()*R,l=12+e()*38;r.fillStyle=e()>.5?"rgba(255,252,245,0.08)":"rgba(80,74,66,0.06)",r.beginPath(),r.arc(a,c,l,0,Math.PI*2),r.fill()}if(n){r.strokeStyle="rgba(92,86,76,0.32)",r.lineWidth=2,s.strokeStyle="rgb(95,95,95)",s.lineWidth=2;for(let o=0;o<R;o+=t)r.beginPath(),r.moveTo(0,o),r.lineTo(R,o),r.stroke(),r.beginPath(),r.moveTo(o,0),r.lineTo(o,R),r.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(R,o),s.stroke(),s.beginPath(),s.moveTo(o,0),s.lineTo(o,R),s.stroke()}}function Ku(i,e){const t=i.a,n=i.h;for(let r=0;r<R;r+=16)t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(r,0,6,R),t.fillStyle="rgba(30,36,40,0.18)",t.fillRect(r+10,0,5,R),n.fillStyle="rgb(226,226,226)",n.fillRect(r,0,6,R),n.fillStyle="rgb(134,134,134)",n.fillRect(r+10,0,5,R);for(let r=0;r<16;r++)t.fillStyle=`rgba(70,64,56,${.04+e()*.05})`,t.fillRect(e()*R,0,3+e()*5,R)}function ni(i,e){const t=i.a;for(let n=0;n<10;n++){const r=e()*R,s=4+e()*10,o=90+e()*110,a=t.createLinearGradient(0,o,0,R);a.addColorStop(0,"rgba(54,48,40,0)"),a.addColorStop(.3,`rgba(54,48,40,${.035+e()*.05})`),a.addColorStop(1,"rgba(40,36,30,0.02)"),t.fillStyle=a,t.fillRect(r,o,s,R-o)}}function Nt(i,e,t,n,r,s={}){const{a:o,h:a,o:c}=i,l=s.frameW??6,u=s.frame??"#4a4138",f=s.frameHi??"#8d8475",h=s.mullionsX??1,p=s.mullionsY??0,g=s.glass??["#9cb7cf","#587792","#31485c"];o.fillStyle=u,o.fillRect(e-l,t-l,n+2*l,r+2*l),o.fillStyle=f,o.fillRect(e-l,t-l,n+2*l,2),o.fillRect(e-l,t-l,2,r+2*l);const v=o.createLinearGradient(0,t,0,t+r);v.addColorStop(0,g[0]),v.addColorStop(.45,g[1]),v.addColorStop(1,g[2]),o.fillStyle=v,o.fillRect(e,t,n,r),o.save(),o.beginPath(),o.rect(e,t,n,r),o.clip(),o.globalAlpha=.16,o.fillStyle="#eaf4ff";const m=e+n*(.12+(s.streak??.18)*n);if(o.beginPath(),o.moveTo(m,t),o.lineTo(m+n*.22,t),o.lineTo(m-n*.14,t+r),o.lineTo(m-n*.36,t+r),o.closePath(),o.fill(),o.globalAlpha=.12,o.fillStyle="#0b1723",o.fillRect(e,t+r*.7,n,r*.3),s.warm){const d=o.createLinearGradient(0,t,0,t+r);d.addColorStop(0,"rgba(247,214,154,0.72)"),d.addColorStop(.5,"rgba(208,142,74,0.5)"),d.addColorStop(1,"rgba(92,58,34,0.5)"),o.fillStyle=d,o.fillRect(e,t,n,r),o.globalAlpha=.35,o.fillStyle="#3a2a1c";for(let M=t+r*.4;M<t+r;M+=26)o.fillRect(e+4,M,n-8,3)}if(o.restore(),c.fillStyle=Ft(.46,.38),c.fillRect(e-l,t-l,n+2*l,r+2*l),c.fillStyle=Ft(.08,.65),c.fillRect(e,t,n,r),s.blinds){const d=r*(.26+(s.blindDepth??.2)*.25);o.fillStyle=s.blindColor||"rgba(226,224,216,0.8)",o.fillRect(e,t,n,d);for(let M=t+4;M<t+d;M+=7)o.fillStyle="rgba(74,80,86,0.32)",o.fillRect(e,M,n,1.6);c.fillStyle=Ft(.55,.1),c.fillRect(e,t,n,d)}if(s.curtain){o.fillStyle=s.curtain;const d=n*.23;o.fillRect(e,t,d,r),o.fillRect(e+n-d,t,d,r),o.fillStyle="rgba(60,48,36,0.18)";for(let M=1;M<4;M++)o.fillRect(e+d*M/4,t,2,r),o.fillRect(e+n-d+d*M/4,t,2,r);c.fillStyle=Ft(.85,0),c.fillRect(e,t,d,r),c.fillRect(e+n-d,t,d,r)}o.fillStyle=u;for(let d=1;d<=h;d++){const M=e+n*d/(h+1);o.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);o.fillRect(e,M-l/2,n,l-1)}c.fillStyle=Ft(.46,.38);for(let d=1;d<=h;d++){const M=e+n*d/(h+1);c.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);c.fillRect(e,M-l/2,n,l-1)}a.fillStyle="rgb(54,54,54)",a.fillRect(e,t,n,r),a.fillStyle="rgb(208,208,208)",a.fillRect(e-l,t-l,n+2*l,4),a.fillRect(e-l,t-l,4,r+2*l),a.fillRect(e+n+l-4,t-l,4,r+2*l),a.fillRect(e-l,t+r+l-4,n+2*l,4);for(let d=1;d<=h;d++){const M=e+n*d/(h+1);a.fillStyle="rgb(196,196,196)",a.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);a.fillStyle="rgb(196,196,196)",a.fillRect(e,M-l/2,n,l-1)}if(s.sill!==!1&&(o.fillStyle=s.sillColor||"#b8ae9e",o.fillRect(e-l-4,t+r+l,n+2*l+8,7),o.fillStyle="rgba(36,30,24,0.24)",o.fillRect(e-l-4,t+r+l+7,n+2*l+8,5),a.fillStyle="rgb(224,224,224)",a.fillRect(e-l-4,t+r+l,n+2*l+8,7),c.fillStyle=Ft(.72,.05),c.fillRect(e-l-4,t+r+l,n+2*l+8,7)),s.ac){let x=e+n-44+4,_=t+r+l+16;if(_+32>R-8&&(_=Math.max(t+6,t+r-32-8),x=e>62?e-l-44-6:e+n+l+4),x>=4&&x+44<=R-4){o.fillStyle="rgba(30,26,22,0.25)",o.fillRect(x+3,_+4,44,32),o.fillStyle="#dddcd6",o.fillRect(x,_,44,32),o.fillStyle="#b9b9b3",o.fillRect(x+2,_+2,40,3),o.strokeStyle="rgba(70,74,78,0.6)",o.lineWidth=1.6;for(let A=_+9;A<_+32-4;A+=5)o.beginPath(),o.moveTo(x+6,A),o.lineTo(x+44-6,A),o.stroke();o.beginPath(),o.arc(x+44-12,_+32/2+1,7,0,Math.PI*2),o.stroke(),a.fillStyle="rgb(225,225,225)",a.fillRect(x,_,44,32),c.fillStyle=Ft(.42,.35),c.fillRect(x,_,44,32)}}}const Ho="#e1ddd5",jr="#eae4dd",Zu="#e7e4dd",ws="#e7e1d6",ol="#e4dfd5",Ju="#d6dade";function ix(i,e,t){const n=nx(),{a:r,h:s,o}=n;if(i==="office")if(e===0)jt(n,"#4f585f",175,.46,.38),Nt(n,12,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.45,blindDepth:.2,warm:t()>.78,sill:!1,streak:t()}),Nt(n,134,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.55,blindDepth:.3,warm:t()>.74,sill:!1,streak:t()}),r.fillStyle="rgba(38,45,52,0.42)",r.fillRect(0,222,R,34),s.fillStyle="rgb(150,150,150)",s.fillRect(0,222,R,34),o.fillStyle=Ft(.32,.55),o.fillRect(0,222,R,34),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(126,0,4,222);else if(e===1)jt(n,Ho,182,.84,0),qr(n,t,128,!0),r.fillStyle="rgba(255,255,255,0.12)",r.fillRect(0,24,R,4),Nt(n,22,70,212,112,{frame:"#454d54",frameHi:"#9aa3a8",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.35,blindDepth:.35,curtain:t()>.7?"rgba(236,228,208,0.5)":null,sillColor:"#a9a69e",ac:t()>.45,warm:t()>.86}),r.fillStyle="rgba(78,82,84,0.25)",r.fillRect(0,224,R,32),s.fillStyle="rgb(110,110,110)",s.fillRect(0,224,R,4),ni(n,t);else if(e===2){jt(n,Ju,178,.5,.36);for(let a=0;a<R;a+=64)r.fillStyle="rgba(40,46,52,0.1)",r.fillRect(a,0,3,R),s.fillStyle="rgb(150,150,150)",s.fillRect(a,0,3,R);Nt(n,26,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,blindDepth:.22,warm:t()>.8,sill:!1}),Nt(n,138,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.6,blindDepth:.15,warm:t()>.72,sill:!1}),r.fillStyle="rgba(30,34,38,0.3)",r.fillRect(0,0,R,8),r.fillRect(0,R-8,R,8)}else jt(n,ol,188,.82,0),Ts(n,t,64,32),Nt(n,40,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.55?"rgba(232,222,202,0.48)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.88}),Nt(n,150,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.35,curtain:t()>.6?"rgba(226,218,202,0.42)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.85}),ni(n,t);else if(i==="commercial")e===0?(jt(n,jr,180,.9,0),Yr(n,t,32,16),Nt(n,30,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.4,blindDepth:.3,curtain:t()>.6?"rgba(238,230,214,0.5)":null,sillColor:"#c5b8a2",ac:t()>.35,warm:t()>.86}),Nt(n,138,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.55,blindDepth:.2,curtain:t()>.5?"rgba(236,226,208,0.45)":null,sillColor:"#c5b8a2",ac:!1,warm:t()>.8}),r.fillStyle="rgba(92,84,72,0.25)",r.fillRect(0,224,R,6),ni(n,t)):e===1?(jt(n,Zu,184,.78,0),ju(n,t,32,.32),Nt(n,28,46,196,126,{frame:"#636b70",frameHi:"#b9c0c4",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.5,blindDepth:.22,curtain:t()>.5?"rgba(240,232,214,0.45)":null,sillColor:"#b9b6ae",ac:t()>.3,warm:t()>.84}),r.fillStyle="#7c8287",r.fillRect(244,0,6,R),s.fillStyle="rgb(215,215,215)",s.fillRect(244,0,6,R),ni(n,t)):e===2?(jt(n,ws,182,.88,0),qr(n,t,128,!1),Nt(n,30,44,96,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.6,curtain:"rgba(244,236,216,0.5)",sillColor:"#cfc5b1",ac:t()>.4,warm:t()>.86}),Nt(n,152,44,72,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,226,200,0.48)":null,sillColor:"#cfc5b1",warm:t()>.84}),r.fillStyle="rgba(110,100,84,0.16)",r.fillRect(0,11,R,5),ni(n,t)):(jt(n,"#dfddd7",182,.82,0),r.fillStyle="rgba(70,78,86,0.4)",r.fillRect(16,20,224,34),s.fillStyle="rgb(190,190,190)",s.fillRect(16,20,224,34),Nt(n,16,54,224,140,{frame:"#4e555b",frameHi:"#9a9fa4",frameW:6,mullionsX:3,mullionsY:0,blinds:t()>.4,blindDepth:.34,warm:t()>.8,curtain:t()>.65?"rgba(240,231,212,0.4)":null}),r.fillStyle="rgba(96,92,84,0.28)",r.fillRect(0,206,R,16),ni(n,t));else if(i==="apartment")if(e===0){jt(n,ws,184,.86,0),r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(0,0,R,18),r.fillStyle="rgba(92,82,68,0.22)",r.fillRect(0,R-42,R,16),s.fillStyle="rgb(220,220,220)",s.fillRect(0,0,R,14),s.fillRect(0,R-42,R,12),Nt(n,50,40,156,128,{frame:"#e4dccb",frameHi:"#faf7ee",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.35?"rgba(244,236,218,0.52)":null,blinds:!1,sillColor:"#c8bca7",ac:t()>.42,warm:t()>.87}),r.fillStyle="#7d766a",r.fillRect(8,176,R-16,4);for(let a=14;a<R-10;a+=17)r.fillRect(a,176,2.4,46);s.fillStyle="rgb(212,212,212)",s.fillRect(8,176,R-16,4)}else if(e===1)jt(n,Ho,182,.85,0),qr(n,t,128,!0),Nt(n,18,66,220,106,{frame:"#d9d2c3",frameHi:"#f5f1e6",frameW:7,mullionsX:2,mullionsY:0,curtain:t()>.3?"rgba(240,232,212,0.48)":null,blinds:t()>.6,sillColor:"#bfb6a4",ac:t()>.4,warm:t()>.9}),r.fillStyle="rgba(86,78,66,0.2)",r.fillRect(0,0,R,14),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,R,12);else if(e===2){jt(n,Zu,182,.8,0),ju(n,t,32,.22),Nt(n,34,40,108,132,{frame:"#e2dbce",frameHi:"#f8f5ec",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(242,234,214,0.5)",sillColor:"#c4bba8",warm:t()>.86}),Nt(n,164,40,58,184,{frame:"#5c6470",frameHi:"#a8b0b8",frameW:5,mullionsX:0,mullionsY:1,glass:["#a9c1d4","#65849c","#3c5568"],sill:!1,blinds:!1}),r.fillStyle="#8a8377",r.fillRect(12,232,R-24,4);for(let a=18;a<R-12;a+=16)r.fillRect(a,196,2.4,36);r.fillRect(12,194,R-24,4)}else jt(n,ws,184,.88,0),Nt(n,28,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(240,230,208,0.48)",sillColor:"#c7bba5",ac:t()>.3,warm:t()>.87}),Nt(n,144,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(236,228,212,0.42)":null,sillColor:"#c7bba5",warm:t()>.85}),ni(n,t);else if(i==="house")e===0?(jt(n,jr,180,.9,0),Yr(n,t,24,12),Nt(n,74,54,108,122,{frame:"#e9e4d8",frameHi:"#fbf9f2",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.5)":null,sillColor:"#cfc6b5",ac:t()>.4,warm:t()>.85}),r.fillStyle="#8a7b68",r.fillRect(58,188,140,7),s.fillStyle="rgb(220,220,220)",s.fillRect(58,188,140,7),ni(n,t)):e===1?(jt(n,ws,184,.9,0),qr(n,t,128,!1),Nt(n,48,50,160,120,{frame:"#777c7f",frameHi:"#b9bfc2",frameW:6,mullionsX:1,mullionsY:0,blinds:t()>.5,blindDepth:.32,curtain:t()>.5?"rgba(242,232,210,0.45)":null,sillColor:"#bdb5a6",ac:t()>.35,warm:t()>.84}),r.fillStyle="rgba(84,78,68,0.2)",r.fillRect(0,R-14,R,14),ni(n,t)):e===2?(jt(n,Ho,183,.88,0),Ts(n,t,64,32),Nt(n,28,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,230,212,0.45)":null,sillColor:"#b9b2a4",ac:t()>.45,warm:t()>.84}),Nt(n,148,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.35,sillColor:"#b9b2a4",warm:t()>.88}),r.fillStyle="rgba(120,132,140,0.28)",r.fillRect(0,196,R,8),ni(n,t)):(jt(n,jr,180,.9,0),Yr(n,t,32,16),r.fillStyle="rgba(105,96,84,0.28)",r.fillRect(0,184,R,22),s.fillStyle="rgb(150,150,150)",s.fillRect(0,184,R,22),Nt(n,72,48,112,108,{frame:"#e4dfd3",frameHi:"#f9f6ee",frameW:6,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.55)":null,sillColor:"#c6bca9",warm:t()>.86}),r.fillStyle="#8e8371",r.fillRect(58,170,142,6),r.fillStyle="#5a6166",r.fillRect(198,196,38,56),ni(n,t));else if(i==="hanok"){jt(n,"#e8e1d3",184,.9,0);const a=e===3?"#4f3424":"#5b3c2a";if(e===0||e===3){r.fillStyle=a,r.fillRect(0,0,20,R),r.fillRect(R-20,0,20,R),r.fillStyle="#6b4630",r.fillRect(0,0,R,18),r.fillRect(0,R-22,R,22),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,20,R),s.fillRect(R-20,0,20,R),o.fillStyle=Ft(.62,.02),o.fillRect(0,0,20,R),o.fillRect(R-20,0,20,R);const c=28,l=28,u=200,f=196;r.fillStyle=a,r.fillRect(c,l,u,f),r.fillStyle="#f1e9d9",r.fillRect(c+7,l+7,u-14,f-14),r.strokeStyle=e===3?"#4a3022":"#60412c",r.lineWidth=5;for(let h=c+7;h<=c+u-7;h+=25)r.beginPath(),r.moveTo(h,l+7),r.lineTo(h,l+f-7),r.stroke();for(let h=l+7;h<=l+f-7;h+=24)r.beginPath(),r.moveTo(c+7,h),r.lineTo(c+u-7,h),r.stroke();r.fillStyle=a,r.fillRect(c+u/2-5,l,10,f),s.fillStyle="rgb(64,64,64)",s.fillRect(c+7,l+7,u-14,f-14),s.fillStyle="rgb(206,206,206)";for(let h=c+7;h<=c+u-7;h+=25)s.fillRect(h-3,l+7,6,f-14);for(let h=l+7;h<=l+f-7;h+=24)s.fillRect(c+7,h-3,u-14,6);o.fillStyle=Ft(.9,0),o.fillRect(c+9,l+9,u-18,f-18)}else r.fillStyle=a,r.fillRect(0,0,R,22),r.fillRect(0,R-24,R,16),r.fillRect(0,102,R,12),r.fillRect(0,0,16,R),r.fillRect(R-16,0,16,R),e===2&&(r.fillStyle="rgba(120,112,100,0.24)",r.fillRect(0,R-70,R,46),Ts(n,t,64,32),r.fillStyle="rgba(232,225,211,0.72)",r.fillRect(16,22,R-32,106)),s.fillStyle="rgb(205,205,205)",s.fillRect(0,0,R,22),s.fillRect(0,0,16,R),s.fillRect(R-16,0,16,R),Nt(n,64,132,128,84,{frame:a,frameHi:"#8a6a4e",frameW:5,mullionsX:3,mullionsY:2,glass:["#e8dfcd","#cdbfa5","#9d8c72"],sill:!1,warm:!1})}else if(i==="church")if(e===0){jt(n,ol,188,.88,0),Ts(n,t,64,32);const a=90,c=76,l=36,u=196,f=(p,g=0)=>{p.beginPath(),p.moveTo(a-g,l+u),p.lineTo(a-g,l+c/2),p.arc(a+c/2,l+c/2,c/2+g,Math.PI,0),p.lineTo(a+c+g,l+u),p.closePath()};r.fillStyle="#6f675b",f(r,9),r.fill(),s.fillStyle="rgb(214,214,214)",f(s,9),s.fill();const h=r.createLinearGradient(a,l,a,l+u);h.addColorStop(0,"#6d8fb0"),h.addColorStop(.5,"#4a6582"),h.addColorStop(1,"#8a5560"),r.fillStyle=h,f(r,0),r.fill(),r.strokeStyle="#5f574b",r.lineWidth=4,r.beginPath(),r.moveTo(a+c/2,l+2),r.lineTo(a+c/2,l+u),r.moveTo(a,l+106),r.lineTo(a+c,l+106),r.stroke(),s.fillStyle="rgb(60,60,60)",f(s,0),s.fill(),o.fillStyle=Ft(.14,.45),f(o,0),o.fill()}else if(e===1)jt(n,"#e9e5dc",186,.9,0),r.fillStyle="rgba(92,88,78,0.35)",r.fillRect(0,0,R,12),r.fillRect(0,R-16,R,16),Nt(n,82,32,92,180,{frame:"#6f6a61",frameHi:"#a9a49a",frameW:6,mullionsX:1,mullionsY:2,glass:["#7d9db9","#4f6d8b","#6a5260"],sill:!1,warm:t()>.7}),r.fillStyle="rgba(120,110,96,0.15)",r.fillRect(0,224,R,32);else if(e===2)jt(n,jr,181,.9,0),Yr(n,t,32,16),Nt(n,80,30,96,188,{frame:"#40362f",frameHi:"#82766b",frameW:6,mullionsX:1,mullionsY:3,glass:["#85a6bf","#56728b","#3d4e5e"],sill:!1,warm:t()>.75});else{jt(n,ol,188,.86,0),Ts(n,t,64,32),r.fillStyle="#6e675c",r.beginPath(),r.arc(128,128,74,0,Math.PI*2),r.fill(),s.fillStyle="rgb(208,208,208)",s.beginPath(),s.arc(128,128,74,0,Math.PI*2),s.fill();const a=r.createRadialGradient(128,128,8,128,128,62);a.addColorStop(0,"#8faac0"),a.addColorStop(1,"#46607a"),r.fillStyle=a,r.beginPath(),r.arc(128,128,62,0,Math.PI*2),r.fill(),r.strokeStyle="#5d574e",r.lineWidth=4,r.beginPath(),r.moveTo(128,66),r.lineTo(128,190),r.moveTo(66,128),r.lineTo(190,128),r.stroke(),s.fillStyle="rgb(58,58,58)",s.beginPath(),s.arc(128,128,62,0,Math.PI*2),s.fill(),o.fillStyle=Ft(.14,.45),o.beginPath(),o.arc(128,128,62,0,Math.PI*2),o.fill()}else if(i==="school")if(e===0)jt(n,Ho,184,.86,0),qr(n,t,128,!0),Nt(n,20,70,216,110,{frame:"#505b62",frameHi:"#a3adb3",frameW:6,mullionsX:2,mullionsY:1,blinds:t()>.4,warm:t()>.85}),r.fillStyle="rgba(90,86,76,0.24)",r.fillRect(0,218,R,38),s.fillStyle="rgb(112,112,112)",s.fillRect(0,218,R,4);else if(e===1)jt(n,jr,180,.9,0),Yr(n,t,32,16),r.fillStyle="rgba(236,233,225,0.65)",r.fillRect(0,0,R,22),r.fillRect(0,206,R,18),s.fillStyle="rgb(196,196,196)",s.fillRect(0,0,R,22),Nt(n,30,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.45,warm:t()>.88}),Nt(n,136,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(240,232,214,0.45)":null});else if(e===2)jt(n,ws,184,.88,0),r.fillStyle="rgba(250,248,240,0.3)",r.fillRect(0,0,R,16),Nt(n,26,52,204,132,{frame:"#6d7478",frameHi:"#b4bbbf",frameW:7,mullionsX:2,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(242,234,214,0.4)":null}),r.fillStyle="rgba(104,98,86,0.22)",r.fillRect(0,222,R,34);else{jt(n,Ju,180,.58,.28);for(let a=0;a<R;a+=64)r.fillStyle="rgba(50,56,62,0.12)",r.fillRect(a,0,2,R);Nt(n,32,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,warm:t()>.8,sill:!1}),Nt(n,140,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.45,warm:t()>.82,sill:!1})}else if(e===0)jt(n,"#d2d7db",182,.52,.28),Ku(n,t),Nt(n,24,46,208,56,{frame:"#3f484e",frameHi:"#8b969d",frameW:5,mullionsX:3,mullionsY:0,sillColor:"#9fa6ab",warm:t()>.85}),r.fillStyle="rgba(70,78,84,0.3)",r.fillRect(0,R-22,R,22),s.fillStyle="rgb(180,180,180)",s.fillRect(0,R-22,R,22);else if(e===1){jt(n,"#dad9d3",184,.72,.12),qr(n,t,128,!0);for(let a=0;a<3;a++)Nt(n,28+a*70,66,54,42,{frame:"#515960",frameHi:"#a6afb4",frameW:4,mullionsX:1,mullionsY:0,sillColor:"#a8a69d",warm:t()>.88});r.fillStyle="rgba(84,86,82,0.2)",r.fillRect(0,150,R,6)}else if(e===2)jt(n,jr,180,.9,0),Yr(n,t,32,16),Nt(n,26,48,200,132,{frame:"#3f474c",frameHi:"#8b969c",frameW:6,mullionsX:4,mullionsY:2,sillColor:"#b3a999",warm:t()>.86}),ni(n,t);else{jt(n,"#d4d9dc",182,.5,.3),Ku(n,t),r.fillStyle="#7d858a",r.fillRect(60,96,136,150),r.strokeStyle="rgba(46,52,56,0.4)",r.lineWidth=2;for(let a=104;a<244;a+=10)r.beginPath(),r.moveTo(62,a),r.lineTo(194,a),r.stroke();s.fillStyle="rgb(198,198,198)",s.fillRect(60,96,136,150),r.fillStyle="rgba(30,34,38,0.4)",r.fillRect(56,90,144,7),Nt(n,30,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1}),Nt(n,154,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1})}return ar(r,R,R,t,280,.045),n}const rx=6;function al(i,e=rx){const t=i.getContext("2d");t.drawImage(i,e,0,1,R,0,0,e,R),t.drawImage(i,R-e-1,0,1,R,R-e,0,e,R),t.drawImage(i,0,e,R,1,0,0,R,e),t.drawImage(i,0,R-e-1,R,1,0,R-e,R,e)}function sx(i){const e=R*Zr,t=R*ea,n=Ln(e,t),r=Ln(e,t),s=Ln(e,t),o=n.getContext("2d"),a=r.getContext("2d"),c=s.getContext("2d");for(let u=0;u<Zr*ea;u++){const f=Pc(i.charCodeAt(0)*733+i.length*59+u*1013+7),h=ix(i,u,f);al(h.A),al(h.H),al(h.O);const p=u%Zr,g=Math.floor(u/Zr);o.drawImage(h.A,p*R,g*R),a.drawImage(h.H,p*R,g*R),c.drawImage(h.O,p*R,g*R)}return{albedo:n,height:r,orm:s,normalCanvas:to(r,i==="commercial"||i==="house"||i==="office"?2.2:1.8,{cols:Zr,rows:ea})}}function ox(i,e,t,n,r,s,o,a,c,l={}){const{warm:u=!0,shelf:f=!0,frame:h="#2e3336",frameHi:p="#5b6368",frameRough:g=.44,frameMetal:v=.4,glass:m=["#7f9cb4","#4d6a82","#2c4052"],warmColors:d=["rgba(246,214,154,0.78)","rgba(205,140,76,0.55)","rgba(78,50,30,0.62)"],emissiveWarm:M=["rgba(255,222,164,0.92)","rgba(228,158,86,0.55)","rgba(120,74,38,0.2)"],shelfGap:x=26,shelfPalette:_=["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:A=!1,poster:b=!0,transom:w=!1}=l;i.fillStyle=h,i.fillRect(r-5,s-5,o+10,a+10),i.fillStyle=p,i.fillRect(r-5,s-5,o+10,2),i.fillRect(r-5,s-5,2,a+10);const C=i.createLinearGradient(0,s,0,s+a);if(C.addColorStop(0,m[0]),C.addColorStop(.48,m[1]),C.addColorStop(1,m[2]),i.fillStyle=C,i.fillRect(r,s,o,a),u){const U=i.createLinearGradient(0,s,0,s+a);U.addColorStop(0,d[0]),U.addColorStop(.5,d[1]),U.addColorStop(1,d[2]),i.fillStyle=U,i.fillRect(r,s,o,a)}const S=o>140?[r+o/3,r+2*o/3]:o>58?[r+o/2]:[],y=w?s+a*.2:null;i.save(),i.beginPath(),i.rect(r,s,o,a),i.clip(),i.globalAlpha=.18,i.fillStyle="#eef7ff";const D=r+o*(.15+c()*.25);if(i.beginPath(),i.moveTo(D,s),i.lineTo(D+o*.2,s),i.lineTo(D-o*.12,s+a),i.lineTo(D-o*.34,s+a),i.closePath(),i.fill(),i.globalAlpha=1,u){i.fillStyle="rgba(255,246,220,0.42)";const U=Math.max(1,Math.round(o/80));for(let k=0;k<U;k++){const F=o/(U*2);i.fillRect(r+(k+.5)*o/U-F/2,s+5,F,4)}}if(A)for(let U=r+o*.28;U<r+o-12;U+=o*.44)i.strokeStyle="rgba(30,26,22,0.55)",i.lineWidth=1.4,i.beginPath(),i.moveTo(U,s),i.lineTo(U,s+22),i.stroke(),i.fillStyle="rgba(255,232,184,0.85)",i.beginPath(),i.arc(U,s+25,5.5,0,Math.PI*2),i.fill(),i.fillStyle="rgba(60,44,28,0.75)",i.fillRect(U-6,s+18,12,3);if(f){const U=u?"rgba(60,38,22,0.42)":"rgba(40,48,52,0.38)";i.fillStyle=U;for(let F=s+a*.36;F<s+a-8;F+=x){i.fillRect(r+6,F,o-12,3);for(let O=r+10;O<r+o-16;O+=14+c()*10){const Z=8+c()*12;i.fillStyle=_[Math.floor(c()*_.length)],i.fillRect(O,F-Z,8+c()*5,Z)}i.fillStyle=U}i.fillStyle="rgba(40,28,20,0.34)",i.fillRect(r,s+a*.82,o,a*.18),i.fillStyle="rgba(32,24,18,0.4)";const k=r+o*(.55+c()*.2);i.fillRect(k,s+a*.68,o*.18,a*.14),i.fillRect(k+o*.04,s+a*.62,o*.09,a*.07)}b&&c()>.15&&(i.fillStyle="rgba(246,236,212,0.55)",i.fillRect(r+o*.1,s+a*.1,o*.2,a*.22),i.fillStyle=_[0],i.fillRect(r+o*.12,s+a*.14,o*.16,a*.06)),i.restore(),i.strokeStyle=h,i.lineWidth=6,i.strokeRect(r-2,s-2,o+4,a+4),i.fillStyle=h;for(const U of S)i.fillRect(U-3,s,6,a);y!==null&&i.fillRect(r,y-3,o,6),e.fillStyle="rgb(54,54,54)",e.fillRect(r,s,o,a),e.fillStyle="rgb(212,212,212)";const L=5;e.fillRect(r-L,s-L,o+2*L,L),e.fillRect(r-L,s-L,L,a+2*L),e.fillRect(r+o,s-L,L,a+2*L),e.fillRect(r-L,s+a,o+2*L,L);for(const U of S)e.fillRect(U-3,s,6,a);y!==null&&e.fillRect(r,y-3,o,6),t.fillStyle=Ft(g,v),t.fillRect(r-L,s-L,o+2*L,a+2*L),t.fillStyle=Ft(.09,.62),t.fillRect(r,s,o,a),t.fillStyle=Ft(g,v);for(const U of S)t.fillRect(U-3,s,6,a);if(y!==null&&t.fillRect(r,y-3,o,6),n){if(u){const U=n.createLinearGradient(0,s,0,s+a);U.addColorStop(0,M[0]),U.addColorStop(.55,M[1]),U.addColorStop(1,M[2]),n.fillStyle=U,n.fillRect(r,s,o,a),n.fillStyle="rgba(40,20,6,0.36)";for(let F=s+a*.36;F<s+a-8;F+=x)n.fillRect(r+6,F,o-12,3);n.fillStyle="rgba(255,246,220,0.6)";const k=Math.max(1,Math.round(o/80));for(let F=0;F<k;F++){const O=o/(k*2);n.fillRect(r+(F+.5)*o/k-O/2,s+5,O,4)}}else n.fillStyle="rgba(150,176,196,0.14)",n.fillRect(r,s,o,a);n.fillStyle="rgba(18,16,14,0.85)",n.fillRect(r-6,s-6,6,a+12),n.fillRect(r+o,s-6,6,a+12);for(const U of S)n.fillRect(U-3,s-6,6,a+12);y!==null&&n.fillRect(r,y-3,o,6)}}function ax(i,e,t,n,r,s,o,a,c){const u=Math.max(3,o-5);for(let h=n,p=0;h<n+s-.5;h+=14,p++){const g=Math.min(14,n+s-h);i.fillStyle=a[p%a.length],i.fillRect(h,r,g,u),i.beginPath(),i.arc(h+g/2,r+u,g/2,0,Math.PI),i.fill()}const f=i.createLinearGradient(0,r,0,r+o);f.addColorStop(0,"rgba(255,255,255,0.2)"),f.addColorStop(.4,"rgba(255,255,255,0)"),f.addColorStop(1,"rgba(0,0,0,0.24)"),i.fillStyle=f,i.fillRect(n,r,s,o),i.fillStyle="rgba(28,22,16,0.3)",i.fillRect(n,r+o,s,4),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(n,r,s,2),e.fillStyle="rgb(206,206,206)",e.fillRect(n,r,s,o),t.fillStyle=Ft(.88,0),t.fillRect(n,r,s,o+4)}function lx(i,e,t,n,r,s,o,a,c={}){const u=236-s,{frame:f="#2e3336",frameHi:h="#5b6368",frameRough:p=.44,frameMetal:g=.4,glass:v=["#86a4ba","#506f88","#34495c"],glassRough:m=.13,glassMetal:d=.5,panel:M="#4a5054",handle:x="#c9b27a",double:_=!1,warm:A=!0}=c,b=s+6,w=u*(_?.56:.62),C=r+4,S=o-8,y=_?5:0,D=_?2:1,L=(S-y*(D-1))/D,U=b+w+3,k=u-w-12;i.fillStyle=f,i.fillRect(r-4,s-4,o+8,u+6),i.fillStyle=h,i.fillRect(r-4,s-4,o+8,2),i.fillRect(r-4,s-4,2,u+6),_&&i.fillRect(C+L,s-4,y,u+6);for(let F=0;F<D;F++){const O=C+F*(L+y),Z=i.createLinearGradient(0,b,0,b+w);if(Z.addColorStop(0,v[0]),Z.addColorStop(.5,v[1]),Z.addColorStop(1,v[2]),i.fillStyle=Z,i.fillRect(O,b,L,w),A){const ce=i.createLinearGradient(0,b,0,b+w);ce.addColorStop(0,"rgba(248,216,156,0.44)"),ce.addColorStop(1,"rgba(110,72,40,0.3)"),i.fillStyle=ce,i.fillRect(O,b,L,w)}i.fillStyle=M,i.fillRect(O,U,L,k),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(O+3,U+4,Math.max(2,L-6),4);const j=_?F===0?O+L-12:O+8:O+L-12;i.fillStyle=x,i.fillRect(j,b+w*.72,4,22)}e.fillStyle="rgb(196,196,196)",e.fillRect(r-4,s-4,o+8,5),e.fillRect(r-4,s-4,5,u+6),e.fillRect(r+o-1,s-4,5,u+6),e.fillRect(r-4,233,o+8,5),_&&e.fillRect(C+L,s-4,y,u+6),e.fillStyle="rgb(70,70,70)";for(let F=0;F<D;F++){const O=C+F*(L+y);e.fillRect(O,b,L,w)}e.fillStyle="rgb(150,150,150)";for(let F=0;F<D;F++){const O=C+F*(L+y);e.fillRect(O,U,L,k)}e.fillStyle="rgb(214,214,214)";for(let F=0;F<D;F++){const O=C+F*(L+y),Z=_?F===0?O+L-12:O+8:O+L-12;e.fillRect(Z,b+w*.72,4,22)}t.fillStyle=Ft(p,g),t.fillRect(r-4,s-4,o+8,u+6),t.fillStyle=Ft(m,d);for(let F=0;F<D;F++){const O=C+F*(L+y);t.fillRect(O,b,L,w)}t.fillStyle=Ft(.58,.06);for(let F=0;F<D;F++){const O=C+F*(L+y);t.fillRect(O,U,L,k)}t.fillStyle=Ft(p,g),_&&t.fillRect(C+L,s-4,y,u+6),t.fillStyle=Ft(.28,.88);for(let F=0;F<D;F++){const O=C+F*(L+y),Z=_?F===0?O+L-12:O+8:O+L-12;t.fillRect(Z,b+w*.72,4,22)}if(n){for(let F=0;F<D;F++){const O=C+F*(L+y);n.fillStyle=A?"rgba(255,208,140,0.52)":"rgba(150,176,196,0.18)",n.fillRect(O,b,L,w)}n.fillStyle="rgba(16,14,12,0.8)",n.fillRect(r-4,s-4,o+8,4),n.fillRect(r-4,s-4,4,u),n.fillRect(r+o,s-4,4,u),n.fillRect(r-4,232,o+8,4),_&&n.fillRect(C+L,s-4,y,u+6)}}const Qu=[{frame:"#2e3336",frameHi:"#5e676d",frameRough:.44,frameMetal:.4,glass:["#86a6c0","#52718a","#2e4356"],doorGlass:["#8aa8be","#53718a","#34495c"],panel:"#4a5054",handle:"#c9b27a",warmColors:["rgba(248,218,160,0.8)","rgba(208,144,78,0.56)","rgba(82,52,30,0.6)"],emissiveWarm:["rgba(255,224,168,0.92)","rgba(230,160,88,0.55)","rgba(122,76,38,0.2)"],shelfGap:26,shelfPalette:["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:!0,double:!1,transom:!1,warm:!0,awnings:[{x:8,y:68,w:154,h:16,colors:["#b6402f","#efe4cf"]}]},{frame:"#33443c",frameHi:"#627a70",frameRough:.42,frameMetal:.3,glass:["#8fb2aa","#587e78","#324f4c"],doorGlass:["#8fb0a6","#577d76","#344f4a"],panel:"#5a5f52",handle:"#b9bcc0",warmColors:["rgba(250,222,164,0.74)","rgba(214,158,92,0.5)","rgba(92,62,36,0.56)"],emissiveWarm:["rgba(255,226,172,0.9)","rgba(232,168,96,0.5)","rgba(128,82,42,0.2)"],shelfGap:22,shelfPalette:["rgba(236,206,156,0.72)","rgba(176,112,72,0.62)","rgba(238,224,196,0.68)","rgba(210,150,120,0.58)"],lamps:!1,double:!1,transom:!1,warm:!0,awnings:[]},{frame:"#7c8389",frameHi:"#ccd2d6",frameRough:.38,frameMetal:.55,glass:["#98b8cc","#60849c","#3c5568"],doorGlass:["#9abbd0","#63869e","#3e586c"],panel:"#6b7276",handle:"#d8dce0",warmColors:["rgba(250,236,206,0.72)","rgba(220,180,124,0.46)","rgba(110,84,54,0.5)"],emissiveWarm:["rgba(255,238,198,0.88)","rgba(236,190,128,0.48)","rgba(140,100,56,0.18)"],shelfGap:30,shelfPalette:["rgba(238,228,196,0.72)","rgba(214,84,74,0.6)","rgba(120,164,126,0.62)","rgba(240,206,96,0.66)"],lamps:!1,double:!1,transom:!0,warm:!0,awnings:[{x:6,y:68,w:192,h:15,colors:["#2f6a4e","#eee6d2"]}]},{frame:"#5a4530",frameHi:"#947656",frameRough:.6,frameMetal:.1,glass:["#9ab2b2","#5f7c7a","#3b5354"],doorGlass:["#9db4b4","#617e7c","#3d5556"],panel:"#6a5138",handle:"#d4b36a",warmColors:["rgba(248,212,154,0.76)","rgba(206,142,80,0.52)","rgba(84,54,32,0.58)"],emissiveWarm:["rgba(255,220,164,0.9)","rgba(228,158,90,0.52)","rgba(120,78,40,0.2)"],shelfGap:24,shelfPalette:["rgba(230,192,140,0.72)","rgba(148,104,72,0.62)","rgba(236,226,206,0.66)","rgba(96,132,112,0.58)"],lamps:!0,double:!0,transom:!1,warm:!0,awnings:[{x:8,y:70,w:90,h:14,colors:["#27486f","#e9e2d2"]},{x:178,y:72,w:60,h:14,colors:["#27486f","#e9e2d2"]}]}];function cx(i){const e=Qu[i%Qu.length],t=Pc(700+i*37),n=Ln(),r=Ln(),s=Ln(),o=Ln(),a=n.getContext("2d"),c=r.getContext("2d"),l=s.getContext("2d"),u=o.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,R,R),a.fillStyle="#e6e1d8",a.fillRect(0,0,R,R),c.fillStyle="#b8b8b8",c.fillRect(0,0,R,R),l.fillStyle=Ft(.86,0),l.fillRect(0,0,R,R),a.fillStyle="#3c4044",a.fillRect(0,0,R,66),a.fillStyle="rgba(255,255,255,0.06)",a.fillRect(0,0,R,4),a.fillStyle="rgba(18,20,22,0.4)",a.fillRect(0,62,R,6),c.fillStyle="rgb(132,132,132)",c.fillRect(0,0,R,66),c.fillStyle="rgb(90,90,90)",c.fillRect(0,62,R,5),l.fillStyle=Ft(.52,.22),l.fillRect(0,0,R,66),a.fillStyle="#706d66",a.fillRect(0,236,R,20),a.fillStyle="rgba(34,32,28,0.28)",a.fillRect(0,232,R,5),c.fillStyle="rgb(150,150,150)",c.fillRect(0,236,R,20),l.fillStyle=Ft(.9,0),l.fillRect(0,236,R,20),a.fillStyle="#d9d4ca",a.fillRect(0,66,12,170),a.fillRect(R-12,66,12,170),a.fillStyle="rgba(255,255,255,0.14)",a.fillRect(0,66,2,170),a.fillRect(R-12,66,2,170),c.fillStyle="rgb(196,196,196)",c.fillRect(0,66,12,170),c.fillRect(R-12,66,12,170),l.fillStyle=Ft(.82,.02),l.fillRect(0,66,12,170),l.fillRect(R-12,66,12,170),l.fillStyle=Ft(.86,0),l.fillRect(12,66,R-24,170);const f=[{panes:[[16,78,140,150]],door:[174,84,62]},{panes:[[14,80,110,148],[196,88,44,138]],door:[136,86,50]},{panes:[[12,76,182,152]],door:[204,80,40]},{panes:[[14,82,80,146],[180,84,56,146]],door:[100,86,60]}],h=f[i%f.length];for(const[p,g,v,m]of h.panes)ox(a,c,l,u,p,g,v,m,t,{warm:e.warm&&(i!==1||t()>.25),shelf:!0,frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.glass,warmColors:e.warmColors,emissiveWarm:e.emissiveWarm,shelfGap:e.shelfGap,shelfPalette:e.shelfPalette,lamps:e.lamps,transom:e.transom&&v>100});if(lx(a,c,l,u,h.door[0],h.door[1],h.door[2],t,{frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.doorGlass,panel:e.panel,handle:e.handle,double:e.double,warm:e.warm}),i===1){a.fillStyle="rgba(150,96,78,0.32)",a.fillRect(12,214,116,18),a.fillStyle="rgba(70,50,40,0.35)";for(let p=214;p<232;p+=6)a.fillRect(12,p,116,1.5);l.fillStyle=Ft(.9,0),l.fillRect(12,214,116,18)}if(i===2){a.fillStyle="rgba(38,32,26,0.55)",a.fillRect(36,92,36,48),a.fillStyle="rgba(238,214,160,0.62)";for(let p=100;p<136;p+=10)a.fillRect(40,p,28,4)}for(const p of e.awnings)ax(a,c,l,p.x,p.y,p.w,p.h,p.colors);return ar(a,R,R,t,260,.045),{albedo:n,height:r,orm:s,emissive:o}}const ef=[{word:"카페",sub:"CAFE"},{word:"약국",sub:"PHARMACY"},{word:"PC방",sub:"PC"},{word:"부동산",sub:"REALTY"},{word:"편의점",sub:"24H"},{word:"치킨",sub:"CHICKEN"},{word:"미용실",sub:"HAIR"},{word:"노래방",sub:"KARAOKE"},{word:"휴대폰",sub:"MOBILE"},{word:"안경",sub:"OPTICAL"},{word:"꽃집",sub:"FLOWER"},{word:"베이커리",sub:"BAKERY"},{word:"피자",sub:"PIZZA"},{word:"고기",sub:"BBQ"},{word:"국밥",sub:"SOUP"},{word:"분식",sub:"SNACK"},{word:"세탁",sub:"LAUNDRY"},{word:"마트",sub:"MART"},{word:"식당",sub:"RESTAURANT"},{word:"디저트",sub:"DESSERT"},{word:"서점",sub:"BOOKS"},{word:"커피",sub:"COFFEE"},{word:"헤어샵",sub:"HAIR"},{word:"네일",sub:"NAIL"},{word:"사진관",sub:"STUDIO"},{word:"문구",sub:"STATIONERY"},{word:"떡볶이",sub:"TTEOKBOKKI"},{word:"순대",sub:"SUNDAE"},{word:"족발",sub:"PORK"},{word:"호프",sub:"PUB"},{word:"맥주",sub:"BEER"},{word:"삼겹살",sub:"BBQ"}],tf=[{bg:"#c9382c",fg:"#fff7e8",accent:"#ffe14a",side:"#8f241d"},{bg:"#f2c522",fg:"#1a1a1a",accent:"#c9382c",side:"#d9ad12"},{bg:"#f4f0e6",fg:"#1e4c93",accent:"#c9382c",side:"#dcd5c4"},{bg:"#1e4c93",fg:"#ffffff",accent:"#ffe14a",side:"#163a72"},{bg:"#1f7449",fg:"#fff7e8",accent:"#ffd84a",side:"#155737"},{bg:"#dd6526",fg:"#ffffff",accent:"#1c222a",side:"#b54f1b"},{bg:"#d94a7e",fg:"#ffffff",accent:"#ffe14a",side:"#ad3861"},{bg:"#22262b",fg:"#ffe14a",accent:"#d94a4a",side:"#15181b"},{bg:"#0f6772",fg:"#ffffff",accent:"#ffd84a",side:"#0b4f57"},{bg:"#f1ede2",fg:"#2c2118",accent:"#1f7449",side:"#ded8c8"},{bg:"#1b2f5c",fg:"#ffe14a",accent:"#ffffff",side:"#142345"},{bg:"#f2c522",fg:"#b3261e",accent:"#1c222a",side:"#d9ad12"},{bg:"#8e2d62",fg:"#fff7e8",accent:"#ffd84a",side:"#6f224c"},{bg:"#f4f0e6",fg:"#b3261e",accent:"#1e4c93",side:"#dcd5c4"},{bg:"#b3261e",fg:"#ffe14a",accent:"#ffffff",side:"#8a1c16"},{bg:"#4a392c",fg:"#fff4dc",accent:"#e0a72b",side:"#36291f"},{bg:"#2a68ad",fg:"#ffffff",accent:"#ffd84a",side:"#20528a"},{bg:"#e37b24",fg:"#1c222a",accent:"#ffffff",side:"#bd6219"},{bg:"#f7f3ea",fg:"#1c222a",accent:"#dd6526",side:"#e3dccd"},{bg:"#2c7557",fg:"#ffe14a",accent:"#ffffff",side:"#205a42"},{bg:"#23272c",fg:"#ffffff",accent:"#e0a72b",side:"#171a1d"},{bg:"#c9382c",fg:"#ffffff",accent:"#1e4c93",side:"#9c2a21"},{bg:"#f2c522",fg:"#1c222a",accent:"#1f7449",side:"#d9ad12"},{bg:"#bb3a6e",fg:"#ffe14a",accent:"#ffffff",side:"#922c55"}],ux=["#fff7e8","#fff1c9","#ffffff","#ffe14a"],fx=["#1c222a","#2c2118"],hx="'Noto Serif KR','Nanum Myeongjo','Batang',serif";function dx(i){const e=i.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*n+.114*r)/255}function px(i,e,t,n,r,s="900",o=Bi){let a=n;for(;a>r&&(i.font=`${s} ${a}px ${o}`,!(i.measureText(e).width<=t));)a-=2;return a}function nr(i,e,t,n,r,s){const o=Math.max(0,Math.min(s,n/2,r/2));i.beginPath(),i.moveTo(e+o,t),i.lineTo(e+n-o,t),i.arcTo(e+n,t,e+n,t+o,o),i.lineTo(e+n,t+r-o),i.arcTo(e+n,t+r,e+n-o,t+r,o),i.lineTo(e+o,t+r),i.arcTo(e,t+r,e,t+r-o,o),i.lineTo(e,t+o),i.arcTo(e,t,e+o,t,o),i.closePath()}function Qn(i,e,t,n,r,s,o,a,c,l,u=!0){if(!e)return;const f=px(i,e,r,s,o,a,l);i.font=`${a} ${f}px ${l}`,i.textAlign="center",i.textBaseline="middle",u&&(i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2),i.fillStyle=c,i.fillText(e,t,n),i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0}function dh(i,e,t,n,r,s,o){const a=s.bg,c=dx(a)>.62,l=s.fg||(c?fx[0]:ux[0]),u=s.accent||(c?"#3a2b20":"#ffe14a"),f=s.side||a,h=s.weight||"900",p=s.serif?hx:Bi,g=s.shape||(o?"plain":"wide");i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle=a,i.fillRect(e,t,n,r);const v=i.createLinearGradient(0,t,0,t+r);if(v.addColorStop(0,"rgba(255,255,255,0.16)"),v.addColorStop(.45,"rgba(255,255,255,0)"),v.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=v,i.fillRect(e,t,n,r),o){const m=s.word,d=s.sub||"";g==="frame"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,nr(i,e+8,t+8,n-16,r-16,7),i.fill(),i.strokeStyle=u,i.lineWidth=3,nr(i,e+8,t+8,n-16,r-16,7),i.stroke()):g==="stripe"?(i.fillStyle=u,i.fillRect(e,t,n,18),i.fillRect(e,t+r-18,n,18),i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(e,t+r-24,n,6),i.strokeStyle=c?"rgba(30,30,30,0.5)":"rgba(255,250,240,0.65)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8)):g==="pill"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,nr(i,e+8,t+12,n-16,r-24,16),i.fill(),i.strokeStyle=u,i.lineWidth=3,nr(i,e+8,t+12,n-16,r-24,16),i.stroke()):(i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8),i.fillStyle=u,s.accentBar!==!1&&i.fillRect(e+8,t+8,8,r-16));const M=[...String(m)].slice(0,4),x=Math.max(M.length,1),_=g==="frame"||g==="pill"?16:10,A=d?24:0,b=g==="stripe"?22:0,w=r-_*2-A-b,C=Math.min((n-_*2)*.82,w/x*.86);i.font=`${h} ${C}px ${p}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=l,i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2;const y=t+b+(r-b*2-A)/2-(x-1)*C*1.03/2;for(let D=0;D<x;D++)i.fillText(M[D],e+n/2,y+D*C*1.03);if(i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0,d){i.globalAlpha=.9;const D=g==="frame"||g==="pill"?t+r-25:t+r-b-13;Qn(i,d,e+n/2,D,n-_*2,13,8,"800",l,Bi,!1),i.globalAlpha=1}}else{const m=s.word,d=s.sub||"";if(g==="square"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle="rgba(255,255,255,0.1)",i.fillRect(e+n*.07,t+10,3,r-20),i.fillRect(e+n*.93-3,t+10,3,r-20);const M=r-16,x=e+(n-M)/2,_=t+8;i.fillStyle=a,nr(i,x,_,M,M,8),i.fill(),i.strokeStyle=u,i.lineWidth=4,nr(i,x+4,_+4,M-8,M-8,6),i.stroke(),Qn(i,m,x+M/2,_+(d?M*.37:M*.5),M*.76,M*.4,15,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,x+M/2,_+M*.72,M*.74,M*.16,9,"800",l,Bi,!1),i.globalAlpha=1)}else if(g==="split"){const M=e+n*.67;i.fillStyle=f,i.fillRect(M,t,n-(M-e),r),i.fillStyle=v,i.fillRect(M,t,n-(M-e),r),i.fillStyle=u,i.fillRect(M-3,t,6,r);const x=e+n*.335;Qn(i,m,x,t+r*(d?.43:.5),n*.52,r*.48,16,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,x,t+r*.76,n*.56,r*.17,10,"800",l,Bi,!1),i.globalAlpha=1),i.fillStyle=l;const _=M+(e+n-M)/2;i.globalAlpha=.85,i.fillRect(_-18,t+r*.36,36,5),i.fillStyle=u,i.fillRect(_-26,t+r*.48,52,5),i.fillStyle=l,i.fillRect(_-12,t+r*.6,24,5),i.globalAlpha=1}else if(g==="banner")i.fillStyle=u,i.fillRect(e,t,n,r*.13),i.fillStyle="rgba(0,0,0,0.3)",i.fillRect(e,t+r*.87,n,r*.13),i.strokeStyle="rgba(255,250,240,0.35)",i.lineWidth=2,i.strokeRect(e+4,t+4,n-8,r-8),Qn(i,m,e+n/2,t+r*(d?.45:.52),n*.78,r*.44,16,h,l,p),d&&(i.globalAlpha=.92,Qn(i,d,e+n/2,t+r*.74,n*.74,r*.16,9,"800",l,Bi,!1),i.globalAlpha=1);else if(g==="panel")i.fillStyle="rgba(255,255,255,0.06)",i.fillRect(e+8,t+8,n-16,r-16),i.strokeStyle=u,i.lineWidth=s.borderDouble?5:3,i.strokeRect(e+8,t+8,n-16,r-16),s.borderDouble&&(i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=1.5,i.strokeRect(e+14,t+14,n-28,r-28)),i.fillStyle=u,i.fillRect(e+14,t+14,10,10),i.fillRect(e+n-24,t+r-24,10,10),Qn(i,m,e+n/2,t+r*(d?.43:.5),n*.72,r*.46,16,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n/2,t+r*.76,n*.7,r*.16,9,"800",l,Bi,!1),i.globalAlpha=1);else if(g==="pill"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r);const M=t+10,x=r-20;i.fillStyle=a,nr(i,e+10,M,n-20,x,x/2),i.fill(),i.strokeStyle=u,i.lineWidth=3,nr(i,e+13,M+3,n-26,x-6,(x-6)/2),i.stroke(),Qn(i,m,e+n/2,t+r*(d?.43:.51),n*.68,r*.42,15,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n/2,t+r*.72,n*.62,r*.15,9,"800",l,Bi,!1),i.globalAlpha=1)}else{i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,r*.03),i.strokeRect(e+4,t+4,n-8,r-8);const M=s.accentBar!==!1;M&&(i.fillStyle=u,i.fillRect(e+8,t+r*.18,8,r*.64)),Qn(i,m,e+n*(M?.54:.5),t+r*(d?.44:.5),n*.76,r*.52,18,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n*(M?.54:.5),t+r*.83,n*.76,r*.17,10,"800",l,Bi,!1),i.globalAlpha=1)}}i.globalAlpha=.12,i.fillStyle="#1a1510";for(let m=0;m<5;m++){const d=e+(m*53+17)%n;i.fillRect(d,t,2,r)}i.globalAlpha=1,i.restore()}function ph(i,e,t=null){const n=tf[(i*5+(e?11:0))%tf.length];if(t!==null)return{word:t,bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,sub:"",shape:["wide","panel","banner"][i%3],weight:["900","800","700"][i%3],serif:i%5===3,borderDouble:i%4===3,accentBar:i%2===0};const r=ef[(i+(e?16:0))%ef.length];return{word:r.word,sub:r.sub||"",bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,shape:e?["plain","frame","stripe","pill"][(i+1)%4]:["wide","split","square","banner","panel","pill"][(i+2)%6],weight:["900","800","700"][i%3],serif:i%5===2,borderDouble:i%4===3,accentBar:i%3!==0}}const Mi=6;function mh(i,e,t,n,r,s,o){const a=t+o,c=n+o,l=r-o*2,u=s-o*2;i.drawImage(e,a,c,1,u,t,c,o,u),i.drawImage(e,a+l-1,c,1,u,a+l,c,o,u),i.drawImage(e,a,c,l,1,a,n,l,o),i.drawImage(e,a,c+u-1,l,1,a,c+u,l,o),i.drawImage(e,a,c,1,1,t,n,o,o),i.drawImage(e,a+l-1,c,1,1,a+l,n,o,o),i.drawImage(e,a,c+u-1,1,1,t,c+u,o,o),i.drawImage(e,a+l-1,c+u-1,1,1,a+l,c+u,o,o)}function nf(i,e,t){const n=i?128:256,r=i?256:128,s=Ln(e*n,t*r),o=s.getContext("2d"),a=e*t;for(let c=0;c<a;c++){const l=c%e,u=Math.floor(c/e),f=l*n,h=u*r,p=ph(c,i);dh(o,f+Mi,h+Mi,n-Mi*2,r-Mi*2,p,i),mh(o,s,f,h,n,r,Mi)}return s}function mx(i,e){const t=(Array.isArray(e)?e:[]).map(c=>String(c??"").trim()).filter(c=>c.length>0).slice(0,Es*sl);if(!t.length)return null;const n=256,r=128,s=Ln(Es*n,sl*r),o=s.getContext("2d");for(let c=0;c<t.length;c++){const l=c%Es,u=Math.floor(c/Es),f=l*n,h=u*r,p=ph(c+11,!1,t[c]);p.sub=c%5===0?"OPEN":"",dh(o,f+Mi,h+Mi,n-Mi*2,r-Mi*2,p,!1),mh(o,s,f,h,n,r,Mi)}return{texture:ki(s,i,{srgb:!0,repeat:!1}),cols:Es,rows:sl,count:t.length}}function rf(i){const e=Pc(i.length*977+i.charCodeAt(0)*31),t=Ln(),n=Ln(),r=Ln(),s=t.getContext("2d"),o=n.getContext("2d"),a=r.getContext("2d");if(i==="asphalt"){s.fillStyle="#44484e",s.fillRect(0,0,R,R),o.fillStyle="#808080",o.fillRect(0,0,R,R),a.fillStyle=Ft(.84,0),a.fillRect(0,0,R,R);for(let l=0;l<9e3;l++){const u=e()*R,f=e()*R,h=1+e()*2,p=40+e()*62;s.fillStyle=`rgba(${p},${p},${p+2},${.25+e()*.35})`,s.fillRect(u,f,h,h);const g=Math.round(100+e()*80);o.fillStyle=`rgba(${g},${g},${g},0.4)`,o.fillRect(u,f,h,h)}s.strokeStyle="rgba(18,20,22,0.5)",s.lineWidth=1.6,o.strokeStyle="rgba(44,44,44,0.65)",o.lineWidth=1.6;for(let l=0;l<4;l++){let u=e()*R,f=0;for(s.beginPath(),o.beginPath(),s.moveTo(u,f),o.moveTo(u,f);f<R;)u+=(e()-.5)*18,f+=12+e()*22,s.lineTo(u,f),o.lineTo(u,f);s.stroke(),o.stroke()}for(let l=0;l<180;l++){const u=e()*38;s.fillStyle=`rgba(${u},${u},${u},0.24)`,s.beginPath(),s.arc(e()*R,e()*R,2+e()*10,0,Math.PI*2),s.fill()}}else if(i==="ground"){s.fillStyle="#76746e",s.fillRect(0,0,R,R),o.fillStyle="#aeaeae",o.fillRect(0,0,R,R),a.fillStyle=Ft(.9,0),a.fillRect(0,0,R,R),ar(s,R,R,e,3e3,.11),ar(o,R,R,e,1600,.22),s.strokeStyle="rgba(40,36,30,0.55)",s.lineWidth=4,o.strokeStyle="rgba(70,70,70,0.75)",o.lineWidth=4;for(let l=0;l<=R;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,R),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(R,l),s.stroke(),o.beginPath(),o.moveTo(l,0),o.lineTo(l,R),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(R,l),o.stroke();for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(50,46,40,0.14)":"rgba(160,152,136,0.1)",s.beginPath(),s.arc(e()*R,e()*R,16+e()*46,0,Math.PI*2),s.fill();s.strokeStyle="rgba(26,24,20,0.4)",s.lineWidth=1.4;for(let l=0;l<3;l++){let u=e()*R,f=e()*R;s.beginPath(),s.moveTo(u,f);for(let h=0;h<6;h++)u+=(e()-.5)*40,f+=(e()-.5)*40,s.lineTo(u,f);s.stroke()}}else if(i==="sidewalk"){s.fillStyle="#5f5b54",s.fillRect(0,0,R,R),o.fillStyle="#3c3c3c",o.fillRect(0,0,R,R),a.fillStyle=Ft(.88,0),a.fillRect(0,0,R,R);for(let l=0;l<4;l++){const u=l%2?64:0;for(let f=-128;f<R+64;f+=128){const h=122+e()*78,p=e()*16;s.fillStyle=`rgb(${Math.round(h+p)},${Math.round(h-1)},${Math.round(h-13-p*.3)})`,s.fillRect(f+u+3,l*64+4,122,56),s.fillStyle="rgba(255,250,238,0.16)",s.fillRect(f+u+3,l*64+4,122,3),s.fillStyle="rgba(30,26,20,0.22)",s.fillRect(f+u+3,l*64+57,122,3);const g=Math.round(125+e()*100);o.fillStyle=`rgb(${g},${g},${g})`,o.fillRect(f+u+3,l*64+4,122,56),e()>.55&&(s.fillStyle=`rgba(58,48,36,${.08+e()*.18})`,s.fillRect(f+u+3,l*64+4,122,56)),e()>.7&&(s.fillStyle="rgba(250,244,232,0.22)",s.fillRect(f+u+6,l*64+8,24+e()*30,3));for(let v=0;v<22;v++){const m=f+u+4+e()*116,d=l*64+5+e()*52,M=e()>.5;s.fillStyle=M?"rgba(255,250,240,0.16)":"rgba(28,24,20,0.16)",s.fillRect(m,d,1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(28,25,20,0.8)",o.fillStyle="rgb(24,24,24)";for(let l=0;l<R;l+=64)s.fillRect(0,l,R,4),o.fillRect(0,l,R,5);for(let l=0;l<4;l++){const u=l%2?64:0;s.fillStyle="rgba(28,25,20,0.76)";for(let f=u;f<R+u;f+=128)s.fillRect((f%R+R)%R,l*64,4,64),o.fillStyle="rgb(26,26,26)",o.fillRect((f%R+R)%R,l*64,5,64)}for(let l=0;l<12;l++){const u=e()*R,f=e()*R,h=16+e()*40,p=s.createRadialGradient(u,f,2,u,f,h);p.addColorStop(0,e()>.5?"rgba(40,34,26,0.18)":"rgba(90,84,72,0.16)"),p.addColorStop(1,"rgba(60,54,46,0)"),s.fillStyle=p,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()}ar(s,R,R,e,1100,.08)}else if(i==="pedestrian"){s.fillStyle="#4d4a44",s.fillRect(0,0,R,R),o.fillStyle="#323232",o.fillRect(0,0,R,R),a.fillStyle=Ft(.82,0),a.fillRect(0,0,R,R);const l=64,u=32;for(let f=0;f<8;f++){const h=f%2?32:0;for(let p=-l;p<R+l;p+=l){const g=p+h,v=112+e()*78,m=4+e()*18,d=e(),M=Math.round(v+m+(d>.82?10:0)),x=Math.round(v+m*.4-(d>.9?10:0)),_=Math.round(v-8-m*.2+(d>.82?14:0));s.fillStyle=`rgb(${M},${x},${_})`,s.fillRect(g+2,f*u+2,l-4,u-4),s.fillStyle="rgba(255,250,238,0.14)",s.fillRect(g+2,f*u+2,l-4,2.5),s.fillStyle="rgba(28,24,20,0.2)",s.fillRect(g+2,f*u+u-4,l-4,2.5);const A=Math.round(130+e()*100);o.fillStyle=`rgb(${A},${A},${A})`,o.fillRect(g+2,f*u+2,l-4,u-4);for(let b=0;b<14;b++){const w=e()>.5;s.fillStyle=w?"rgba(255,250,240,0.14)":"rgba(26,22,18,0.16)",s.fillRect(g+3+e()*(l-8),f*u+3+e()*(u-8),1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(26,23,18,0.85)",o.fillStyle="rgb(20,20,20)";for(let f=0;f<R;f+=u)s.fillRect(0,f,R,3.4),o.fillRect(0,f,R,4.5);for(let f=0;f<8;f++){const h=f%2?32:0;s.fillStyle="rgba(26,23,18,0.82)";for(let p=h;p<R+h;p+=l){const g=(p%R+R)%R;s.fillRect(g,f*u,3.2,u),o.fillStyle="rgb(22,22,22)",o.fillRect(g,f*u,4,u)}}for(let f=0;f<14;f++){const h=e()*R,p=e()*R,g=18+e()*42,v=s.createRadialGradient(h,p,2,h,p,g);v.addColorStop(0,e()>.5?"rgba(36,30,24,0.2)":"rgba(92,84,72,0.14)"),v.addColorStop(1,"rgba(50,44,38,0)"),s.fillStyle=v,s.beginPath(),s.arc(h,p,g,0,Math.PI*2),s.fill()}ar(s,R,R,e,900,.07)}else if(i==="grass"){s.fillStyle="#688654",s.fillRect(0,0,R,R),o.fillStyle="#909090",o.fillRect(0,0,R,R),a.fillStyle=Ft(.9,0),a.fillRect(0,0,R,R);for(let l=0;l<5200;l++){const u=e()*R,f=e()*R,h=90+e()*80;s.fillStyle=`rgba(${h*.62},${h},${h*.5},${.25+e()*.5})`,s.fillRect(u,f,1.4,3+e()*4);const p=Math.round(90+e()*120);o.fillStyle=`rgba(${p},${p},${p},0.5)`,o.fillRect(u,f,1.5,2.5)}for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(40,64,32,0.16)":"rgba(150,176,104,0.15)",s.beginPath(),s.arc(e()*R,e()*R,16+e()*42,0,Math.PI*2),s.fill()}else if(i==="roof_flat"){s.fillStyle="#5b5d59",s.fillRect(0,0,R,R),o.fillStyle="#9a9a9a",o.fillRect(0,0,R,R),a.fillStyle=Ft(.9,0),a.fillRect(0,0,R,R);for(let l=0;l<6500;l++){const u=52+e()*76;s.fillStyle=`rgba(${u},${u},${u-2},0.42)`;const f=e()*R,h=e()*R;s.fillRect(f,h,1.5+e()*2,1.5+e()*2);const p=Math.round(100+e()*120);o.fillStyle=`rgba(${p},${p},${p},0.5)`,o.fillRect(f,h,2,2)}s.strokeStyle="rgba(22,23,22,0.42)",s.lineWidth=2.4;for(let l=0;l<=R;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,R),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(R,l),s.stroke();o.strokeStyle="rgb(88,88,88)",o.lineWidth=2.4;for(let l=0;l<=R;l+=128)o.beginPath(),o.moveTo(l,0),o.lineTo(l,R),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(R,l),o.stroke();gx(s,e)}else if(i==="roof_tile"){s.fillStyle="#303438",s.fillRect(0,0,R,R),o.fillStyle="#8a8a8a",o.fillRect(0,0,R,R),a.fillStyle=Ft(.68,.04),a.fillRect(0,0,R,R);for(let l=0;l<8;l++){const u=l*32;for(let f=0;f<8;f++){const h=f*32+(l%2?16:0),p=38+e()*24,g=s.createLinearGradient(h,u,h+32,u);g.addColorStop(0,`rgba(${p},${p+2},${p+5},1)`),g.addColorStop(.5,`rgba(${p+46},${p+50},${p+56},1)`),g.addColorStop(1,`rgba(${p},${p+2},${p+5},1)`),s.fillStyle=g,s.fillRect(h,u+2,31,29);const v=Math.round(110+e()*130);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u+2,31,29)}s.fillStyle="rgba(12,13,15,0.65)",s.fillRect(0,u,R,3),o.fillStyle="rgb(42,42,42)",o.fillRect(0,u,R,4)}}else if(i==="bark"){s.fillStyle="#755a44",s.fillRect(0,0,R,R),o.fillStyle="#8e8e8e",o.fillRect(0,0,R,R),a.fillStyle=Ft(.92,0),a.fillRect(0,0,R,R);for(let l=0;l<60;l++){const u=e()*R;s.strokeStyle=e()>.5?"rgba(50,34,22,0.42)":"rgba(170,142,110,0.28)",s.lineWidth=1+e()*3,s.beginPath(),s.moveTo(u,0);for(let f=0;f<R;f+=16)s.lineTo(u+(e()-.5)*10,f);s.stroke()}}else if(i==="metal"){s.fillStyle="#8f979e",s.fillRect(0,0,R,R),o.fillStyle="#a4a4a4",o.fillRect(0,0,R,R),a.fillStyle=Ft(.4,.62),a.fillRect(0,0,R,R);for(let l=0;l<R;l+=32)s.fillStyle="rgba(255,255,255,0.13)",s.fillRect(l,0,12,R),s.fillStyle="rgba(24,28,32,0.18)",s.fillRect(l+20,0,12,R),o.fillStyle="#e0e0e0",o.fillRect(l,0,12,R),o.fillStyle="#707070",o.fillRect(l+20,0,12,R);s.fillStyle="rgba(26,30,34,0.28)";for(let l=0;l<R;l+=64)s.fillRect(0,l,R,3)}else if(i==="trim")s.fillStyle="#d3ccbe",s.fillRect(0,0,R,R),o.fillStyle="#b6b6b6",o.fillRect(0,0,R,R),a.fillStyle=Ft(.78,0),a.fillRect(0,0,R,R),ar(s,R,R,e,1400,.06),ar(o,R,R,e,900,.15),s.fillStyle="rgba(120,110,96,0.24)",s.fillRect(0,0,R,6),s.fillRect(0,R-10,R,10);else if(i==="water_normal"){o.fillStyle="#808080",o.fillRect(0,0,R,R);const l=o.createImageData?o.getImageData(0,0,R,R):null;if(l){for(let u=0;u<R;u++)for(let f=0;f<R;f++){const h=f/R*Math.PI*2,p=u/R*Math.PI*2,g=.5+.16*Math.sin(h*3+p*2)+.11*Math.sin(h*5-p*3+1.2)+.07*Math.sin(h*8+p*5)+.05*Math.sin(h*13-p*7+2.1),v=Math.round(la.clamp(g,0,1)*255),m=(u*R+f)*4;l.data[m]=v,l.data[m+1]=v,l.data[m+2]=v,l.data[m+3]=255}return o.putImageData(l,0,0),{normalCanvas:to(o.canvas,1.5)}}}return{albedo:t,normalCanvas:to(n,i==="roof_tile"||i==="bark"?2.6:i==="sidewalk"||i==="pedestrian"||i==="asphalt"?2.2:1.6),orm:r}}function gx(i,e){for(let t=0;t<14;t++)i.fillStyle=e()>.5?"rgba(75,66,52,0.1)":"rgba(250,246,236,0.12)",i.beginPath(),i.arc(e()*R,e()*R,14+e()*48,0,Math.PI*2),i.fill()}function vx(i){const e=[],t=d=>(d&&e.push(d),d),n=(d,{srgb:M=!0}={})=>{const x=t(ki(d.albedo,i,{srgb:M})),_=d.normalCanvas||to(d.height,2.2),A=t(ki(_,i,{srgb:!1})),b=t(ki(d.orm,i,{srgb:!1})),w={map:x,normalMap:A,ormMap:b};return d.emissive&&(w.emissiveMap=t(ki(d.emissive,i,{srgb:!0}))),w},r=["office","commercial","apartment","house","hanok","church","school","industrial"],s={};for(const d of r){const M=sx(d);s[d]={...n(M),cols:Zr,rows:ea}}const o=[];for(let d=0;d<4;d++)o.push(n(cx(d)));const a={};for(const d of["asphalt","ground","sidewalk","pedestrian","grass","roof_flat","roof_tile","bark","metal","trim"]){const M=rf(d);a[d]=n(M)}const c=nf(!1,Xu,$u),l=nf(!0,Yu,qu),u={horizontal:{map:t(ki(c,i,{srgb:!0,repeat:!1})),cols:Xu,rows:$u},vertical:{map:t(ki(l,i,{srgb:!0,repeat:!1})),cols:Yu,rows:qu}},h=rf("water_normal").normalCanvas||to(_x(),1.5),p=t(ki(h,i,{srgb:!1})),g=Ln(64,64),v=g.getContext("2d");v.fillStyle="#d8e4cc",v.fillRect(0,0,64,64);for(let d=0;d<600;d++){const M=150+d%80;v.fillStyle=`rgba(${M},${M+20},${M-20},0.4)`,v.fillRect(d*37%64,d*53%64,2,3)}const m=t(ki(g,i,{srgb:!0}));return{facades:s,storefronts:o,surfaces:a,signs:u,waterNormal:p,leafMap:m,dispose(){for(const d of e)d.dispose()}}}function _x(){const i=Ln(64,64),e=i.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let r=0;r<64;r++){const s=r/64*Math.PI*2,o=n/64*Math.PI*2,a=.5+.2*Math.sin(s*2+o)+.14*Math.sin(s*3-o*2+1.1),c=Math.round(la.clamp(a,0,1)*255),l=(n*64+r)*4;t.data[l]=c,t.data[l+1]=c,t.data[l+2]=c,t.data[l+3]=255}return e.putImageData(t,0,0),i}const Tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ti{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xx=new Rc(-1,1,1,-1,0,1);class Mx extends fn{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const yx=new Mx;class ro{constructor(e){this._mesh=new cn(yx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Sx extends Ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xi.clone(e.uniforms),this.material=new gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ro(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sf extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class bx extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ex{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Pe);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sx(Tr),this.copyPass.material.blending=_n,this.clock=new vm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sf!==void 0&&(o instanceof sf?n=!0:o instanceof bx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const gi={defines:{MAX_STEP:0,PERSPECTIVE_CAMERA:!0,DISTANCE_ATTENUATION:!0,FRESNEL:!0,INFINITE_THICK:!1,SELECTIVE:!1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tMetalness:{value:null},tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Pe},cameraProjectionMatrix:{value:new Mt},cameraInverseProjectionMatrix:{value:new Mt},opacity:{value:.5},maxDistance:{value:180},cameraRange:{value:0},thickness:{value:.018}},vertexShader:`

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
	`},Vo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`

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

	`},ir={uniforms:{tDiffuse:{value:null},resolution:{value:new Pe},opacity:{value:.5}},vertexShader:`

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
	`};class _i extends Ti{constructor({renderer:e,scene:t,camera:n,width:r=512,height:s=512,selects:o=null,bouncing:a=!1,groundReflector:c=null}){super(),this.width=r,this.height=s,this.clear=!0,this.renderer=e,this.scene=t,this.camera=n,this.groundReflector=c,this.opacity=gi.uniforms.opacity.value,this.output=0,this.maxDistance=gi.uniforms.maxDistance.value,this.thickness=gi.uniforms.thickness.value,this.tempColor=new et,this._selects=o,this._resolutionScale=1,this.selective=Array.isArray(this._selects),Object.defineProperty(this,"selects",{get(){return this._selects},set(u){this._selects!==u&&(this._selects=u,Array.isArray(u)?(this.selective=!0,this.ssrMaterial.defines.SELECTIVE=!0,this.ssrMaterial.needsUpdate=!0):(this.selective=!1,this.ssrMaterial.defines.SELECTIVE=!1,this.ssrMaterial.needsUpdate=!0))}}),this._bouncing=a,Object.defineProperty(this,"bouncing",{get(){return this._bouncing},set(u){this._bouncing!==u&&(this._bouncing=u,u?this.ssrMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture:this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture)}}),this.blur=!0,this._distanceAttenuation=gi.defines.DISTANCE_ATTENUATION,Object.defineProperty(this,"distanceAttenuation",{get(){return this._distanceAttenuation},set(u){this._distanceAttenuation!==u&&(this._distanceAttenuation=u,this.ssrMaterial.defines.DISTANCE_ATTENUATION=u,this.ssrMaterial.needsUpdate=!0)}}),this._fresnel=gi.defines.FRESNEL,Object.defineProperty(this,"fresnel",{get(){return this._fresnel},set(u){this._fresnel!==u&&(this._fresnel=u,this.ssrMaterial.defines.FRESNEL=u,this.ssrMaterial.needsUpdate=!0)}}),this._infiniteThick=gi.defines.INFINITE_THICK,Object.defineProperty(this,"infiniteThick",{get(){return this._infiniteThick},set(u){this._infiniteThick!==u&&(this._infiniteThick=u,this.ssrMaterial.defines.INFINITE_THICK=u,this.ssrMaterial.needsUpdate=!0)}});const l=new pa;l.type=rs,l.minFilter=tn,l.magFilter=tn,this.beautyRenderTarget=new Sn(this.width,this.height,{minFilter:tn,magFilter:tn,type:pn,depthTexture:l,depthBuffer:!0}),this.prevRenderTarget=new Sn(this.width,this.height,{minFilter:tn,magFilter:tn}),this.normalRenderTarget=new Sn(this.width,this.height,{minFilter:tn,magFilter:tn,type:pn}),this.metalnessRenderTarget=new Sn(this.width,this.height,{minFilter:tn,magFilter:tn,type:pn}),this.ssrRenderTarget=new Sn(this.width,this.height,{minFilter:tn,magFilter:tn}),this.blurRenderTarget=this.ssrRenderTarget.clone(),this.blurRenderTarget2=this.ssrRenderTarget.clone(),this.ssrMaterial=new gn({defines:Object.assign({},gi.defines,{MAX_STEP:Math.sqrt(this.width*this.width+this.height*this.height)}),uniforms:xi.clone(gi.uniforms),vertexShader:gi.vertexShader,fragmentShader:gi.fragmentShader,blending:_n}),this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssrMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssrMaterial.defines.SELECTIVE=this.selective,this.ssrMaterial.needsUpdate=!0,this.ssrMaterial.uniforms.tMetalness.value=this.metalnessRenderTarget.texture,this.ssrMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.ssrMaterial.uniforms.cameraNear.value=this.camera.near,this.ssrMaterial.uniforms.cameraFar.value=this.camera.far,this.ssrMaterial.uniforms.thickness.value=this.thickness,this.ssrMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new om,this.normalMaterial.blending=_n,this.metalnessOnMaterial=new Zs({color:"white"}),this.metalnessOffMaterial=new Zs({color:"black"}),this.blurMaterial=new gn({defines:Object.assign({},ir.defines),uniforms:xi.clone(ir.uniforms),vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.blurMaterial2=new gn({defines:Object.assign({},ir.defines),uniforms:xi.clone(ir.uniforms),vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this.blurMaterial2.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.blurMaterial2.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new gn({defines:Object.assign({},Vo.defines),uniforms:xi.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:_n}),this.depthRenderMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new gn({uniforms:xi.clone(Tr.uniforms),vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Gs,blendDst:Ws,blendEquation:Hi,blendSrcAlpha:Gs,blendDstAlpha:Ws,blendEquationAlpha:Hi}),this.fsQuad=new ro(null),this.originalClearColor=new et}get resolutionScale(){return this._resolutionScale}set resolutionScale(e){this._resolutionScale=e,this.setSize(this.width,this.height)}dispose(){this.beautyRenderTarget.dispose(),this.prevRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.metalnessRenderTarget.dispose(),this.ssrRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.blurRenderTarget2.dispose(),this.normalMaterial.dispose(),this.metalnessOnMaterial.dispose(),this.metalnessOffMaterial.dispose(),this.blurMaterial.dispose(),this.blurMaterial2.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t){switch(e.setRenderTarget(this.beautyRenderTarget),e.clear(),this.groundReflector&&(this.groundReflector.visible=!1,this.groundReflector.doRender(this.renderer,this.scene,this.camera),this.groundReflector.visible=!0),e.render(this.scene,this.camera),this.groundReflector&&(this.groundReflector.visible=!1),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,0,0),this.selective&&this._renderMetalness(e,this.metalnessOnMaterial,this.metalnessRenderTarget,0,0),this.ssrMaterial.uniforms.opacity.value=this.opacity,this.ssrMaterial.uniforms.maxDistance.value=this.maxDistance,this.ssrMaterial.uniforms.thickness.value=this.thickness,this._renderPass(e,this.ssrMaterial,this.ssrRenderTarget),this.blur&&(this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this._renderPass(e,this.blurMaterial2,this.blurRenderTarget2)),this.output){case _i.OUTPUT.Default:this.bouncing?(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t)):(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t));break;case _i.OUTPUT.SSR:this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.bouncing&&(this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Xi,this._renderPass(e,this.copyMaterial,this.prevRenderTarget));break;case _i.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case _i.OUTPUT.Metalness:this.copyMaterial.uniforms.tDiffuse.value=this.metalnessRenderTarget.texture,this.copyMaterial.blending=_n,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSRPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t;const n=Math.round(this.resolutionScale*e),r=Math.round(this.resolutionScale*t);this.ssrMaterial.defines.MAX_STEP=Math.sqrt(n*n+r*r),this.ssrMaterial.needsUpdate=!0,this.beautyRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.metalnessRenderTarget.setSize(e,t),this.ssrRenderTarget.setSize(n,r),this.prevRenderTarget.setSize(n,r),this.blurRenderTarget.setSize(n,r),this.blurRenderTarget2.setSize(n,r),this.ssrMaterial.uniforms.resolution.value.set(n,r),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(n,r),this.blurMaterial2.uniforms.resolution.value.set(n,r)}_renderPass(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderMetalness(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear,c=this.scene.background,l=this.scene.fog;e.setRenderTarget(n),e.autoClear=!1,this.scene.background=null,this.scene.fog=null,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.traverseVisible(u=>{u._SSRPassBackupMaterial=u.material,this._selects.includes(u)?u.material=this.metalnessOnMaterial:u.material=this.metalnessOffMaterial}),e.render(this.scene,this.camera),this.scene.traverseVisible(u=>{u.material=u._SSRPassBackupMaterial}),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o),this.scene.background=c,this.scene.fog=l}}_i.OUTPUT={Default:0,SSR:1,Beauty:3,Depth:4,Normal:5,Metalness:7};const Tx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class as extends Ti{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(s,o,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Sn(s,o,{type:pn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Sn(s,o,{type:pn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=Tx;this.highPassUniforms=xi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xi.clone(Tr.uniforms),this.blendMaterial=new gn({uniforms:this.copyUniforms,vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader,blending:xl,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new Zs,this._fsQuad=new ro(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Pe(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=as.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=as.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new gn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}as.BlurDirectionX=new Pe(1,0);as.BlurDirectionY=new Pe(0,1);const Go={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class wx extends Ti{constructor(){super(),this.uniforms=xi.clone(Go.uniforms),this.material=new rm({name:Go.name,uniforms:this.uniforms,vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader}),this._fsQuad=new ro(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ht.getTransfer(this._outputColorSpace)===Kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Af?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Df?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Cf&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ax=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function ls(i,e,t={}){return new gn({defines:t,uniforms:e,vertexShader:Ax,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:_n})}function cs(i){return new ro(i)}function Gi(i,e,t){i.setRenderTarget(t),e.render(i)}function of(i,e){let t=0,n=1/e,r=i;for(;r>0;)t+=n*(r%e),r=Math.floor(r/e),n/=e;return t}const Rx=`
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
`,Cx=`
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
`;class Px extends Ti{constructor(e,t,n){super(),this.camera=e,this.needsSwap=!1,this.renderToScreen=!1,this.scale=.5,this.depthTexture=null;const r=Math.max(2,Math.round(t*this.scale)),s=Math.max(2,Math.round(n*this.scale)),o={type:Wn,depthBuffer:!1,stencilBuffer:!1};this.rtA=new Sn(r,s,o),this.rtB=new Sn(r,s,o),this.material=ls(Rx,{tDepth:{value:null},uInvProj:{value:new Mt},uProj:{value:new Mt},uFullRes:{value:new Pe(t,n)},uNear:{value:.3},uFar:{value:2e3}}),this.blurMaterial=ls(Cx,{tDiffuse:{value:null},uTexel:{value:new Pe(1/r,1/s)}}),this.quad=cs(this.material),this.blurQuad=cs(this.blurMaterial),this.texture=this.rtB.texture}setSize(e,t){const n=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(t*this.scale));this.rtA.setSize(n,r),this.rtB.setSize(n,r),this.material.uniforms.uFullRes.value.set(e,t),this.blurMaterial.uniforms.uTexel.value.set(1/n,1/r)}render(e){this.depthTexture&&(this.material.uniforms.tDepth.value=this.depthTexture,Gi(e,this.quad,this.rtA),this.blurMaterial.uniforms.tDiffuse.value=this.rtA.texture,Gi(e,this.blurQuad,this.rtB))}dispose(){this.rtA.dispose(),this.rtB.dispose(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose(),this.blurQuad.dispose()}}const Dx=`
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
`;class Lx extends Ti{constructor(e,t,n=pn){super(),this.needsSwap=!0,this.historyValid=!1,this.rtHistory=new Sn(e,t,{type:n,depthBuffer:!1,stencilBuffer:!1}),this.material=ls(Dx,{tDiffuse:{value:null},tDepth:{value:null},tPrev:{value:null},uResolution:{value:new Pe(e,t)},uCurrInvViewProj:{value:new Mt},uPrevViewProj:{value:new Mt},uCurrViewProjUnjittered:{value:new Mt},uPrevViewProjUnjittered:{value:new Mt},uSkipHistory:{value:1},uBaseWeight:{value:.1}}),this.copyMaterial=ls(`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        void main() { gl_FragColor = texture2D(tDiffuse, vUv); }
      `,{tDiffuse:{value:null}}),this.quad=cs(this.material),this.copyQuad=cs(this.copyMaterial)}reset(){this.historyValid=!1}setSize(e,t){const n=Math.max(2,Math.round(e)),r=Math.max(2,Math.round(t));this.rtHistory.width===n&&this.rtHistory.height===r||(this.rtHistory.setSize(n,r),this.material.uniforms.uResolution.value.set(n,r),this.historyValid=!1)}render(e,t,n){const r=this.material.uniforms;if(r.tDiffuse.value=n.texture,r.tPrev.value=this.rtHistory.texture,r.uSkipHistory.value=this.historyValid?0:1,this.renderToScreen){Gi(e,this.quad,t),this.copyMaterial.uniforms.tDiffuse.value=t.texture,Gi(e,this.copyQuad,this.rtHistory),this.historyValid=!0,Gi(e,this.copyQuad,null);return}Gi(e,this.quad,t),this.copyMaterial.uniforms.tDiffuse.value=t.texture,Gi(e,this.copyQuad,this.rtHistory),this.historyValid=!0}dispose(){this.rtHistory.dispose(),this.material.dispose(),this.copyMaterial.dispose(),this.quad.dispose(),this.copyQuad.dispose()}}const Ix=`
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
`;class Ux extends Ti{constructor(e,t){super(),this.needsSwap=!0,this.material=ls(Ix,{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new Pe(e,t)},uCurrInvViewProj:{value:new Mt},uCurrViewProj:{value:new Mt},uPrevViewProj:{value:new Mt},uNear:{value:.5},uFar:{value:2600},uStrength:{value:.55}}),this.quad=cs(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;Gi(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}const Nx=`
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
`;class Fx extends Ti{constructor(e,t){super(),this.needsSwap=!0,this.material=ls(Nx,{tDiffuse:{value:null},tDepth:{value:null},tAO:{value:null},uInvProj:{value:new Mt},uResolution:{value:new Pe(e,t)},uTime:{value:0},uNear:{value:.3},uFar:{value:2e3},uAerialDensity:{value:27e-5},uAOStrength:{value:1},uHazeColor:{value:new et(.33,.46,.63)},uHazeWarm:{value:new et(.78,.71,.6)}}),this.quad=cs(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;Gi(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}function Ox(i){try{const e=i.extensions;if(e&&typeof e.has=="function")return e.has("EXT_color_buffer_float")||e.has("EXT_color_buffer_half_float")}catch{}return!1}function Bx({renderer:i,scene:e,camera:t,width:n,height:r,mobile:s=!1}){i.toneMapping=ha,i.toneMappingExposure=1;const a=Ox(i)?pn:Wn,c=new Sn(n,r,{type:a,depthBuffer:!1,stencilBuffer:!1});c.texture.name="EffectComposer.rt1";const l=new Ex(i,c);l.renderTarget2.depthBuffer=!1,l.renderTarget2.stencilBuffer=!1,l.setPixelRatio(1);const u={renderer:i,scene:e,camera:t,width:n,height:r,selects:[]},f=new _i(u);f.output=_i.OUTPUT.Default,f.opacity=.48,f.maxDistance=130,f.thickness=.022,f.blur=!0,f.resolutionScale=s?.5:.75,f.needsSwap=!0;for(const X of[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2,f.prevRenderTarget])X&&(X.depthBuffer=!1,X.stencilBuffer=!1);const h=a===pn?pn:Wn,p=[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2];f.bouncing&&f.prevRenderTarget&&p.push(f.prevRenderTarget);for(const X of p)X?.texture&&(X.texture.type=h);for(const X of p){const ne=X?.texture;ne&&(ne.minFilter=Dn,ne.magFilter=Dn,ne.generateMipmaps=!1)}a!==pn?(f.beautyRenderTarget.texture.type=a,f.normalRenderTarget.texture.type=a,f.metalnessRenderTarget.texture.type=a):s&&(f.normalRenderTarget.texture.type=Wn,f.metalnessRenderTarget.texture.type=Wn);let g=!0;for(const X of[f.blurMaterial,f.blurMaterial2]){if(!X||typeof X.fragmentShader!="string")continue;const ne=X.fragmentShader.replace(/\/\s*a\s*;/g,"/ max(a, 1e-4);");ne===X.fragmentShader?(console.warn("postfx: SSR blur shader alpha guard pattern not found; disabling SSR blur"),g=!1):(X.fragmentShader=ne,X.needsUpdate=!0)}if(g||(f.blur=!1),f.ssrMaterial&&typeof f.ssrMaterial.fragmentShader=="string"){const X=f.ssrMaterial.fragmentShader.replace("void main(){","void main(){ gl_FragColor = vec4(0.0);");X===f.ssrMaterial.fragmentShader?(console.warn("postfx: SSR shader main guard pattern not found; disabling SSR reflections"),f.opacity=0):(f.ssrMaterial.fragmentShader=X,f.ssrMaterial.needsUpdate=!0)}const v=f.beautyRenderTarget.depthTexture;v&&v.dispose();const m=new pa(n,r);m.type=fr,m.minFilter=tn,m.magFilter=tn,f.beautyRenderTarget.depthTexture=m,f.ssrMaterial.uniforms.tDepth.value=m,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.tDepth.value=m),l.addPass(f);const d=new Px(t,n,r);d.depthTexture=m,l.addPass(d);const M=new Lx(n,r,a);M.material.uniforms.tDepth.value=m,l.addPass(M);const x=new Ux(n,r);x.material.uniforms.tDepth.value=m,x.enabled=!s,l.addPass(x);const _=new as(new Pe(n,r),s?.055:.07,.46,.86);for(const X of[_.renderTargetBright,..._.renderTargetsHorizontal,..._.renderTargetsVertical])X&&(X.depthBuffer=!1,X.stencilBuffer=!1,a!==pn&&X.texture&&(X.texture.type=a));l.addPass(_);const A=new Fx(n,r);A.material.uniforms.tDepth.value=m,A.material.uniforms.tAO.value=d.texture,l.addPass(A);const b=new wx;l.addPass(b);let w=!1,C=0,S=!0,y=!1,D=Math.max(2,Math.round(n)),L=Math.max(2,Math.round(r));const U=new Mt,k=new Mt,F=new Mt,O=new Mt,Z=new Mt,j=new et,ce=.5;function ve(X,ne){if(!s)return;const me=Math.max(2,Math.round(X*ce)),We=Math.max(2,Math.round(ne*ce));for(const Ee of[f.normalRenderTarget,f.metalnessRenderTarget])Ee&&(Ee.width!==me||Ee.height!==We)&&Ee.setSize(me,We)}ve(n,r);function Ae(X,ne){if(w)return;const me=Math.max(2,Math.round(X)),We=Math.max(2,Math.round(ne));if(y&&me===D&&We===L)return;const Ee=me!==D||We!==L;D=me,L=We,l.setSize(D,L),ve(D,L),f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(t.projectionMatrix),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),(Ee||!y)&&(S=!0,M.reset()),y=!0}function ze(X){const ne=Array.isArray(X)?X:[];f.selective&&Array.isArray(f._selects)?f._selects=ne:f.selects=ne}function tt(){S=!0,C=0,U.identity(),k.identity(),F.identity(),O.identity(),Z.identity(),M.reset(),d.depthTexture=m}function yt(X=.016,ne=0){if(w)return;t.updateMatrixWorld(!0);const me=D,We=L,Ee=t.projectionMatrix;O.multiplyMatrices(Ee,t.matrixWorldInverse);const W=S?O:Z,Se=of(C+1,2)-.5,P=of(C+1,3)-.5;C=(C+1)%8;const De=2*Se/me,Ie=2*P/We;Ee.elements[8]-=De,Ee.elements[9]-=Ie,t.projectionMatrixInverse.copy(Ee).invert(),k.multiplyMatrices(Ee,t.matrixWorldInverse),F.copy(k).invert();const Ve=S?k:U;f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(Ee),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),f.ssrMaterial.uniforms.cameraNear.value=t.near,f.ssrMaterial.uniforms.cameraFar.value=t.far,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.cameraNear.value=t.near,f.depthRenderMaterial.uniforms.cameraFar.value=t.far),d.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),d.material.uniforms.uProj.value.copy(Ee),d.material.uniforms.uNear.value=t.near,d.material.uniforms.uFar.value=t.far,d.depthTexture=m;const Te=M.material.uniforms;Te.tDepth.value=m,Te.uCurrInvViewProj.value.copy(F),Te.uPrevViewProj.value.copy(Ve),Te.uCurrViewProjUnjittered.value.copy(O),Te.uPrevViewProjUnjittered.value.copy(W),Te.uBaseWeight.value=s?.13:.1,A.material.uniforms.tDepth.value=m,A.material.uniforms.tAO.value=d.texture,A.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),A.material.uniforms.uNear.value=t.near,A.material.uniforms.uFar.value=t.far,A.material.uniforms.uTime.value=ne/1e3;const vt=x.material.uniforms;vt.tDepth.value=m,vt.uCurrInvViewProj.value.copy(F),vt.uCurrViewProj.value.copy(O),vt.uPrevViewProj.value.copy(W),vt.uNear.value=t.near,vt.uFar.value=t.far,vt.uStrength.value=s?.45:.55,f.ssrMaterial.uniforms.tDepth.value=m,i.getClearColor(j);const He=i.getClearAlpha(),at=i.getRenderTarget();i.setRenderTarget(f.ssrRenderTarget),i.setClearColor(0,0),i.clear(),i.setClearColor(j,He),i.setRenderTarget(at);try{l.render(X)}finally{Ee.elements[8]+=De,Ee.elements[9]+=Ie,t.projectionMatrixInverse.copy(Ee).invert()}U.copy(k),Z.copy(O),S=!1}function mt(){w||(w=!0,f.beautyRenderTarget&&(f.beautyRenderTarget.depthTexture=null),l.dispose(),f.ssrMaterial?.dispose?.(),f.dispose?.(),d.dispose(),M.dispose(),_.dispose(),A.dispose(),x.dispose(),b.dispose?.(),m.dispose())}return{composer:l,ssrPass:f,aoPass:d,taaPass:M,bloomPass:_,gradePass:A,motionBlurPass:x,outputPass:b,resize:Ae,setSSRSelects:ze,reset:tt,render:yt,dispose:mt,get depthTexture(){return m}}}const Wo=2600,kx=1500,af=1.5,zx=320,Hx={office:[3.5,4.1],commercial:[3.15,4.05],apartment:[2.9,3.25],house:[2.85,3.4],hanok:[2.75,3.2],church:[4,5],school:[3.45,3.9],industrial:[4.3,5.2]},Vx={office:[2.3,3.2],commercial:[2.6,4.3],apartment:[2.8,3.6],house:[2.2,3.4],hanok:[2,2.8],church:[3,4],school:[3.8,5.2],industrial:[3.8,5.2]},Gx={unknown:9,commercial:12,retail:9,office:18,house:6,apartments:28,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4},Wx=[11101522,10246731,11890264,9326143,11827811,12614234,11897186,13210987,14206888,14865853,13219994,14074528,12562068,12169893,10986138,13619920,10068390,9410203,15000284,14277334,11056546,10399928,12042953,12826025,13216162,13944497,10530481,8678488,7363917,7301731,8363944,10135679,12755066,11569524].map(i=>new et(i)),Xx=[10405080,15185849,12179106,15324570,12824788,15785152,11126720,15115661].map(i=>new et(i)),$x=[10131343,8684412,7633522,6254179,6976636,10720386,9142901,8159098].map(i=>new et(i)),Yx=[4541006,3948354,5200482,5917250,7229766,4608090].map(i=>new et(i)),qx=[14209734,13090994,12038306,13617339,10462374,14605268,9407104].map(i=>new et(i)),jx=[16777215,15789284,14868698,14207928,13423317,14930884,12831942,13615288].map(i=>new et(i)),Kx=[14263361,13224645,5997731,15131092,12086076,9083516].map(i=>new et(i)),Zx=[14868956,13619663,12172994,15262936].map(i=>new et(i)),Jx=[12170408,10920602,13090994,9343380].map(i=>new et(i)),Qx={motorway:"major",motorway_link:"major",trunk:"major",trunk_link:"major",primary:"major",primary_link:"major",secondary:"secondary",secondary_link:"secondary",tertiary:"secondary",tertiary_link:"secondary",residential:"minor",unclassified:"minor",living_street:"minor",service:"minor",pedestrian:"paved",footway:"paved",path:"paved",steps:"paved",cycleway:"paved",track:"minor"},eM=new Set(["pedestrian","footway","path","steps","cycleway"]),tM=new Set(["quarter","neighbourhood","neighborhood","suburb","city","town","village","hamlet","locality","isolated_dwelling","road","street","residential","pedestrian_street","footway"]),lf=new G(.42,.8,.34).normalize();function zn(i,e,t){return i<e?e:i>t?t:i}function Fi(i,e){const t=zn(Math.floor(e*i.length),0,i.length-1);return i[t]}function gh(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],r=i[(t+1)%i.length],s=n[0],o=-n[1],a=r[0],c=-r[1];e+=s*c-a*o}return e/2}function Yt(i){const e=String(i);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}function ll(i){if(!Array.isArray(i)||i.length<3)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return null;const n=e[e.length-1];n&&n[0]===t[0]&&n[1]===t[1]||e.push([t[0],t[1]])}if(e.length>1){const t=e[0],n=e[e.length-1];Math.abs(t[0]-n[0])<1e-6&&Math.abs(t[1]-n[1])<1e-6&&e.pop()}return e.length>=3?e:null}function ta(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function Yi(i){if(!Array.isArray(i)||i.length<2)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;const n=e[e.length-1];n&&Math.hypot(n[0]-t[0],n[1]-t[1])<1e-4||e.push([t[0],t[1]])}return e.length>=2?e:null}function Xo(i,e,t){const n=i.getAttribute("uv");if(!n)return i;for(let r=0;r<n.count;r++)n.setXY(r,n.getX(r)*e,n.getY(r)*t);return n.needsUpdate=!0,i}function cl(i){const e=i.index?i.toNonIndexed():i;return e!==i&&i.dispose(),e}function nM(i,e,t=null){const n=i.index?i.toNonIndexed():i;n!==i&&i.dispose();const r=n.getAttribute("position").count,s=new Float32Array(r*3);for(let o=0;o<r;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;if(n.setAttribute("color",new Nn(s,3)),t){const o=new Float32Array(r*4);for(let a=0;a<r;a++)o[a*4]=t[0],o[a*4+1]=t[1],o[a*4+2]=t[2],o[a*4+3]=t[3];n.setAttribute("aAtlas",new Nn(o,4))}else n.getAttribute("aAtlas")&&n.deleteAttribute("aAtlas");return n}const iM={position:3,normal:3,uv:2,color:3,aAtlas:4};function rr(i){if(!i.length)return null;const e=[];let t=0;for(const o of i){if(!o)continue;const a=o.index?o.toNonIndexed():o;a!==o&&o.dispose(),e.push(a),t+=a.getAttribute("position").count}if(!e.length||t===0){for(const o of e)o.dispose();return null}const n=e[0],r=["position","normal","uv","color","aAtlas"].filter(o=>n.getAttribute(o)),s=new fn;for(const o of r){const a=iM[o],c=new Float32Array(t*a),l=o==="color"?[1,1,1]:o==="aAtlas"?[0,0,1,1]:o==="normal"?[0,1,0]:[0,0];let u=0;for(const f of e){const h=f.getAttribute("position").count,p=f.getAttribute(o);if(p&&p.array.length===h*a)c.set(p.array,u*a);else if(p)for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=p.array[g*p.itemSize+v]??l[v];else for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=l[v];u+=h}s.setAttribute(o,new Nn(c,a))}for(const o of e)o.dispose();return s}function rM(i){const e=String(i?.name||""),t=i?.center||{},n=(o,a,c=.03)=>{const l=Number(t.lat),u=Number(t.lon);return Number.isFinite(l)&&Number.isFinite(u)&&Math.abs(l-o)<c&&Math.abs(u-a)<c},r=/홍대/.test(e)||n(37.5563,126.9236,.04),s=/명동/.test(e)||n(37.5636,126.985,.03);return{hanok:/전주|한옥|hanok/i.test(e)||n(35.8159,127.153),gamcheon:/감천/.test(e)||n(35.0975,129.0105),hongdae:r,myeongdong:s}}function As(i,e){let t=0;for(let n=0;n<e.length;n++)if(t+=e[n],i<=t)return n+1;return e.length}function sM(i,e,t,n,r,s){const o=String(i?.kind||"unknown").toLowerCase(),a=`${i?.id??""}:${i?.kind??""}`,c=b=>Yt(`${a}:${b}`);let l=o,u=Number(i?.height);const f=Number.isFinite(u)&&u>0,h=Gx[l]??-1,p=!f||h>0&&Math.abs(u-h)<.05,g=ta(e),v=t.nearMajor?t.nearMajor(r,s,16):!1;if(l==="unknown")if(t.hongdae)if(v){const b=g,w=c("hk");b>=260&&w>.78?l=c("hk2")>.35?"office":"apartments":w>.965?l="hotel":b<70&&w>.86?l="house":l=c("hk3")>.28?"commercial":"retail"}else{const b=c("hk");g<42?l=b<.48?"house":b<.78?"commercial":b<.9?"hanok":b<.96?"industrial":"commercial":g<120?l=b<.42?"house":b<.74?"commercial":b<.83?"retail":b<.91?"hanok":b<.96?"industrial":b<.985?"office":"apartments":g<280?l=b<.52?"commercial":b<.7?"house":b<.83?"office":b<.93?"apartments":b<.975?"retail":"industrial":l=b<.45?"commercial":b<.68?"office":b<.92?"apartments":"industrial"}else if(t.myeongdong)if(v){const b=c("mk");g>=320&&b>.8?l="office":b>.96?l="hotel":l=c("mk2")>.3?"commercial":"retail"}else{const b=c("mk");g<60?l=b<.42?"house":b<.72?"commercial":b<.84?"hanok":b<.92?"industrial":"retail":g<220?l=b<.5?"commercial":b<.68?"house":b<.82?"office":b<.92?"apartments":"retail":l=b<.55?"commercial":b<.78?"office":b<.95?"apartments":"industrial"}else{const b=c("uk");g<55?l=b<.48?"house":b<.86?"commercial":b<.94?"hanok":"industrial":g<160?l=b<.42?"house":b<.8?"commercial":b<.9?"office":b<.96?"apartments":"industrial":g<420?l=b<.6?"commercial":b<.76?"office":b<.9?"apartments":"industrial":g<1e3?l=b<.45?"office":b<.78?"apartments":b<.92?"commercial":"industrial":l=b<.5?"apartments":"office"}else t.hongdae&&(l==="roof"?l=c("rk")<.6?"commercial":"house":l==="commercial"&&!v&&g<85&&c("rc")<.32&&(l="house"));let m;switch(l){case"office":m="office";break;case"apartments":m="apartment";break;case"hotel":m=u>28?"office":"commercial";break;case"commercial":case"retail":case"roof":m="commercial";break;case"house":m=t.hanok&&g<240?"hanok":"house";break;case"church":m="church";break;case"school":case"hospital":m="school";break;case"industrial":m="industrial";break;default:m="commercial"}t.hongdae&&l==="house"&&c("hkh")<.12&&(m="hanok");const d=Hx[m]||[3,3.6],M=Vx[m]||[2.4,3.6];let x=d[0]+c("fh")*(d[1]-d[0]);const _=M[0]+c("bw")*(M[1]-M[0]);if(p){const b=t.hongdae||t.myeongdong;if(t.hongdae){let w=2;switch(l){case"commercial":case"retail":if(v)w=As(c("fl"),[.18,.36,.28,.18]),x=3.35+c("fh2")*.85;else{const C=c("fl");g<55?w=C<.35?1:2:g<180?w=C<.18?1:C<.68?2:3:w=C<.12?1:C<.5?2:C<.84?3:4,x=3.05+c("fh2")*.9}l==="retail"&&(w=Math.min(w,3));break;case"house":w=As(c("fl"),[.24,.49,.27]),x=2.85+c("fh2")*.55;break;case"hanok":w=c("fl")<.14?2:1,x=2.75+c("fh2")*.45;break;case"office":w=v?As(c("fl"),[.18,.28,.28,.18,.08])+4:As(c("fl"),[.35,.35,.2,.1])+2,x=3.55+c("fh2")*.45;break;case"apartments":w=v?8+Math.floor(c("fl")*7):4+Math.floor(c("fl")*6),x=2.9+c("fh2")*.25;break;case"hotel":w=4+Math.floor(c("fl")*5),x=3.3+c("fh2")*.4;break;case"industrial":w=c("fl")<.75?1:2,x=4.5+c("fh2")*.9;break;case"church":w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8;break;case"school":case"hospital":w=2+Math.floor(c("fl")*3),x=3.5+c("fh2")*.35;break;default:w=2+Math.floor(c("fl")*2)}u=w*x}else if(b){let w=3;l==="commercial"||l==="retail"?(w=v?As(c("fl"),[.2,.33,.27,.14,.06])+1:2+Math.floor(c("fl")*4),x=3.25+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.55):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*6),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*9),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.7?1:2,x=4.4+c("fh2")*.9):w=2+Math.floor(c("fl")*3),u=w*x}else{let w=3;l==="commercial"||l==="retail"?(w=2+Math.floor(c("fl")*(g>300?5:4)),x=3.2+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.5):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*8),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*10),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.72?1:2,x=4.4+c("fh2")*.9):l==="church"?(w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8):l==="school"||l==="hospital"?(w=2+Math.floor(c("fl")*4),x=3.5+c("fh2")*.35):w=2+Math.floor(c("fl")*3),u=w*x}}u=zn(u,3,zx);let A=Number(i?.minHeight);return(!Number.isFinite(A)||A<0)&&(A=0),A>u-1.4&&(A=Math.max(0,u-1.4)),u-A>.6?{kind:l,style:m,height:u,minHeight:A,area:g,hash:n,floorHeight:x,bayWidth:_,defaultish:p,key:a}:null}const oM=.4,aM=2.5;function ac(i,e){const t=i.length,n=new Array(t),r=new Array(t-1);for(let s=0;s<t-1;s++){const o=i[s+1][0]-i[s][0],a=i[s+1][1]-i[s][1],c=Math.hypot(o,a);r[s]=c>1e-6?[a/c,-o/c]:null}for(let s=0;s<t;s++){let o=null,a=null;for(let p=s-1;p>=0;p--)if(r[p]){o=r[p];break}for(let p=s;p<t-1;p++)if(r[p]){a=r[p];break}if(!o&&!a){n[s]=[0,0];continue}if(!o){n[s]=[a[0]*e,a[1]*e];continue}if(!a){n[s]=[o[0]*e,o[1]*e];continue}let c=o[0]+a[0],l=o[1]+a[1];const u=Math.hypot(c,l);if(!(u>1e-4)){n[s]=[o[0]*e,o[1]*e];continue}c/=u,l/=u;const f=Math.max(c*o[0]+l*o[1],oM),h=Math.min(1/f,aM);n[s]=[c*e*h,l*e*h]}return n}function Rs(i,e,t,n=.25,r=.25,s=0){const o=Yi(i);if(!o)return null;const a=[],c=[],l=[],u=o.length,f=new Array(u),h=new Array(u),p=new Array(u).fill(0),g=ac(o,e),v=ac(o,-e);for(let d=0;d<u;d++){const M=o[d];d>0&&(p[d]=p[d-1]+Math.hypot(M[0]-o[d-1][0],M[1]-o[d-1][1])),f[d]=[M[0]+g[d][0],M[1]+g[d][1]],h[d]=[M[0]+v[d][0],M[1]+v[d][1]]}for(let d=0;d<u-1;d++){const M=f[d],x=h[d],_=f[d+1],A=h[d+1];if(!M||!x||!_||!A)continue;const b=0,w=2*e*n,C=(p[d]+s)*r,S=(p[d+1]+s)*r,y=[[M,b,C],[A,w,S],[x,w,C],[M,b,C],[_,b,S],[A,w,S]];for(const[D,L,U]of y)a.push(D[0],t,-D[1]),c.push(0,1,0),l.push(L,U)}if(!a.length)return null;const m=new fn;return m.setAttribute("position",new ht(a,3)),m.setAttribute("normal",new ht(c,3)),m.setAttribute("uv",new ht(l,2)),m}function ul(i,e){const t=Yi(i);if(!t)return null;const n=ac(t,e),r=[];for(let s=0;s<t.length;s++){const o=t[s];r.push([o[0]+n[s][0],o[1]+n[s][1]])}return r.length>=2?r:null}function lM(i,e){let t=0,n=1/0,r=0;for(let s=0;s<i.length-1;s++){const o=i[s],a=i[s+1],c=a[0]-o[0],l=a[1]-o[1],u=c*c+l*l;if(u<1e-12)continue;const f=Math.sqrt(u),h=zn(((e[0]-o[0])*c+(e[1]-o[1])*l)/u,0,1),p=o[0]+c*h,g=o[1]+l*h,v=Math.hypot(e[0]-p,e[1]-g);v<n&&(n=v,r=t+f*h),t+=f}return r}function cM(i,e,t,n,r,s=0){const o=Yi(i);if(!o)return null;const a=e/2,c=[],l=[],u=t+n,f=(s%u+u)%u;let h=f<t,p=h?t-f:u-f;for(let d=0;d<o.length-1;d++){const M=o[d],x=o[d+1];let _=Math.hypot(x[0]-M[0],x[1]-M[1]);if(_<1e-5)continue;let A=M[0],b=M[1];const w=(x[0]-M[0])/_,C=(x[1]-M[1])/_;let S=_;for(;S>1e-4;){const y=Math.min(p,S),D=A+w*y,L=b+C*y;if(h){const U=C,k=-w,F=[A+U*a,b+k*a],O=[A-U*a,b-k*a],Z=[D+U*a,L+k*a],j=[D-U*a,L-k*a];for(const ce of[F,j,O,F,Z,j])c.push(ce[0],r,-ce[1]),l.push(0,0)}A=D,b=L,S-=y,p-=y,p<=1e-4&&(h=!h,p=h?t:n)}}if(!c.length)return null;const g=new fn;g.setAttribute("position",new ht(c,3));const v=c.length/3,m=new Float32Array(v*3);for(let d=0;d<v;d++)m[d*3+1]=1;return g.setAttribute("normal",new Nn(m,3)),g.setAttribute("uv",new ht(l,2)),g}function uM(i,e,t,n){const r=Yi(i);if(!r)return null;const s=[],o=[],a=[];let c=0;for(let u=0;u<r.length-1;u++){const f=r[u],h=r[u+1],p=Math.hypot(h[0]-f[0],h[1]-f[1]);if(p<1e-4)continue;const g=(h[0]-f[0])/p,v=(h[1]-f[1])/p,m=-v*n,d=g*n,M=m,x=-d,_=c*.58,A=(c+p)*.58,b=[f[0],e,-f[1],_,0],w=[h[0],e,-h[1],A,0],C=[h[0],t,-h[1],A,.09],S=[f[0],t,-f[1],_,.09],D=v*M+g*x<0?[[b,C,w],[b,S,C]]:[[b,w,C],[b,C,S]];for(const L of D)for(const U of L)s.push(U[0],U[1],U[2]),o.push(M,0,x),a.push(U[3],U[4]);c+=p}if(!s.length)return null;const l=new fn;return l.setAttribute("position",new ht(s,3)),l.setAttribute("normal",new ht(o,3)),l.setAttribute("uv",new ht(a,2)),l}function na(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c<1e-9)return{dist:Math.hypot(i-t,e-n),x:t,y:n};const l=zn(((i-t)*o+(e-n)*a)/c,0,1),u=t+o*l,f=n+a*l;return{dist:Math.hypot(i-u,e-f),x:u,y:f}}function fM(i,e,t){let n=1/0;for(let r=0;r<t.length;r++){const s=t[r],o=t[(r+1)%t.length],a=na(i,e,s[0],s[1],o[0],o[1]).dist;a<n&&(n=a)}return n}function fl(i,e,t=0,n=2){const r=Yi(i);if(!r)return[];let s=0;for(let f=0;f<r.length-1;f++)s+=Math.hypot(r[f+1][0]-r[f][0],r[f+1][1]-r[f][1]);if(!(s>1e-4))return[];const o=[];let a=[],c=0;const l=()=>{a.length>=2&&o.push(a),a=[]},u=(f,h,p)=>{if(p<t||p>s-t||!e(f,h)){l();return}const g=a[a.length-1];g&&Math.abs(g[0]-f)<1e-5&&Math.abs(g[1]-h)<1e-5||a.push([f,h])};for(let f=0;f<r.length-1;f++){const h=r[f],p=r[f+1],g=Math.hypot(p[0]-h[0],p[1]-h[1]);if(g<1e-4)continue;const v=(p[0]-h[0])/g,m=(p[1]-h[1])/g,d=Math.max(1,Math.ceil(g/n));for(let M=0;M<=d;M++){const x=M/d;u(h[0]+v*g*x,h[1]+m*g*x,c+g*x)}c+=g}return l(),o}function Cs(i,e,t=0){const n=Yi(i);if(!n)return[];const r=[];let s=t,o=0;for(let a=0;a<n.length-1;a++){const c=n[a],l=n[a+1],u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<1e-4)continue;const f=(l[0]-c[0])/u,h=(l[1]-c[1])/u;let p=s;for(;p<=u;)r.push({e:c[0]+f*p,n:c[1]+h*p,de:f,dn:h,dist:o+p}),p+=e;s=p-u,o+=u}return r}function vh(i,e,t,n,r,s,o=null,a=.25){const c=[e,t,n,r].map(u=>[u[0],s,-u[1]]),l=[[0,1,2],[0,2,3]];for(let u=0;u<2;u++){let[f,h,p]=l[u];const g=c[f],v=c[h],m=c[p],d=v[0]-g[0];v[1]-g[1];const M=v[2]-g[2],x=m[0]-g[0];m[1]-g[1];const _=m[2]-g[2];if(M*x-d*_<0){const b=h;h=p,p=b}for(const b of[f,h,p]){const w=c[b];i.positions.push(w[0],w[1],w[2]),i.normals.push(0,1,0),i.uvs.push(w[0]*a,-w[2]*a),o&&i.colors&&i.colors.push(o.r,o.g,o.b)}}}function hM(i,e,t=.25){if(!i.length)return null;const n={positions:[],normals:[],uvs:[]};for(const s of i)vh(n,s[0],s[1],s[2],s[3],e,null,t);const r=new fn;return r.setAttribute("position",new ht(n.positions,3)),r.setAttribute("normal",new ht(n.normals,3)),r.setAttribute("uv",new ht(n.uvs,2)),r}function dM(i){if(!i.length)return null;const e={positions:[],normals:[],uvs:[],colors:[]};for(const n of i)vh(e,n.corners[0],n.corners[1],n.corners[2],n.corners[3],n.y,n.color,.26);if(!e.positions.length)return null;const t=new fn;return t.setAttribute("position",new ht(e.positions,3)),t.setAttribute("normal",new ht(e.normals,3)),t.setAttribute("uv",new ht(e.uvs,2)),t.setAttribute("color",new ht(e.colors,3)),t}function $o(i,e,t,n,r,s){const o=new Cr(n,r,s);return o.translate(i,t+r/2,-e),o}function Ps(i,e,t,n,r,s,o=0){const a=new Cr(n,r,s);return o&&a.rotateY(o),a.translate(i,t,-e),a}function fi(i,e,t,n,r,s,o=8){const a=new ma(n,r,s,o,1,!1);return a.translate(i,t+s/2,-e),a}function Dc(i){let e=0,t=0;for(const p of i)e+=p[0],t+=p[1];e/=i.length,t/=i.length;let n=0,r=1,s=0;for(let p=0;p<i.length;p++){const g=i[p],v=i[(p+1)%i.length],m=Math.hypot(v[0]-g[0],v[1]-g[1]);m>n&&(n=m,r=(v[0]-g[0])/m,s=(v[1]-g[1])/m)}const o=-s,a=r;let c=1/0,l=-1/0,u=1/0,f=-1/0;for(const p of i){const g=(p[0]-e)*r+(p[1]-t)*s,v=(p[0]-e)*o+(p[1]-t)*a;g<c&&(c=g),g>l&&(l=g),v<u&&(u=v),v>f&&(f=v)}return{cx:e,cy:t,de:r,dn:s,pe:o,pn:a,minU:c,maxU:l,minV:u,maxV:f,toWorld:(p,g,v)=>{const m=e+p*r+g*o,d=t+p*s+g*a;return[m,v,-d]}}}function pM(i){const e=i.length;if(e<3)return!1;const t=gh(i);if(Math.abs(t)<1e-6)return!1;const n=t>0?1:-1;for(let r=0;r<e;r++){const s=i[r],o=i[(r+1)%e],a=i[(r+2)%e],c=o[0]-s[0],l=-(o[1]-s[1]),u=a[0]-o[0],f=-(a[1]-o[1]);if((c*f-u*l)*n<-1e-6)return!1}return!0}function mM(i,e,t=.12){if(!pM(i))return!1;const n=e.minU+t,r=e.maxU-t,s=e.minV+t,o=e.maxV-t;if(r<=n||o<=s)return!1;const a=[[n,s],[r,s],[r,o],[n,o]];for(const[c,l]of a){const u=e.cx+c*e.de+l*e.pe,f=e.cy+c*e.dn+l*e.pn;if(!Er(u,f,i))return!1}for(const c of i){const l=(c[0]-e.cx)*e.de+(c[1]-e.cy)*e.dn,u=(c[0]-e.cx)*e.pe+(c[1]-e.cy)*e.pn,f=Math.min(Math.abs(l-e.minU),Math.abs(l-e.maxU)),h=Math.min(Math.abs(u-e.minV),Math.abs(u-e.maxV));if(Math.min(f,h)>.4)return!1}return!0}function gM(i,e,t,n){const r=Dc(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=(a+c)/2,u=e+n,f=[],h=[],p=[],g=r.toWorld(s,a,e),v=r.toWorld(o,a,e),m=r.toWorld(o,c,e),d=r.toWorld(s,c,e),M=r.toWorld(s,l,u),x=r.toWorld(o,l,u),_=(F,O,Z,j,ce,ve,Ae)=>{let ze=O,tt=Z,yt=ce,mt=ve;const X=ze[0]-F[0],ne=ze[1]-F[1],me=ze[2]-F[2],We=tt[0]-F[0],Ee=tt[1]-F[1],W=tt[2]-F[2];let Se=ne*W-me*Ee,P=me*We-X*W,De=X*Ee-ne*We,Ie=Math.hypot(Se,P,De)||1;Se/=Ie,P/=Ie,De/=Ie,(Ae==="up"?P<0:Se*Ae[0]+De*Ae[2]<0)&&(ze=Z,tt=O,yt=ve,mt=ce,Se=-Se,P=-P,De=-De);for(const[Ve,Te]of[[F,j],[ze,yt],[tt,mt]])f.push(Ve[0],Ve[1],Ve[2]),h.push(Se,P,De),p.push(Te[0],Te[1])},A=Math.hypot(l-a,n)/2.2,b=(o-s)/2.2,w=e/2.2,C=[0,0],S=[b,0],y=[b,A],D=[0,A];_(g,v,x,C,S,y,"up"),_(g,x,M,C,y,D,"up"),_(d,M,x,[0,0],[0,A],[b,A],"up"),_(d,x,m,[0,0],[b,A],[b,0],"up");const L=r.toWorld(s-1,(a+c)/2,e),U=r.toWorld(o+1,(a+c)/2,e);_(g,d,M,[0,w],[0,w+(c-a)/2.2],[(c-a)/4.4,w+n/2.2],[L[0]-r.cx,0,L[2]+r.cy]),_(v,x,m,[0,w],[(c-a)/4.4,w+n/2.2],[0,w+(c-a)/2.2],[U[0]-r.cx,0,U[2]+r.cy]);const k=new fn;return k.setAttribute("position",new ht(f,3)),k.setAttribute("normal",new ht(h,3)),k.setAttribute("uv",new ht(p,2)),k}function vM(i,e,t,n){const r=Dc(i),s=r.minU-.2,o=r.maxU+.2,a=r.minV-.2,c=r.maxV+.2,l=[],u=[],f=[],h=(m,d,M,x)=>{let _=d,A=M;const b=_[0]-m[0],w=_[1]-m[1],C=_[2]-m[2],S=A[0]-m[0],y=A[1]-m[1],D=A[2]-m[2];let L=w*D-C*y,U=C*S-b*D,k=b*y-w*S;(x==="up"?U<0:L*x[0]+U*x[1]+k*x[2]<0)&&(_=M,A=d,L=-L,U=-U,k=-k);const F=Math.hypot(L,U,k)||1;L/=F,U/=F,k/=F;for(const O of[m,_,A])l.push(O[0],O[1],O[2]),u.push(L,U,k),f.push(O[0]/2.6,-O[2]/2.6)},p=[r.de,0,-r.dn],g=zn(Math.round(t),2,5);for(let m=0;m<g;m++){const d=s+(o-s)*m/g,M=s+(o-s)*(m+1)/g,x=r.toWorld(d,a,e),_=r.toWorld(d,c,e),A=r.toWorld(M,c,e+n),b=r.toWorld(M,a,e+n),w=r.toWorld(M,a,e),C=r.toWorld(M,c,e);h(x,_,A,"up"),h(x,A,b,"up"),h(b,A,C,p),h(b,C,w,p)}const v=new fn;return v.setAttribute("position",new ht(l,3)),v.setAttribute("normal",new ht(u,3)),v.setAttribute("uv",new ht(f,2)),v}function _M({canvas:i}={}){if(!i)throw new Error("createStreetScene: canvas is required");const e=typeof window<"u"&&window.matchMedia?.("(max-width: 720px)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0&&window.innerWidth<900,t=new ex({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=Kn,t.toneMapping=ha,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Ef,t.shadowMap.autoUpdate=!1;const n=new Mp;n.background=new et(12046308),n.fog=null;const r=new ri(58,1,.5,2600);r.position.set(0,1.7,0),r.lookAt(0,1.7,-1);const s=vx(t),o=new Map,a=[],c=new Is;c.name="world",n.add(c);let l=null,u=null,f=null;function h(se){!f||!se||!se.isMeshStandardMaterial||se.envMap!==f&&(se.envMap=f,se.needsUpdate=!0)}function p(se,ge){if(!o.has(se)){const $e=ge();h($e),o.set(se,$e)}return o.get(se)}function g(se){return se.onBeforeCompile=ge=>{ge.vertexShader=`attribute vec4 aAtlas;
varying vec4 vAtlas;
`+ge.vertexShader,ge.vertexShader=ge.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vAtlas = aAtlas;`),ge.fragmentShader=`varying vec4 vAtlas;
`+ge.fragmentShader,ge.fragmentShader=ge.fragmentShader.replace("void main() {",`vec2 atlasTileUv( vec2 tile ) {
          vec2 t = fract( tile );
          return vAtlas.xy + t * vAtlas.zw;
        }
        void main() {`),ge.fragmentShader=ge.fragmentShader.replace("texture2D( map, vMapUv )","texture2D( map, atlasTileUv( vMapUv ) )").replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture2D( normalMap, atlasTileUv( vMapUv ) )").replace("texture2D( roughnessMap, vRoughnessMapUv )","texture2D( roughnessMap, atlasTileUv( vMapUv ) )").replace("texture2D( metalnessMap, vMetalnessMapUv )","texture2D( metalnessMap, atlasTileUv( vMapUv ) )")},se.customProgramCacheKey=()=>"facade-atlas-v1",se}function v(se,ge={}){const{color:$e=16777215,normalScale:ut=1,roughness:lt=1,metalness:ct=1,envMapIntensity:Ke=1,side:T=Si,transparent:B=!1,opacity:Y=1,vertexColors:q=!1,emissive:N=0,emissiveMap:te=null,emissiveIntensity:xe=1}=ge,he={color:$e,map:se.map,normalMap:se.normalMap,normalScale:new Pe(ut,ut),roughnessMap:se.ormMap,metalnessMap:se.ormMap,roughness:lt,metalness:ct,envMapIntensity:Ke,side:T,transparent:B,opacity:Y,vertexColors:q};return te&&(he.emissive=new et(N),he.emissiveMap=te,he.emissiveIntensity=xe),new or(he)}const m={office:1.18,commercial:1.12,apartment:.98,house:.85,hanok:.8,church:.88,school:.92,industrial:.98};function d(se){const ge=`wall:${se}`;return p(ge,()=>{const $e=s.facades[se],ut=v($e,{normalScale:1.55,envMapIntensity:m[se]||1,vertexColors:!0});return g(ut),ut})}function M(se){const ge=`store:${se}`;return p(ge,()=>{const $e=s.storefronts[se];return v($e,{normalScale:1.2,envMapIntensity:.95,vertexColors:!0,emissive:16777215,emissiveMap:$e.emissiveMap,emissiveIntensity:.48})})}function x(se){const ge=`roof:${se}`;return p(ge,()=>v(s.surfaces[se],{normalScale:se==="roof_tile"?1.7:1.15,envMapIntensity:.72,vertexColors:!0,side:Pn}))}function _(){return p("trim",()=>v(s.surfaces.trim,{normalScale:1,envMapIntensity:.66,vertexColors:!0}))}function A(){return p("prop:concrete",()=>v(s.surfaces.trim,{normalScale:.9,envMapIntensity:.55,vertexColors:!0}))}function b(){return p("metal",()=>v(s.surfaces.metal,{normalScale:1.2,envMapIntensity:1.1,vertexColors:!0}))}function w(){return p("prop:paint",()=>new or({color:16777215,vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.55}))}function C(){return p("prop:foliage",()=>new or({color:16777215,vertexColors:!0,roughness:.86,metalness:0,envMapIntensity:.5}))}function S(se){const ge=`sign:${se}`;return p(ge,()=>{const $e=s.signs[se];return new or({map:$e.map,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:$e.map,emissiveIntensity:.3,envMapIntensity:.55,side:Si})})}function y(){return p("ground",()=>v(s.surfaces.ground,{normalScale:1.25,envMapIntensity:.6,side:Pn}))}function D(se){return p(`asphalt:${se}`,()=>{const ge=se==="major"?16777215:se==="secondary"?15329250:14605268,$e=v(s.surfaces.asphalt,{color:ge,normalScale:1.65,envMapIntensity:.55,side:Pn});return $e.polygonOffset=!0,$e.polygonOffsetFactor=-1,$e.polygonOffsetUnits=-1,$e})}function L(){return p("asphalt:patch",()=>{const se=v(s.surfaces.asphalt,{normalScale:1.4,envMapIntensity:.5,vertexColors:!0,side:Pn});return se.polygonOffset=!0,se.polygonOffsetFactor=-1,se.polygonOffsetUnits=-1,se})}function U(){return p("sidewalk",()=>{const se=v(s.surfaces.sidewalk,{color:15920612,normalScale:1.85,envMapIntensity:.55,side:Pn});return se.polygonOffset=!0,se.polygonOffsetFactor=-1,se.polygonOffsetUnits=-1,se})}function k(){return p("pedestrian",()=>{const se=v(s.surfaces.pedestrian,{color:15920870,normalScale:1.9,envMapIntensity:.55,side:Pn});return se.polygonOffset=!0,se.polygonOffsetFactor=-1,se.polygonOffsetUnits=-1,se})}function F(se=0){return p(`grass:${se}`,()=>{const ge=v(s.surfaces.grass,{normalScale:1.25,envMapIntensity:.5,side:Pn});return ge.color.setHex(se===1?14280904:16777215),ge})}function O(){return p("water",()=>new sm({color:3235192,roughness:.07,metalness:.08,normalMap:s.waterNormal,normalScale:new Pe(.75,.75),clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,side:Pn}))}function Z(se){return p(`lane:${se}`,()=>new or({color:se,roughness:.58,metalness:0,envMapIntensity:.4,side:Pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function j(){return p("bark",()=>v(s.surfaces.bark,{normalScale:1.4,envMapIntensity:.45}))}function ce(){return p("leaf",()=>new or({color:16777215,map:s.leafMap,roughness:.86,metalness:0,envMapIntensity:.55}))}const ve=new dm(15135231,9340277,.16),Ae=new Mu(16773336,3.35);Ae.castShadow=!0;const ze=e?1024:2048;Ae.shadow.mapSize.set(ze,ze),Ae.shadow.camera.left=-140,Ae.shadow.camera.right=140,Ae.shadow.camera.top=140,Ae.shadow.camera.bottom=-140,Ae.shadow.camera.near=10,Ae.shadow.camera.far=700,Ae.shadow.camera.updateProjectionMatrix(),Ae.shadow.bias=-35e-5,Ae.shadow.normalBias=.07;const tt=new In;Ae.target=tt,n.add(ve,Ae,tt);const yt=lf.clone().multiplyScalar(260),mt=new io(Wo,Wo,1,1);mt.rotateX(-Math.PI/2),Xo(mt,Wo/6,Wo/6);const X=y(),ne=new cn(mt,X);ne.name="ground",ne.receiveShadow=!0,n.add(ne);let me=!1;const We=new wc(1800,64,32),Ee=new gn({uniforms:{uSunDir:{value:lf.clone()}},vertexShader:`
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
    `,side:Xn,depthWrite:!1,depthTest:!1,fog:!1}),W=new cn(We,Ee);W.name="sky-dome",W.frustumCulled=!1,W.renderOrder=-1e3,W.position.copy(r.position),n.add(W);let Se=null,P=null,De;const Ie=new Promise(se=>{De=se});let Ve=!1;const Te=()=>{Ve||(Ve=!0,De())};let vt=!1;const He=()=>{if(!vt){vt=!0;try{at.dispose()}catch{}}},at=new sc(t);at.compileEquirectangularShader();const sn=new URL("hdri/sky.hdr",document.baseURI).href,Zt=new oh;new tx(Zt).load(sn,se=>{if(me){se.dispose(),He(),Te();return}try{se.mapping=sa,se.colorSpace=hr,Se=se,P=at.fromEquirectangular(se),f=P.texture,se.dispose(),Se=null,n.environment=null;for(const ge of o.values())h(ge);u&&h(u),n.traverse(ge=>{const $e=ge.material;if(Array.isArray($e))for(const ut of $e)h(ut);else h($e)})}catch(ge){me||console.warn("HDRI setup failed",ge),se.dispose(),Se=null}finally{He(),Te()}},void 0,se=>{if(me){He(),Te();return}console.warn("HDRI load failed",se),He(),Te()});const E=new Mu(14674687,.3);E.position.set(-140,90,-110),n.add(E);let $=1,ie=1,le=1,ee=1,qe=0,_e=!1,Xe=e?.8:1;const de=e?.55:.7;let Ue=0,nt=0,je=0;const Re=Bx({renderer:t,scene:n,camera:r,width:2,height:2,mobile:e});let dt=!0,z=NaN,ue=NaN;function Ce(se,ge){if(me)return;const $e=Math.max(1,Math.floor(Number(se)||1)),ut=Math.max(1,Math.floor(Number(ge)||1)),lt=Math.min(globalThis.devicePixelRatio||1,e?1.5:2),ct=1920;let Ke=$e*lt*Xe,T=ut*lt*Xe;if(Ke>ct){const q=ct/Ke;Ke*=q,T*=q}const B=Math.max(2,Math.round(Ke)),Y=Math.max(2,Math.round(T));_e&&$e===$&&ut===ie&&lt===qe&&B===le&&Y===ee||($=$e,ie=ut,qe=lt,le=B,ee=Y,_e=!0,t.setPixelRatio(qe),t.setSize($,ie,!1),r.aspect=$/ie,r.updateProjectionMatrix(),Re.resize(le,ee))}let Be=null;function fe(){for(const se of[...c.children])c.remove(se),oe(se);a.length=0,Be=null,u&&(u.dispose(),u=null),l&&(l.dispose(),l=null),z=NaN,ue=NaN,dt=!0,Re.setSSRSelects([])}function oe(se){se.traverse(ge=>{ge.geometry&&ge.geometry.dispose(),ge.isInstancedMesh&&ge.dispose()})}function Ge(se,ge,$e,{castShadow:ut=!0,receiveShadow:lt=!0}={}){if(!se)return null;const ct=rr(se.geometries);if(!ct)return null;const Ke=new cn(ct,$e);return Ke.castShadow=ut,Ke.receiveShadow=lt,Ke.name=ge,c.add(Ke),se.mesh=Ke,Ke}function ke(se,ge,$e,ut,lt,ct=null){const Ke=nM(ut,lt,ct);let T=se.get(ge);T||(T={material:$e,geometries:[]},se.set(ge,T)),T.geometries.push(Ke)}function kt(se,ge,$e,ut){let lt=se.get(ge);lt||(lt={material:$e,geometries:[]},se.set(ge,lt)),lt.geometries.push(ut)}function St(se,ge,$e,ut,lt,ct,Ke,T,B,Y,q,N,te,xe,he=null,be=null){if(xe){const Qt=ut;ut=ct,ct=Qt;const $t=lt;lt=Ke,Ke=$t}const Je=ct-ut;let ye=-(Ke-lt),Qe=Je;const gt=Math.hypot(ye,Qe)||1;ye/=gt,Qe/=gt;const Ut=[ut,T,lt,ct,T,Ke,ct,B,Ke,ut,T,lt,ct,B,Ke,ut,B,lt],_t=[ye,0,Qe,ye,0,Qe,ye,0,Qe,ye,0,Qe,ye,0,Qe,ye,0,Qe],xt=[Y,N,q,N,q,te,Y,N,q,te,Y,te],Le=new fn;Le.setAttribute("position",new ht(Ut,3)),Le.setAttribute("normal",new ht(_t,3)),Le.setAttribute("uv",new ht(xt,2));const wt=he||new et(1,1,1),st=new Float32Array(18);for(let Qt=0;Qt<6;Qt++)st[Qt*3]=wt.r,st[Qt*3+1]=wt.g,st[Qt*3+2]=wt.b;if(Le.setAttribute("color",new Nn(st,3)),be){const Qt=new Float32Array(24);for(let $t=0;$t<6;$t++)Qt[$t*4]=be[0],Qt[$t*4+1]=be[1],Qt[$t*4+2]=be[2],Qt[$t*4+3]=be[3];Le.setAttribute("aAtlas",new Nn(Qt,4))}let Jt=se.get(ge);Jt||(Jt={material:$e,geometries:[]},se.set(ge,Jt)),Jt.geometries.push(Le)}function Q(se,ge,$e,ut){const lt=ut%ge,ct=Math.floor(ut/ge)%$e;return{u0:lt/ge,u1:(lt+1)/ge,v0:1-(ct+1)/$e,v1:1-ct/$e}}function Fe(se,ge,$e,ut,lt,ct,Ke,T,B,Y,q,N,te,xe=.075){if(te){const Jt=ut;ut=ct,ct=Jt;const Qt=lt;lt=Ke,Ke=Qt}const he=ct-ut,be=Ke-lt,Je=Math.hypot(he,be)||1,re=-be/Je,ye=he/Je,Qe=ut+he*T+re*xe,gt=lt+be*T+ye*xe,Ut=ut+he*B+re*xe,_t=lt+be*B+ye*xe,xt=[Qe,Y,gt,Ut,Y,_t,Ut,q,_t,Qe,Y,gt,Ut,q,_t,Qe,q,gt],Le=[re,0,ye,re,0,ye,re,0,ye,re,0,ye,re,0,ye,re,0,ye],wt=[N.u0,N.v0,N.u1,N.v0,N.u1,N.v1,N.u0,N.v0,N.u1,N.v1,N.u0,N.v1],st=new fn;st.setAttribute("position",new ht(xt,3)),st.setAttribute("normal",new ht(Le,3)),st.setAttribute("uv",new ht(wt,2)),kt(se,ge,$e,st)}function it(se,ge,$e,ut,lt,ct,Ke,T=.85){const B=Math.hypot($e,ut)||1,Y=$e/B,q=ut/B,N=se+Y*.08,te=ge+q*.08,xe=N+Y*T,he=te+q*T,be=[N,lt,-te],Je=[xe,lt,-he],re=[xe,ct,-he],ye=[N,ct,-te],Qe=[],gt=[],Ut=[],_t=(Le,wt,st,Jt,Qt,$t)=>{const Wt=wt[0]-Le[0],zt=wt[1]-Le[1],nn=wt[2]-Le[2],Vt=st[0]-Le[0],rn=st[1]-Le[1],en=st[2]-Le[2];let ai=zt*en-nn*rn,Ot=nn*Vt-Wt*en,mi=Wt*rn-zt*Vt;const qi=Math.hypot(ai,Ot,mi)||1;ai/=qi,Ot/=qi,mi/=qi;for(const[ji,Ri]of[[Le,Jt],[wt,Qt],[st,$t]])Qe.push(ji[0],ji[1],ji[2]),gt.push(ai,Ot,mi),Ut.push(Ri[0],Ri[1])};_t(be,Je,re,[Ke.u0,Ke.v0],[Ke.u1,Ke.v0],[Ke.u1,Ke.v1]),_t(be,re,ye,[Ke.u0,Ke.v0],[Ke.u1,Ke.v1],[Ke.u0,Ke.v1]),_t(be,re,Je,[Ke.u1,Ke.v0],[Ke.u0,Ke.v1],[Ke.u0,Ke.v0]),_t(be,ye,re,[Ke.u1,Ke.v0],[Ke.u1,Ke.v1],[Ke.u0,Ke.v1]);const xt=new fn;return xt.setAttribute("position",new ht(Qe,3)),xt.setAttribute("normal",new ht(gt,3)),xt.setAttribute("uv",new ht(Ut,2)),xt}function Xt(se,ge,$e,ut){const{building:lt,ring:ct,area:Ke,cx:T,cy:B}=se,Y=Yt(`${lt?.id??""}:${lt?.kind??""}`),q=sM(lt,ct,ge,Y,T,B);if(!q)return;const{style:N,height:te,minHeight:xe,floorHeight:he,bayWidth:be,key:Je}=q,re=bt=>Yt(`${Je}:${bt}`),ye=gh(ct)>0,{wallGroups:Qe,roofGroups:gt,storeGroups:Ut,trimGroups:_t,propGroups:xt,signGroups:Le}=$e;let wt=Fi(Wx,re("color"));ge.gamcheon&&(N==="house"||N==="apartment")&&re("gc")<.78&&(wt=Fi(Xx,re("gccolor")));const st=Fi(qx,re("trim")),Jt=Fi($x,re("roofflat")),Qt=Fi(Yx,re("rooftile"));let $t=N==="commercial"||N==="office";if(N==="house"&&(ge.hongdae||ge.myeongdong)){const bt=ge.hongdae?.52:.35;re("shop")<bt&&($t=!0)}let Wt=0;if(xe<.5&&$t&&te>=2.8){const bt=2.9+re("fh1")*1.5;te<=bt+1.55?Wt=te:Wt=Math.min(bt,te-2)}const zt=te-Wt>.45,nn=3+re("shopw")*1.6,Vt=s.facades[N],rn=Vt.cols*Vt.rows,en=Math.floor(re("cell")*rn)%rn,ai=en%Vt.cols,Ot=Math.floor(en/Vt.cols),mi=[ai/Vt.cols,1-(Ot+1)/Vt.rows,1/Vt.cols,1/Vt.rows],qi=d(N),ji=`wall:${N}`,Ri=Math.floor(re("store")*4)%4,va=M(Ri),oo=`store:${Ri}`,_a=Fi(jx,re("storecolor")),xa=Wt>0?Wt:Math.max(.02,xe),ao=Math.max(1,Math.round((te-xa)/he)),lo=Math.max(1,Math.round((te-Math.max(.02,xe))/he)),Pr=re("rooftype"),ps=Dc(ct);let $n="flat";N==="hanok"?$n="gable":N==="church"?$n=Pr<.72?"gable":"flat":N==="house"?$n=te<=11.5&&Pr<.62?"gable":"flat":N==="commercial"&&te<=5.4&&re("lowroof")<.4?$n="gable":N==="industrial"&&Pr<.55&&($n="sawtooth"),($n==="gable"||$n==="sawtooth")&&!mM(ct,ps,.12)&&($n="flat");let Ci=.25+re("parapet")*.4;$n==="gable"?Ci=.1+re("parapet")*.12:N==="house"?Ci=.15+re("parapet")*.25:N==="office"?Ci=.45+re("parapet")*.45:N==="commercial"?Ci=.3+re("parapet")*.45:N==="industrial"&&(Ci=.2+re("parapet")*.25);const Ma=_(),ms=ge.labelCellByBuilding?ge.labelCellByBuilding.get(ut):void 0,co=S("horizontal"),uo=S("vertical"),Dr=ge.hongdae||ge.myeongdong,fo=Dr?.94:.78,ya=Dr?.62:.28,ho=Dr?.48:.14;let po=!1;for(let bt=0;bt<ct.length;bt++){const On=ct[bt],bn=ct[(bt+1)%ct.length];if(!On||!bn)continue;const Un=On[0],En=-On[1],Yn=bn[0],Ct=-bn[1],ot=Math.hypot(Yn-Un,Ct-En);if(ot<.3)continue;let ln=1;if(Wt>0?(ln=Math.max(1,Math.round(ot/nn)),St(Ut,oo,va,Un,En,Yn,Ct,.02,Wt,0,ln,0,1,ye,_a,null),zt&&St(Qe,ji,qi,Un,En,Yn,Ct,Wt,te,0,Math.max(1,Math.round(ot/be)),0,ao,ye,wt,mi)):St(Qe,ji,qi,Un,En,Yn,Ct,Math.max(.02,xe),te,0,Math.max(1,Math.round(ot/be)),0,lo,ye,wt,mi),St(_t,"trim",Ma,Un,En,Yn,Ct,te,te+Ci,0,Math.max(1,ot/2.4),0,Math.max(.12,Ci/2),ye,st,null),Wt>0){const Mn=ot/ln,qt=zn(Wt*(.26+re(`sh${bt}`)*.06),.78,1.25),An=Wt-.17;for(let hn=0;hn<ln;hn++){const dn=re(`sg${bt}:${hn}`),Rn=!po&&hn===0&&ms!==void 0&&ge.labelAtlas&&u;if(!Rn&&dn>fo)continue;const qn=Mn*.06,H=Math.max(.2,Mn-2*qn),V=Math.min(qt,H/2,Math.max(.1,An-.42)),K=V*2,ae=(Mn-K)/2,J=(hn*Mn+ae)/ot,we=(hn*Mn+ae+K)/ot,pe=An-V;if(Rn){po=!0;const Me=Q(ge.labelAtlas,ge.labelAtlas.cols,ge.labelAtlas.rows,ms);Fe(Le,"sign:label",u,Un,En,Yn,Ct,J,we,pe,An,Me,ye)}else{const Me=s.signs.horizontal,pt=Me.cols*Me.rows,Bt=Math.floor(re(`sch${bt}:${hn}`)*pt)%pt,ft=Q(Me,Me.cols,Me.rows,Bt);Fe(Le,"sign:h",co,Un,En,Yn,Ct,J,we,pe,An,ft,ye)}}if(zt&&te-Wt>=2.6&&(N==="commercial"||N==="office")&&re(`s2${bt}`)<ya){const hn=Math.max(1,Math.round(ot/3.7)),dn=ot/hn,Rn=dn*.05,qn=Math.max(.2,dn-2*Rn),H=Math.min(te-.55,Wt+1),V=Math.min(zn(.68+re(`s2h${bt}`)*.28,.58,.98),qn/2),K=H-V,ae=V*2,J=(dn-ae)/2,we=s.signs.horizontal,pe=we.cols*we.rows;if(H-K>.4)for(let Me=0;Me<hn;Me++){if(re(`s2k${bt}:${Me}`)>.74)continue;const pt=(Me*dn+J)/ot,Bt=(Me*dn+J+ae)/ot,ft=Math.floor(re(`s2c${bt}:${Me}`)*pe)%pe,Et=Q(we,we.cols,we.rows,ft);Fe(Le,"sign:h",co,Un,En,Yn,Ct,pt,Bt,K,H,Et,ye,.07)}}if((N==="commercial"||N==="office")&&ot>3&&te>Wt+2.1&&re(`vs${bt}`)<ho){const hn=re(`vsp${bt}`)<.5?.12:.88;let dn=Un,Rn=En,qn=Yn,H=Ct;if(ye){const rt=dn;dn=qn,qn=rt;const At=Rn;Rn=H,H=At}const V=qn-dn,K=H-Rn,ae=Math.hypot(V,K)||1,J=-K/ae,we=V/ae,pe=dn+V*hn,Me=-(Rn+K*hn),pt=J,Bt=-we,ft=Wt+.95+re(`vsy${bt}`)*1.25,Et=zn(1.7+re(`vsh${bt}`)*.8,1.6,2.6),Ye=Math.min(te-.2,ft+Et),Ne=Ye-ft;if(Ne>1.2){const rt=s.signs.vertical,At=rt.cols*rt.rows,Pt=Math.floor(re(`vsc${bt}`)*At)%At,Tt=Q(rt,rt.cols,rt.rows,Pt),It=Ne/2,Gt=it(pe,Me,pt,Bt,ft,Ye,Tt,It);kt(Le,"sign:v",uo,Gt)}}}}if($n==="gable"){const bt=ps.maxV-ps.minV,On=N==="hanok"?.55+re("ov")*.25:N==="church"?.3:.32+re("ov")*.18,bn=N==="church"?zn(bt*.45,1.4,4.2):N==="hanok"?zn(bt*.32,1,2.6):zn(bt*.28,.7,2.2),Un=gM(ct,te+.02,On,bn);ke(gt,"roof:roof_tile",x("roof_tile"),Un,Qt)}else if($n==="sawtooth"){const bt=vM(ct,te+.04,2+Math.floor(re("teeth")*3),.9+re("sawr")*.7);ke(gt,"roof:roof_flat",x("roof_flat"),bt,Jt)}else try{const bt=new Jo;bt.moveTo(ct[0][0],ct[0][1]);for(let bn=1;bn<ct.length;bn++)bt.lineTo(ct[bn][0],ct[bn][1]);bt.closePath();const On=new Vs(bt,1);On.rotateX(-Math.PI/2),On.translate(0,te+.1,0),Xo(On,1/(N==="hanok"||N==="house"?2.8:6.5),1/(N==="hanok"||N==="house"?2.8:6.5)),ke(gt,"roof:roof_flat",x("roof_flat"),On,Jt)}catch{}if($n==="flat"&&Ke>=40){const bt=b(),On=A(),bn=te+.14,Un=(Ct,ot,ln,Mn)=>{const qt=ln/2,An=Mn/2,hn=[[Ct,ot],[Ct-qt,ot-An],[Ct+qt,ot-An],[Ct+qt,ot+An],[Ct-qt,ot+An],[Ct-qt,ot],[Ct+qt,ot],[Ct,ot-An],[Ct,ot+An]];for(const[dn,Rn]of hn)if(!Er(dn,Rn,ct))return!1;return!0},En=(Ct,ot,ln)=>{if(Un(T,B,Ct,ot))return{e:T,n:B,bw:Ct,bd:ot};const Mn=.27*Math.sqrt(Ke);for(let qt=0;qt<8;qt++){const An=re(`${ln}:a${qt}`)*Math.PI*2,hn=Math.sqrt(re(`${ln}:r${qt}`))*Mn,dn=T+Math.cos(An)*hn,Rn=B+Math.sin(An)*hn;for(const qn of[1,.62,.4])if(Un(dn,Rn,Ct*qn,ot*qn))return{e:dn,n:Rn,bw:Ct*qn,bd:ot*qn}}return null};if(Ke>=120&&te>=7&&re("pent")<.52){const Ct=En(1.8+re("pw")*1.2,1.5+re("pd")*1,"pent");if(Ct){const ot=2.1+re("ph")*.8,ln=$o(Ct.e,Ct.n,bn,Ct.bw,ot,Ct.bd);ke(xt,"prop:concrete",On,ln,Fi(Jx,re("pentc")))}}const Yn=N==="office"||N==="apartment"?.46:.32;if(re("tank")<Yn){const Ct=1.3+re("td")*.7,ot=En(Ct,Ct,"tank");if(ot){const ln=1.05+re("th")*1,Mn=Math.min(ot.bw,ot.bd)*.5,qt=fi(ot.e,ot.n,bn,Mn,Mn,ln,10);ke(xt,"prop:metal",bt,qt,Fi(Kx,re("tc")))}}if(Ke>=70){const Ct=zn(Math.round(Ke/130+re("acn")*1.2),1,4);for(let ot=0;ot<Ct;ot++){const ln=.85+re(`acw${ot}`)*.55,Mn=.6+re(`acd${ot}`)*.4,qt=En(ln,Mn,`ac${ot}`);if(!qt)continue;const An=.55+re(`ach${ot}`)*.35,hn=$o(qt.e,qt.n,bn,qt.bw,An,qt.bd);ke(xt,"prop:metal",bt,hn,Fi(Zx,re(`acc${ot}`)))}}if(re("vent")<.4){const Ct=1+Math.floor(re("ventn")*2);for(let ot=0;ot<Ct;ot++){const ln=En(.36,.36,`vent${ot}`);if(!ln)continue;const Mn=.55+re(`vh${ot}`)*.55,qt=fi(ln.e,ln.n,bn,.09,.11,Mn,6);ke(xt,"prop:metal",bt,qt,new et(10133668))}}}}function on(se){if(me)return;if(fe(),!se||typeof se!="object"){Re.reset();return}const ge=rM(se),$e=[],ut=[];for(const H of se.roads||[])try{const V=Yi(H?.points);if(!V)continue;const K=String(H?.type||"").toLowerCase(),ae=Number(H?.width);let J=Number.isFinite(ae)&&ae>0?ae:6;const we=eM.has(K);we?J=zn(J,2.5,9):J=zn(J,4.5,24);const pe=Qx[K]||"minor",Me={road:H,id:H?.id,pts:V,type:K,width:J,half:J/2,ped:we,matKey:pe};if($e.push(Me),!we&&J>=6.4&&(pe==="major"||pe==="secondary"))for(let pt=0;pt<V.length-1;pt++){const Bt=V[pt],ft=V[pt+1];ut.push({ax:Bt[0],ay:Bt[1],bx:ft[0],by:ft[1]})}}catch{}ge.roadInfos=$e,ge.nearMajor=(H,V,K=16)=>{for(let ae=0;ae<ut.length;ae++){const J=ut[ae],we=Math.min(J.ax,J.bx)-K,pe=Math.max(J.ax,J.bx)+K;if(H<we||H>pe)continue;const Me=Math.min(J.ay,J.by)-K,pt=Math.max(J.ay,J.by)+K;if(!(V<Me||V>pt)&&na(H,V,J.ax,J.ay,J.bx,J.by).dist<=K)return!0}return!1};const lt=32,ct=2.4,Ke=new Map;for(let H=0;H<$e.length;H++){const V=$e[H],K=V.pts;for(let ae=0;ae<K.length-1;ae++){const J=K[ae],we=K[ae+1];if(Math.hypot(we[0]-J[0],we[1]-J[1])<1e-4)continue;const pe={ax:J[0],ay:J[1],bx:we[0],by:we[1],half:V.half,roadIdx:H,ped:V.ped},Me=V.half+ct,pt=Math.floor((Math.min(J[0],we[0])-Me)/lt),Bt=Math.floor((Math.max(J[0],we[0])+Me)/lt),ft=Math.floor((Math.min(J[1],we[1])-Me)/lt),Et=Math.floor((Math.max(J[1],we[1])+Me)/lt);for(let Ye=pt;Ye<=Bt;Ye++)for(let Ne=ft;Ne<=Et;Ne++){const rt=`${Ye}:${Ne}`;let At=Ke.get(rt);At||(At=[],Ke.set(rt,At)),At.push(pe)}}}const T=(H,V,K,ae,J=!0)=>{const we=Ke.get(`${Math.floor(H/lt)}:${Math.floor(V/lt)}`);if(!we)return!1;for(let pe=0;pe<we.length;pe++){const Me=we[pe];if(!(K>=0&&Me.roadIdx===K)&&!(!J&&Me.ped)&&na(H,V,Me.ax,Me.ay,Me.bx,Me.by).dist<Me.half+ae)return!0}return!1},B=[];for(let H=0;H<(se.buildings||[]).length;H++)try{const V=se.buildings[H],K=ll(V?.outline);if(!K)continue;const ae=ta(K);if(ae<af)continue;let J=0,we=0,pe=1/0,Me=-1/0,pt=1/0,Bt=-1/0;for(const ft of K)J+=ft[0],we+=ft[1],ft[0]<pe&&(pe=ft[0]),ft[0]>Me&&(Me=ft[0]),ft[1]<pt&&(pt=ft[1]),ft[1]>Bt&&(Bt=ft[1]);B.push({index:H,building:V,ring:K,area:ae,cx:J/K.length,cy:we/K.length,minE:pe,maxE:Me,minN:pt,maxN:Bt})}catch{}const Y=new Map;if(ge.labelByBuilding=Y,ge.labelCellByBuilding=Y,ge.labelAtlas=null,se.labels?.length&&B.length){const H=[],V=new Set;for(const K of se.labels)try{const ae=String(K?.name||"").trim();if(!ae||ae.length>26)continue;const J=String(K?.kind||"").toLowerCase();if(tM.has(J))continue;const we=Number(K?.x),pe=Number(K?.y);if(!Number.isFinite(we)||!Number.isFinite(pe))continue;let Me=-1,pt=1/0,Bt=-1,ft=14;for(let Ye=0;Ye<B.length;Ye++){const Ne=B[Ye];if(we<Ne.minE-14||we>Ne.maxE+14||pe<Ne.minN-14||pe>Ne.maxN+14)continue;we>=Ne.minE&&we<=Ne.maxE&&pe>=Ne.minN&&pe<=Ne.maxN&&Er(we,pe,Ne.ring)&&Ne.area<pt&&(pt=Ne.area,Me=Ye);const rt=fM(we,pe,Ne.ring);rt<ft&&(ft=rt,Bt=Ye)}const Et=Me>=0?Me:Bt;if(Et<0||V.has(Et))continue;V.add(Et),H.push({ei:Et,name:ae})}catch{}if(H.length){const K=[],ae=new Map;for(const J of H)if(!ae.has(J.name)){if(K.length>=32)continue;ae.set(J.name,K.length),K.push(J.name)}if(K.length){const J=mx(t,K);if(J){ge.labelAtlas=J,l=J.texture,u=new or({map:J.texture,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:J.texture,emissiveIntensity:.3,envMapIntensity:.55}),h(u);for(const we of H){const pe=ae.get(we.name);pe!==void 0&&pe<J.count&&Y.set(we.ei,pe)}}}}}const q=new Map,N=new Map,te=new Map,xe=new Map,he=new Map,be=new Map,Je={wallGroups:q,roofGroups:N,storeGroups:te,trimGroups:xe,propGroups:he,signGroups:be};for(let H=0;H<B.length;H++)try{Xt(B[H],ge,Je,H)}catch{}const re=new Map,ye=[],Qe=[],gt=[],Ut=[],_t=[],xt=[],Le=[],wt=e?70:170;for(let H=0;H<$e.length;H++)try{const V=$e[H],{pts:K,width:ae,half:J,ped:we,matKey:pe,id:Me}=V;if(we){const Ne=Math.floor(Yt(`${H}:${Me}:py`)*4)%4,rt=Rs(K,J,.082+Ne*.003,.72,.72);rt&&Qe.push(rt);continue}const pt=Math.floor(Yt(`${H}:${Me}:ry`)*6)%6,ft=(pe==="major"?.048:pe==="secondary"?.03:.012)+pt*.003,Et=Rs(K,J,ft,.24,.24);if(Et){let Ne=re.get(pe);Ne||(Ne={material:D(pe),geometries:[]}),Ne.geometries.push(Et),re.set(pe,Ne)}for(const Ne of[-1,1]){const rt=ul(K,Ne*J);if(!rt)continue;const Pt=fl(rt,(Tt,It)=>!T(Tt,It,H,1.7,!1),1.5);for(const Tt of Pt){const It=uM(Tt,0,.14,Ne);It&&ye.push(It);const Gt=ul(Tt,Ne*.75),vn=Gt?Rs(Gt,.75,.14,.58,.52):null;vn&&ye.push(vn)}}const Ye=ft+.01;if(ae>=6.4){const rt=fl(K,(Tt,It)=>!T(Tt,It,H,1,!1),2),At=Yt(Me)*4,Pt=Yi(K);for(const Tt of rt){const It=At+(Pt?lM(Pt,Tt[0]):0),Gt=cM(Tt,.16,2.6,2.8,Ye,It);Gt&&gt.push(Gt)}}if(ae>=10.5)for(const Ne of[-1,1]){const rt=ul(K,Ne*(J-.55));if(!rt)continue;const Pt=fl(rt,(Tt,It)=>!T(Tt,It,H,1,!1),2);for(const Tt of Pt){const It=Rs(Tt,.065,Ye,1,1);It&&Ut.push(It)}}if(ae>=6&&_t.length<wt){const Ne=e?64:36,rt=Cs(K,Ne,Yt(`${Me}:patch`)*Ne);for(let At=0;At<rt.length&&_t.length<wt;At++){const Pt=rt[At];if(Pt.dist<6||Yt(`${Me}:ph:${At}`)>.55)continue;const Tt=Pt.dn,It=-Pt.de,Gt=ae*(.18+Yt(`${Me}:pw:${At}`)*.26),vn=2+Yt(`${Me}:pl:${At}`)*4.5,dr=Pt.e+Tt*(Yt(`${Me}:po:${At}`)-.5)*ae*.34,gs=Pt.n+It*(Yt(`${Me}:po:${At}`)-.5)*ae*.34;if(T(dr,gs,H,2,!1))continue;const Mh=[[dr-Pt.de*vn/2-Tt*Gt/2,gs-Pt.dn*vn/2-It*Gt/2],[dr+Pt.de*vn/2-Tt*Gt/2,gs+Pt.dn*vn/2-It*Gt/2],[dr+Pt.de*vn/2+Tt*Gt/2,gs+Pt.dn*vn/2+It*Gt/2],[dr-Pt.de*vn/2+Tt*Gt/2,gs-Pt.dn*vn/2+It*Gt/2]],Sa=.72+Yt(`${Me}:ps:${At}`)*.34,ba=Yt(`${Me}:pd:${At}`)>.5,yh=new et(Sa*(ba?1.02:.87),Sa*(ba?1:.87),Sa*(ba?.97:.9));_t.push({corners:Mh,y:ft+.005,color:yh})}}}catch{}const st=$e.filter(H=>!H.ped&&H.width>=5.5),Jt=(H,V,K,ae,J)=>{if(!(Le.length>=(e?40:90))){for(const we of Le)if(Math.hypot(we.e-H,we.n-V)<11)return;Le.push({e:H,n:V,de:K,dn:ae,width:J})}};for(const H of st){if(H.width<6)continue;const V=H.pts;for(let K=0;K<V.length;K++){const ae=V[K],J=V[Math.max(0,K-1)],we=V[Math.min(V.length-1,K+1)];let pe=we[0]-J[0],Me=we[1]-J[1];const pt=Math.hypot(pe,Me);if(pt<1e-5)continue;pe/=pt,Me/=pt;let Bt=null,ft=3.6;for(const Et of st)if(Et!==H)for(let Ye=0;Ye<Et.pts.length-1;Ye++){const Ne=Et.pts[Ye],rt=Et.pts[Ye+1];if(ae[0]<Math.min(Ne[0],rt[0])-4||ae[0]>Math.max(Ne[0],rt[0])+4||ae[1]<Math.min(Ne[1],rt[1])-4||ae[1]>Math.max(Ne[1],rt[1])+4)continue;const At=na(ae[0],ae[1],Ne[0],Ne[1],rt[0],rt[1]);if(At.dist<ft){const Pt=rt[0]-Ne[0],Tt=rt[1]-Ne[1],It=Math.hypot(Pt,Tt)||1;Math.abs(pe*(Tt/It)-Me*(Pt/It))>.4&&(ft=At.dist,Bt={width:Et.width})}}if(Bt){const Et=Yt(`${H.id}:cs:${K}`)>.5?1:-1,Ye=Bt.width*.5+2.6;Jt(ae[0]+pe*Ye*Et,ae[1]+Me*Ye*Et,pe,Me,H.width)}}}const Qt=Number(se.radius)||300;for(const H of st)if(!(H.width<7))for(const V of[0,H.pts.length-1]){const K=H.pts[V];if(Math.hypot(K[0],K[1])<Qt*.78)continue;const ae=H.pts[V===0?1:H.pts.length-2],J=K[0]-ae[0],we=K[1]-ae[1],pe=Math.hypot(J,we)||1;Jt(K[0]-J/pe*5,K[1]-we/pe*5,-J/pe,-we/pe,H.width)}for(const H of Le){const V=-H.dn,K=H.de,ae=H.width*.84,J=.5,we=.5,pe=3,Me=Math.max(2,Math.floor((ae+we)/(J+we))),pt=Me*J+(Me-1)*we;for(let Bt=0;Bt<Me;Bt++){const ft=-pt/2+J/2+Bt*(J+we),Et=H.e+V*ft,Ye=H.n+K*ft;xt.push([[Et-H.de*pe/2-V*J/2,Ye-H.dn*pe/2-K*J/2],[Et+H.de*pe/2-V*J/2,Ye+H.dn*pe/2-K*J/2],[Et+H.de*pe/2+V*J/2,Ye+H.dn*pe/2+K*J/2],[Et-H.de*pe/2+V*J/2,Ye-H.dn*pe/2+K*J/2]])}}const $t=hM(xt,.078,.4);$t&&Ut.push($t);const Wt=24,zt=new Map;for(let H=0;H<B.length;H++){const V=B[H],K=Math.floor(V.minE/Wt),ae=Math.floor(V.maxE/Wt),J=Math.floor(V.minN/Wt),we=Math.floor(V.maxN/Wt);for(let pe=K;pe<=ae;pe++)for(let Me=J;Me<=we;Me++){const pt=`${pe}:${Me}`;let Bt=zt.get(pt);Bt||(Bt=[],zt.set(pt,Bt)),Bt.push(H)}}const nn=(H,V)=>{const K=zt.get(`${Math.floor(H/Wt)}:${Math.floor(V/Wt)}`);if(!K)return!1;for(const ae of K)if(Er(H,V,B[ae].ring))return!0;return!1},Vt=b(),rn=A(),en=w(),ai=C(),Ot=H=>new et(H),mi=Ot(4541523),qi=Ot(15261640),ji=Ot(9407620),Ri=Ot(5593695),va=Ot(4015178),oo=Ot(13082938),_a=Ot(9998984),xa=Ot(8025452),ao=[Ot(3103301),Ot(3693170),Ot(5922659),Ot(8010547)],lo=[Ot(2842536),Ot(11745838),Ot(15263456),Ot(3109965)],Pr=[Ot(6193224),Ot(7311963),Ot(5402945),Ot(8034914)],ps=(H,V,K,ae)=>{ke(he,"prop:metal",Vt,fi(H,V,.1,.065,.095,5.4,6),mi),ke(he,"prop:metal",Vt,fi(H,V,.1,.115,.13,.32,6),mi);const J=Math.atan2(ae,K);ke(he,"prop:metal",Vt,Ps(H+K*.62,V+ae*.62,5.42,1.3,.075,.075,J),mi),ke(he,"prop:paint",en,Ps(H+K*1.25,V+ae*1.25,5.34,.5,.14,.22,J),qi)},$n=(H,V,K)=>{ke(he,"prop:concrete",rn,fi(H,V,.1,.1,.15,8,7),ji),ke(he,"prop:metal",Vt,Ps(H,V,7.1,1.9,.1,.1,K),Ri),ke(he,"prop:metal",Vt,Ps(H,V,7.55,1.3,.08,.08,K),Ri),ke(he,"prop:metal",Vt,fi(H,V,6,.2,.2,.5,7),Ot(9278617))},Ci=(H,V,K)=>{ke(he,"prop:paint",en,fi(H,V,.08,.07,.085,.78,6),K?oo:va),K||ke(he,"prop:paint",en,fi(H,V,.62,.079,.079,.1,6),oo)},Ma=(H,V,K)=>{ke(he,"prop:concrete",rn,$o(H,V,.1,1,.52,.56),_a),ke(he,"prop:concrete",rn,$o(H,V,.56,1.06,.07,.62),xa);for(let ae=0;ae<2;ae++){const J=new ua(.25+K*.1,0);J.scale(1,.82,1),J.translate(H+(ae?.18:-.16),.85+K*.14,-V+(ae?-.05:.05)),ke(he,"prop:foliage",ai,J,Pr[(Math.floor(K*37)+ae)%Pr.length])}},ms=(H,V,K)=>{ke(he,"prop:paint",en,fi(H,V,.1,.2,.22,.82,8),ao[K%ao.length]),ke(he,"prop:paint",en,fi(H,V,.9,.23,.23,.08,8),Ot(4080455))},co=(H,V,K,ae)=>{ke(he,"prop:metal",Vt,fi(H,V,.1,.045,.055,2.85,6),Ri),ke(he,"prop:paint",en,Ps(H,V,2.72,.62,.62,.045,K),lo[ae%lo.length])},uo=e?110:240,Dr=e?90:200,fo=e?150:340,ya=e?45:110,ho=e?35:80,po=e?20:48;let bt=0,On=0,bn=0,Un=0,En=0,Yn=0;for(let H=0;H<$e.length;H++){const V=$e[H],{pts:K,width:ae,half:J,ped:we,matKey:pe,type:Me,id:pt}=V;if(we){if(Me==="pedestrian"&&ae>=3&&bn<fo)for(const ft of[-1,1]){const Et=Cs(K,e?8.5:5.8,Yt(`${pt}:b${ft}`)*5);for(let Ye=0;Ye<Et.length&&bn<fo;Ye++){const Ne=Et[Ye];if(Ne.dist<2.5)continue;const rt=Ne.dn,At=-Ne.de,Pt=Ne.e+rt*ft*(J-.35),Tt=Ne.n+At*ft*(J-.35);nn(Pt,Tt)||T(Pt,Tt,H,.45,!0)||(Ci(Pt,Tt,Yt(`${pt}:by:${Ye}`)>.72),bn++)}}if(Me==="pedestrian"||Me==="footway"){const ft=e?26:17,Et=Cs(K,ft,Yt(`${pt}:pf`)*ft);for(let Ye=0;Ye<Et.length;Ye++){const Ne=Et[Ye];if(Ne.dist<4)continue;const rt=Ye%2?1:-1,At=Ne.dn,Pt=-Ne.de,Tt=Math.max(.65,J-.85),It=Ne.e+At*rt*Tt,Gt=Ne.n+Pt*rt*Tt;if(nn(It,Gt)||T(It,Gt,H,.6,!0))continue;const vn=Yt(`${pt}:pfr:${Ye}`);vn<.5&&Un<ya&&ae>=3.4?(Ma(It,Gt,Yt(`${pt}:pl:${Ye}`)),Un++):vn<.78&&En<ho&&(ms(It,Gt,Ye),En++)}}continue}const Bt=pe==="major"||pe==="secondary"||Me==="tertiary";if(Bt&&ae>=6&&bt<uo){const ft=e?42:28,Et=Cs(K,ft,Yt(`${pt}:lp`)*ft);for(let Ye=0;Ye<Et.length&&bt<uo;Ye++){const Ne=Et[Ye];if(Ne.dist<6)continue;const rt=Ye%2?1:-1,At=Ne.dn,Pt=-Ne.de,Tt=Ne.e+At*rt*(J+.55),It=Ne.n+Pt*rt*(J+.55);if(!(nn(Tt,It)||T(Tt,It,H,.45,!0))&&(ps(Tt,It,-rt*At,-rt*Pt),bt++,Yt(`${pt}:bin:${Ye}`)>.78&&En<ho)){const Gt=Ne.e+At*rt*(J+1.15),vn=Ne.n+Pt*rt*(J+1.15);!nn(Gt,vn)&&!T(Gt,vn,H,.45,!0)&&(ms(Gt,vn,Ye),En++)}}}if(!Bt&&pe==="minor"&&ae>=4&&On<Dr){const ft=(e?52:34)+Yt(`${pt}:pol`)*12,Et=Cs(K,ft,Yt(`${pt}:polp`)*10);for(let Ye=0;Ye<Et.length&&On<Dr;Ye++){const Ne=Et[Ye];if(Ne.dist<5)continue;const rt=Ye%2?1:-1,At=Ne.dn,Pt=-Ne.de,Tt=Ne.e+At*rt*(J+.62),It=Ne.n+Pt*rt*(J+.62);if(nn(Tt,It)||T(Tt,It,H,.45,!0))continue;const Gt=Math.atan2(Ne.dn,Ne.de)+Math.PI/2;$n(Tt,It,Gt),On++}}}for(let H=0;H<Le.length&&Yn<po;H++){if(H%2===1)continue;const V=Le[H],K=-V.dn,ae=V.de,J=H%4===0?1:-1,we=V.width*.5+.65,pe=V.e+K*J*we-V.de*2.4,Me=V.n+ae*J*we-V.dn*2.4;nn(pe,Me)||T(pe,Me,-1,.12,!0)||(co(pe,Me,Math.atan2(V.dn,V.de)+Math.PI/2,H),Yn++)}const Ct=[];for(const[H,V]of q){const K=Ge(V,H,V.material,{castShadow:!0,receiveShadow:!0});K&&Ct.push({key:H,mesh:K})}for(const[H,V]of te){const K=Ge(V,H,V.material,{castShadow:!0,receiveShadow:!0});K&&(a.push(K),K.userData.storefront=!0)}for(const[H,V]of N)Ge(V,H,V.material,{castShadow:!0,receiveShadow:!0});for(const[H,V]of xe)Ge(V,H,V.material,{castShadow:!1,receiveShadow:!0});for(const[H,V]of he)Ge(V,H,V.material,{castShadow:!0,receiveShadow:!0});for(const[H,V]of be)Ge(V,H,V.material,{castShadow:!1,receiveShadow:!1});for(const{key:H,mesh:V}of Ct)(H==="wall:office"||H==="wall:commercial")&&a.push(V);const ot=new Map;for(const H of se.parks||[])try{const V=ll(H?.outline);if(!V||ta(V)<af)continue;const K=new Jo;K.moveTo(V[0][0],V[0][1]);for(let pe=1;pe<V.length;pe++)K.lineTo(V[pe][0],V[pe][1]);K.closePath();const ae=new Vs(K,1);ae.rotateX(-Math.PI/2),ae.translate(0,.006,0),Xo(ae,1/5.5,1/5.5);const J=Math.floor(Yt(H?.id??V.length)*2);let we=ot.get(J);we||(we={material:F(J),geometries:[]}),we.geometries.push(cl(ae)),ot.set(J,we)}catch{}for(const[H,V]of ot){const K=rr(V.geometries);if(!K)continue;const ae=new cn(K,V.material);ae.receiveShadow=!0,ae.name=`parks-${H}`,c.add(ae)}Be=O();const ln=[];for(const H of se.water||[])try{const V=ll(H?.outline);if(!V||ta(V)<4)continue;const K=new Jo;K.moveTo(V[0][0],V[0][1]);for(let J=1;J<V.length;J++)K.lineTo(V[J][0],V[J][1]);K.closePath();const ae=new Vs(K,1);ae.rotateX(-Math.PI/2),ae.translate(0,.004,0),Xo(ae,1/9,1/9),ln.push(cl(ae))}catch{}if(ln.length){const H=rr(ln);if(H){const V=new cn(H,Be);V.name="water",V.receiveShadow=!0,c.add(V),a.push(V)}}for(const[H,V]of re){const K=Ge(V,`road:${H}`,V.material,{castShadow:!1,receiveShadow:!0});K&&(K.renderOrder=1)}if(ye.length){const H=rr(ye);if(H){const V=new cn(H,U());V.receiveShadow=!0,V.name="sidewalks",c.add(V)}}if(Qe.length){const H=rr(Qe);if(H){const V=new cn(H,k());V.receiveShadow=!0,V.name="pedestrian-streets",c.add(V)}}if(_t.length){const H=dM(_t);if(H){const V=new cn(H,L());V.receiveShadow=!0,V.name="road-patches",V.renderOrder=1,c.add(V)}}if(gt.length){const H=rr(gt);if(H){const V=new cn(H,Z(14267212));V.name="lanes-yellow",V.receiveShadow=!0,V.renderOrder=2,c.add(V)}}if(Ut.length){const H=rr(Ut);if(H){const V=new cn(H,Z(14210766));V.name="lanes-white",V.receiveShadow=!0,V.renderOrder=2,c.add(V)}}const Mn=[];for(const H of se.waterways||[])try{const V=Yi(H?.points);if(!V)continue;const K=Number(H?.width),ae=zn(Number.isFinite(K)&&K>0?K:8,1.5,48),J=Rs(V,ae/2,.008,.12,.12);if(J){const we=cl(J),pe=we.getAttribute("uv");if(pe)for(let Me=0;Me<pe.count;Me++)pe.setXY(Me,pe.getX(Me)*4,pe.getY(Me)*4);Mn.push(we)}}catch{}if(Mn.length){const H=rr(Mn);if(H){const V=new cn(H,Be);V.name="waterways",V.receiveShadow=!0,c.add(V),a.push(V)}}const qt=[],An=e?1e3:kx,hn=2.6,dn=4,Rn=new Map,qn=(H,V)=>{if(nn(H,V))return!1;for(const[J,we]of[[.7,0],[-.7,0],[0,.7],[0,-.7]])if(nn(H+J,V+we))return!1;if(T(H,V,-1,.5,!0))return!1;const K=Math.floor(H/dn),ae=Math.floor(V/dn);for(let J=-1;J<=1;J++)for(let we=-1;we<=1;we++){const pe=Rn.get(`${K+J}:${ae+we}`);if(pe){for(let Me=0;Me<pe.length;Me++)if(Math.hypot(pe[Me][0]-H,pe[Me][1]-V)<hn)return!1}}return!0};for(const H of se.trees||[]){if(qt.length>=An)break;const V=Number(H?.x),K=Number(H?.y);if(!Number.isFinite(V)||!Number.isFinite(K)||!qn(V,K))continue;qt.push([V,K]);const ae=`${Math.floor(V/dn)}:${Math.floor(K/dn)}`;let J=Rn.get(ae);J||(J=[],Rn.set(ae,J)),J.push([V,K])}if(qt.length){const H=qt.length,V=new ma(.13,.22,1,6,1,!1);V.translate(0,.5,0);const K=new ua(1,0),ae=new uu(V,j(),H),J=new uu(K,ce(),H);ae.name="tree-trunks",J.name="tree-leaves",ae.castShadow=!0,ae.receiveShadow=!0,J.castShadow=!0,J.receiveShadow=!0;const we=new Mt,pe=new G,Me=new fs,pt=new G,Bt=new G(0,1,0),ft=new et,Et=[7311963,8234341,9088115,6390865,10139261];for(let Ye=0;Ye<H;Ye++){const[Ne,rt]=qt[Ye],At=4.2+Yt(`tree:h:${Ye}`)*4.2,Pt=At*.42,Tt=.85+Yt(`tree:t:${Ye}`)*.4,It=Yt(`tree:y:${Ye}`)*Math.PI*2;Me.setFromAxisAngle(Bt,It),pe.set(Ne,0,-rt),pt.set(Tt,Pt,Tt),we.compose(pe,Me,pt),ae.setMatrixAt(Ye,we);const Gt=At*(.27+Yt(`tree:r:${Ye}`)*.06),vn=Gt*1.12,dr=Math.max(Pt*.92,At-vn);pe.set(Ne,dr,-rt),pt.set(Gt,vn,Gt*(.88+Yt(`tree:w:${Ye}`)*.24)),we.compose(pe,Me,pt),J.setMatrixAt(Ye,we),ft.setHex(Et[Ye%Et.length]),J.setColorAt(Ye,ft)}ae.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,J.instanceColor&&(J.instanceColor.needsUpdate=!0),c.add(ae,J)}Re.setSSRSelects(a),Re.reset(),z=NaN,ue=NaN,Fn(),dt=!0}const xn=new G;function Fn(){r.getWorldDirection(xn);let ge=55;xn.y<-.04&&(ge=zn(r.position.y/-xn.y,0,280));const $e=r.position.x+xn.x*ge,ut=r.position.z+xn.z*ge,lt=Math.round($e/8)*8,ct=Math.round(ut/8)*8;(lt!==z||ct!==ue)&&(z=lt,ue=ct,dt=!0),tt.position.set(lt,0,ct),Ae.position.set(lt+yt.x,yt.y,ct+yt.z),tt.updateMatrixWorld()}function wi(se,ge){if(!me){if(Be){const $e=Be.normalMap;$e&&($e.offset.x=ge/1e3*.018,$e.offset.y=ge/1e3*.011)}W.position.copy(r.position),Fn()}}function Ai(se=.016,ge=0){if(me)return;const $e=performance.now();if(je>0){const ut=$e-je;ut<500&&(Ue+=ut,nt++)}if(je=$e,nt>=120){const ut=Ue/nt;Ue=0,nt=0,ut>34&&Xe>de&&(Xe=Math.max(de,Xe*.86),Ce($,ie))}dt&&(t.shadowMap.needsUpdate=!0,dt=!1),W.position.copy(r.position),Re.render(se,ge)}function oi(){if(!me){me=!0;try{Zt.abort?.()}catch{}fe(),mt.dispose();for(const se of o.values())se.dispose();o.clear(),s.dispose(),Re.dispose(),We.dispose(),Ee.dispose(),n.environment=null,n.remove(ne,ve,Ae,tt,E,W),Ae.dispose?.(),E.dispose?.(),P&&P.dispose(),f=null,Se&&Se.dispose(),He(),t.dispose()}}function so(){Re.reset()}return{renderer:t,scene:n,camera:r,resize:Ce,resetTemporal:so,setWorld:on,clearWorld:fe,update:wi,render:Ai,dispose:oi,ready:Ie,get isMobile(){return e},get renderSize(){return{width:le,height:ee,cssWidth:$,cssHeight:ie}},postfx:Re}}const xM=1.7,MM=4,yM=8,SM=.1,cf=.45,uf=.0025,ff=1.45,hf=175,bM=25,EM=320,df=.84,TM=.15,wM=1.45,pf=0,hl=2,mf=.005,AM=.001,RM=16,CM=100,dl=120,pl=52,gf={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run"},vf={w:"forward",arrowup:"forward",s:"back",arrowdown:"back",a:"left",arrowleft:"left",d:"right",arrowright:"right",shift:"run"};function Fs(i,e,t){return i<e?e:i>t?t:i}function _f(i){if(i.code&&gf[i.code])return{id:i.code,action:gf[i.code]};const e=typeof i.key=="string"?i.key.toLowerCase():"";return vf[e]?{id:`key:${e}`,action:vf[e]}:null}const PM=["input","textarea","select","button","a","summary","label",'[role="button"]','[role="link"]','[role="textbox"]','[role="searchbox"]','[role="combobox"]','[role="menuitem"]','[role="tab"]','[role="checkbox"]','[role="radio"]','[role="switch"]','[contenteditable]:not([contenteditable="false"])'].join(", "),DM=new Set(["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY","LABEL"]),LM=/^(?:button|link|textbox|searchbox|combobox|menuitem|tab|checkbox|radio|switch)$/i;function IM(i){if(!i||typeof i!="object")return!1;if(i.isContentEditable===!0)return!0;const e=typeof i.tagName=="string"?i.tagName.toUpperCase():"";if(DM.has(e))return!0;if(typeof i.closest=="function")try{if(i.closest(PM)||i.closest("#ui"))return!0}catch{}if(typeof i.getAttribute=="function")try{const t=i.getAttribute("role");if(typeof t=="string"&&LM.test(t))return!0}catch{}return!1}function UM(){if(typeof document>"u")return!1;try{const i=document.getElementById("welcome-backdrop");if(i&&!i.hidden)return!0;const e=document.querySelector('[role="dialog"][aria-modal="true"]');if(e&&!e.hidden&&(typeof e.closest!="function"||!e.closest("[hidden]")))return!0}catch{}return!1}function NM(i){const e=i&&i.target;return e&&typeof e=="object"&&(e.nodeType===1||typeof e.closest=="function")?e:typeof document<"u"&&document.activeElement?document.activeElement:e}function FM(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c===0){const g=i-t,v=e-n;return g*g+v*v}let l=((i-t)*o+(e-n)*a)/c;l=Fs(l,0,1);const u=t+l*o,f=n+l*a,h=i-u,p=e-f;return h*h+p*p}function OM(i,e,t){let n=1/0;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[s][0],a=t[s][1],c=t[r][0],l=t[r][1],u=FM(i,e,o,a,c,l);u<n&&(n=u)}return n}function BM(i){const e=Array.isArray(i)?i:[],t=[];for(const n of e){const r=n&&Array.isArray(n.outline)?n.outline:null;if(!r||r.length<3)continue;let s=1/0,o=-1/0,a=1/0,c=-1/0;for(const l of r){if(!l||l.length<2)continue;const u=Number(l[0]),f=Number(l[1]);!Number.isFinite(u)||!Number.isFinite(f)||(u<s&&(s=u),u>o&&(o=u),f<a&&(a=f),f>c&&(c=f))}!Number.isFinite(s)||!Number.isFinite(a)||t.push({outline:r,minE:s,maxE:o,minN:a,maxN:c})}return t}function kM({camera:i,domElement:e}){let t="walk",n=!1;const r={x:0,z:0,yaw:0,pitch:0},s={target:{x:0,y:hl,z:0},distance:hf,polar:df,azimuth:pf};let o=[],a=!1;const c=new Map;let l=null,u=0,f=0;const h={base:null,knob:null,pointerId:null,centerX:0,centerY:0,max:1,x:0,y:0};let p=!1;typeof window<"u"&&(p="ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches);function g(){return typeof window>"u"?p:p?!0:typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches}const v=[];function m(W,Se,P,De){!W||typeof W.addEventListener!="function"||(W.addEventListener(Se,P,De),v.push([W,Se,P,De]))}function d(){for(const[W,Se,P,De]of v)try{W.removeEventListener(Se,P,De)}catch{}v.length=0}const M=e&&e.style?e.style.touchAction:null;e&&e.style&&(e.style.touchAction="none");function x(){i.position.set(r.x,xM,r.z),i.rotation.order="YXZ",i.rotation.x=r.pitch,i.rotation.y=r.yaw,i.rotation.z=0}function _(){const W=Math.sin(s.polar),Se=Math.cos(s.polar),P=Math.sin(s.azimuth),De=Math.cos(s.azimuth);i.position.set(s.target.x+s.distance*W*P,s.target.y+s.distance*Se,s.target.z+s.distance*W*De),i.lookAt(s.target.x,s.target.y,s.target.z)}function A(W,Se){const P=-Se;for(const De of o)if(!(W<De.minE||W>De.maxE||P<De.minN||P>De.maxN)&&Er(W,P,De.outline))return!0;return!1}function b(W,Se,P=cf){const De=-Se;for(const Ie of o)if(!(W<Ie.minE-P||W>Ie.maxE+P||De<Ie.minN-P||De>Ie.maxN+P)&&(Er(W,De,Ie.outline)||P>0&&OM(W,De,Ie.outline)<P*P))return!0;return!1}function w(W,Se){if(W===0&&Se===0)return;const P=r.x,De=r.z,Ie=P+W,Ve=De+Se;if(a||A(P,De)){r.x=Ie,r.z=Ve,a=A(r.x,r.z)||b(r.x,r.z,cf);return}a=!1,b(Ie,Ve)?b(Ie,De)?b(P,Ve)||(r.z=Ve):r.x=Ie:(r.x=Ie,r.z=Ve)}function C(W){if(n)return;const Se=Fs(Number.isFinite(W)?W:0,0,SM);if(t==="walk"){let P=0,De=0,Ie=!1;for(const Te of c.values())Te==="forward"?P+=1:Te==="back"?P-=1:Te==="right"?De+=1:Te==="left"?De-=1:Te==="run"&&(Ie=!0);P-=h.y,De+=h.x;const Ve=Math.hypot(P,De);if(Ve>1&&(P/=Ve,De/=Ve),Ve>1e-4){const Te=Ie?yM:MM,vt=Math.sin(r.yaw),He=Math.cos(r.yaw),at=(-vt*P+He*De)*Te*Se,sn=(-He*P-vt*De)*Te*Se;w(at,sn)}x()}else _()}function S(W){return W!=="walk"&&W!=="orbit"||(t=W,t==="orbit"?(s.target.x=r.x,s.target.y=hl,s.target.z=r.z,me(),_()):x(),tt()),t}function y(){return t}function D(W){return o=BM(W),a=!1,o.length}function L(W={}){const Se=Number.isFinite(W&&W.x)?W.x:0,P=Number.isFinite(W&&W.z)?W.z:0,De=Number.isFinite(W&&W.yaw)?W.yaw:0;r.x=Se,r.z=P,r.yaw=De,r.pitch=0,a=!1,s.target.x=0,s.target.y=hl,s.target.z=0,s.distance=hf,s.polar=df,s.azimuth=pf,me(),t==="orbit"?_():x()}function U(W){if(!n&&!(W.pointerType==="mouse"&&W.button!==0)&&(W.pointerType==="touch"&&(p||(p=!0),We(),tt()),l===null)){l=W.pointerId,u=W.clientX,f=W.clientY;try{typeof e.setPointerCapture=="function"&&e.setPointerCapture(W.pointerId)}catch{}W.cancelable!==!1&&typeof W.preventDefault=="function"&&W.preventDefault()}}function k(W){if(n||W.pointerId!==l)return;const Se=W.clientX-u,P=W.clientY-f;u=W.clientX,f=W.clientY,!(Se===0&&P===0)&&(t==="walk"?(r.yaw-=Se*uf,r.pitch=Fs(r.pitch-P*uf,-ff,ff),x()):(s.azimuth-=Se*mf,s.polar=Fs(s.polar-P*mf,TM,wM),_()))}function F(W){if(l===null||W&&W.pointerId!==void 0&&W.pointerId!==l)return;const Se=l;l=null;try{typeof e.hasPointerCapture=="function"&&e.hasPointerCapture(Se)&&typeof e.releasePointerCapture=="function"&&e.releasePointerCapture(Se)}catch{}}function O(W){W.pointerId===l&&F(W)}function Z(W){if(n||t!=="orbit")return;typeof W.preventDefault=="function"&&W.preventDefault();let Se=Number(W.deltaY)||0;W.deltaMode===1?Se*=RM:W.deltaMode===2&&(Se*=CM),s.distance=Fs(s.distance*Math.exp(Se*AM),bM,EM),_()}function j(W){typeof W.preventDefault=="function"&&W.preventDefault()}function ce(W){if(n||!W||W.isComposing||IM(NM(W))||UM()||W.ctrlKey||W.metaKey||W.altKey)return;const Se=_f(W);Se&&(c.set(Se.id,Se.action),t==="walk"&&Se.action!=="run"&&W.cancelable!==!1&&typeof W.preventDefault=="function"&&W.preventDefault())}function ve(W){const Se=_f(W);Se&&c.delete(Se.id)}function Ae(){c.clear(),F(),me()}function ze(){if(!h.base||typeof window>"u")return;const W=g()&&window.innerWidth>720;h.base.classList.toggle("walk-joystick--right",W)}function tt(){h.base&&(h.base.style.display=p&&t==="walk"&&!n?"block":"none",ze())}function yt(W){if(n||t!=="walk"||W.pointerType==="mouse"&&W.button!==0||h.pointerId!==null)return;const Se=h.base.getBoundingClientRect(),P=Se.width||dl;h.centerX=Se.left+Se.width/2,h.centerY=Se.top+Se.height/2,h.max=Math.max(1,P/2-pl/2),h.pointerId=W.pointerId;try{typeof h.base.setPointerCapture=="function"&&h.base.setPointerCapture(W.pointerId)}catch{}typeof W.stopPropagation=="function"&&W.stopPropagation(),typeof W.preventDefault=="function"&&W.preventDefault(),ne(W.clientX,W.clientY)}function mt(W){n||W.pointerId!==h.pointerId||(typeof W.preventDefault=="function"&&W.preventDefault(),ne(W.clientX,W.clientY))}function X(W){if(W.pointerId!==h.pointerId)return;const Se=h.pointerId;h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)");try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(Se)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(Se)}catch{}}function ne(W,Se){let P=W-h.centerX,De=Se-h.centerY;const Ie=Math.hypot(P,De);Ie>h.max&&(P=P/Ie*h.max,De=De/Ie*h.max),h.x=P/h.max,h.y=De/h.max,h.knob&&(h.knob.style.transform=`translate(-50%, -50%) translate(${P}px, ${De}px)`)}function me(){const W=h.pointerId;if(h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)"),W!==null&&h.base)try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(W)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(W)}catch{}}function We(){if(h.base||n||typeof document>"u"||!document.body)return;const W=document.createElement("div");W.className="walk-joystick",W.setAttribute("aria-hidden","true"),W.style.cssText=["position:fixed","left:24px","bottom:24px",`width:${dl}px`,`height:${dl}px`,"border-radius:50%","background:rgba(16,20,28,0.35)","border:1px solid rgba(255,255,255,0.35)","box-shadow:0 6px 18px rgba(0,0,0,0.25)","touch-action:none","user-select:none","-webkit-user-select:none","z-index:5","display:none","pointer-events:auto"].join(";");const Se=document.createElement("div");Se.style.cssText=["position:absolute","left:50%","top:50%","transform:translate(-50%, -50%)",`width:${pl}px`,`height:${pl}px`,"border-radius:50%","background:rgba(255,255,255,0.78)","box-shadow:0 2px 8px rgba(0,0,0,0.3)","pointer-events:none"].join(";"),W.appendChild(Se),(document.getElementById("app")||document.body).appendChild(W),h.base=W,h.knob=Se,m(W,"pointerdown",yt),m(W,"pointermove",mt),m(W,"pointerup",X),m(W,"pointercancel",X),m(W,"lostpointercapture",X),tt()}m(e,"pointerdown",U),m(e,"pointermove",k),m(e,"pointerup",O),m(e,"pointercancel",O),m(e,"lostpointercapture",O),m(e,"wheel",Z,{passive:!1}),m(e,"contextmenu",j),typeof window<"u"&&(m(window,"keydown",ce),m(window,"keyup",ve),m(window,"blur",Ae),m(window,"resize",ze)),p&&We(),x();function Ee(){n||(F(),me(),c.clear(),d(),h.base&&h.base.parentNode&&h.base.parentNode.removeChild(h.base),h.base=null,h.knob=null,e&&e.style&&M!==null&&(e.style.touchAction=M),n=!0)}return{update:C,setMode:S,getMode:y,setColliders:D,resetPose:L,dispose:Ee}}const zM=`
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
`,HM=`
  <svg class="landmark-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
`,VM=new Set(["ok","warn","error"]),GM="검색에 실패했어요. 잠시 뒤 다시 시도해 주세요.",xf="지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.",WM="알 수 없는 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.",_h=/[(){}[\]]|https?:\/\/|\b(?:HTTP|Overpass|JSON|TypeError|NetworkError|AbortError|Failed to fetch|Load failed|timeout)\b/i;function sr(i,e){const t=document.createElement("span");return t.className=i,e!=null&&(t.textContent=String(e)),t}function xh(i){return new DOMParser().parseFromString(`<body>${i}</body>`,"text/html").body}function XM(i){return document.importNode(xh(i).firstElementChild,!0)}function $M(i){const e=xh(i),t=document.createDocumentFragment();for(;e.firstChild;){const n=e.firstChild;t.appendChild(document.importNode(n,!0)),e.removeChild(n)}return t}function YM(i){const e=i&&typeof i.message=="string"?i.message.trim():"";return!/[가-힣]/.test(e)||_h.test(e)?"":e}function qM(i){const e=i==null?"":String(i).trim();return e?!/[가-힣]/.test(e)||_h.test(e)?xf:e:WM}function ii(i){if(!i||typeof i.focus!="function")return!1;try{i.focus({preventScroll:!0})}catch{try{i.focus()}catch{return!1}}return document.activeElement===i}function jM(i){switch(i&&i.code){case 1:return"위치 권한이 거부됐어요. 브라우저 설정에서 이 사이트의 위치 권한을 허용해 주세요.";case 2:return"현재 위치를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.";case 3:return"위치를 찾는 데 시간이 오래 걸려요. 다시 시도해 주세요.";default:return"현재 위치를 가져오지 못했어요."}}function KM(){const i=document.createElement("div");return i.id="ui",document.body.appendChild(i),i}function ZM(i={}){const{landmarks:e=[],onSelectLandmark:t,onSearch:n,onPickResult:r,onCoord:s,onModeChange:o,onRetry:a}=i||{},c=document.getElementById("ui")||KM();c.replaceChildren($M(zM)),typeof window<"u"&&("ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)&&(c.dataset.touch="true");const u=c.querySelector("#panel"),f=c.querySelector("#panel-body"),h=c.querySelector("#sheet-toggle"),p=c.querySelector("#sheet-toggle-label"),g=c.querySelector("#help-btn"),v=c.querySelector("#search-form"),m=c.querySelector("#search-input"),d=c.querySelector("#search-submit"),M=c.querySelector("#status-line"),x=c.querySelector("#search-results"),_=c.querySelector("#loc-btn"),A=c.querySelector("#loc-label"),b=Array.from(c.querySelectorAll(".mode-btn")),w=c.querySelector("#quick-count"),C=c.querySelector("#landmark-list"),S=c.querySelector("#info-card"),y=c.querySelector("#info-name"),D=c.querySelector("#info-buildings"),L=c.querySelector("#info-roads"),U=c.querySelector("#info-source"),k=c.querySelector("#error-box"),F=c.querySelector("#error-msg"),O=c.querySelector("#error-retry"),Z=c.querySelector("#place-chip-name"),j=c.querySelector(".place-chip"),ce=c.querySelector("#hint-bar"),ve=c.querySelector("#hint-drag-label"),Ae=c.querySelector("#toast"),ze=c.querySelector("#welcome-backdrop"),tt=c.querySelector("#welcome-sheet"),yt=c.querySelector("#welcome-close"),mt=c.querySelector("#welcome-start"),X=c.querySelector("#loading-overlay"),ne=c.querySelector("#loading-msg"),me=new Map;let We="walk",Ee=0,W=!1,Se=!1,P=!1,De=null,Ie=null,Ve=0;function Te(){const Q=document.activeElement;return!Q||Q===document.body||Q===document.documentElement?null:Q.classList&&Q.classList.contains("landmark-card")&&Q.dataset.id!=null?{kind:"landmark",id:Q.dataset.id}:x.contains(Q)?{kind:"fallback"}:Q===m||v.contains(Q)?{kind:"search"}:{kind:"element",el:Q}}function vt(Q){Ie=Te()||Q||null}function He(){Ie||(Ie=Te())}function at(Q){if(!Q||Q===document.body||Q===document.documentElement||!document.contains(Q)||Q.hidden||typeof Q.closest=="function"&&Q.closest("[inert]"))return!1;let Fe;try{Fe=Q.getClientRects()}catch{return!1}return!!(Fe&&Fe.length>0)}function sn(){const Q=Ie;if(Ie=null,Q){if(Q.kind==="landmark"){const it=me.get(String(Q.id));if(at(it)&&ii(it))return}else if(Q.kind==="search"){if(at(m)&&ii(m))return}else if(Q.kind==="element"&&at(Q.el)&&ii(Q.el))return}else if(!X.contains(document.activeElement))return;const Fe=document.getElementById("scene");Fe&&(Fe.hasAttribute("tabindex")||Fe.setAttribute("tabindex","-1"),ii(Fe))||(M.hasAttribute("tabindex")||M.setAttribute("tabindex","-1"),ii(M))}function Zt(Q){const Fe=Q==null?"":String(Q);me.forEach((it,Xt)=>{const on=Fe!==""&&Xt===Fe;it.classList.toggle("is-active",on),on?it.setAttribute("aria-current","true"):it.removeAttribute("aria-current")})}function I(){Be()&&!P&&fe(!0)}function E(){Be()&&P&&fe(!1)}function $(Q){vt({kind:"landmark",id:String(Q)}),Zt(Q),_e(),I(),typeof t=="function"&&t(Q)}function ie(Q){C.replaceChildren(),me.clear();const Fe=Array.isArray(Q)?Q:[];w.textContent=`${Fe.length}곳`,Fe.forEach((it,Xt)=>{if(!it||it.id==null)return;const on=String(it.id),xn=document.createElement("li"),Fn=document.createElement("button");Fn.type="button",Fn.className="landmark-card",Fn.dataset.id=on;const wi=sr("landmark-index",String(Xt+1).padStart(2,"0"));wi.setAttribute("aria-hidden","true");const Ai=document.createElement("span");Ai.className="landmark-main";const oi=document.createElement("span");oi.className="landmark-top",oi.appendChild(sr("landmark-name",it.name||"이름 없는 장소")),it.region&&oi.appendChild(sr("landmark-region",it.region)),Ai.appendChild(oi),it.blurb&&Ai.appendChild(sr("landmark-blurb",it.blurb)),Fn.append(wi,Ai,XM(HM)),Fn.addEventListener("click",()=>$(on)),me.set(on,Fn),xn.appendChild(Fn),C.appendChild(xn)})}function le(Q){W=!!Q,d.disabled=!1,d.setAttribute("aria-disabled",W?"true":"false"),d.classList.toggle("is-busy",W),d.setAttribute("aria-busy",W?"true":"false"),d.setAttribute("aria-label","찾기"),m.setAttribute("aria-busy",W?"true":"false")}function ee(){x.hidden=!1,x.setAttribute("aria-busy","true");const Q=document.createElement("div");Q.className="result-pending";const Fe=sr("mini-spinner");Fe.setAttribute("aria-hidden","true"),Q.append(Fe,document.createTextNode("장소를 찾는 중…")),x.replaceChildren(Q)}function qe(Q,Fe){const it=Array.isArray(Q)?Q:[];x.setAttribute("aria-busy","false"),x.replaceChildren(),x.hidden=!1;const Xt=typeof Fe=="function"?Fe:typeof r=="function"?r:null;if(!it.length){x.appendChild(sr("result-empty","검색 결과가 없어요. 다른 이름으로 검색해 보세요."));return}it.forEach(on=>{if(!on)return;const xn=document.createElement("button");xn.type="button",xn.className="result-item";const Fn=on.name||on.displayName||"이름 없는 장소";xn.appendChild(sr("result-name",Fn)),on.displayName&&String(on.displayName)!==String(Fn)&&xn.appendChild(sr("result-detail",on.displayName)),xn.addEventListener("click",()=>{vt({kind:"fallback"}),_e(),Xt&&Xt(on)}),x.appendChild(xn)})}function _e(){Ee+=1,le(!1),x.hidden=!0,x.setAttribute("aria-busy","false"),x.replaceChildren()}function Ze(Q){Q&&(Ie||vt({kind:"fallback"}),Q.name&&(m.value=String(Q.name)),m.blur(),I(),typeof r=="function"&&r(Q))}v.addEventListener("submit",async Q=>{if(Q.preventDefault(),W)return;const Fe=m.value.trim();if(!Fe){ue("검색어를 입력해 주세요."),m.focus();return}const it=++Ee;le(!0),ee();try{const Xt=typeof n=="function"?await n(Fe):[];if(it!==Ee)return;le(!1),qe(Array.isArray(Xt)?Xt:[],Ze)}catch(Xt){if(it!==Ee)return;_e(),ue(YM(Xt)||GM)}});function Xe(Q){if(Q.key!=="Escape"||x.hidden)return;Q.preventDefault();const Fe=x.contains(document.activeElement);_e(),Fe&&ii(m)}v.addEventListener("keydown",Xe),x.addEventListener("keydown",Xe),m.addEventListener("search",()=>{m.value.trim()===""&&!x.hidden&&_e()});function de(Q){Se=Q,_.disabled=Q,_.classList.toggle("is-busy",Q),_.setAttribute("aria-busy",Q?"true":"false"),A.textContent=Q?"위치 찾는 중…":"내 위치로"}function Ue(){if(!Se){if(!navigator.geolocation||typeof navigator.geolocation.getCurrentPosition!="function"){ue("이 브라우저에서는 위치 기능을 사용할 수 없어요.");return}de(!0);try{navigator.geolocation.getCurrentPosition(Q=>{de(!1);const Fe=Q&&Q.coords,it=Fe?Fe.latitude:NaN,Xt=Fe?Fe.longitude:NaN;if(!Number.isFinite(it)||!Number.isFinite(Xt)){ue("현재 위치를 가져오지 못했어요.");return}vt({kind:"element",el:_}),I(),typeof s=="function"&&s(it,Xt)},Q=>{de(!1),ue(jM(Q))},{enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}catch{de(!1),ue("현재 위치를 가져오지 못했어요.")}}}_.addEventListener("click",Ue);function nt(Q){We=Q==="orbit"?"orbit":"walk",b.forEach(Fe=>{const it=Fe.dataset.mode===We;Fe.setAttribute("aria-pressed",it?"true":"false"),Fe.classList.toggle("is-active",it)}),ce.dataset.mode=We,ve.textContent=We==="orbit"?"회전":"둘러보기"}b.forEach(Q=>{Q.addEventListener("click",()=>{const Fe=Q.dataset.mode==="orbit"?"orbit":"walk";Fe!==We&&(nt(Fe),typeof o=="function"&&o(Fe))})});function je(Q,Fe){const it=Q==null?"":String(Q);M.textContent=it,M.dataset.kind=VM.has(Fe)?Fe:""}function Re(Q,Fe){!!Q?(He(),typeof Fe=="string"&&Fe.trim()&&(ne.textContent=Fe),k.hidden=!0,X.classList.remove("is-hidden"),X.setAttribute("aria-hidden","false"),ke(),ii(X)):(X.classList.add("is-hidden"),ke(),sn(),X.setAttribute("aria-hidden","true"))}function dt(Q){if(!Q)return;S.hidden=!1,y.textContent=Q.name?String(Q.name):"선택한 장소";const Fe=Number(Q.buildings),it=Number(Q.roads);D.textContent=Number.isFinite(Fe)?Fe.toLocaleString("ko-KR"):"0",L.textContent=Number.isFinite(it)?it.toLocaleString("ko-KR"):"0",U.textContent=Q.source?String(Q.source):"OpenStreetMap",I()}function z(Q){X.classList.add("is-hidden"),X.setAttribute("aria-hidden","true"),ke(),Ie=null,F.textContent=qM(Q),k.hidden=!1,E(),f.scrollTop=f.scrollHeight,ii(O)}function ue(Q){if(Q==null||Q==="")return;const Fe=String(Q);Ae.textContent=Fe,Ae.classList.add("is-visible"),window.clearTimeout(Ve),Ve=window.setTimeout(()=>{Ae.classList.remove("is-visible")},Math.min(5200,2800+Fe.length*25))}function Ce(Q){const Fe=Q==null?"":String(Q).trim();Z.textContent=Fe||"장소를 고르세요"}O.addEventListener("click",()=>{vt({kind:"fallback"}),k.hidden=!0,typeof a=="function"&&a()});function Be(){return typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 720px)").matches}function fe(Q){P=!!Q,u.classList.toggle("is-collapsed",P),c.classList.toggle("is-sheet-collapsed",P),h.setAttribute("aria-expanded",P?"false":"true"),p.textContent=P?"펼치기":"접기"}h.addEventListener("click",()=>{fe(!P)});const oe=new Map;function Ge(Q){const Fe=[document.getElementById("scene"),u,ce,j];for(const it of Fe)if(it){if("inert"in it&&(it.inert=Q),Q)oe.has(it)||oe.set(it,it.getAttribute("aria-hidden")),it.setAttribute("aria-hidden","true");else if(oe.has(it)){const Xt=oe.get(it);oe.delete(it),Xt===null?it.removeAttribute("aria-hidden"):it.setAttribute("aria-hidden",Xt)}}}function ke(){const Q=!X.classList.contains("is-hidden")&&X.getAttribute("aria-hidden")!=="true";Ge(Q||!ze.hidden)}function kt(){if(!ze.hidden){ii(mt)||ii(yt);return}De=document.activeElement&&document.activeElement!==document.body?document.activeElement:null,ze.hidden=!1,ke(),ii(mt)||ii(yt)}function St(){if(!ze.hidden){if(ze.hidden=!0,ke(),De&&document.contains(De)&&typeof De.focus=="function")De.focus({preventScroll:!0});else if(ze.contains(document.activeElement))try{document.activeElement.blur()}catch{}De=null}}return yt.addEventListener("click",St),mt.addEventListener("click",St),ze.addEventListener("click",Q=>{Q.target===ze&&St()}),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("keydown",Q=>{Q.key!=="Escape"||ze.hidden||(Q.preventDefault(),St())}),ze.addEventListener("keydown",Q=>{if(ze.hidden)return;if(Q.key==="Escape"){Q.preventDefault(),St();return}if(Q.key!=="Tab")return;const Fe=Array.from(tt.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(xn=>xn.offsetParent!==null);if(!Fe.length)return;const it=Fe[0],Xt=Fe[Fe.length-1],on=document.activeElement;Q.shiftKey&&(on===it||!tt.contains(on))?(Q.preventDefault(),Xt.focus()):!Q.shiftKey&&on===Xt&&(Q.preventDefault(),it.focus())}),g.addEventListener("click",kt),ie(e),nt("walk"),fe(Be()),Zt(null),kt(),{setStatus:je,setLoading:Re,setReady:dt,showSearchResults:qe,clearSearchResults:_e,setMode:nt,setActiveLandmark:Zt,showError:z,toast:ue,showWelcome:kt,hideWelcome:St,setCurrentPlace:Ce}}const Mf=document.getElementById("scene");let jn,zi,an,lc=null,ia=null,ml=0,es=null,cc=0,Yo=!0,gl=0,Mr=0,yf=!1;function uc(){cc+=1,es&&(es.abort(),es=null)}function fa(i){return i==null?NaN:typeof i=="string"&&i.trim()===""?NaN:Number(i)}async function JM(i,e){const t=i.trim();if(!t)return[];const n=new URL(bh);n.searchParams.set("format","jsonv2"),n.searchParams.set("q",t),n.searchParams.set("countrycodes","kr"),n.searchParams.set("limit","6"),n.searchParams.set("accept-language","ko");const r=await fetch(n,{headers:{Accept:"application/json"},signal:e});if(!r.ok)throw new Error("장소 검색 서버가 응답하지 않아요.");const s=await r.json();return Array.isArray(s)?s.map(o=>{if(!o||typeof o!="object")return null;const a=fa(o.lat),c=fa(o.lon);if(!Number.isFinite(a)||!Number.isFinite(c))return null;const l=String(o.display_name||"").split(",").map(f=>f.trim());return{name:o.name||l[0]||t,lat:a,lon:c,displayName:l.slice(0,4).join(", ")}}).filter(Boolean):[]}function QM(i){if(i.kind==="landmark"){const e=Ls.find(t=>t.id===i.id);return e?`${e.name}`:i.id}return i.name||"선택한 장소"}function ey(i){return i.live?"OpenStreetMap · 실시간":"OpenStreetMap · 미리 받은 데이터"}async function Ds(i,{fromRetry:e=!1}={}){lc=i,uc(),ia&&ia.abort();const t=new AbortController;ia=t;const n=++ml,r=QM(i);an.clearSearchResults(),an.setCurrentPlace(r),i.kind==="landmark"?an.setActiveLandmark(i.id):an.setActiveLandmark(null),an.setLoading(!0,i.kind==="landmark"?`${r} 거리를 준비하는 중…`:`${r} 주변 지도를 불러오는 중…`),an.setStatus("지도 데이터를 요청했어요","");try{const s=await jh({lat:i.lat,lon:i.lon,radius:i.radius||vl,signal:t.signal,file:i.kind==="landmark"?i.id:void 0});if(n!==ml)return;jn.setWorld(s),zi.setColliders(s.buildings||[]),zi.setMode("walk");const o=Ah(s);zi.resetPose(o),jn.resetTemporal?.(),an.setMode("walk"),an.setReady({name:r,buildings:s.buildings?.length||0,roads:s.roads?.length||0,source:ey(s)}),an.setLoading(!1);const a=s.buildings?.length?`건물 ${s.buildings.length}채를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.`:"지도 데이터를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.";an.setStatus(a,"ok"),an.toast(`${r} 도착! 걸어보거나 조감으로 넓게 볼 수 있어요.`)}catch(s){if(n!==ml||s?.name==="AbortError")return;console.error("[loadPlace]",s),an.setLoading(!1),an.setStatus("장소를 불러오지 못했어요","error"),an.showError("지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.")}}async function ty(){jn=_M({canvas:Mf}),zi=kM({camera:jn.camera,domElement:Mf}),zi.setMode("walk"),zi.resetPose({x:0,z:0,yaw:0});const i=()=>{Yo&&jn.resize(window.innerWidth,window.innerHeight)},e=()=>{Mr&&clearTimeout(Mr),Mr=setTimeout(()=>{Mr=0,i()},120)};i(),window.addEventListener("resize",e),an=ZM({landmarks:Ls,onSelectLandmark:o=>{const a=Ls.find(c=>c.id===o);a&&Ds({kind:"landmark",id:o,lat:a.lat,lon:a.lon,radius:a.radius,name:a.name})},onSearch:async o=>{if(!o.trim())return[];uc();const a=cc,c=new AbortController;es=c;let l=!1;const u=setTimeout(()=>{l=!0,c.abort()},9e3),f=()=>a!==cc;an.setStatus("검색 중…","");try{const h=await JM(o,c.signal);if(f())return[];if(l)throw new Error("timeout");return h.length?an.setStatus(`후보 ${h.length}곳을 찾았어요`,""):(an.setStatus("검색 결과가 없어요. 다른 이름을 넣어보세요.","warn"),an.toast("검색 결과가 없어요.")),h}catch{if(f())return[];throw l?(an.setStatus("검색 서버가 응답하지 않아요","error"),new Error("검색 서버가 응답하지 않아요. 잠시 뒤 다시 시도해 주세요.")):(an.setStatus("검색 서버에 연결하지 못했어요","error"),new Error("검색 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요."))}finally{clearTimeout(u),es===c&&(es=null)}},onPickResult:o=>{const a=fa(o&&o.lat),c=fa(o&&o.lon);if(!Number.isFinite(a)||!Number.isFinite(c)){an.toast("검색 결과 위치를 확인하지 못했어요. 다시 검색해 주세요.");return}Ds({kind:"coord",lat:a,lon:c,name:o.name,radius:vl})},onCoord:(o,a)=>{Ds({kind:"coord",lat:o,lon:a,name:"내 주변",radius:vl})},onModeChange:o=>{zi.setMode(o),jn.resetTemporal?.(),an.setMode(o)},onRetry:()=>{lc&&Ds(lc,{fromRetry:!0})}}),an.hideWelcome?.();const t=Ls.find(o=>o.id==="myeongdong")||Ls[0];try{await Promise.race([jn.ready.catch(()=>{}),new Promise(o=>setTimeout(o,2500))])}catch{}if(!Yo)return;Ds({kind:"landmark",id:t.id,lat:t.lat,lon:t.lon,radius:t.radius,name:t.name});let n=performance.now();function r(o){if(!Yo)return;const a=Math.min(.05,Math.max(.001,(o-n)/1e3));n=o,zi.update(a),jn.update?.(a,o),typeof jn.render=="function"?jn.render(a,o):jn.renderer.render(jn.scene,jn.camera),gl=requestAnimationFrame(r)}gl=requestAnimationFrame(r);const s=()=>{yf||(yf=!0,Yo=!1,Mr&&(clearTimeout(Mr),Mr=0),cancelAnimationFrame(gl),uc(),ia?.abort(),window.removeEventListener("resize",e),zi?.dispose?.(),jn?.dispose?.())};window.addEventListener("beforeunload",s),window.addEventListener("pagehide",s)}ty();
