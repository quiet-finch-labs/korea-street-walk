(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Cs=[{id:"gwanghwamun",name:"광화문",region:"서울 종로",lat:37.5759,lon:126.9768,radius:300,blurb:"궁궐과 대로가 맞닿은 서울의 중심"},{id:"myeongdong",name:"명동",region:"서울 중구",lat:37.5636,lon:126.985,radius:300,blurb:"상점과 골목이 빽빽한 번화가"},{id:"gangnam",name:"강남역",region:"서울 강남",lat:37.4979,lon:127.0276,radius:320,blurb:"높은 빌딩과 넓은 교차로"},{id:"hongdae",name:"홍대입구",region:"서울 마포",lat:37.5572,lon:126.9245,radius:300,blurb:"젊은 가게와 공연장이 모인 거리"},{id:"haeundae",name:"해운대 해변",region:"부산 해운대",lat:35.1587,lon:129.1604,radius:350,blurb:"바다와 고층 아파트가 마주한 해변"},{id:"jeonju",name:"전주 한옥마을",region:"전북 전주",lat:35.8159,lon:127.153,radius:300,blurb:"낮은 기와지붕이 이어지는 골목"},{id:"gamcheon",name:"감천문화마을",region:"부산 사하",lat:35.0975,lon:129.0105,radius:280,blurb:"계단과 언덕을 따라 붙은 집들"}],gh=["https://overpass-api.de/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],vh="https://nominatim.openstreetmap.org/search",dl=300,_h=110540,xh=111320;function Mh(i,e){const t=Math.cos(i*Math.PI/180),n=xh*t,r=_h;return{lat0:i,lon0:e,toXY(s,o){return[(o-e)*n,(s-i)*r]},toLatLon(s,o){return[i+o/r,e+s/n]}}}function Mr(i,e,t){let n=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[r][0],a=t[r][1],c=t[s][0],l=t[s][1];a>e!=l>e&&i<(c-o)*(e-a)/(l-a)+o&&(n=!n)}return n}function Sh(i){const e=i?.buildings||[],t=[];for(const l of e){const u=l?.outline;if(!u||u.length<3)continue;let f=1/0,h=-1/0,p=1/0,g=-1/0,v=!0;for(const m of u){const d=m?.[0],M=m?.[1];if(!Number.isFinite(d)||!Number.isFinite(M)){v=!1;break}d<f&&(f=d),d>h&&(h=d),M<p&&(p=M),M>g&&(g=M)}v&&t.push({minE:f,maxE:h,minN:p,maxN:g,outline:u})}const n=(l,u)=>{for(const f of t)if(!(l<f.minE||l>f.maxE||u<f.minN||u>f.maxN)&&Mr(l,u,f.outline))return!0;return!1},r=(l,u,f=3.2)=>{if(n(l,u))return!1;for(let h=0;h<8;h++){const p=h*Math.PI/4;if(n(l+Math.cos(p)*f,u+Math.sin(p)*f))return!1}return!0},s=(l,u,f)=>{const h=-Math.sin(f),p=Math.cos(f);for(const g of[4,8,14,24])if(n(l+h*g,u+p*g))return!1;return!0},o=[];for(const l of e){const u=l?.outline;if(!u||!u.length)continue;let f=0,h=0;for(const[p,g]of u)f+=p,h+=g;f/=u.length,h/=u.length,Number.isFinite(f)&&Number.isFinite(h)&&o.push({cx:f,cy:h,height:Number(l.height)||8})}const a=new Set(["footway","steps","path","cycleway"]);let c=null;for(const l of i?.roads||[]){if(!l?.points||l.points.length<2||a.has(l.type))continue;const u=l.type||"",f=u==="motorway"||u==="trunk"?45:u==="primary"?12:0;for(let h=0;h<l.points.length;h++){const[p,g]=l.points[h];if(!Number.isFinite(p)||!Number.isFinite(g))continue;const v=Math.hypot(p,g);if(v>230||!r(p,g))continue;const m=l.points[Math.max(0,h-1)],d=l.points[Math.min(l.points.length-1,h+1)],M=d[0]-m[0],x=d[1]-m[1],_=Math.hypot(M,x);if(!(_>.5))continue;const A=Math.atan2(-M/_,x/_),b=s(p,g,A),w=s(p,g,A+Math.PI);if(!b&&!w)continue;const C=b?A:A+Math.PI;let y=0,S=0;const D=-Math.sin(C),I=Math.cos(C);for(const N of o){const F=N.cx-p,ee=N.cy-g,q=Math.hypot(F,ee);if(q<7||q>85)continue;const ve=(F*D+ee*I)/Math.max(q,.001)>.2?1.15:1;y+=ve,S+=Math.min(N.height,34)*ve}const U=u==="residential"||u==="pedestrian"||u==="tertiary"?18:0,O=y*13+S*.4-v*.14-f+U;(!c||O>c.score)&&(c={score:O,e:p,n:g,yaw:C})}}return c?{x:c.e,z:-c.n,yaw:c.yaw}:{x:0,z:0,yaw:0}}const yh="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",bh=120,Eh={apartments:"apartments",apartment:"apartments",residential:"house",house:"house",detached:"house",semidetached_house:"house",terrace:"house",bungalow:"house",hut:"house",cabin:"house",commercial:"commercial",retail:"retail",shop:"retail",kiosk:"retail",office:"office",hotel:"hotel",motel:"hotel",hostel:"hotel",guest_house:"hotel",school:"school",university:"school",college:"school",kindergarten:"school",hospital:"hospital",clinic:"hospital",church:"church",chapel:"church",cathedral:"church",mosque:"church",temple:"church",buddhist_temple:"church",place_of_worship:"church",religious:"church",industrial:"industrial",warehouse:"industrial",factory:"industrial",manufacture:"industrial",roof:"roof",garage:"industrial",garages:"industrial"},Ac={apartments:28,house:6,commercial:12,retail:9,office:18,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4,unknown:9},Th={motorway:16,trunk:14,primary:12,secondary:10,tertiary:9,residential:7,living_street:5,service:5,pedestrian:5,footway:2.5,path:2,steps:2,cycleway:2.5},wh=6,Ah=new Set(["park","garden","pitch"]),Rh=new Set(["grass","forest","meadow","recreation_ground"]),Ch=new Set(["riverbank","dock"]),Ph=new Set(["river","stream","canal","drain"]),Dh={river:12,canal:8,stream:4,drain:2},pl=["place","amenity","tourism","historic","shop"];function Ma(i,e,t){return Math.min(t,Math.max(e,i))}function ri(i,e=2){const t=10**e;return Math.round(i*t)/t}function ta(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^(\d+(?:\.\d+)?)/);if(!e)return null;const t=Number(e[1]);return Number.isFinite(t)?t:null}function vf(i){const e=String(i??"").trim().toLowerCase();return!e||e==="yes"||e==="default"?"unknown":Eh[e]||"unknown"}function Lh(i={},e="unknown"){const t=ta(i.height);if(t!=null&&t>0)return ri(Ma(t,3,180));const n=ta(i["building:levels"]);if(n!=null&&n>0)return ri(Ma(n*3.3,3,180));const r=vf(e),s=Ac[r]??Ac.unknown;return ri(Ma(s,3,180))}function Ih(i={},e=1/0){let t=ta(i.min_height);if(t==null){const n=ta(i["building:min_level"]);n!=null&&n>0&&(t=n*3.3)}return t==null||t<0?0:ri(Math.min(t,Number.isFinite(e)?e:t))}function Rc(i){const e=[];for(const t of i)!t||!Number.isFinite(t[0])||!Number.isFinite(t[1])||e.push([t[0],t[1]]);return e}function Uh(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function Sa(i,e){const t=i.map(([o,a])=>e.toXY(o,a));if(t.length<3)return null;const n=t[0],r=t[t.length-1];Math.hypot(n[0]-r[0],n[1]-r[1])<1e-6&&t.pop();const s=[];for(const[o,a]of t){const c=ri(o),l=ri(a),u=s[s.length-1];u&&Math.abs(u[0]-c)<1e-6&&Math.abs(u[1]-l)<1e-6||s.push([c,l])}if(s.length>=2){const o=s[0],a=s[s.length-1];Math.abs(o[0]-a[0])<1e-6&&Math.abs(o[1]-a[1])<1e-6&&s.pop()}return s.length<3||Uh(s)<1?null:s}function Cc(i,e){const t=[];for(const[n,r]of i){const[s,o]=e.toXY(n,r),a=ri(s),c=ri(o),l=t[t.length-1];l&&Math.abs(l[0]-a)<1e-6&&Math.abs(l[1]-c)<1e-6||t.push([a,c])}return t.length>=2?t:null}function Nh(i,e){if(Array.isArray(i.geometry)&&i.geometry.length)return Rc(i.geometry.map(t=>[t&&t.lat,t&&t.lon]));if(Array.isArray(i.nodes)&&i.nodes.length){const t=[];for(const n of i.nodes){const r=e.get(n);r&&t.push([r.lat,r.lon])}return Rc(t)}return[]}function Pc(i){return i.type!=="node"}function Dc(i){for(const e of pl){const t=i[e];if(t!=null&&String(t).trim())return String(t).trim().toLowerCase()}return null}function ps(i){return i.id!=null?i.id:null}function Fh(i,e,t){const n=Array.isArray(i)?i:[],r=Mh(e.lat,e.lon),s=new Map;for(const v of n)v&&v.type==="node"&&v.id!=null&&s.set(v.id,v);const o=[],a=[],c=[],l=[],u=[],f=[],h=[],p=new Set,g=(v,m,d,M)=>{if(h.length>=bh)return;const x=String(v??"").trim();if(!x)return;const _=x.toLowerCase();p.has(_)||(p.add(_),h.push({name:x,kind:m||"unknown",x:ri(d),y:ri(M)}))};for(const v of n){if(!v)continue;const m=v.tags||{};if(v.type==="node"){const _=Number(v.lat),A=Number(v.lon);if(!Number.isFinite(_)||!Number.isFinite(A))continue;const[b,w]=r.toXY(_,A);m.natural==="tree"&&f.push({x:ri(b),y:ri(w)});const C=Dc(m);m.name&&C&&g(m.name,C,b,w);continue}if(v.type!=="way"&&v.type!=="relation")continue;const d=Nh(v,s);if(!d.length)continue;if(m.building){const _=Sa(d,r);if(_){const A=vf(m.building),b=Lh(m,A);o.push({id:ps(v),outline:_,height:b,minHeight:Ih(m,b),kind:A})}}if(m.highway){const _=String(m.highway).trim().toLowerCase();if(_!=="proposed"&&_!=="construction"){const A=Cc(d,r);A&&a.push({id:ps(v),name:String(m.name??"").trim(),type:_,width:Th[_]??wh,points:A})}}if(m.waterway&&Ph.has(m.waterway)){const _=Cc(d,r);if(_){const A=String(m.waterway).trim().toLowerCase();c.push({id:ps(v),points:_,width:Dh[A]??4})}}if((m.leisure&&Ah.has(m.leisure)||m.landuse&&Rh.has(m.landuse))&&Pc(v)){const _=Sa(d,r);_&&l.push({id:ps(v),outline:_})}if((m.natural==="water"||m.waterway&&Ch.has(m.waterway)||m.leisure==="swimming_pool")&&Pc(v)){const _=Sa(d,r);_&&u.push({id:ps(v),outline:_})}if(m.name){const _=Dc(m);if(_){let A=0,b=0,w=0;const C=d.slice();if(C.length>1){const y=C[0],S=C[C.length-1];Math.abs(y[0]-S[0])<1e-9&&Math.abs(y[1]-S[1])<1e-9&&C.pop()}for(const[y,S]of C){const[D,I]=r.toXY(y,S);A+=D,b+=I,w++}w&&g(m.name,_,A/w,b/w)}}}return{version:1,center:{lat:e.lat,lon:e.lon},radius:t,fetchedAt:new Date().toISOString(),source:"OpenStreetMap",buildings:o,roads:a,waterways:c,parks:l,water:u,trees:f,labels:h}}function Oh(i,e,t){return`(around:${Math.max(1,Math.round(t))},${Number(i).toFixed(6)},${Number(e).toFixed(6)})`}function Bh(i,e,t){const n=Oh(i,e,t),r=pl.map(a=>`  node["${a}"]${n};`).join(`
`),s=pl.map(a=>`  way["${a}"]${n};`).join(`
`);return`[out:json][timeout:30];
(
${[`  way["building"]${n};`,`  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|living_street|service|pedestrian|footway|path|steps|cycleway|unclassified|road|track|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${n};`,`  way["waterway"~"^(river|stream|canal|drain)$"]${n};`,`  way["waterway"~"^(riverbank|dock)$"]${n};`,`  way["natural"="water"]${n};`,`  way["leisure"~"^(park|garden|pitch|swimming_pool)$"]${n};`,`  way["landuse"~"^(grass|forest|meadow|recreation_ground)$"]${n};`,`  node["natural"="tree"]${n};`,r,s].join(`
`)}
);
out geom;`}function ir(i){if(i&&i.name==="AbortError")return i;const e=new Error("요청이 취소되었어요.");return e.name="AbortError",e}async function kh(i,e,t,n,r){const s=new AbortController;let o=!1;const a=()=>s.abort();if(n){if(n.aborted)throw ir(n.reason);n.addEventListener("abort",a,{once:!0})}const c=setTimeout(()=>{o=!0,s.abort()},r);try{const l=await i(e,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json","User-Agent":yh},body:`data=${encodeURIComponent(t)}`,signal:s.signal});if(!l||!l.ok){const f=l?l.status:"network";let h="";try{l&&typeof l.text=="function"&&(h=(await l.text()).replace(/\s+/g," ").trim().slice(0,160))}catch{}const p=new Error(`HTTP ${f}${l?.statusText?` ${l.statusText}`:""}${h?` · ${h}`:""}`);throw p.status=f,p}return await l.text()}catch(l){throw n?.aborted?ir(n.reason):o?new Error(`요청 시간이 초과됐어요 (${Math.round(r/1e3)}초)`):l}finally{clearTimeout(c),n&&n.removeEventListener("abort",a)}}function zh(i){try{return new URL(i).host}catch{return String(i)}}async function Hh({lat:i,lon:e,radius:t,signal:n,fetchImpl:r,endpoints:s=gh,timeoutMs:o=3e4}){const a=r||globalThis.fetch;if(typeof a!="function")throw new Error("fetch를 사용할 수 없어요.");if(!Number.isFinite(Number(i))||!Number.isFinite(Number(e)))throw new Error("좌표가 올바르지 않아요.");if(n?.aborted)throw ir(n.reason);const c=Bh(i,e,t),l=[];for(const u of s){if(n?.aborted)throw ir(n.reason);try{const f=await kh(a,u,c,n,o);let h;try{h=JSON.parse(f)}catch{throw new Error("응답이 JSON 형식이 아니에요.")}if(!h||!Array.isArray(h.elements))throw new Error("응답에 elements 배열이 없어요.");if(h.elements.length===0&&h.remark&&/error|timeout/i.test(h.remark))throw new Error(`Overpass: ${h.remark}`);return h.elements}catch(f){if(n?.aborted)throw ir(n?.reason);l.push(`${zh(u)}: ${f?.message||f}`)}}throw new Error(`Overpass 데이터를 가져오지 못했어요. (${l.join(" / ")})`)}async function Vh(i,{fetchImpl:e,baseUrl:t,signal:n}){const r=e||globalThis.fetch;if(typeof r!="function")throw new Error("fetch를 사용할 수 없어요.");if(n?.aborted)throw ir(n.reason);const s=t||typeof document<"u"&&document.baseURI||typeof location<"u"&&location.href||"http://localhost/",o=new URL(`data/${encodeURIComponent(i)}.json`,s).href,a=await r(o,{method:"GET",headers:{Accept:"application/json"},signal:n});if(!a||!a.ok)throw new Error(`번들 데이터 HTTP ${a?a.status:"network"}`);const c=await a.json();if(!c||typeof c!="object"||!Array.isArray(c.buildings))throw new Error("번들 데이터 형식이 올바르지 않아요.");return{...c,live:!1}}async function Gh({lat:i,lon:e,radius:t=300,signal:n,file:r,fetchImpl:s,baseUrl:o}={}){if(r){if(n?.aborted)throw ir(n.reason);try{return await Vh(r,{fetchImpl:s,baseUrl:o,signal:n})}catch(l){if(n?.aborted||l?.name==="AbortError")throw ir(n?.reason)}}const a=await Hh({lat:i,lon:e,radius:t,signal:n,fetchImpl:s}),c=Fh(a,{lat:i,lon:e},t);return c.live=!0,c}const oc="180",Wh=0,Lc=1,Xh=2,_f=1,xf=2,Ui=3,Mi=0,Wn=1,An=2,mn=0,Hi=1,ml=2,Ic=3,Uc=4,$h=5,Bi=100,Yh=101,qh=102,jh=103,Kh=104,Zh=200,Jh=201,Qh=202,ed=203,zs=204,Hs=205,td=206,nd=207,id=208,rd=209,sd=210,od=211,ad=212,ld=213,cd=214,gl=0,vl=1,_l=2,Zr=3,xl=4,Ml=5,Sl=6,yl=7,Mf=0,ud=1,fd=2,rr=0,Sf=1,yf=2,bf=3,la=4,Ef=5,Tf=6,wf=7,Af=300,Jr=301,Qr=302,na=303,bl=304,ca=306,Vs=1e3,hi=1001,El=1002,Kt=1003,hd=1004,fo=1005,Bn=1006,ya=1007,zi=1008,Gn=1009,Rf=1010,Cf=1011,es=1012,ac=1013,sr=1014,ei=1015,hn=1016,lc=1017,cc=1018,Gs=1020,Pf=35902,Df=35899,Lf=1021,If=1022,di=1023,Ws=1026,Xs=1027,uc=1028,fc=1029,Uf=1030,hc=1031,dc=1033,Xo=33776,$o=33777,Yo=33778,qo=33779,Tl=35840,wl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Dl=37496,Ll=37808,Il=37809,Ul=37810,Nl=37811,Fl=37812,Ol=37813,Bl=37814,kl=37815,zl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,$l=36492,Yl=36494,ql=36495,jl=36283,Kl=36284,Zl=36285,Jl=36286,dd=3200,pd=3201,pc=0,md=1,nr="",Kn="srgb",or="srgb-linear",ia="linear",jt="srgb",Rr=7680,Nc=519,gd=512,vd=513,_d=514,Nf=515,xd=516,Md=517,Sd=518,yd=519,Fc=35044,Oc="300 es",xi=2e3,ra=2001;class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const Us=Math.PI/180,$s=180/Math.PI;function br(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function mc(i,e){return(i%e+e)%e}function bd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ed(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function Td(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function wd(i,e=1){return e-Math.abs(mc(i,e*2)-e)}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pd(i,e){return i+Math.random()*(e-i)}function Dd(i){return i*(.5-Math.random())}function Ld(i){i!==void 0&&(Bc=i);let e=Bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Id(i){return i*Us}function Ud(i){return i*$s}function Nd(i){return(i&i-1)===0&&i!==0}function Fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Od(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bd(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),h=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $r(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const sa={DEG2RAD:Us,RAD2DEG:$s,generateUUID:br,clamp:Pt,euclideanModulo:mc,mapLinear:bd,inverseLerp:Ed,lerp:Ns,damp:Td,pingpong:wd,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Dd,seededRandom:Ld,degToRad:Id,radToDeg:Ud,isPowerOfTwo:Nd,ceilPowerOfTwo:Fd,floorPowerOfTwo:Od,setQuaternionFromProperEuler:Bd,normalize:zn,denormalize:$r};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ls{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const h=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==h||l!==p||u!==g){let m=1-a;const d=c*h+l*p+u*g+f*v,M=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const A=Math.sqrt(x),b=Math.atan2(A,d*M);m=Math.sin(m*b)/A,a=Math.sin(a*b)/A}const _=a*M;if(c=c*m+h*_,l=l*m+p*_,u=u*m+g*_,f=f*m+v*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*p-l*h,e[t+1]=c*g+u*h+l*f-a*p,e[t+2]=l*g+u*p+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,n=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new W,kc=new ls;class At{constructor(e,t,n,r,s,o,a,c,l){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],v=r[0],m=r[3],d=r[6],M=r[1],x=r[4],_=r[7],A=r[2],b=r[5],w=r[8];return s[0]=o*v+a*M+c*A,s[3]=o*m+a*x+c*b,s[6]=o*d+a*_+c*w,s[1]=l*v+u*M+f*A,s[4]=l*m+u*x+f*b,s[7]=l*d+u*_+f*w,s[2]=h*v+p*M+g*A,s[5]=h*m+p*x+g*b,s[8]=h*d+p*_+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,p=l*s-o*c,g=t*f+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new At;function Ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){const i=oa("canvas");return i.style.display="block",i}const zc={};function Ys(i){i in zc||(zc[i]=!0,console.warn(i))}function zd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Hc=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){const i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===jt&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:Hc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}const Bt=Hd();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Cr;class Vd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=oa("canvas")),Cr.width=e.width,Cr.height=e.height;const r=Cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gd=0;class gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ta(r[o].image)):s.push(Ta(r[o]))}else s=Ta(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wd=0;const wa=new W;class kn extends as{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,n=hi,r=hi,s=Bn,o=zi,a=di,c=Gn,l=kn.DEFAULT_ANISOTROPY,u=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=br(),this.name="",this.source=new gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case El:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case El:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Af;kn.DEFAULT_ANISOTROPY=1;class dn{constructor(e=0,t=0,n=0,r=1){dn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(p+1)/2,A=(d+1)/2,b=(u+h)/4,w=(f+v)/4,C=(g+m)/4;return x>_&&x>A?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=b/n,s=w/n):_>A?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=b/r,s=C/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=C/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xd extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new kn(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Xd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Of extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends kn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(s,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ms),po.subVectors(this.max,ms),Pr.subVectors(e.a,ms),Dr.subVectors(e.b,ms),Lr.subVectors(e.c,ms),Wi.subVectors(Dr,Pr),Xi.subVectors(Lr,Dr),ur.subVectors(Pr,Lr);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ur.z,ur.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ur.z,0,-ur.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ur.y,ur.x,0];return!Aa(t,Pr,Dr,Lr,po)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Pr,Dr,Lr,po))?!1:(mo.crossVectors(Wi,Xi),t=[mo.x,mo.y,mo.z],Aa(t,Pr,Dr,Lr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ai=[new W,new W,new W,new W,new W,new W,new W,new W],ai=new W,ho=new Er,Pr=new W,Dr=new W,Lr=new W,Wi=new W,Xi=new W,ur=new W,ms=new W,po=new W,mo=new W,fr=new W;function Aa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fr.fromArray(i,s);const a=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),u=n.dot(fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Yd=new Er,gs=new W,Ra=new W;class Qs{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);const t=gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ra)),this.expandByPoint(gs.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ri=new W,Ca=new W,go=new W,$i=new W,Pa=new W,vo=new W,Da=new W;class qd{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ca.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Ca);const s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=$i.dot(this.direction),c=-$i.dot(go),l=$i.lengthSq(),u=Math.abs(1-o*o);let f,h,p,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){const v=1/u;f*=v,h*=v,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),p=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ca).addScaledVector(go,h),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);const n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,s){Pa.subVectors(t,e),vo.subVectors(n,e),Da.crossVectors(Pa,vo);let o=this.direction.dot(Da),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);const c=a*this.direction.dot(vo.crossVectors($i,vo));if(c<0)return null;const l=a*this.direction.dot(Pa.cross($i));if(l<0||c+l>o)return null;const u=-a*$i.dot(Da);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,f,h,p,g,v,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ir.setFromMatrixColumn(e,0).length(),s=1/Ir.setFromMatrixColumn(e,1).length(),o=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,p=c*f,g=l*u,v=l*f;t[0]=h+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,p=c*f,g=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,p=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=h-v*f}else if(e.order==="XZY"){const h=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jd,e,Kd)}lookAt(e,t,n){const r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Yi.crossVectors(n,Zn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Yi.crossVectors(n,Zn)),Yi.normalize(),_o.crossVectors(Zn,Yi),r[0]=Yi.x,r[4]=_o.x,r[8]=Zn.x,r[1]=Yi.y,r[5]=_o.y,r[9]=Zn.y,r[2]=Yi.z,r[6]=_o.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],M=n[3],x=n[7],_=n[11],A=n[15],b=r[0],w=r[4],C=r[8],y=r[12],S=r[1],D=r[5],I=r[9],U=r[13],O=r[2],N=r[6],F=r[10],ee=r[14],q=r[3],ae=r[7],ve=r[11],Ie=r[15];return s[0]=o*b+a*S+c*O+l*q,s[4]=o*w+a*D+c*N+l*ae,s[8]=o*C+a*I+c*F+l*ve,s[12]=o*y+a*U+c*ee+l*Ie,s[1]=u*b+f*S+h*O+p*q,s[5]=u*w+f*D+h*N+p*ae,s[9]=u*C+f*I+h*F+p*ve,s[13]=u*y+f*U+h*ee+p*Ie,s[2]=g*b+v*S+m*O+d*q,s[6]=g*w+v*D+m*N+d*ae,s[10]=g*C+v*I+m*F+d*ve,s[14]=g*y+v*U+m*ee+d*Ie,s[3]=M*b+x*S+_*O+A*q,s[7]=M*w+x*D+_*N+A*ae,s[11]=M*C+x*I+_*F+A*ve,s[15]=M*y+x*U+_*ee+A*Ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*a*h+n*l*h+r*a*p-n*c*p)+v*(+t*c*p-t*l*h+s*o*h-r*o*p+r*l*u-s*c*u)+m*(+t*l*f-t*a*p-s*o*f+n*o*p+s*a*u-n*l*u)+d*(-r*a*u-t*c*f+t*a*h+r*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],M=f*m*l-v*h*l+v*c*p-a*m*p-f*c*d+a*h*d,x=g*h*l-u*m*l-g*c*p+o*m*p+u*c*d-o*h*d,_=u*v*l-g*f*l+g*a*p-o*v*p-u*a*d+o*f*d,A=g*f*c-u*v*c-g*a*h+o*v*h+u*a*m-o*f*m,b=t*M+n*x+r*_+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=M*w,e[1]=(v*h*s-f*m*s-v*r*p+n*m*p+f*r*d-n*h*d)*w,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*d+n*c*d)*w,e[3]=(f*c*s-a*h*s-f*r*l+n*h*l+a*r*p-n*c*p)*w,e[4]=x*w,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*d+t*h*d)*w,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*w,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*p+t*c*p)*w,e[8]=_*w,e[9]=(g*f*s-u*v*s-g*n*p+t*v*p+u*n*d-t*f*d)*w,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*d+t*a*d)*w,e[11]=(u*a*s-o*f*s-u*n*l+t*f*l+o*n*p-t*a*p)*w,e[12]=A*w,e[13]=(u*v*r-g*f*r+g*n*h-t*v*h-u*n*m+t*f*m)*w,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*n*c-t*f*c-o*n*h+t*a*h)*w,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,p=s*u,g=s*f,v=o*u,m=o*f,d=a*f,M=c*l,x=c*u,_=c*f,A=n.x,b=n.y,w=n.z;return r[0]=(1-(v+d))*A,r[1]=(p+_)*A,r[2]=(g-x)*A,r[3]=0,r[4]=(p-_)*b,r[5]=(1-(h+d))*b,r[6]=(m+M)*b,r[7]=0,r[8]=(g+x)*w,r[9]=(m-M)*w,r[10]=(1-(h+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ir.set(r[0],r[1],r[2]).length();const o=Ir.set(r[4],r[5],r[6]).length(),a=Ir.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);const l=1/s,u=1/o,f=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=xi,c=!1){const l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===xi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===ra)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=xi,c=!1){const l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===xi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===ra)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ir=new W,li=new Tt,jd=new W(0,0,0),Kd=new W(1,1,1),Yi=new W,_o=new W,Zn=new W,Gc=new Tt,Wc=new ls;class Si{constructor(e=0,t=0,n=0,r=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Bf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const Xc=new W,Ur=new ls,Ci=new Tt,xo=new W,vs=new W,Jd=new W,Qd=new ls,$c=new W(1,0,0),Yc=new W(0,1,0),qc=new W(0,0,1),jc={type:"added"},ep={type:"removed"},Nr={type:"childadded",child:null},La={type:"childremoved",child:null};class Cn extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new W,t=new Si,n=new ls,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new At}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(vs,xo,this.up):Ci.lookAt(xo,vs,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jc),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jc),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Cn.DEFAULT_UP=new W(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new W,Pi=new W,Ia=new W,Di=new W,Fr=new W,Or=new W,Kc=new W,Ua=new W,Na=new W,Fa=new W,Oa=new dn,Ba=new dn,ka=new dn;class fi{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ci.subVectors(e,t),r.cross(ci);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ci.subVectors(r,t),Pi.subVectors(n,t),Ia.subVectors(e,t);const o=ci.dot(ci),a=ci.dot(Pi),c=ci.dot(Ia),l=Pi.dot(Pi),u=Pi.dot(Ia),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Oa.setScalar(0),Ba.setScalar(0),ka.setScalar(0),Oa.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oa,s.x),o.addScaledVector(Ba,s.y),o.addScaledVector(ka,s.z),o}static isFrontFacing(e,t,n,r){return ci.subVectors(n,t),Pi.subVectors(e,t),ci.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ci.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Fr.subVectors(r,n),Or.subVectors(s,n),Ua.subVectors(e,n);const c=Fr.dot(Ua),l=Or.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Na.subVectors(e,r);const u=Fr.dot(Na),f=Or.dot(Na);if(u>=0&&f<=u)return t.copy(r);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Fr,o);Fa.subVectors(e,s);const p=Fr.dot(Fa),g=Or.dot(Fa);if(g>=0&&p<=g)return t.copy(s);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Or,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Kc.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Kc,a);const d=1/(m+v+h);return o=v*d,a=h*d,t.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bt.workingColorSpace){if(e=mc(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=za(o,s,e+1/3),this.g=za(o,s,e),this.b=za(o,s,e-1/3)}return Bt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Bt.workingToColorSpace(On.copy(this),e),Math.round(Pt(On.r*255,0,255))*65536+Math.round(Pt(On.g*255,0,255))*256+Math.round(Pt(On.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(On.copy(this),t);const n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Kn){Bt.workingToColorSpace(On.copy(this),e);const t=On.r,n=On.g,r=On.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Mo);const n=Ns(qi.h,Mo.h,t),r=Ns(qi.s,Mo.s,t),s=Ns(qi.l,Mo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new tt;tt.NAMES=kf;let tp=0;class cs extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Hi,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zs,this.blendDst=Hs,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zs&&(n.blendSrc=this.blendSrc),this.blendDst!==Hs&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qs extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ki=np();function np(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[c]=l|u}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function ip(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Pt(i,-65504,65504),ki.floatView[0]=i;const e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((e&8388607)>>ki.shiftTable[t])}function rp(i){const e=i>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(i&1023)]+ki.exponentTable[e],ki.floatView[0]}class So{static toHalfFloat(e){return ip(e)}static fromHalfFloat(e){return rp(e)}}const gn=new W,yo=new Te;let sp=0;class In{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$r(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=zn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$r(t,this.array)),t}setX(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$r(t,this.array)),t}setY(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$r(t,this.array)),t}setW(e,t){return this.normalized&&(t=zn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),r=zn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=zn(t,this.array),n=zn(n,this.array),r=zn(r,this.array),s=zn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}}class zf extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hf extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}}let op=0;const ti=new Tt,Ha=new Cn,Br=new W,Jn=new Er,_s=new Er,wn=new W;class cn extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?Hf:zf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new At().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(Jn.min,_s.min),Jn.expandByPoint(wn),wn.addVectors(Jn.max,_s.max),Jn.expandByPoint(wn)):(Jn.expandByPoint(_s.min),Jn.expandByPoint(_s.max))}Jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(e,l),wn.add(Br)),r=Math.max(r,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new W,c[C]=new W;const l=new W,u=new W,f=new W,h=new Te,p=new Te,g=new Te,v=new W,m=new W;function d(C,y,S){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,S),h.fromBufferAttribute(s,C),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,S),u.sub(l),f.sub(l),p.sub(h),g.sub(h);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),a[C].add(v),a[y].add(v),a[S].add(v),c[C].add(m),c[y].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,y=M.length;C<y;++C){const S=M[C],D=S.start,I=S.count;for(let U=D,O=D+I;U<O;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new W,_=new W,A=new W,b=new W;function w(C){A.fromBufferAttribute(r,C),b.copy(A);const y=a[C];x.copy(y),x.sub(A.multiplyScalar(A.dot(y))).normalize(),_.crossVectors(b,y);const D=_.dot(c[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,y=M.length;C<y;++C){const S=M[C],D=S.start,I=S.count;for(let U=D,O=D+I;U<O;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,u=new W,f=new W;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new In(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new cn,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zc=new Tt,hr=new qd,bo=new Qs,Jc=new W,Eo=new W,To=new W,wo=new W,Va=new W,Ao=new W,Qc=new W,Ro=new W;class an extends Cn{constructor(e=new cn,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ao.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],f=s[c];u!==0&&(Va.fromBufferAttribute(f,e),o?Ao.addScaledVector(Va,u):Ao.addScaledVector(Va.sub(t),u))}t.add(Ao)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),hr.copy(e.ray).recast(e.near),!(bo.containsPoint(hr.origin)===!1&&(hr.intersectSphere(bo,Jc)===null||hr.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(s).invert(),hr.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=x;_<A;_+=3){const b=a.getX(_),w=a.getX(_+1),C=a.getX(_+2);r=Co(this,d,e,n,l,u,f,b,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=Co(this,o,e,n,l,u,f,M,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],d=o[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=x;_<A;_+=3){const b=_,w=_+1,C=_+2;r=Co(this,d,e,n,l,u,f,b,w,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=m,x=m+1,_=m+2;r=Co(this,o,e,n,l,u,f,M,x,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ap(i,e,t,n,r,s,o,a){let c;if(e.side===Wn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Mi,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:i}}function Co(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Eo),i.getVertexPosition(c,To),i.getVertexPosition(l,wo);const u=ap(i,e,t,n,Eo,To,wo,Qc);if(u){const f=new W;fi.getBarycoord(Qc,Eo,To,wo,f),r&&(u.uv=fi.getInterpolatedAttribute(r,a,c,l,f,new Te)),s&&(u.uv1=fi.getInterpolatedAttribute(s,a,c,l,f,new Te)),o&&(u.normal=fi.getInterpolatedAttribute(o,a,c,l,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new W,materialIndex:0};fi.getNormal(Eo,To,wo,h.normal),u.face=h,u.barycoord=f}return u}class Tr extends cn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function g(v,m,d,M,x,_,A,b,w,C,y){const S=_/w,D=A/C,I=_/2,U=A/2,O=b/2,N=w+1,F=C+1;let ee=0,q=0;const ae=new W;for(let ve=0;ve<F;ve++){const Ie=ve*D-U;for(let Ue=0;Ue<N;Ue++){const nt=Ue*S-I;ae[v]=nt*M,ae[m]=Ie*x,ae[d]=O,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[d]=b>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(Ue/w),f.push(1-ve/C),ee+=1}}for(let ve=0;ve<C;ve++)for(let Ie=0;Ie<w;Ie++){const Ue=h+Ie+N*ve,nt=h+Ie+N*(ve+1),ze=h+(Ie+1)+N*(ve+1),it=h+(Ie+1)+N*ve;c.push(Ue,nt,it),c.push(nt,ze,it),q+=6}a.addGroup(p,q,y),p+=q,h+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ts(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Hn(i){const e={};for(let t=0;t<i.length;t++){const n=ts(i[t]);for(const r in n)e[r]=n[r]}return e}function lp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const _i={clone:ts,merge:Hn};var cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gf extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new W,eu=new Te,tu=new Te;class ii extends Gf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const kr=-90,zr=1;class fp extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ii(kr,zr,e,t);r.layers=this.layers,this.add(r);const s=new ii(kr,zr,e,t);s.layers=this.layers,this.add(s);const o=new ii(kr,zr,e,t);o.layers=this.layers,this.add(o);const a=new ii(kr,zr,e,t);a.layers=this.layers,this.add(a);const c=new ii(kr,zr,e,t);c.layers=this.layers,this.add(c);const l=new ii(kr,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wf extends kn{constructor(e=[],t=Jr,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hp extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tr(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:mn});s.uniforms.tEquirect.value=t;const o=new an(r,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=Bn),new fp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Ps extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dp={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class pp extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xf extends kn{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Kt,u=Kt,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nu extends In{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hr=new Tt,iu=new Tt,Po=[],ru=new Er,mp=new Tt,xs=new an,Ms=new Qs;class su extends an{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),ru.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(ru)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Ms.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),iu.multiplyMatrices(n,Hr),xs.matrixWorld=iu,xs.raycast(e,Po);for(let o=0,a=Po.length;o<a;o++){const c=Po[o];c.instanceId=s,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xf(new Float32Array(r*this.count),r,this.count,uc,ei));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wa=new W,gp=new W,vp=new At;class vr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Wa.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Wa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||vp.getNormalMatrix(e),r=this.coplanarPoint(Wa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new Qs,_p=new Te(.5,.5),Do=new W;class vc{constructor(e=new vr,t=new vr,n=new vr,r=new vr,s=new vr,o=new vr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],v=s[9],m=s[10],d=s[11],M=s[12],x=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,p-u,d-g,A-M).normalize(),r[1].setComponents(l+o,p+u,d+g,A+M).normalize(),r[2].setComponents(l+a,p+f,d+v,A+x).normalize(),r[3].setComponents(l-a,p-f,d-v,A-x).normalize(),n)r[4].setComponents(c,h,m,_).normalize(),r[5].setComponents(l-c,p-h,d-m,A-_).normalize();else if(r[4].setComponents(l-c,p-h,d-m,A-_).normalize(),t===xi)r[5].setComponents(l+c,p+h,d+m,A+_).normalize();else if(t===ra)r[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);const t=_p.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Do.x=r.normal.x>0?e.max.x:e.min.x,Do.y=r.normal.y>0?e.max.y:e.min.y,Do.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xp extends kn{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ua extends kn{constructor(e,t,n=sr,r,s,o,a=Kt,c=Kt,l,u=Ws,f=1){if(u!==Ws&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $f extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fa extends cn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let g=0;const v=[],m=n/2;let d=0;M(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(p,2));function M(){const _=new W,A=new W;let b=0;const w=(t-e)/n;for(let C=0;C<=s;C++){const y=[],S=C/s,D=S*(t-e)+e;for(let I=0;I<=r;I++){const U=I/r,O=U*c+a,N=Math.sin(O),F=Math.cos(O);A.x=D*N,A.y=-S*n+m,A.z=D*F,f.push(A.x,A.y,A.z),_.set(N,w,F).normalize(),h.push(_.x,_.y,_.z),p.push(U,1-S),y.push(g++)}v.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const S=v[y][C],D=v[y+1][C],I=v[y+1][C+1],U=v[y][C+1];(e>0||y!==0)&&(u.push(S,D,U),b+=3),(t>0||y!==s-1)&&(u.push(D,I,U),b+=3)}l.addGroup(d,b,0),d+=b}function x(_){const A=g,b=new Te,w=new W;let C=0;const y=_===!0?e:t,S=_===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;const D=g;for(let I=0;I<=r;I++){const O=I/r*c+a,N=Math.cos(O),F=Math.sin(O);w.x=y*F,w.y=m*S,w.z=y*N,f.push(w.x,w.y,w.z),h.push(0,S,0),b.x=N*.5+.5,b.y=F*.5*S+.5,p.push(b.x,b.y),g++}for(let I=0;I<r;I++){const U=A+I,O=D+I;_===!0?u.push(O,O+1,U):u.push(O+1,O,U),C+=3}l.addGroup(d,C,_===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _c extends cn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new W,_=new W,A=new W;for(let b=0;b<t.length;b+=3)p(t[b+0],x),p(t[b+1],_),p(t[b+2],A),c(x,_,A,M)}function c(M,x,_,A){const b=A+1,w=[];for(let C=0;C<=b;C++){w[C]=[];const y=M.clone().lerp(_,C/b),S=x.clone().lerp(_,C/b),D=b-C;for(let I=0;I<=D;I++)I===0&&C===b?w[C][I]=y:w[C][I]=y.clone().lerp(S,I/D)}for(let C=0;C<b;C++)for(let y=0;y<2*(b-C)-1;y++){const S=Math.floor(y/2);y%2===0?(h(w[C][S+1]),h(w[C+1][S]),h(w[C][S])):(h(w[C][S+1]),h(w[C+1][S+1]),h(w[C+1][S]))}}function l(M){const x=new W;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(M),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){const M=new W;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const _=m(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const x=o[M+0],_=o[M+2],A=o[M+4],b=Math.max(x,_,A),w=Math.min(x,_,A);b>.9&&w<.1&&(x<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,x){const _=M*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const M=new W,x=new W,_=new W,A=new W,b=new Te,w=new Te,C=new Te;for(let y=0,S=0;y<s.length;y+=9,S+=6){M.set(s[y+0],s[y+1],s[y+2]),x.set(s[y+3],s[y+4],s[y+5]),_.set(s[y+6],s[y+7],s[y+8]),b.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),A.copy(M).add(x).add(_).divideScalar(3);const D=m(A);v(b,S+0,M,D),v(w,S+2,x,D),v(C,S+4,_,D)}}function v(M,x,_,A){A<0&&M.x===1&&(o[x]=M.x-1),_.x===0&&_.z===0&&(o[x]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.vertices,e.indices,e.radius,e.details)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Te:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,r=[],s=[],o=[],a=new W,c=new Tt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new W)}s[0]=new W,o[0]=new W;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Pt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class xc extends yi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Mp extends xc{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Lo=new W,Xa=new Mc,$a=new Mc,Ya=new Mc;class Sp extends yi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Lo.subVectors(r[0],r[1]).add(r[0]),l=Lo);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xa.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,v,m),$a.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,v,m),Ya.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),$a.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Ya.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Xa.calc(c),$a.calc(c),Ya.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ou(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function yp(i,e){const t=1-i;return t*t*e}function bp(i,e){return 2*(1-i)*i*e}function Ep(i,e){return i*i*e}function Fs(i,e,t,n){return yp(i,e)+bp(i,t)+Ep(i,n)}function Tp(i,e){const t=1-i;return t*t*t*e}function wp(i,e){const t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Rp(i,e){return i*i*i*e}function Os(i,e,t,n,r){return Tp(i,e)+wp(i,t)+Ap(i,n)+Rp(i,r)}class Yf extends yi{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,r.x,s.x,o.x,a.x),Os(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends yi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,r.x,s.x,o.x,a.x),Os(e,r.y,s.y,o.y,a.y),Os(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qf extends yi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends yi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends yi{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Fs(e,r.x,s.x,o.x),Fs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dp extends yi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Fs(e,r.x,s.x,o.x),Fs(e,r.y,s.y,o.y),Fs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(ou(a,c.x,l.x,u.x,f.x),ou(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Te().fromArray(r))}return this}}var au=Object.freeze({__proto__:null,ArcCurve:Mp,CatmullRomCurve3:Sp,CubicBezierCurve:Yf,CubicBezierCurve3:Cp,EllipseCurve:xc,LineCurve:qf,LineCurve3:Pp,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Dp,SplineCurve:Kf});class Lp extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new au[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new au[r.type]().fromJSON(r))}return this}}class lu extends Lp{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new qf(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new jf(this.currentPoint.clone(),new Te(e,t),new Te(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Yf(this.currentPoint.clone(),new Te(e,t),new Te(n,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Kf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new xc(e,t,n,r,s,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jo extends lu{constructor(e){super(e),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new lu().fromJSON(r))}return this}}function Ip(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Zf(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Bp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){const p=i[h],g=i[h+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return js(s,o,t,a,c,l,0),o}function Zf(i,e,t,n,r){let s;if(r===jp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=cu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=cu(o/n|0,i[o],i[o+1],s);return s&&ns(s,s.next)&&(Zs(s),s=s.next),s}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ns(t,t.next)||ln(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Gp(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Np(i,n,r,s):Up(i)){e.push(c.i,i.i,l.i),Zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fp(yr(i),e),js(i,e,t,n,r,s,2)):o===2&&Op(i,e,t,n,r,s):js(yr(i),e,t,n,r,s,1);break}}}function Up(i){const e=i.prev,t=i,n=i.next;if(ln(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(a,c,l),h=Math.max(r,s,o),p=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&Ds(r,a,s,c,o,l,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Np(i,e,t,n){const r=i.prev,s=i,o=i.next;if(ln(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,c,l),g=Math.min(u,f,h),v=Math.max(a,c,l),m=Math.max(u,f,h),d=Ql(p,g,e,t,n),M=Ql(v,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=d&&_&&_.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ds(a,u,c,f,l,h,x.x,x.y)&&ln(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ds(a,u,c,f,l,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ds(a,u,c,f,l,h,x.x,x.y)&&ln(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ds(a,u,c,f,l,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fp(i,e){let t=i;do{const n=t.prev,r=t.next.next;!ns(n,r)&&Qf(n,t,t.next,r)&&Ks(n,r)&&Ks(r,n)&&(e.push(n.i,t.i,r.i),Zs(t),Zs(t.next),t=i=r),t=t.next}while(t!==i);return yr(t)}function Op(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$p(o,a)){let c=eh(o,a);o=yr(o,o.next),c=yr(c,c.next),js(o,e,t,n,r,s,0),js(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Zf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Xp(l))}r.sort(kp);for(let s=0;s<r.length;s++)t=zp(r[s],t);return t}function kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function zp(i,e){const t=Hp(i,e);if(!t)return e;const n=eh(t,i);return yr(n,n.next),yr(t,t.next)}function Hp(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(ns(i,t))return t;do{if(ns(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Jf(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Ks(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Vp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Vp(i,e){return ln(i.prev,i,e.prev)<0&&ln(e.next,i,i.next)<0}function Gp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ql(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Wp(r)}function Wp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ql(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ds(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Jf(i,e,t,n,r,s,o,a)}function $p(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yp(i,e)&&(Ks(i,e)&&Ks(e,i)&&qp(i,e)&&(ln(i.prev,i,e.prev)||ln(i,e.prev,e))||ns(i,e)&&ln(i.prev,i,i.next)>0&&ln(e.prev,e,e.next)>0)}function ln(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ns(i,e){return i.x===e.x&&i.y===e.y}function Qf(i,e,t,n){const r=Uo(ln(i,e,t)),s=Uo(ln(i,e,n)),o=Uo(ln(t,n,i)),a=Uo(ln(t,n,e));return!!(r!==s&&o!==a||r===0&&Io(i,t,e)||s===0&&Io(i,n,e)||o===0&&Io(t,i,n)||a===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function Yp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ks(i,e){return ln(i.prev,i,i.next)<0?ln(i,e,i.next)>=0&&ln(i,i.prev,e)>=0:ln(i,e,i.prev)<0||ln(i,i.next,e)<0}function qp(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function eh(i,e){const t=ec(i.i,i.x,i.y),n=ec(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function cu(i,e,t,n){const r=ec(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Kp{static triangulate(e,t,n=2){return Ip(e,t,n)}}class Bs{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Bs.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];uu(e),fu(n,e);let o=e.length;t.forEach(uu);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,fu(n,t[c]);const a=Kp.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function uu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function fu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class aa extends _c{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new aa(e.radius,e.detail)}}class eo extends cn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){const M=d*h-o;for(let x=0;x<l;x++){const _=x*f-s;g.push(_,-M,0),v.push(0,0,1),m.push(x/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<a;M++){const x=M+l*d,_=M+l*(d+1),A=M+1+l*(d+1),b=M+1+l*d;p.push(x,_,b),p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.width,e.height,e.widthSegments,e.heightSegments)}}class ks extends cn{constructor(e=new jo([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(s,3)),this.setAttribute("uv",new dt(o,2));function l(u){const f=r.length/3,h=u.extractPoints(t);let p=h.shape;const g=h.holes;Bs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const M=g[m];Bs.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Bs.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){const M=p[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,d=v.length;m<d;m++){const M=v[m],x=M[0]+f,_=M[1]+f,A=M[2]+f;n.push(x,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Zp(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new ks(n,e.curveSegments)}}function Zp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Sc extends cn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new W,h=new W,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const M=[],x=d/n;let _=0;d===0&&o===0?_=.5/t:d===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const b=A/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(b+_,1-x),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){const x=u[d][M+1],_=u[d][M],A=u[d+1][M],b=u[d+1][M+1];(d!==0||o>0)&&p.push(x,_,b),(d!==n-1||c<Math.PI)&&p.push(_,A,b)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jp extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class er extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qp extends er{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class em extends cs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class tm extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nm extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const hu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class th{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const im=new th;class yc{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}yc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class rm extends Error{constructor(e,t){super(e),this.response=t}}class sm extends yc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=hu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:r});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Li[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0;let v=0;const m=new ReadableStream({start(d){M();function M(){f.read().then(({done:x,value:_})=>{if(x)d.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let b=0,w=u.length;b<w;b++){const C=u[b];C.onProgress&&C.onProgress(A)}d.enqueue(_),M()}},x=>{d.error(x)})}}});return new Response(m)}else throw new rm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(h);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{hu.add(`file:${e}`,l);const u=Li[e];delete Li[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onLoad&&p.onLoad(l)}}).catch(l=>{const u=Li[e];if(u===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let f=0,h=u.length;f<h;f++){const p=u[f];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class om extends yc{constructor(e){super(e)}load(e,t,n,r){const s=this,o=new Xf,a=new sm(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(u){if(r!==void 0)r(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:hi,o.wrapT=l.wrapT!==void 0?l.wrapT:hi,o.magFilter=l.magFilter!==void 0?l.magFilter:Bn,o.minFilter=l.minFilter!==void 0?l.minFilter:Bn,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=zi),l.mipmapCount===1&&(o.minFilter=Bn),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}}class nh extends Cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class am extends nh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const qa=new Tt,du=new W,pu=new W;class lm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vc,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bc extends Gf{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class cm extends lm{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mu extends nh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new cm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class um extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class fm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function gu(i,e,t,n){const r=hm(n);switch(t){case Lf:return i*e;case uc:return i*e/r.components*r.byteLength;case fc:return i*e/r.components*r.byteLength;case Uf:return i*e*2/r.components*r.byteLength;case hc:return i*e*2/r.components*r.byteLength;case If:return i*e*3/r.components*r.byteLength;case di:return i*e*4/r.components*r.byteLength;case dc:return i*e*4/r.components*r.byteLength;case Xo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Yl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case Gn:case Rf:return{byteLength:1,components:1};case es:case Cf:case hn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case sr:case ac:case ei:return{byteLength:4,components:1};case Pf:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function ih(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function dm(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){const g=f[h],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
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
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,d0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:vm,alphatest_fragment:_m,alphatest_pars_fragment:xm,aomap_fragment:Mm,aomap_pars_fragment:Sm,batching_pars_vertex:ym,batching_vertex:bm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Lm,color_fragment:Im,color_pars_fragment:Um,color_pars_vertex:Nm,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:$m,envmap_common_pars_fragment:Ym,envmap_pars_fragment:qm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:o0,envmap_vertex:Km,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Qm,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:r0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:y0,map_particle_pars_fragment:b0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:D0,normal_fragment_maps:L0,normal_pars_fragment:I0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:$0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:K0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:Q0,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:rg,tonemapping_fragment:sg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:hg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:vg,cube_frag:_g,depth_vert:xg,depth_frag:Mg,distanceRGBA_vert:Sg,distanceRGBA_frag:yg,equirect_vert:bg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:wg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Dg,meshmatcap_frag:Lg,meshnormal_vert:Ig,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Hg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:$g},Le={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},gi={basic:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Hn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Hn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Hn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Hn([Le.points,Le.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Hn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Hn([Le.common,Le.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Hn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Hn([Le.sprite,Le.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:Hn([Le.common,Le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:Hn([Le.lights,Le.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};gi.physical={uniforms:Hn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const No={r:0,b:0,g:0},pr=new Si,Yg=new Tt;function qg(i,e,t,n,r,s,o){const a=new tt(0);let c=s===!0?0:1,l,u,f=null,h=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const A=g(x);A===null?d(a,c):A&&A.isColor&&(d(A,1),_=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===ca)?(u===void 0&&(u=new an(new Tr(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:ts(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pr.copy(_.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(pr)),u.material.toneMapped=Bt.getTransfer(A.colorSpace)!==jt,(f!==A||h!==A.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new an(new eo(2,2),new pn({name:"BackgroundMaterial",uniforms:ts(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Bt.getTransfer(A.colorSpace)!==jt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||h!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=A,h=A.version,p=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,_){x.getRGB(No,Vf(i)),n.buffers.color.setClear(No.r,No.g,No.b,_,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(a,c)},render:v,addToRenderList:m,dispose:M}}function jg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(S,D,I,U,O){let N=!1;const F=f(U,I,D);s!==F&&(s=F,l(s.object)),N=p(S,U,I,O),N&&g(S,U,I,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(S,D,I,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,D,I){const U=I.wireframe===!0;let O=n[S.id];O===void 0&&(O={},n[S.id]=O);let N=O[D.id];N===void 0&&(N={},O[D.id]=N);let F=N[U];return F===void 0&&(F=h(c()),N[U]=F),F}function h(S){const D=[],I=[],U=[];for(let O=0;O<t;O++)D[O]=0,I[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:U,object:S,attributes:{},index:null}}function p(S,D,I,U){const O=s.attributes,N=D.attributes;let F=0;const ee=I.getAttributes();for(const q in ee)if(ee[q].location>=0){const ve=O[q];let Ie=N[q];if(Ie===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Ie=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Ie=S.instanceColor)),ve===void 0||ve.attribute!==Ie||Ie&&ve.data!==Ie.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function g(S,D,I,U){const O={},N=D.attributes;let F=0;const ee=I.getAttributes();for(const q in ee)if(ee[q].location>=0){let ve=N[q];ve===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor));const Ie={};Ie.attribute=ve,ve&&ve.data&&(Ie.data=ve.data),O[q]=Ie,F++}s.attributes=O,s.attributesNum=F,s.index=U}function v(){const S=s.newAttributes;for(let D=0,I=S.length;D<I;D++)S[D]=0}function m(S){d(S,0)}function d(S,D){const I=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;I[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),O[S]!==D&&(i.vertexAttribDivisor(S,D),O[S]=D)}function M(){const S=s.newAttributes,D=s.enabledAttributes;for(let I=0,U=D.length;I<U;I++)D[I]!==S[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function x(S,D,I,U,O,N,F){F===!0?i.vertexAttribIPointer(S,D,I,O,N):i.vertexAttribPointer(S,D,I,U,O,N)}function _(S,D,I,U){v();const O=U.attributes,N=I.getAttributes(),F=D.defaultAttributeValues;for(const ee in N){const q=N[ee];if(q.location>=0){let ae=O[ee];if(ae===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),ae!==void 0){const ve=ae.normalized,Ie=ae.itemSize,Ue=e.get(ae);if(Ue===void 0)continue;const nt=Ue.buffer,ze=Ue.type,it=Ue.bytesPerElement,K=ze===i.INT||ze===i.UNSIGNED_INT||ae.gpuType===ac;if(ae.isInterleavedBufferAttribute){const oe=ae.data,de=oe.stride,Ve=ae.offset;if(oe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<q.locationSize;Fe++)d(q.location+Fe,oe.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)m(q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Fe=0;Fe<q.locationSize;Fe++)x(q.location+Fe,Ie/q.locationSize,ze,ve,de*it,(Ve+Ie/q.locationSize*Fe)*it,K)}else{if(ae.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)d(q.location+oe,ae.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let oe=0;oe<q.locationSize;oe++)x(q.location+oe,Ie/q.locationSize,ze,ve,Ie*it,Ie/q.locationSize*oe*it,K)}}else if(F!==void 0){const ve=F[ee];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(q.location,ve);break;case 3:i.vertexAttrib3fv(q.location,ve);break;case 4:i.vertexAttrib4fv(q.location,ve);break;default:i.vertexAttrib1fv(q.location,ve)}}}}M()}function A(){C();for(const S in n){const D=n[S];for(const I in D){const U=D[I];for(const O in U)u(U[O].object),delete U[O];delete D[I]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const I in D){const U=D[I];for(const O in U)u(U[O].object),delete U[O];delete D[I]}delete n[S.id]}function w(S){for(const D in n){const I=n[D];if(I[S.id]===void 0)continue;const U=I[S.id];for(const O in U)u(U[O].object),delete U[O];delete I[S.id]}}function C(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Kg(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,h){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==di&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const C=w===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ei&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function Jg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new vr,a=new At,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const M=s?0:n,x=M*4;let _=d.clippingState||null;c.value=_,_=u(g,h,x,p);for(let A=0;A!==x;++A)_[A]=t[A];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=p+v*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)o.copy(f[x]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Qg(i){let e=new WeakMap;function t(o,a){return a===na?o.mapping=Jr:a===bl&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===na||a===bl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const qr=4,vu=[.125,.215,.35,.446,.526,.582],xr=20,ja=new bc,_u=new tt;let Ka=null,Za=0,Ja=0,Qa=!1;const _r=(1+Math.sqrt(5))/2,Vr=1/_r,xu=[new W(-_r,Vr,0),new W(_r,Vr,0),new W(-Vr,0,_r),new W(Vr,0,_r),new W(0,_r,-Vr),new W(0,_r,Vr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ev=new W;class tc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=ev}=s;Ka=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,Za,Ja),this._renderer.xr.enabled=Qa,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:hn,format:di,colorSpace:or,depthBuffer:!1},r=Mu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tv(s)),this._blurMaterial=nv(s,e,t)}return r}_compileMaterial(e){const t=new an(this._lodPlanes[0],e);this._renderer.compile(t,ja)}_sceneToCubeUV(e,t,n,r,s){const c=new ii(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(_u),f.toneMapping=rr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const v=new qs({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),m=new an(new Tr,v);let d=!1;const M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,d=!0):(v.color.copy(_u),d=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[x]));const A=this._cubeSize;Fo(r,_*A,x>2?A:0,A,A),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Jr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new an(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Fo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ja)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=xu[(r-s-1)%xu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new an(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*xr-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):xr;m>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);const d=[];let M=0;for(let w=0;w<xr;++w){const C=w/v,y=Math.exp(-C*C/2);d.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const _=this._sizeLods[r],A=3*_*(r>x-qr?r-x+qr:0),b=4*(this._cubeSize-_);Fo(t,A,b,3*_,2*_),c.setRenderTarget(t),c.render(f,ja)}}function tv(i){const e=[],t=[],n=[];let r=i;const s=i-qr+1+vu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-qr?c=vu[o-i+qr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,C=b>2?0:-1,y=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(y,v*g*b),x.set(h,m*g*b);const S=[b,b,b,b,b,b];_.set(S,d*g*b)}const A=new cn;A.setAttribute("position",new In(M,v)),A.setAttribute("uv",new In(x,m)),A.setAttribute("faceIndex",new In(_,d)),e.push(A),r>qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mu(i,e,t){const n=new vn(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function nv(i,e,t){const n=new Float32Array(xr),r=new W(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Su(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function yu(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function iv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===na||c===bl,u=c===Jr||c===Qr;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new tc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new tc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function rv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function sv(i,e,t,n){const r={},s=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)e.update(h[p],i.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let x=0,_=M.length;x<_;x+=3){const A=M[x+0],b=M[x+1],w=M[x+2];h.push(A,b,b,w,w,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const A=x+0,b=x+1,w=x+2;h.push(A,b,b,w,w,A)}}else return;const m=new(Ff(h)?Hf:zf)(h,1);m.version=v;const d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){const h=s.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function ov(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*o),t.update(p,n,1)}function l(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*o,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function f(h,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)l(h[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*v[M];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function av(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function lv(i,e,t){const n=new WeakMap,r=new dn;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const w=new Float32Array(A*b*4*f),C=new Of(w,A,b,f);C.type=ei,C.needsUpdate=!0;const y=_*4;for(let D=0;D<f;D++){const I=d[D],U=M[D],O=x[D],N=A*b*4*D;for(let F=0;F<I.count;F++){const ee=F*y;g===!0&&(r.fromBufferAttribute(I,F),w[N+ee+0]=r.x,w[N+ee+1]=r.y,w[N+ee+2]=r.z,w[N+ee+3]=0),v===!0&&(r.fromBufferAttribute(U,F),w[N+ee+4]=r.x,w[N+ee+5]=r.y,w[N+ee+6]=r.z,w[N+ee+7]=0),m===!0&&(r.fromBufferAttribute(O,F),w[N+ee+8]=r.x,w[N+ee+9]=r.y,w[N+ee+10]=r.z,w[N+ee+11]=O.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new Te(A,b)},n.set(a,h),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function cv(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const rh=new kn,bu=new ua(1,1),sh=new Of,oh=new $d,ah=new Wf,Eu=[],Tu=[],wu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function us(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Eu[r];if(s===void 0&&(s=new Float32Array(r),Eu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ha(i,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function hv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),bn(t,n)}}function mv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),bn(t,n)}}function gv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(yn(t,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),bn(t,n)}}function vv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function Mv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function Sv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function Ev(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function Tv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(bu.compareFunction=Nf,s=bu):s=rh,t.setTexture2D(e||s,r)}function wv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||oh,r)}function Av(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ah,r)}function Rv(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||sh,r)}function Cv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return hv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return xv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return yv;case 36295:return bv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,e){i.uniform1fv(this.addr,e)}function Dv(i,e){const t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function Lv(i,e){const t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Iv(i,e){const t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function Uv(i,e){const t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nv(i,e){const t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){const t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ov(i,e){i.uniform1iv(this.addr,e)}function Bv(i,e){i.uniform2iv(this.addr,e)}function kv(i,e){i.uniform3iv(this.addr,e)}function zv(i,e){i.uniform4iv(this.addr,e)}function Hv(i,e){i.uniform1uiv(this.addr,e)}function Vv(i,e){i.uniform2uiv(this.addr,e)}function Gv(i,e){i.uniform3uiv(this.addr,e)}function Wv(i,e){i.uniform4uiv(this.addr,e)}function Xv(i,e,t){const n=this.cache,r=e.length,s=ha(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||rh,s[o])}function $v(i,e,t){const n=this.cache,r=e.length,s=ha(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||oh,s[o])}function Yv(i,e,t){const n=this.cache,r=e.length,s=ha(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ah,s[o])}function qv(i,e,t){const n=this.cache,r=e.length,s=ha(t,r);yn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sh,s[o])}function jv(i){switch(i){case 5126:return Pv;case 35664:return Dv;case 35665:return Lv;case 35666:return Iv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Vv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return qv}}class Kv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}}class Zv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}}class Jv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Cu(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){const n=i.name,r=n.length;for(el.lastIndex=0;;){const s=el.exec(n),o=el.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Cu(t,l===void 0?new Kv(a,i,e):new Zv(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Jv(a),Cu(t,f)),t=f}}}class Ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Qv(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Pu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const e_=37297;let t_=0;function n_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Du=new At;function i_(i){Bt._getMatrix(Du,Bt.workingColorSpace,i);const e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(e),a)}else return s}function r_(i,e){const t=i_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(i,e){let t;switch(e){case Sf:t="Linear";break;case yf:t="Reinhard";break;case bf:t="Cineon";break;case la:t="ACESFilmic";break;case Tf:t="AgX";break;case wf:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new W;function o_(){Bt.getLuminanceCoefficients(Oo);const i=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function l_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ls(i){return i!==""}function Iu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(i){return i.replace(u_,h_)}const f_=new Map;function h_(i,e){let t=Ct[e];if(t===void 0){const n=f_.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}const d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(d_,p_)}function p_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Fu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function m_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function g_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function v_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qr&&(e="ENVMAP_MODE_REFRACTION"),e}function __(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function x_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=m_(t),l=g_(t),u=v_(t),f=__(t),h=x_(t),p=a_(t),g=l_(s),v=r.createProgram();let m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ls).join(`
`),d.length>0&&(d+=`
`)):(m=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),d=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?Ct.tonemapping_pars_fragment:"",t.toneMapping!==rr?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),o_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),o=nc(o),o=Iu(o,t),o=Uu(o,t),a=nc(a),a=Iu(a,t),a=Uu(a,t),o=Nu(o),a=Nu(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=M+m+o,_=M+d+a,A=Pu(r,r.VERTEX_SHADER,x),b=Pu(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(D){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(A)||"",O=r.getShaderInfoLog(b)||"",N=I.trim(),F=U.trim(),ee=O.trim();let q=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,b);else{const ve=Lu(r,A,"vertex"),Ie=Lu(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+ve+`
`+Ie)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||ee==="")&&(ae=!1);ae&&(D.diagnostics={runnable:q,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:ee,prefix:d}})}r.deleteShader(A),r.deleteShader(b),C=new Ko(r,v),y=c_(r,v)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,e_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let S_=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new b_(e),t.set(e,n)),n}}class b_{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}}function E_(i,e,t,n,r,s,o){const a=new Bf,c=new y_,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,D,I,U){const O=I.fog,N=U.geometry,F=y.isMeshStandardMaterial?I.environment:null,ee=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),q=ee&&ee.mapping===ca?ee.image.height:null,ae=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ve=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ie=ve!==void 0?ve.length:0;let Ue=0;N.morphAttributes.position!==void 0&&(Ue=1),N.morphAttributes.normal!==void 0&&(Ue=2),N.morphAttributes.color!==void 0&&(Ue=3);let nt,ze,it,K;if(ae){const me=gi[ae];nt=me.vertexShader,ze=me.fragmentShader}else nt=y.vertexShader,ze=y.fragmentShader,c.update(y),it=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const oe=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ve=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,$=!!y.map,_e=!!y.matcap,P=!!ee,we=!!y.aoMap,Re=!!y.lightMap,De=!!y.bumpMap,ye=!!y.normalMap,Ft=!!y.displacementMap,Ge=!!y.emissiveMap,gt=!!y.metalnessMap,Zt=!!y.roughnessMap,Wt=y.anisotropy>0,L=y.clearcoat>0,E=y.dispersion>0,Y=y.iridescence>0,re=y.sheen>0,ce=y.transmission>0,ne=Wt&&!!y.anisotropyMap,je=L&&!!y.clearcoatMap,xe=L&&!!y.clearcoatNormalMap,$e=L&&!!y.clearcoatRoughnessMap,Ke=Y&&!!y.iridescenceMap,he=Y&&!!y.iridescenceThicknessMap,Pe=re&&!!y.sheenColorMap,et=re&&!!y.sheenRoughnessMap,Ye=!!y.specularMap,Ce=!!y.specularColorMap,st=!!y.specularIntensityMap,k=ce&&!!y.transmissionMap,fe=ce&&!!y.thicknessMap,Se=!!y.gradientMap,Be=!!y.alphaMap,ue=y.alphaTest>0,Q=!!y.alphaHash,Xe=!!y.extensions;let ot=rr;y.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ot=i.toneMapping);const j={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:nt,fragmentShader:ze,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&U.instanceColor!==null,instancingMorph:Ve&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:or,alphaToCoverage:!!y.alphaToCoverage,map:$,matcap:_e,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:q,aoMap:we,lightMap:Re,bumpMap:De,normalMap:ye,displacementMap:h&&Ft,emissiveMap:Ge,normalMapObjectSpace:ye&&y.normalMapType===md,normalMapTangentSpace:ye&&y.normalMapType===pc,metalnessMap:gt,roughnessMap:Zt,anisotropy:Wt,anisotropyMap:ne,clearcoat:L,clearcoatMap:je,clearcoatNormalMap:xe,clearcoatRoughnessMap:$e,dispersion:E,iridescence:Y,iridescenceMap:Ke,iridescenceThicknessMap:he,sheen:re,sheenColorMap:Pe,sheenRoughnessMap:et,specularMap:Ye,specularColorMap:Ce,specularIntensityMap:st,transmission:ce,transmissionMap:k,thicknessMap:fe,gradientMap:Se,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:Be,alphaTest:ue,alphaHash:Q,combine:y.combine,mapUv:$&&v(y.map.channel),aoMapUv:we&&v(y.aoMap.channel),lightMapUv:Re&&v(y.lightMap.channel),bumpMapUv:De&&v(y.bumpMap.channel),normalMapUv:ye&&v(y.normalMap.channel),displacementMapUv:Ft&&v(y.displacementMap.channel),emissiveMapUv:Ge&&v(y.emissiveMap.channel),metalnessMapUv:gt&&v(y.metalnessMap.channel),roughnessMapUv:Zt&&v(y.roughnessMap.channel),anisotropyMapUv:ne&&v(y.anisotropyMap.channel),clearcoatMapUv:je&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&v(y.sheenRoughnessMap.channel),specularMapUv:Ye&&v(y.specularMap.channel),specularColorMapUv:Ce&&v(y.specularColorMap.channel),specularIntensityMapUv:st&&v(y.specularIntensityMap.channel),transmissionMapUv:k&&v(y.transmissionMap.channel),thicknessMapUv:fe&&v(y.thicknessMap.channel),alphaMapUv:Be&&v(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||Wt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&($||Be),fog:!!O,useFog:y.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:$&&y.map.isVideoTexture===!0&&Bt.getTransfer(y.map.colorSpace)===jt,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(y.emissiveMap.colorSpace)===jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===An,flipSided:y.side===Wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return j.vertexUv1s=l.has(1),j.vertexUv2s=l.has(2),j.vertexUv3s=l.has(3),l.clear(),j}function d(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)S.push(D),S.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(M(S,y),x(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function x(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=g[y.type];let D;if(S){const I=gi[S];D=_i.clone(I.uniforms)}else D=y.uniforms;return D}function A(y,S){let D;for(let I=0,U=u.length;I<U;I++){const O=u[I];if(O.cacheKey===S){D=O,++D.usedTimes;break}}return D===void 0&&(D=new M_(i,S,y,s),u.push(D)),D}function b(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function w(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:u,dispose:C}}function T_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function w_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ou(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,h,p,g,v,m){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),e++,d}function a(f,h,p,g,v,m){const d=o(f,h,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(f,h,p,g,v,m){const d=o(f,h,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,h){t.length>1&&t.sort(f||w_),n.length>1&&n.sort(h||Ou),r.length>1&&r.sort(h||Ou)}function u(){for(let f=e,h=i.length;f<h;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function A_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Bu,i.set(n,[o])):r>=s.length?(o=new Bu,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function R_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new tt};break;case"SpotLight":t={position:new W,direction:new W,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function C_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let P_=0;function D_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L_(i){const e=new R_,t=C_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const r=new W,s=new Tt,o=new Tt;function a(l){let u=0,f=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,M=0,x=0,_=0,A=0,b=0,w=0;l.sort(D_);for(let y=0,S=l.length;y<S;y++){const D=l[y],I=D.color,U=D.intensity,O=D.distance,N=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=I.r*U,f+=I.g*U,h+=I.b*U;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],U);w++}else if(D.isDirectionalLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,q=t.get(D);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=F,p++}else if(D.isSpotLight){const F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=O,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[v]=F;const ee=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,ee.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[v]=ee.matrix,D.castShadow){const q=t.get(D);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=N,_++}v++}else if(D.isRectAreaLight){const F=e.get(D);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=F,m++}else if(D.isPointLight){const F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){const ee=D.shadow,q=t.get(D);q.shadowIntensity=ee.intensity,q.shadowBias=ee.bias,q.shadowNormalBias=ee.normalBias,q.shadowRadius=ee.radius,q.shadowMapSize=ee.mapSize,q.shadowCameraNear=ee.camera.near,q.shadowCameraFar=ee.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=F,g++}else if(D.isHemisphereLight){const F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(U),F.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[d]=F,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==_||C.numSpotMaps!==A||C.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=_,C.numSpotMaps=A,C.numLightProbes=w,n.version=P_++)}function c(l,u){let f=0,h=0,p=0,g=0,v=0;const m=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const x=l[d];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function ku(i){const e=new L_(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function I_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ku(i),e.set(r,[a])):s>=o.length?(a=new ku(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(i,e,t){let n=new vc;const r=new Te,s=new Te,o=new dn,a=new tm({depthPacking:pd}),c=new nm,l={},u=t.maxTextureSize,f={[Mi]:Wn,[Wn]:Mi,[An]:An},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new cn;g.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new an(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let d=this.type;this.render=function(b,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(mn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=d!==Ui&&this.type===Ui,O=d===Ui&&this.type!==Ui;for(let N=0,F=b.length;N<F;N++){const ee=b[N],q=ee.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const ae=q.getFrameExtents();if(r.multiply(ae),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,q.mapSize.y=s.y)),q.map===null||U===!0||O===!0){const Ie=this.type!==Ui?{minFilter:Kt,magFilter:Kt}:{};q.map!==null&&q.map.dispose(),q.map=new vn(r.x,r.y,Ie),q.map.texture.name=ee.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const ve=q.getViewportCount();for(let Ie=0;Ie<ve;Ie++){const Ue=q.getViewport(Ie);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),I.viewport(o),q.updateMatrices(ee,Ie),n=q.getFrustum(),_(w,C,q.camera,ee,this.type)}q.isPointLightShadow!==!0&&this.type===Ui&&M(q,C),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,D)};function M(b,w){const C=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new vn(r.x,r.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,C,h,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,C,p,v,null)}function x(b,w,C,y){let S=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)S=D;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=S.uuid,U=w.uuid;let O=l[I];O===void 0&&(O={},l[I]=O);let N=O[U];N===void 0&&(N=S.clone(),O[U]=N,w.addEventListener("dispose",A)),S=N}if(S.visible=w.visible,S.wireframe=w.wireframe,y===Ui?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:f[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=C}return S}function _(b,w,C,y,S){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Ui)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=e.update(b),O=b.material;if(Array.isArray(O)){const N=U.groups;for(let F=0,ee=N.length;F<ee;F++){const q=N[F],ae=O[q.materialIndex];if(ae&&ae.visible){const ve=x(b,ae,y,S);b.onBeforeShadow(i,b,w,C,U,ve,q),i.renderBufferDirect(C,null,U,ve,b,q),b.onAfterShadow(i,b,w,C,U,ve,q)}}}else if(O.visible){const N=x(b,O,y,S);b.onBeforeShadow(i,b,w,C,U,N,null),i.renderBufferDirect(C,null,U,N,b,null),b.onAfterShadow(i,b,w,C,U,N,null)}}const I=b.children;for(let U=0,O=I.length;U<O;U++)_(I[U],w,C,y,S)}function A(b){b.target.removeEventListener("dispose",A);for(const C in l){const y=l[C],S=b.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const O_={[gl]:vl,[_l]:Sl,[xl]:yl,[Zr]:Ml,[vl]:gl,[Sl]:_l,[yl]:xl,[Ml]:Zr};function B_(i,e){function t(){let k=!1;const fe=new dn;let Se=null;const Be=new dn(0,0,0,0);return{setMask:function(ue){Se!==ue&&!k&&(i.colorMask(ue,ue,ue,ue),Se=ue)},setLocked:function(ue){k=ue},setClear:function(ue,Q,Xe,ot,j){j===!0&&(ue*=ot,Q*=ot,Xe*=ot),fe.set(ue,Q,Xe,ot),Be.equals(fe)===!1&&(i.clearColor(ue,Q,Xe,ot),Be.copy(fe))},reset:function(){k=!1,Se=null,Be.set(-1,0,0,0)}}}function n(){let k=!1,fe=!1,Se=null,Be=null,ue=null;return{setReversed:function(Q){if(fe!==Q){const Xe=e.get("EXT_clip_control");Q?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),fe=Q;const ot=ue;ue=null,this.setClear(ot)}},getReversed:function(){return fe},setTest:function(Q){Q?oe(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Q){Se!==Q&&!k&&(i.depthMask(Q),Se=Q)},setFunc:function(Q){if(fe&&(Q=O_[Q]),Be!==Q){switch(Q){case gl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case _l:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Q}},setLocked:function(Q){k=Q},setClear:function(Q){ue!==Q&&(fe&&(Q=1-Q),i.clearDepth(Q),ue=Q)},reset:function(){k=!1,Se=null,Be=null,ue=null,fe=!1}}}function r(){let k=!1,fe=null,Se=null,Be=null,ue=null,Q=null,Xe=null,ot=null,j=null;return{setTest:function(me){k||(me?oe(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(me){fe!==me&&!k&&(i.stencilMask(me),fe=me)},setFunc:function(me,qe,Ot){(Se!==me||Be!==qe||ue!==Ot)&&(i.stencilFunc(me,qe,Ot),Se=me,Be=qe,ue=Ot)},setOp:function(me,qe,Ot){(Q!==me||Xe!==qe||ot!==Ot)&&(i.stencilOp(me,qe,Ot),Q=me,Xe=qe,ot=Ot)},setLocked:function(me){k=me},setClear:function(me){j!==me&&(i.clearStencil(me),j=me)},reset:function(){k=!1,fe=null,Se=null,Be=null,ue=null,Q=null,Xe=null,ot=null,j=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,x=null,_=null,A=null,b=null,w=new tt(0,0,0),C=0,y=!1,S=null,D=null,I=null,U=null,O=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,ee=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=ee>=2);let ae=null,ve={};const Ie=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),nt=new dn().fromArray(Ie),ze=new dn().fromArray(Ue);function it(k,fe,Se,Be){const ue=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<Se;Xe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(fe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return Q}const K={};K[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(Zr),De(!1),ye(Lc),oe(i.CULL_FACE),we(mn);function oe(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function de(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ve(k,fe){return f[k]!==fe?(i.bindFramebuffer(k,fe),f[k]=fe,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Fe(k,fe){let Se=p,Be=!1;if(k){Se=h.get(fe),Se===void 0&&(Se=[],h.set(fe,Se));const ue=k.textures;if(Se.length!==ue.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Xe=ue.length;Q<Xe;Q++)Se[Q]=i.COLOR_ATTACHMENT0+Q;Se.length=ue.length,Be=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Se)}function $(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const _e={[Bi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};_e[jh]=i.MIN,_e[Kh]=i.MAX;const P={[Zh]:i.ZERO,[Jh]:i.ONE,[Qh]:i.SRC_COLOR,[zs]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[td]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Hs]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function we(k,fe,Se,Be,ue,Q,Xe,ot,j,me){if(k===mn){v===!0&&(de(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),k!==$h){if(k!==m||me!==y){if((d!==Bi||_!==Bi)&&(i.blendEquation(i.FUNC_ADD),d=Bi,_=Bi),me)switch(k){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,x=null,A=null,b=null,w.set(0,0,0),C=0,m=k,y=me}return}ue=ue||fe,Q=Q||Se,Xe=Xe||Be,(fe!==d||ue!==_)&&(i.blendEquationSeparate(_e[fe],_e[ue]),d=fe,_=ue),(Se!==M||Be!==x||Q!==A||Xe!==b)&&(i.blendFuncSeparate(P[Se],P[Be],P[Q],P[Xe]),M=Se,x=Be,A=Q,b=Xe),(ot.equals(w)===!1||j!==C)&&(i.blendColor(ot.r,ot.g,ot.b,j),w.copy(ot),C=j),m=k,y=!1}function Re(k,fe){k.side===An?de(i.CULL_FACE):oe(i.CULL_FACE);let Se=k.side===Wn;fe&&(Se=!Se),De(Se),k.blending===Hi&&k.transparent===!1?we(mn):we(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Be=k.stencilWrite;a.setTest(Be),Be&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ge(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function ye(k){k!==Wh?(oe(i.CULL_FACE),k!==D&&(k===Lc?i.cullFace(i.BACK):k===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),D=k}function Ft(k){k!==I&&(F&&i.lineWidth(k),I=k)}function Ge(k,fe,Se){k?(oe(i.POLYGON_OFFSET_FILL),(U!==fe||O!==Se)&&(i.polygonOffset(fe,Se),U=fe,O=Se)):de(i.POLYGON_OFFSET_FILL)}function gt(k){k?oe(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Zt(k){k===void 0&&(k=i.TEXTURE0+N-1),ae!==k&&(i.activeTexture(k),ae=k)}function Wt(k,fe,Se){Se===void 0&&(ae===null?Se=i.TEXTURE0+N-1:Se=ae);let Be=ve[Se];Be===void 0&&(Be={type:void 0,texture:void 0},ve[Se]=Be),(Be.type!==k||Be.texture!==fe)&&(ae!==Se&&(i.activeTexture(Se),ae=Se),i.bindTexture(k,fe||K[k]),Be.type=k,Be.texture=fe)}function L(){const k=ve[ae];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $e(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ke(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(k){nt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),nt.copy(k))}function et(k){ze.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ze.copy(k))}function Ye(k,fe){let Se=l.get(fe);Se===void 0&&(Se=new WeakMap,l.set(fe,Se));let Be=Se.get(k);Be===void 0&&(Be=i.getUniformBlockIndex(fe,k.name),Se.set(k,Be))}function Ce(k,fe){const Be=l.get(fe).get(k);c.get(fe)!==Be&&(i.uniformBlockBinding(fe,Be,k.__bindingPointIndex),c.set(fe,Be))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,ve={},f={},h=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,x=null,_=null,A=null,b=null,w=new tt(0,0,0),C=0,y=!1,S=null,D=null,I=null,U=null,O=null,nt.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:de,bindFramebuffer:Ve,drawBuffers:Fe,useProgram:$,setBlending:we,setMaterial:Re,setFlipSided:De,setCullFace:ye,setLineWidth:Ft,setPolygonOffset:Ge,setScissorTest:gt,activeTexture:Zt,bindTexture:Wt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:Y,texImage2D:Ke,texImage3D:he,updateUBOMapping:Ye,uniformBlockBinding:Ce,texStorage2D:xe,texStorage3D:$e,texSubImage2D:re,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:je,scissor:Pe,viewport:et,reset:st}}function k_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap;let f;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return p?new OffscreenCanvas(L,E):oa("canvas")}function v(L,E,Y){let re=1;const ce=Wt(L);if((ce.width>Y||ce.height>Y)&&(re=Y/Math.max(ce.width,ce.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ne=Math.floor(re*ce.width),je=Math.floor(re*ce.height);f===void 0&&(f=g(ne,je));const xe=E?g(ne,je):f;return xe.width=ne,xe.height=je,xe.getContext("2d").drawImage(L,0,0,ne,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+je+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function m(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,E,Y,re,ce=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ne=E;if(E===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),E===i.RGBA){const je=ce?ia:Bt.getTransfer(re);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=je===jt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(L,E){let Y;return L?E===null||E===sr||E===Gs?Y=i.DEPTH24_STENCIL8:E===ei?Y=i.DEPTH32F_STENCIL8:E===es&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sr||E===Gs?Y=i.DEPTH_COMPONENT24:E===ei?Y=i.DEPTH_COMPONENT32F:E===es&&(Y=i.DEPTH_COMPONENT16),Y}function A(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kt&&L.minFilter!==Bn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=L.target;E.removeEventListener("dispose",b),C(E),E.isVideoTexture&&u.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),S(E)}function C(L){const E=n.get(L);if(E.__webglInit===void 0)return;const Y=L.source,re=h.get(Y);if(re){const ce=re[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&y(L),Object.keys(re).length===0&&h.delete(Y)}n.remove(L)}function y(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const Y=L.source,re=h.get(Y);delete re[E.__cacheKey],o.memory.textures--}function S(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let ce=0;ce<E.__webglFramebuffer[re].length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[re][ce]);else i.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)i.deleteFramebuffer(E.__webglFramebuffer[re]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Y=L.textures;for(let re=0,ce=Y.length;re<ce;re++){const ne=n.get(Y[re]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Y[re])}n.remove(L)}let D=0;function I(){D=0}function U(){const L=D;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),D+=1,L}function O(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function N(L,E){const Y=n.get(L);if(L.isVideoTexture&&gt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function F(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){K(Y,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function ee(L,E){const Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){K(Y,L,E);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function q(L,E){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){oe(Y,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}const ae={[Vs]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[El]:i.MIRRORED_REPEAT},ve={[Kt]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Ie={[gd]:i.NEVER,[yd]:i.ALWAYS,[vd]:i.LESS,[Nf]:i.LEQUAL,[_d]:i.EQUAL,[Sd]:i.GEQUAL,[xd]:i.GREATER,[Md]:i.NOTEQUAL};function Ue(L,E){if(E.type===ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Bn||E.magFilter===ya||E.magFilter===fo||E.magFilter===zi||E.minFilter===Bn||E.minFilter===ya||E.minFilter===fo||E.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ae[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ve[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kt||E.minFilter!==fo&&E.minFilter!==zi||E.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function nt(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));const re=E.source;let ce=h.get(re);ce===void 0&&(ce={},h.set(re,ce));const ne=O(E);if(ne!==L.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[ne].usedTimes++;const je=ce[L.__cacheKey];je!==void 0&&(ce[L.__cacheKey].usedTimes--,je.usedTimes===0&&y(E)),L.__cacheKey=ne,L.__webglTexture=ce[ne].texture}return Y}function ze(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function it(L,E,Y,re){const ne=L.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,re,E.data);else{ne.sort((he,Pe)=>he.start-Pe.start);let je=0;for(let he=1;he<ne.length;he++){const Pe=ne[je],et=ne[he],Ye=Pe.start+Pe.count,Ce=ze(et.start,E.width,4),st=ze(Pe.start,E.width,4);et.start<=Ye+1&&Ce===st&&ze(et.start+et.count-1,E.width,4)===Ce?Pe.count=Math.max(Pe.count,et.start+et.count-Pe.start):(++je,ne[je]=et)}ne.length=je+1;const xe=i.getParameter(i.UNPACK_ROW_LENGTH),$e=i.getParameter(i.UNPACK_SKIP_PIXELS),Ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let he=0,Pe=ne.length;he<Pe;he++){const et=ne[he],Ye=Math.floor(et.start/4),Ce=Math.ceil(et.count/4),st=Ye%E.width,k=Math.floor(Ye/E.width),fe=Ce,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,st,k,fe,Se,Y,re,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ke)}}function K(L,E,Y){let re=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=i.TEXTURE_3D);const ce=nt(L,E),ne=E.source;t.bindTexture(re,L.__webglTexture,i.TEXTURE0+Y);const je=n.get(ne);if(ne.version!==je.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);const xe=Bt.getPrimaries(Bt.workingColorSpace),$e=E.colorSpace===nr?null:Bt.getPrimaries(E.colorSpace),Ke=E.colorSpace===nr||xe===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let he=v(E.image,!1,r.maxTextureSize);he=Zt(E,he);const Pe=s.convert(E.format,E.colorSpace),et=s.convert(E.type);let Ye=x(E.internalFormat,Pe,et,E.colorSpace,E.isVideoTexture);Ue(re,E);let Ce;const st=E.mipmaps,k=E.isVideoTexture!==!0,fe=je.__version===void 0||ce===!0,Se=ne.dataReady,Be=A(E,he);if(E.isDepthTexture)Ye=_(E.format===Xs,E.type),fe&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ye,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,Pe,et,null));else if(E.isDataTexture)if(st.length>0){k&&fe&&t.texStorage2D(i.TEXTURE_2D,Be,Ye,st[0].width,st[0].height);for(let ue=0,Q=st.length;ue<Q;ue++)Ce=st[ue],k?Se&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Pe,et,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,Ye,Ce.width,Ce.height,0,Pe,et,Ce.data);E.generateMipmaps=!1}else k?(fe&&t.texStorage2D(i.TEXTURE_2D,Be,Ye,he.width,he.height),Se&&it(E,he,Pe,et)):t.texImage2D(i.TEXTURE_2D,0,Ye,he.width,he.height,0,Pe,et,he.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ye,st[0].width,st[0].height,he.depth);for(let ue=0,Q=st.length;ue<Q;ue++)if(Ce=st[ue],E.format!==di)if(Pe!==null)if(k){if(Se)if(E.layerUpdates.size>0){const Xe=gu(Ce.width,Ce.height,E.format,E.type);for(const ot of E.layerUpdates){const j=Ce.data.subarray(ot*Xe/Ce.data.BYTES_PER_ELEMENT,(ot+1)*Xe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,ot,Ce.width,Ce.height,1,Pe,j)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,he.depth,Pe,Ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ye,Ce.width,Ce.height,he.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ce.width,Ce.height,he.depth,Pe,et,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ye,Ce.width,Ce.height,he.depth,0,Pe,et,Ce.data)}else{k&&fe&&t.texStorage2D(i.TEXTURE_2D,Be,Ye,st[0].width,st[0].height);for(let ue=0,Q=st.length;ue<Q;ue++)Ce=st[ue],E.format!==di?Pe!==null?k?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Ye,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Se&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ce.width,Ce.height,Pe,et,Ce.data):t.texImage2D(i.TEXTURE_2D,ue,Ye,Ce.width,Ce.height,0,Pe,et,Ce.data)}else if(E.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ye,he.width,he.height,he.depth),Se)if(E.layerUpdates.size>0){const ue=gu(he.width,he.height,E.format,E.type);for(const Q of E.layerUpdates){const Xe=he.data.subarray(Q*ue/he.data.BYTES_PER_ELEMENT,(Q+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,he.width,he.height,1,Pe,et,Xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Pe,et,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ye,he.width,he.height,he.depth,0,Pe,et,he.data);else if(E.isData3DTexture)k?(fe&&t.texStorage3D(i.TEXTURE_3D,Be,Ye,he.width,he.height,he.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Pe,et,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ye,he.width,he.height,he.depth,0,Pe,et,he.data);else if(E.isFramebufferTexture){if(fe)if(k)t.texStorage2D(i.TEXTURE_2D,Be,Ye,he.width,he.height);else{let ue=he.width,Q=he.height;for(let Xe=0;Xe<Be;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,Ye,ue,Q,0,Pe,et,null),ue>>=1,Q>>=1}}else if(st.length>0){if(k&&fe){const ue=Wt(st[0]);t.texStorage2D(i.TEXTURE_2D,Be,Ye,ue.width,ue.height)}for(let ue=0,Q=st.length;ue<Q;ue++)Ce=st[ue],k?Se&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Pe,et,Ce):t.texImage2D(i.TEXTURE_2D,ue,Ye,Pe,et,Ce);E.generateMipmaps=!1}else if(k){if(fe){const ue=Wt(he);t.texStorage2D(i.TEXTURE_2D,Be,Ye,ue.width,ue.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,et,he)}else t.texImage2D(i.TEXTURE_2D,0,Ye,Pe,et,he);m(E)&&d(re),je.__version=ne.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function oe(L,E,Y){if(E.image.length!==6)return;const re=nt(L,E),ce=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);const ne=n.get(ce);if(ce.version!==ne.__version||re===!0){t.activeTexture(i.TEXTURE0+Y);const je=Bt.getPrimaries(Bt.workingColorSpace),xe=E.colorSpace===nr?null:Bt.getPrimaries(E.colorSpace),$e=E.colorSpace===nr||je===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);const Ke=E.isCompressedTexture||E.image[0].isCompressedTexture,he=E.image[0]&&E.image[0].isDataTexture,Pe=[];for(let Q=0;Q<6;Q++)!Ke&&!he?Pe[Q]=v(E.image[Q],!0,r.maxCubemapSize):Pe[Q]=he?E.image[Q].image:E.image[Q],Pe[Q]=Zt(E,Pe[Q]);const et=Pe[0],Ye=s.convert(E.format,E.colorSpace),Ce=s.convert(E.type),st=x(E.internalFormat,Ye,Ce,E.colorSpace),k=E.isVideoTexture!==!0,fe=ne.__version===void 0||re===!0,Se=ce.dataReady;let Be=A(E,et);Ue(i.TEXTURE_CUBE_MAP,E);let ue;if(Ke){k&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,et.width,et.height);for(let Q=0;Q<6;Q++){ue=Pe[Q].mipmaps;for(let Xe=0;Xe<ue.length;Xe++){const ot=ue[Xe];E.format!==di?Ye!==null?k?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe,0,0,ot.width,ot.height,Ye,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe,st,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe,0,0,ot.width,ot.height,Ye,Ce,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe,st,ot.width,ot.height,0,Ye,Ce,ot.data)}}}else{if(ue=E.mipmaps,k&&fe){ue.length>0&&Be++;const Q=Wt(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(he){k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe[Q].width,Pe[Q].height,Ye,Ce,Pe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Pe[Q].width,Pe[Q].height,0,Ye,Ce,Pe[Q].data);for(let Xe=0;Xe<ue.length;Xe++){const j=ue[Xe].image[Q].image;k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe+1,0,0,j.width,j.height,Ye,Ce,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe+1,st,j.width,j.height,0,Ye,Ce,j.data)}}else{k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ye,Ce,Pe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,st,Ye,Ce,Pe[Q]);for(let Xe=0;Xe<ue.length;Xe++){const ot=ue[Xe];k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe+1,0,0,Ye,Ce,ot.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Xe+1,st,Ye,Ce,ot.image[Q])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),ne.__version=ce.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function de(L,E,Y,re,ce,ne){const je=s.convert(Y.format,Y.colorSpace),xe=s.convert(Y.type),$e=x(Y.internalFormat,je,xe,Y.colorSpace),Ke=n.get(E),he=n.get(Y);if(he.__renderTarget=E,!Ke.__hasExternalTextures){const Pe=Math.max(1,E.width>>ne),et=Math.max(1,E.height>>ne);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,$e,Pe,et,E.depth,0,je,xe,null):t.texImage2D(ce,ne,$e,Pe,et,0,je,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ce,he.__webglTexture,0,Ft(E)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ce,he.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(L,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const re=E.depthTexture,ce=re&&re.isDepthTexture?re.type:null,ne=_(E.stencilBuffer,ce),je=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Ft(E);Ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ne,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ne,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ne,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,L)}else{const re=E.textures;for(let ce=0;ce<re.length;ce++){const ne=re[ce],je=s.convert(ne.format,ne.colorSpace),xe=s.convert(ne.type),$e=x(ne.internalFormat,je,xe,ne.colorSpace),Ke=Ft(E);Y&&Ge(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,$e,E.width,E.height):Ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,$e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$e,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(E.depthTexture);re.__renderTarget=E,(!re.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);const ce=re.__webglTexture,ne=Ft(E);if(E.depthTexture.format===Ws)Ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(E.depthTexture.format===Xs)Ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function $(L){const E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const re=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){const ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ce)};re.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=re}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const re=L.texture.mipmaps;re&&re.length>0?Fe(E.__webglFramebuffer[0],L):Fe(E.__webglFramebuffer,L)}else if(Y){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=i.createRenderbuffer(),Ve(E.__webglDepthbuffer[re],L,!1);else{const ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}else{const re=L.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ve(E.__webglDepthbuffer,L,!1);else{const ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(L,E,Y){const re=n.get(L);E!==void 0&&de(re.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$(L)}function P(L){const E=L.texture,Y=n.get(L),re=n.get(E);L.addEventListener("dispose",w);const ce=L.textures,ne=L.isWebGLCubeRenderTarget===!0,je=ce.length>1;if(je||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=E.version,o.memory.textures++),ne){Y.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[xe]=[];for(let $e=0;$e<E.mipmaps.length;$e++)Y.__webglFramebuffer[xe][$e]=i.createFramebuffer()}else Y.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)Y.__webglFramebuffer[xe]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(je)for(let xe=0,$e=ce.length;xe<$e;xe++){const Ke=n.get(ce[xe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ge(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xe=0;xe<ce.length;xe++){const $e=ce[xe];Y.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[xe]);const Ke=s.convert($e.format,$e.colorSpace),he=s.convert($e.type),Pe=x($e.internalFormat,Ke,he,$e.colorSpace,L.isXRRenderTarget===!0),et=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Pe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Y.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let $e=0;$e<E.mipmaps.length;$e++)de(Y.__webglFramebuffer[xe][$e],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e);else de(Y.__webglFramebuffer[xe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(E)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let xe=0,$e=ce.length;xe<$e;xe++){const Ke=ce[xe],he=n.get(Ke);let Pe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Pe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,he.__webglTexture),Ue(Pe,Ke),de(Y.__webglFramebuffer,L,Ke,i.COLOR_ATTACHMENT0+xe,Pe,0),m(Ke)&&d(Pe)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),Ue(xe,E),E.mipmaps&&E.mipmaps.length>0)for(let $e=0;$e<E.mipmaps.length;$e++)de(Y.__webglFramebuffer[$e],L,E,i.COLOR_ATTACHMENT0,xe,$e);else de(Y.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,xe,0);m(E)&&d(xe),t.unbindTexture()}L.depthBuffer&&$(L)}function we(L){const E=L.textures;for(let Y=0,re=E.length;Y<re;Y++){const ce=E[Y];if(m(ce)){const ne=M(L),je=n.get(ce).__webglTexture;t.bindTexture(ne,je),d(ne),t.unbindTexture()}}}const Re=[],De=[];function ye(L){if(L.samples>0){if(Ge(L)===!1){const E=L.textures,Y=L.width,re=L.height;let ce=i.COLOR_BUFFER_BIT;const ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(L),xe=E.length>1;if(xe)for(let Ke=0;Ke<E.length;Ke++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);const $e=L.texture.mipmaps;$e&&$e.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Ke=0;Ke<E.length;Ke++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[Ke]);const he=n.get(E[Ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Y,re,0,0,Y,re,ce,i.NEAREST),c===!0&&(Re.length=0,De.length=0,Re.push(i.COLOR_ATTACHMENT0+Ke),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Re.push(ne),De.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ke=0;Ke<E.length;Ke++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,je.__webglColorRenderbuffer[Ke]);const he=n.get(E[Ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ft(L){return Math.min(r.maxSamples,L.samples)}function Ge(L){const E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gt(L){const E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Zt(L,E){const Y=L.colorSpace,re=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==or&&Y!==nr&&(Bt.getTransfer(Y)===jt?(re!==di||ce!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=ee,this.setTextureCube=q,this.rebindTextures=_e,this.setupRenderTarget=P,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ge}function z_(i,e){function t(n,r=nr){let s;const o=Bt.getTransfer(r);if(n===Gn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rf)return i.BYTE;if(n===Cf)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===sr)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Lf)return i.ALPHA;if(n===If)return i.RGB;if(n===di)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Uf)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===Xo||n===$o||n===Yo||n===qo)if(o===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===wl||n===Al||n===Rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Dl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cl||n===Pl)return o===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Il||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ll)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Yl||n===ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$l)return o===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Kl||n===Zl||n===Jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===jl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $f(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:H_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new an(new eo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends as{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new G_,d={},M=t.getContextAttributes();let x=null,_=null;const A=[],b=[],w=new Te;let C=null;const y=new ii;y.viewport=new dn;const S=new ii;S.viewport=new dn;const D=[y,S],I=new um;let U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=A[K];return oe===void 0&&(oe=new Ga,A[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=A[K];return oe===void 0&&(oe=new Ga,A[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=A[K];return oe===void 0&&(oe=new Ga,A[K]=oe),oe.getHandSpace()};function N(K){const oe=b.indexOf(K.inputSource);if(oe===-1)return;const de=A[oe];de!==void 0&&(de.update(K.inputSource,K.frame,l||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<A.length;K++){const oe=b[K];oe!==null&&(b[K]=null,A[K].disconnect(oe))}U=null,O=null,m.reset();for(const K in d)delete d[K];e.setRenderTarget(x),p=null,h=null,f=null,r=null,_=null,it.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",F),r.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ve=null,Fe=null;M.depth&&(Fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Xs:Ws,Ve=M.stencil?Gs:sr);const $={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer($),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new vn(h.textureWidth,h.textureHeight,{format:di,type:Gn,depthTexture:new ua(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new vn(p.framebufferWidth,p.framebufferHeight,{format:di,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),it.setContext(r),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(K){for(let oe=0;oe<K.removed.length;oe++){const de=K.removed[oe],Ve=b.indexOf(de);Ve>=0&&(b[Ve]=null,A[Ve].disconnect(de))}for(let oe=0;oe<K.added.length;oe++){const de=K.added[oe];let Ve=b.indexOf(de);if(Ve===-1){for(let $=0;$<A.length;$++)if($>=b.length){b.push(de),Ve=$;break}else if(b[$]===null){b[$]=de,Ve=$;break}if(Ve===-1)break}const Fe=A[Ve];Fe&&Fe.connect(de)}}const q=new W,ae=new W;function ve(K,oe,de){q.setFromMatrixPosition(oe.matrixWorld),ae.setFromMatrixPosition(de.matrixWorld);const Ve=q.distanceTo(ae),Fe=oe.projectionMatrix.elements,$=de.projectionMatrix.elements,_e=Fe[14]/(Fe[10]-1),P=Fe[14]/(Fe[10]+1),we=(Fe[9]+1)/Fe[5],Re=(Fe[9]-1)/Fe[5],De=(Fe[8]-1)/Fe[0],ye=($[8]+1)/$[0],Ft=_e*De,Ge=_e*ye,gt=Ve/(-De+ye),Zt=gt*-De;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Fe[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const Wt=_e+gt,L=P+gt,E=Ft-Zt,Y=Ge+(Ve-Zt),re=we*P/L*Wt,ce=Re*P/L*Wt;K.projectionMatrix.makePerspective(E,Y,re,ce,Wt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ie(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let oe=K.near,de=K.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(de=m.depthFar)),I.near=S.near=y.near=oe,I.far=S.far=y.far=de,(U!==I.near||O!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,O=I.far),I.layers.mask=K.layers.mask|6,y.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const Ve=K.parent,Fe=I.cameras;Ie(I,Ve);for(let $=0;$<Fe.length;$++)Ie(Fe[$],Ve);Fe.length===2?ve(I,y,S):I.projectionMatrix.copy(y.projectionMatrix),Ue(K,I,Ve)};function Ue(K,oe,de){de===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$s*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(K){return d[K]};let nt=null;function ze(K,oe){if(u=oe.getViewerPose(l||o),g=oe,u!==null){const de=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ve=!1;de.length!==I.cameras.length&&(I.cameras.length=0,Ve=!0);for(let P=0;P<de.length;P++){const we=de[P];let Re=null;if(p!==null)Re=p.getViewport(we);else{const ye=f.getViewSubImage(h,we);Re=ye.viewport,P===0&&(e.setRenderTargetTextures(_,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(_))}let De=D[P];De===void 0&&(De=new ii,De.layers.enable(P),De.viewport=new dn,D[P]=De),De.matrix.fromArray(we.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(we.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Re.x,Re.y,Re.width,Re.height),P===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ve===!0&&I.cameras.push(De)}const Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const P=f.getDepthInformation(de[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Fe&&Fe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<de.length;P++){const we=de[P].camera;if(we){let Re=d[we];Re||(Re=new $f,d[we]=Re);const De=f.getCameraImage(we);Re.sourceTexture=De}}}}for(let de=0;de<A.length;de++){const Ve=b[de],Fe=A[de];Ve!==null&&Fe!==void 0&&Fe.update(Ve,oe,l||o)}nt&&nt(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}const it=new ih;it.setAnimationLoop(ze),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}}const mr=new Si,X_=new Tt;function $_(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vf(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,M,x):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=e.get(d),x=M.envMap,_=M.envMapRotation;x&&(m.envMap.value=x,mr.copy(_),mr.x*=-1,mr.y*=-1,mr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(mr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=x*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Y_(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=r[M.id];_===void 0&&(g(M),_=u(M),r[M.id]=_,M.addEventListener("dispose",m));const A=x.program;n.updateUBOMapping(M,A);const b=e.render.frame;s[M.id]!==b&&(h(M),s[M.id]=b)}function u(M){const x=f();M.__bindingPointIndex=x;const _=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=r[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,w=_.length;b<w;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let y=0,S=C.length;y<S;y++){const D=C[y];if(p(D,b,y,A)===!0){const I=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let O=0;for(let N=0;N<U.length;N++){const F=U[N],ee=v(F);typeof F=="number"||typeof F=="boolean"?(D.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+O,D.__data)):F.isMatrix3?(D.__data[0]=F.elements[0],D.__data[1]=F.elements[1],D.__data[2]=F.elements[2],D.__data[3]=0,D.__data[4]=F.elements[3],D.__data[5]=F.elements[4],D.__data[6]=F.elements[5],D.__data[7]=0,D.__data[8]=F.elements[6],D.__data[9]=F.elements[7],D.__data[10]=F.elements[8],D.__data[11]=0):(F.toArray(D.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,x,_,A){const b=M.value,w=x+"_"+_;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const C=A[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return A[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){const x=M.uniforms;let _=0;const A=16;for(let w=0,C=x.length;w<C;w++){const y=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,D=y.length;S<D;S++){const I=y[S],U=Array.isArray(I.value)?I.value:[I.value];for(let O=0,N=U.length;O<N;O++){const F=U[O],ee=v(F),q=_%A,ae=q%ee.boundary,ve=q+ae;_+=ae,ve!==0&&A-ve<ee.storage&&(_+=A-ve),I.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=ee.storage}}}const b=_%A;return b>0&&(_+=A-b),M.__size=_,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class q_{constructor(e={}){const{canvas:t=kd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=Kn;let b=0,w=0,C=null,y=-1,S=null;const D=new dn,I=new dn;let U=null;const O=new tt(0);let N=0,F=t.width,ee=t.height,q=1,ae=null,ve=null;const Ie=new dn(0,0,F,ee),Ue=new dn(0,0,F,ee);let nt=!1;const ze=new vc;let it=!1,K=!1;const oe=new Tt,de=new W,Ve=new dn,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function _e(){return C===null?q:1}let P=n;function we(T,z){return t.getContext(T,z)}try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",ue,!1),P===null){const z="webgl2";if(P=we(z,T),P===null)throw we(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Re,De,ye,Ft,Ge,gt,Zt,Wt,L,E,Y,re,ce,ne,je,xe,$e,Ke,he,Pe,et,Ye,Ce,st;function k(){Re=new rv(P),Re.init(),Ye=new z_(P,Re),De=new Zg(P,Re,e,Ye),ye=new B_(P,Re),De.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Ft=new av(P),Ge=new T_,gt=new k_(P,Re,ye,Ge,De,Ye,Ft),Zt=new Qg(_),Wt=new iv(_),L=new dm(P),Ce=new jg(P,L),E=new sv(P,L,Ft,Ce),Y=new cv(P,E,L,Ft),he=new lv(P,De,gt),xe=new Jg(Ge),re=new E_(_,Zt,Wt,Re,De,Ce,xe),ce=new $_(_,Ge),ne=new A_,je=new I_(Re),Ke=new qg(_,Zt,Wt,ye,Y,p,c),$e=new F_(_,Y,De),st=new Y_(P,Ft,De,ye),Pe=new Kg(P,Re,Ft),et=new ov(P,Re,Ft),Ft.programs=re.programs,_.capabilities=De,_.extensions=Re,_.properties=Ge,_.renderLists=ne,_.shadowMap=$e,_.state=ye,_.info=Ft}k();const fe=new W_(_,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=Re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(F,ee,!1))},this.getSize=function(T){return T.set(F,ee)},this.setSize=function(T,z,B=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,ee=z,t.width=Math.floor(T*q),t.height=Math.floor(z*q),B===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(F*q,ee*q).floor()},this.setDrawingBufferSize=function(T,z,B){F=T,ee=z,q=B,t.width=Math.floor(T*B),t.height=Math.floor(z*B),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Ie)},this.setViewport=function(T,z,B,X){T.isVector4?Ie.set(T.x,T.y,T.z,T.w):Ie.set(T,z,B,X),ye.viewport(D.copy(Ie).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(Ue)},this.setScissor=function(T,z,B,X){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,z,B,X),ye.scissor(I.copy(Ue).multiplyScalar(q).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(T){ye.setScissorTest(nt=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){ve=T},this.getClearColor=function(T){return T.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,B=!0){let X=0;if(T){let V=!1;if(C!==null){const ie=C.texture.format;V=ie===dc||ie===hc||ie===fc}if(V){const ie=C.texture.type,pe=ie===Gn||ie===sr||ie===es||ie===Gs||ie===lc||ie===cc,Ne=Ke.getClearColor(),J=Ke.getClearAlpha(),be=Ne.r,He=Ne.g,ke=Ne.b;pe?(g[0]=be,g[1]=He,g[2]=ke,g[3]=J,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=be,v[1]=He,v[2]=ke,v[3]=J,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}z&&(X|=P.DEPTH_BUFFER_BIT),B&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ke.dispose(),ne.dispose(),je.dispose(),Ge.dispose(),Zt.dispose(),Wt.dispose(),Y.dispose(),Ce.dispose(),st.dispose(),re.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ot),fe.removeEventListener("sessionend",en),Jt.stop()};function Se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Ft.autoReset,z=$e.enabled,B=$e.autoUpdate,X=$e.needsUpdate,V=$e.type;k(),Ft.autoReset=T,$e.enabled=z,$e.autoUpdate=B,$e.needsUpdate=X,$e.type=V}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){const z=T.target;z.removeEventListener("dispose",Q),Xe(z)}function Xe(T){ot(T),Ge.remove(T)}function ot(T){const z=Ge.get(T).programs;z!==void 0&&(z.forEach(function(B){re.releaseProgram(B)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,B,X,V,ie){z===null&&(z=Fe);const pe=V.isMesh&&V.matrixWorld.determinant()<0,Ne=pt(T,z,B,X,V);ye.setMaterial(X,pe);let J=B.index,be=1;if(X.wireframe===!0){if(J=E.getWireframeAttribute(B),J===void 0)return;be=2}const He=B.drawRange,ke=B.attributes.position;let ht=He.start*be,vt=(He.start+He.count)*be;ie!==null&&(ht=Math.max(ht,ie.start*be),vt=Math.min(vt,(ie.start+ie.count)*be)),J!==null?(ht=Math.max(ht,0),vt=Math.min(vt,J.count)):ke!=null&&(ht=Math.max(ht,0),vt=Math.min(vt,ke.count));const Dt=vt-ht;if(Dt<0||Dt===1/0)return;Ce.setup(V,X,Ne,B,J);let at,_t=Pe;if(J!==null&&(at=L.get(J),_t=et,_t.setIndex(at)),V.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*_e()),_t.setMode(P.LINES)):_t.setMode(P.TRIANGLES);else if(V.isLine){let Oe=X.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*_e()),V.isLineSegments?_t.setMode(P.LINES):V.isLineLoop?_t.setMode(P.LINE_LOOP):_t.setMode(P.LINE_STRIP)}else V.isPoints?_t.setMode(P.POINTS):V.isSprite&&_t.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))_t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Oe=V._multiDrawStarts,Lt=V._multiDrawCounts,lt=V._multiDrawCount,Xt=J?L.get(J).bytesPerElement:1,zt=Ge.get(X).currentProgram.getUniforms();for(let tn=0;tn<lt;tn++)zt.setValue(P,"_gl_DrawID",tn),_t.render(Oe[tn]/Xt,Lt[tn])}else if(V.isInstancedMesh)_t.renderInstances(ht,Dt,V.count);else if(B.isInstancedBufferGeometry){const Oe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Lt=Math.min(B.instanceCount,Oe);_t.renderInstances(ht,Dt,Lt)}else _t.render(ht,Dt)};function j(T,z,B){T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Wn,T.needsUpdate=!0,le(T,z,B),T.side=Mi,T.needsUpdate=!0,le(T,z,B),T.side=An):le(T,z,B)}this.compile=function(T,z,B=null){B===null&&(B=T),d=je.get(B),d.init(z),x.push(d),B.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),T!==B&&T.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();const X=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ie=V.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){const Ne=ie[pe];j(Ne,B,V),X.add(Ne)}else j(ie,B,V),X.add(ie)}),d=x.pop(),X},this.compileAsync=function(T,z,B=null){const X=this.compile(T,z,B);return new Promise(V=>{function ie(){if(X.forEach(function(pe){Ge.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){V(T);return}setTimeout(ie,10)}Re.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let me=null;function qe(T){me&&me(T)}function Ot(){Jt.stop()}function en(){Jt.start()}const Jt=new ih;Jt.setAnimationLoop(qe),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(T){me=T,fe.setAnimationLoop(T),T===null?Jt.stop():Jt.start()},fe.addEventListener("sessionstart",Ot),fe.addEventListener("sessionend",en),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(z),z=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,z,C),d=je.get(T,x.length),d.init(z),x.push(d),oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ze.setFromProjectionMatrix(oe,xi,z.reversedDepth),K=this.localClippingEnabled,it=xe.init(this.clippingPlanes,K),m=ne.get(T,M.length),m.init(),M.push(m),fe.enabled===!0&&fe.isPresenting===!0){const ie=_.xr.getDepthSensingMesh();ie!==null&&Pn(ie,z,-1/0,_.sortObjects)}Pn(T,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,ve),$=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,$&&Ke.addToRenderList(m,T),this.info.render.frame++,it===!0&&xe.beginShadows();const B=d.state.shadowsArray;$e.render(B,T,z),it===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,V=m.transmissive;if(d.setupLights(),z.isArrayCamera){const ie=z.cameras;if(V.length>0)for(let pe=0,Ne=ie.length;pe<Ne;pe++){const J=ie[pe];Ei(X,V,T,J)}$&&Ke.render(T);for(let pe=0,Ne=ie.length;pe<Ne;pe++){const J=ie[pe];lr(m,T,J,J.viewport)}}else V.length>0&&Ei(X,V,T,z),$&&Ke.render(T),lr(m,T,z);C!==null&&w===0&&(gt.updateMultisampleRenderTarget(C),gt.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(_,T,z),Ce.resetDefaultState(),y=-1,S=null,x.pop(),x.length>0?(d=x[x.length-1],it===!0&&xe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Pn(T,z,B,X){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ze.intersectsSprite(T)){X&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(oe);const pe=Y.update(T),Ne=T.material;Ne.visible&&m.push(T,pe,Ne,B,Ve.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ze.intersectsObject(T))){const pe=Y.update(T),Ne=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ve.copy(pe.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(oe)),Array.isArray(Ne)){const J=pe.groups;for(let be=0,He=J.length;be<He;be++){const ke=J[be],ht=Ne[ke.materialIndex];ht&&ht.visible&&m.push(T,pe,ht,B,Ve.z,ke)}}else Ne.visible&&m.push(T,pe,Ne,B,Ve.z,null)}}const ie=T.children;for(let pe=0,Ne=ie.length;pe<Ne;pe++)Pn(ie[pe],z,B,X)}function lr(T,z,B,X){const V=T.opaque,ie=T.transmissive,pe=T.transparent;d.setupLightsView(B),it===!0&&xe.setGlobalState(_.clippingPlanes,B),X&&ye.viewport(D.copy(X)),V.length>0&&si(V,z,B),ie.length>0&&si(ie,z,B),pe.length>0&&si(pe,z,B),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ei(T,z,B,X){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?hn:Gn,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const ie=d.state.transmissionRenderTarget[X.id],pe=X.viewport||D;ie.setSize(pe.z*_.transmissionResolutionScale,pe.w*_.transmissionResolutionScale);const Ne=_.getRenderTarget(),J=_.getActiveCubeFace(),be=_.getActiveMipmapLevel();_.setRenderTarget(ie),_.getClearColor(O),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),$&&Ke.render(B);const He=_.toneMapping;_.toneMapping=rr;const ke=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),it===!0&&xe.setGlobalState(_.clippingPlanes,X),si(T,B,X),gt.updateMultisampleRenderTarget(ie),gt.updateRenderTargetMipmap(ie),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let vt=0,Dt=z.length;vt<Dt;vt++){const at=z[vt],_t=at.object,Oe=at.geometry,Lt=at.material,lt=at.group;if(Lt.side===An&&_t.layers.test(X.layers)){const Xt=Lt.side;Lt.side=Wn,Lt.needsUpdate=!0,no(_t,B,X,Oe,Lt,lt),Lt.side=Xt,Lt.needsUpdate=!0,ht=!0}}ht===!0&&(gt.updateMultisampleRenderTarget(ie),gt.updateRenderTargetMipmap(ie))}_.setRenderTarget(Ne,J,be),_.setClearColor(O,N),ke!==void 0&&(X.viewport=ke),_.toneMapping=He}function si(T,z,B){const X=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ie=T.length;V<ie;V++){const pe=T[V],Ne=pe.object,J=pe.geometry,be=pe.group;let He=pe.material;He.allowOverride===!0&&X!==null&&(He=X),Ne.layers.test(B.layers)&&no(Ne,z,B,J,He,be)}}function no(T,z,B,X,V,ie){T.onBeforeRender(_,z,B,X,V,ie),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(_,z,B,X,T,ie),V.transparent===!0&&V.side===An&&V.forceSinglePass===!1?(V.side=Wn,V.needsUpdate=!0,_.renderBufferDirect(B,z,X,V,T,ie),V.side=Mi,V.needsUpdate=!0,_.renderBufferDirect(B,z,X,V,T,ie),V.side=An):_.renderBufferDirect(B,z,X,V,T,ie),T.onAfterRender(_,z,B,X,V,ie)}function le(T,z,B){z.isScene!==!0&&(z=Fe);const X=Ge.get(T),V=d.state.lights,ie=d.state.shadowsArray,pe=V.state.version,Ne=re.getParameters(T,V.state,ie,z,B),J=re.getProgramCacheKey(Ne);let be=X.programs;X.environment=T.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(T.isMeshStandardMaterial?Wt:Zt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,be===void 0&&(T.addEventListener("dispose",Q),be=new Map,X.programs=be);let He=be.get(J);if(He!==void 0){if(X.currentProgram===He&&X.lightsStateVersion===pe)return Qe(T,Ne),He}else Ne.uniforms=re.getUniforms(T),T.onBeforeCompile(Ne,_),He=re.acquireProgram(Ne,J),be.set(J,He),X.uniforms=Ne.uniforms;const ke=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=xe.uniform),Qe(T,Ne),X.needsLights=ft(T),X.lightsStateVersion=pe,X.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=He,X.uniformsList=null,He}function Me(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=Ko.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Qe(T,z){const B=Ge.get(T);B.outputColorSpace=z.outputColorSpace,B.batching=z.batching,B.batchingColor=z.batchingColor,B.instancing=z.instancing,B.instancingColor=z.instancingColor,B.instancingMorph=z.instancingMorph,B.skinning=z.skinning,B.morphTargets=z.morphTargets,B.morphNormals=z.morphNormals,B.morphColors=z.morphColors,B.morphTargetsCount=z.morphTargetsCount,B.numClippingPlanes=z.numClippingPlanes,B.numIntersection=z.numClipIntersection,B.vertexAlphas=z.vertexAlphas,B.vertexTangents=z.vertexTangents,B.toneMapping=z.toneMapping}function pt(T,z,B,X,V){z.isScene!==!0&&(z=Fe),gt.resetTextureUnits();const ie=z.fog,pe=X.isMeshStandardMaterial?z.environment:null,Ne=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,J=(X.isMeshStandardMaterial?Wt:Zt).get(X.envMap||pe),be=X.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,He=!!B.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!B.morphAttributes.position,ht=!!B.morphAttributes.normal,vt=!!B.morphAttributes.color;let Dt=rr;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=_.toneMapping);const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=at!==void 0?at.length:0,Oe=Ge.get(X),Lt=d.state.lights;if(it===!0&&(K===!0||T!==S)){const nn=T===S&&X.id===y;xe.setState(X,T,nn)}let lt=!1;X.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Lt.state.version||Oe.outputColorSpace!==Ne||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==J||X.fog===!0&&Oe.fog!==ie||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==xe.numPlanes||Oe.numIntersection!==xe.numIntersection)||Oe.vertexAlphas!==be||Oe.vertexTangents!==He||Oe.morphTargets!==ke||Oe.morphNormals!==ht||Oe.morphColors!==vt||Oe.toneMapping!==Dt||Oe.morphTargetsCount!==_t)&&(lt=!0):(lt=!0,Oe.__version=X.version);let Xt=Oe.currentProgram;lt===!0&&(Xt=le(X,z,V));let zt=!1,tn=!1,_n=!1;const St=Xt.getUniforms(),un=Oe.uniforms;if(ye.useProgram(Xt.program)&&(zt=!0,tn=!0,_n=!0),X.id!==y&&(y=X.id,tn=!0),zt||S!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(P,"projectionMatrix",T.projectionMatrix),St.setValue(P,"viewMatrix",T.matrixWorldInverse);const yt=St.map.cameraPosition;yt!==void 0&&yt.setValue(P,de.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&St.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&St.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,tn=!0,_n=!0)}if(V.isSkinnedMesh){St.setOptional(P,V,"bindMatrix"),St.setOptional(P,V,"bindMatrixInverse");const nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),St.setValue(P,"boneTexture",nn.boneTexture,gt))}V.isBatchedMesh&&(St.setOptional(P,V,"batchingTexture"),St.setValue(P,"batchingTexture",V._matricesTexture,gt),St.setOptional(P,V,"batchingIdTexture"),St.setValue(P,"batchingIdTexture",V._indirectTexture,gt),St.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&St.setValue(P,"batchingColorTexture",V._colorsTexture,gt));const Qt=B.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&he.update(V,B,Xt),(tn||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,St.setValue(P,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(un.envMap.value=J,un.flipEnvMap.value=J.isCubeTexture&&J.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),tn&&(St.setValue(P,"toneMappingExposure",_.toneMappingExposure),Oe.needsLights&&ut(un,_n),ie&&X.fog===!0&&ce.refreshFogUniforms(un,ie),ce.refreshMaterialUniforms(un,X,q,ee,d.state.transmissionRenderTarget[T.id]),Ko.upload(P,Me(Oe),un,gt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ko.upload(P,Me(Oe),un,gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&St.setValue(P,"center",V.center),St.setValue(P,"modelViewMatrix",V.modelViewMatrix),St.setValue(P,"normalMatrix",V.normalMatrix),St.setValue(P,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const nn=X.uniformsGroups;for(let yt=0,Xn=nn.length;yt<Xn;yt++){const Un=nn[yt];st.update(Un,Xt),st.bind(Un,Xt)}}return Xt}function ut(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function ft(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,B){const X=Ge.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=z,Ge.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:B,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const B=Ge.get(T);B.__webglFramebuffer=z,B.__useDefaultFramebuffer=z===void 0};const Ze=P.createFramebuffer();this.setRenderTarget=function(T,z=0,B=0){C=T,b=z,w=B;let X=!0,V=null,ie=!1,pe=!1;if(T){const J=Ge.get(T);if(J.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(J.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(J.__hasExternalTextures)gt.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ke=T.depthTexture;if(J.__boundDepthTexture!==ke){if(ke!==null&&Ge.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}const be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);const He=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[z])?V=He[z][B]:V=He[z],ie=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?V=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[B]:V=He,D.copy(T.viewport),I.copy(T.scissor),U=T.scissorTest}else D.copy(Ie).multiplyScalar(q).floor(),I.copy(Ue).multiplyScalar(q).floor(),U=nt;if(B!==0&&(V=Ze),ye.bindFramebuffer(P.FRAMEBUFFER,V)&&X&&ye.drawBuffers(T,V),ye.viewport(D),ye.scissor(I),ye.setScissorTest(U),ie){const J=Ge.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,J.__webglTexture,B)}else if(pe){const J=z;for(let be=0;be<T.textures.length;be++){const He=Ge.get(T.textures[be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+be,He.__webglTexture,B,J)}}else if(T!==null&&B!==0){const J=Ge.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,J.__webglTexture,B)}y=-1},this.readRenderTargetPixels=function(T,z,B,X,V,ie,pe,Ne=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let J=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(J=J[pe]),J){ye.bindFramebuffer(P.FRAMEBUFFER,J);try{const be=T.textures[Ne],He=be.format,ke=be.type;if(!De.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-X&&B>=0&&B<=T.height-V&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ne),P.readPixels(z,B,X,V,Ye.convert(He),Ye.convert(ke),ie))}finally{const be=C!==null?Ge.get(C).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(T,z,B,X,V,ie,pe,Ne=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let J=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(J=J[pe]),J)if(z>=0&&z<=T.width-X&&B>=0&&B<=T.height-V){ye.bindFramebuffer(P.FRAMEBUFFER,J);const be=T.textures[Ne],He=be.format,ke=be.type;if(!De.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ne),P.readPixels(z,B,X,V,Ye.convert(He),Ye.convert(ke),0);const vt=C!==null?Ge.get(C).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,vt);const Dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await zd(P,Dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(ht),P.deleteSync(Dt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,B=0){const X=Math.pow(2,-B),V=Math.floor(T.image.width*X),ie=Math.floor(T.image.height*X),pe=z!==null?z.x:0,Ne=z!==null?z.y:0;gt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,pe,Ne,V,ie),ye.unbindTexture()};const kt=P.createFramebuffer(),Vt=P.createFramebuffer();this.copyTextureToTexture=function(T,z,B=null,X=null,V=0,ie=null){ie===null&&(V!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=V,V=0):ie=0);let pe,Ne,J,be,He,ke,ht,vt,Dt;const at=T.isCompressedTexture?T.mipmaps[ie]:T.image;if(B!==null)pe=B.max.x-B.min.x,Ne=B.max.y-B.min.y,J=B.isBox3?B.max.z-B.min.z:1,be=B.min.x,He=B.min.y,ke=B.isBox3?B.min.z:0;else{const Qt=Math.pow(2,-V);pe=Math.floor(at.width*Qt),Ne=Math.floor(at.height*Qt),T.isDataArrayTexture?J=at.depth:T.isData3DTexture?J=Math.floor(at.depth*Qt):J=1,be=0,He=0,ke=0}X!==null?(ht=X.x,vt=X.y,Dt=X.z):(ht=0,vt=0,Dt=0);const _t=Ye.convert(z.format),Oe=Ye.convert(z.type);let Lt;z.isData3DTexture?(gt.setTexture3D(z,0),Lt=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(gt.setTexture2DArray(z,0),Lt=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(z,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const lt=P.getParameter(P.UNPACK_ROW_LENGTH),Xt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),zt=P.getParameter(P.UNPACK_SKIP_PIXELS),tn=P.getParameter(P.UNPACK_SKIP_ROWS),_n=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,at.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,at.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,be),P.pixelStorei(P.UNPACK_SKIP_ROWS,He),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);const St=T.isDataArrayTexture||T.isData3DTexture,un=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const Qt=Ge.get(T),nn=Ge.get(z),yt=Ge.get(Qt.__renderTarget),Xn=Ge.get(nn.__renderTarget);ye.bindFramebuffer(P.READ_FRAMEBUFFER,yt.__webglFramebuffer),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Un=0;Un<J;Un++)St&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,V,ke+Un),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.get(z).__webglTexture,ie,Dt+Un)),P.blitFramebuffer(be,He,pe,Ne,ht,vt,pe,Ne,P.DEPTH_BUFFER_BIT,P.NEAREST);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ge.has(T)){const Qt=Ge.get(T),nn=Ge.get(z);ye.bindFramebuffer(P.READ_FRAMEBUFFER,kt),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,Vt);for(let yt=0;yt<J;yt++)St?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,V,ke+yt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,V),un?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,ie,Dt+yt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,ie),V!==0?P.blitFramebuffer(be,He,pe,Ne,ht,vt,pe,Ne,P.COLOR_BUFFER_BIT,P.NEAREST):un?P.copyTexSubImage3D(Lt,ie,ht,vt,Dt+yt,be,He,pe,Ne):P.copyTexSubImage2D(Lt,ie,ht,vt,be,He,pe,Ne);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else un?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Lt,ie,ht,vt,Dt,pe,Ne,J,_t,Oe,at.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,ie,ht,vt,Dt,pe,Ne,J,_t,at.data):P.texSubImage3D(Lt,ie,ht,vt,Dt,pe,Ne,J,_t,Oe,at):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,ht,vt,pe,Ne,_t,Oe,at.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,ht,vt,at.width,at.height,_t,at.data):P.texSubImage2D(P.TEXTURE_2D,ie,ht,vt,pe,Ne,_t,Oe,at);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zt),P.pixelStorei(P.UNPACK_SKIP_ROWS,tn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_n),ie===0&&z.generateMipmaps&&P.generateMipmap(Lt),ye.unbindTexture()},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,ye.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}class j_ extends om{constructor(e){super(e),this.type=hn}parse(e){const o=function(C,y){switch(C){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(y||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(y||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(y||""))}},f=function(C,y,S){y=y||1024;let I=C.pos,U=-1,O=0,N="",F=String.fromCharCode.apply(null,new Uint16Array(C.subarray(I,I+128)));for(;0>(U=F.indexOf(`
`))&&O<y&&I<C.byteLength;)N+=F,O+=F.length,I+=128,F+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(I,I+128)));return-1<U?(C.pos+=O+U+1,N+F.slice(0,U)):!1},h=function(C){const y=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let N,F;for((C.pos>=C.byteLength||!(N=f(C)))&&o(1,"no header found"),(F=N.match(y))||o(3,"bad initial token"),O.valid|=1,O.programtype=F[1],O.string+=N+`
`;N=f(C),N!==!1;){if(O.string+=N+`
`,N.charAt(0)==="#"){O.comments+=N+`
`;continue}if((F=N.match(S))&&(O.gamma=parseFloat(F[1])),(F=N.match(D))&&(O.exposure=parseFloat(F[1])),(F=N.match(I))&&(O.valid|=2,O.format=F[1]),(F=N.match(U))&&(O.valid|=4,O.height=parseInt(F[1],10),O.width=parseInt(F[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||o(3,"missing format specifier"),O.valid&4||o(3,"missing image size specifier"),O},p=function(C,y,S){const D=y;if(D<8||D>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);D!==(C[2]<<8|C[3])&&o(3,"wrong scanline width");const I=new Uint8Array(4*y*S);I.length||o(4,"unable to allocate buffer space");let U=0,O=0;const N=4*D,F=new Uint8Array(4),ee=new Uint8Array(N);let q=S;for(;q>0&&O<C.byteLength;){O+4>C.byteLength&&o(1),F[0]=C[O++],F[1]=C[O++],F[2]=C[O++],F[3]=C[O++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=D)&&o(3,"bad rgbe scanline format");let ae=0,ve;for(;ae<N&&O<C.byteLength;){ve=C[O++];const Ue=ve>128;if(Ue&&(ve-=128),(ve===0||ae+ve>N)&&o(3,"bad scanline data"),Ue){const nt=C[O++];for(let ze=0;ze<ve;ze++)ee[ae++]=nt}else ee.set(C.subarray(O,O+ve),ae),ae+=ve,O+=ve}const Ie=D;for(let Ue=0;Ue<Ie;Ue++){let nt=0;I[U]=ee[Ue+nt],nt+=D,I[U+1]=ee[Ue+nt],nt+=D,I[U+2]=ee[Ue+nt],nt+=D,I[U+3]=ee[Ue+nt],U+=4}q--}return I},g=function(C,y,S,D){const I=C[y+3],U=Math.pow(2,I-128)/255;S[D+0]=C[y+0]*U,S[D+1]=C[y+1]*U,S[D+2]=C[y+2]*U,S[D+3]=1},v=function(C,y,S,D){const I=C[y+3],U=Math.pow(2,I-128)/255;S[D+0]=So.toHalfFloat(Math.min(C[y+0]*U,65504)),S[D+1]=So.toHalfFloat(Math.min(C[y+1]*U,65504)),S[D+2]=So.toHalfFloat(Math.min(C[y+2]*U,65504)),S[D+3]=So.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const d=h(m),M=d.width,x=d.height,_=p(m.subarray(m.pos),M,x);let A,b,w;switch(this.type){case ei:w=_.length/4;const C=new Float32Array(w*4);for(let S=0;S<w;S++)g(_,S*4,C,S*4);A=C,b=ei;break;case hn:w=_.length/4;const y=new Uint16Array(w*4);for(let S=0;S<w;S++)v(_,S*4,y,S*4);A=y,b=hn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:M,height:x,data:A,header:d.string,gamma:d.gamma,exposure:d.exposure,type:b}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case ei:case hn:o.colorSpace=or,o.minFilter=Bn,o.magFilter=Bn,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}}const R=256,Yr=2,Zo=2,zu=4,Hu=4,Vu=4,Gu=4,Ss=4,tl=8,Ni="'Noto Sans KR','Noto Sans CJK KR','Malgun Gothic','Apple SD Gothic Neo','NanumGothic',sans-serif";function Tc(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Rn(i=R,e=R){const t=document.createElement("canvas");return t.width=i,t.height=e,t}function Nt(i,e){const t=Math.round(sa.clamp(i,0,1)*255),n=Math.round(sa.clamp(e,0,1)*255);return`rgb(255,${t},${n})`}function Js(i,e=2.2,t=null){const n=i.width,r=i.height,s=i.getContext("2d").getImageData(0,0,n,r).data,o=Rn(n,r),a=o.getContext("2d"),c=a.createImageData(n,r),l=t?.cols||1,u=t?.rows||1,f=n/l,h=r/u,p=(g,v)=>(g%v+v)%v;for(let g=0;g<r;g++){const v=g*n,m=Math.min(u-1,Math.floor(g/h)),d=t?Math.floor(m*h):0,M=t?Math.floor((m+1)*h)-1:r-1,x=Math.max(d,g-1)*n,_=Math.min(M,g+1)*n;for(let A=0;A<n;A++){let b,w;if(t){const U=Math.min(l-1,Math.floor(A/f)),O=Math.floor(U*f),N=Math.floor((U+1)*f)-1,F=Math.max(O,A-1),ee=Math.min(N,A+1);b=(s[(v+ee)*4]-s[(v+F)*4])/255,w=(s[(_+A)*4]-s[(x+A)*4])/255}else{const U=p(A+1,n),O=p(A-1,n),N=p(g+1,r),F=p(g-1,r);b=(s[(v+U)*4]-s[(v+O)*4])/255,w=(s[(N*n+A)*4]-s[(F*n+A)*4])/255}let C=-b*e,y=w*e,S=1;const D=Math.hypot(C,y,S)||1;C/=D,y/=D,S/=D;const I=(g*n+A)*4;c.data[I]=Math.round((C*.5+.5)*255),c.data[I+1]=Math.round((y*.5+.5)*255),c.data[I+2]=Math.round((S*.5+.5)*255),c.data[I+3]=255}}return a.putImageData(c,0,0),o}function tr(i,e,t,n,r,s=.08,o=255,a=0){for(let c=0;c<r;c++){const l=n()*e,u=n()*t,f=.6+n()*1.8,h=n()>.5;i.fillStyle=h?`rgba(${o},${o},${o},${s*n()})`:`rgba(${a},${a},${a},${s*n()})`,i.fillRect(l,u,f,f)}}function Fi(i,e,{srgb:t=!1,repeat:n=!0}={}){const r=new xp(i);return t&&(r.colorSpace=Kn),n?(r.wrapS=Vs,r.wrapT=Vs):(r.wrapS=hi,r.wrapT=hi),r.magFilter=Bn,r.minFilter=zi,r.generateMipmaps=!0,r.anisotropy=Math.min(16,e?.capabilities?.getMaxAnisotropy?.()||1),r.needsUpdate=!0,r}function K_(){const i=Rn(),e=Rn(),t=Rn();return{A:i,H:e,O:t,a:i.getContext("2d"),h:e.getContext("2d"),o:t.getContext("2d")}}function qt(i,e,t=185,n=.86,r=0){i.a.fillStyle=e,i.a.fillRect(0,0,R,R),i.h.fillStyle=`rgb(${t},${t},${t})`,i.h.fillRect(0,0,R,R),i.o.fillStyle=Nt(n,r),i.o.fillRect(0,0,R,R)}function Gr(i,e,t=32,n=16){const r=i.a,s=i.h;for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<R+t;l+=t){const u=l+c,f=e();f>.5?r.fillStyle=`rgba(255,255,255,${.02+f*.08})`:r.fillStyle=`rgba(55,40,28,${.03+(1-f)*.1})`,r.fillRect(u+1.5,a+1.5,t-3,n-3);const h=Math.round(150+e()*70);s.fillStyle=`rgb(${h},${h},${h})`,s.fillRect(u+1.5,a+1.5,t-3,n-3)}r.fillStyle="rgba(52,46,40,0.5)",r.fillRect(0,a,R,2),s.fillStyle="rgb(78,78,78)",s.fillRect(0,a,R,2)}for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<R+c;l+=t)r.fillStyle="rgba(52,46,40,0.45)",r.fillRect(l,a,1.6,n),s.fillStyle="rgb(84,84,84)",s.fillRect(l,a,1.6,n)}}function Wu(i,e,t=32,n=.32){const r=i.a,s=i.h;for(let o=0;o<R;o+=t)for(let a=0;a<R;a+=t){const c=e();r.fillStyle=c>.5?`rgba(255,255,255,${.02+c*.06})`:`rgba(40,44,48,${.02+(1-c)*.08})`,r.fillRect(a+1,o+1,t-2,t-2);const l=Math.round(150+e()*60);s.fillStyle=`rgb(${l},${l},${l})`,s.fillRect(a+1,o+1,t-2,t-2)}r.fillStyle=`rgba(60,62,60,${n})`,s.fillStyle="rgb(82,82,82)";for(let o=0;o<R;o+=t)r.fillRect(0,o,R,2),s.fillRect(0,o,R,2);for(let o=0;o<R;o+=t)r.fillRect(o,0,2,R),s.fillRect(o,0,2,R)}function ys(i,e,t=64,n=32){const r=i.a,s=i.h;for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=-t;l<R+t;l+=t){const u=e();r.fillStyle=u>.5?`rgba(255,255,255,${.02+u*.07})`:`rgba(60,55,48,${.03+(1-u)*.09})`,r.fillRect(l+c+2,a+2,t-4,n-4);const f=Math.round(140+e()*65);s.fillStyle=`rgb(${f},${f},${f})`,s.fillRect(l+c+2,a+2,t-4,n-4)}r.fillStyle="rgba(88,82,72,0.4)",r.fillRect(0,a,R,2),s.fillStyle="rgb(72,72,72)",s.fillRect(0,a,R,2)}for(let o=0;o*n<R;o++){const a=o*n,c=o%2?t/2:0;for(let l=c;l<R+c;l+=t)r.fillStyle="rgba(88,82,72,0.35)",r.fillRect(l,a,2,n),s.fillStyle="rgb(80,80,80)",s.fillRect(l,a,2,n)}}function Wr(i,e,t=128,n=!0){const r=i.a,s=i.h;for(let o=0;o<26;o++){const a=e()*R,c=e()*R,l=12+e()*38;r.fillStyle=e()>.5?"rgba(255,252,245,0.08)":"rgba(80,74,66,0.06)",r.beginPath(),r.arc(a,c,l,0,Math.PI*2),r.fill()}if(n){r.strokeStyle="rgba(92,86,76,0.32)",r.lineWidth=2,s.strokeStyle="rgb(95,95,95)",s.lineWidth=2;for(let o=0;o<R;o+=t)r.beginPath(),r.moveTo(0,o),r.lineTo(R,o),r.stroke(),r.beginPath(),r.moveTo(o,0),r.lineTo(o,R),r.stroke(),s.beginPath(),s.moveTo(0,o),s.lineTo(R,o),s.stroke(),s.beginPath(),s.moveTo(o,0),s.lineTo(o,R),s.stroke()}}function Xu(i,e){const t=i.a,n=i.h;for(let r=0;r<R;r+=16)t.fillStyle="rgba(255,255,255,0.14)",t.fillRect(r,0,6,R),t.fillStyle="rgba(30,36,40,0.18)",t.fillRect(r+10,0,5,R),n.fillStyle="rgb(226,226,226)",n.fillRect(r,0,6,R),n.fillStyle="rgb(134,134,134)",n.fillRect(r+10,0,5,R);for(let r=0;r<16;r++)t.fillStyle=`rgba(70,64,56,${.04+e()*.05})`,t.fillRect(e()*R,0,3+e()*5,R)}function ni(i,e){const t=i.a;for(let n=0;n<10;n++){const r=e()*R,s=4+e()*10,o=90+e()*110,a=t.createLinearGradient(0,o,0,R);a.addColorStop(0,"rgba(54,48,40,0)"),a.addColorStop(.3,`rgba(54,48,40,${.035+e()*.05})`),a.addColorStop(1,"rgba(40,36,30,0.02)"),t.fillStyle=a,t.fillRect(r,o,s,R-o)}}function Ut(i,e,t,n,r,s={}){const{a:o,h:a,o:c}=i,l=s.frameW??6,u=s.frame??"#4a4138",f=s.frameHi??"#8d8475",h=s.mullionsX??1,p=s.mullionsY??0,g=s.glass??["#9cb7cf","#587792","#31485c"];o.fillStyle=u,o.fillRect(e-l,t-l,n+2*l,r+2*l),o.fillStyle=f,o.fillRect(e-l,t-l,n+2*l,2),o.fillRect(e-l,t-l,2,r+2*l);const v=o.createLinearGradient(0,t,0,t+r);v.addColorStop(0,g[0]),v.addColorStop(.45,g[1]),v.addColorStop(1,g[2]),o.fillStyle=v,o.fillRect(e,t,n,r),o.save(),o.beginPath(),o.rect(e,t,n,r),o.clip(),o.globalAlpha=.16,o.fillStyle="#eaf4ff";const m=e+n*(.12+(s.streak??.18)*n);if(o.beginPath(),o.moveTo(m,t),o.lineTo(m+n*.22,t),o.lineTo(m-n*.14,t+r),o.lineTo(m-n*.36,t+r),o.closePath(),o.fill(),o.globalAlpha=.12,o.fillStyle="#0b1723",o.fillRect(e,t+r*.7,n,r*.3),s.warm){const d=o.createLinearGradient(0,t,0,t+r);d.addColorStop(0,"rgba(247,214,154,0.72)"),d.addColorStop(.5,"rgba(208,142,74,0.5)"),d.addColorStop(1,"rgba(92,58,34,0.5)"),o.fillStyle=d,o.fillRect(e,t,n,r),o.globalAlpha=.35,o.fillStyle="#3a2a1c";for(let M=t+r*.4;M<t+r;M+=26)o.fillRect(e+4,M,n-8,3)}if(o.restore(),c.fillStyle=Nt(.46,.38),c.fillRect(e-l,t-l,n+2*l,r+2*l),c.fillStyle=Nt(.08,.65),c.fillRect(e,t,n,r),s.blinds){const d=r*(.26+(s.blindDepth??.2)*.25);o.fillStyle=s.blindColor||"rgba(226,224,216,0.8)",o.fillRect(e,t,n,d);for(let M=t+4;M<t+d;M+=7)o.fillStyle="rgba(74,80,86,0.32)",o.fillRect(e,M,n,1.6);c.fillStyle=Nt(.55,.1),c.fillRect(e,t,n,d)}if(s.curtain){o.fillStyle=s.curtain;const d=n*.23;o.fillRect(e,t,d,r),o.fillRect(e+n-d,t,d,r),o.fillStyle="rgba(60,48,36,0.18)";for(let M=1;M<4;M++)o.fillRect(e+d*M/4,t,2,r),o.fillRect(e+n-d+d*M/4,t,2,r);c.fillStyle=Nt(.85,0),c.fillRect(e,t,d,r),c.fillRect(e+n-d,t,d,r)}o.fillStyle=u;for(let d=1;d<=h;d++){const M=e+n*d/(h+1);o.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);o.fillRect(e,M-l/2,n,l-1)}c.fillStyle=Nt(.46,.38);for(let d=1;d<=h;d++){const M=e+n*d/(h+1);c.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);c.fillRect(e,M-l/2,n,l-1)}a.fillStyle="rgb(54,54,54)",a.fillRect(e,t,n,r),a.fillStyle="rgb(208,208,208)",a.fillRect(e-l,t-l,n+2*l,4),a.fillRect(e-l,t-l,4,r+2*l),a.fillRect(e+n+l-4,t-l,4,r+2*l),a.fillRect(e-l,t+r+l-4,n+2*l,4);for(let d=1;d<=h;d++){const M=e+n*d/(h+1);a.fillStyle="rgb(196,196,196)",a.fillRect(M-l/2,t,l-1,r)}for(let d=1;d<=p;d++){const M=t+r*d/(p+1);a.fillStyle="rgb(196,196,196)",a.fillRect(e,M-l/2,n,l-1)}if(s.sill!==!1&&(o.fillStyle=s.sillColor||"#b8ae9e",o.fillRect(e-l-4,t+r+l,n+2*l+8,7),o.fillStyle="rgba(36,30,24,0.24)",o.fillRect(e-l-4,t+r+l+7,n+2*l+8,5),a.fillStyle="rgb(224,224,224)",a.fillRect(e-l-4,t+r+l,n+2*l+8,7),c.fillStyle=Nt(.72,.05),c.fillRect(e-l-4,t+r+l,n+2*l+8,7)),s.ac){let x=e+n-44+4,_=t+r+l+16;if(_+32>R-8&&(_=Math.max(t+6,t+r-32-8),x=e>62?e-l-44-6:e+n+l+4),x>=4&&x+44<=R-4){o.fillStyle="rgba(30,26,22,0.25)",o.fillRect(x+3,_+4,44,32),o.fillStyle="#dddcd6",o.fillRect(x,_,44,32),o.fillStyle="#b9b9b3",o.fillRect(x+2,_+2,40,3),o.strokeStyle="rgba(70,74,78,0.6)",o.lineWidth=1.6;for(let A=_+9;A<_+32-4;A+=5)o.beginPath(),o.moveTo(x+6,A),o.lineTo(x+44-6,A),o.stroke();o.beginPath(),o.arc(x+44-12,_+32/2+1,7,0,Math.PI*2),o.stroke(),a.fillStyle="rgb(225,225,225)",a.fillRect(x,_,44,32),c.fillStyle=Nt(.42,.35),c.fillRect(x,_,44,32)}}}const Bo="#e1ddd5",Xr="#eae4dd",$u="#e7e4dd",bs="#e7e1d6",nl="#e4dfd5",Yu="#d6dade";function Z_(i,e,t){const n=K_(),{a:r,h:s,o}=n;if(i==="office")if(e===0)qt(n,"#4f585f",175,.46,.38),Ut(n,12,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.45,blindDepth:.2,warm:t()>.78,sill:!1,streak:t()}),Ut(n,134,14,110,200,{frame:"#3c444b",frameHi:"#7f8991",frameW:5,mullionsX:0,mullionsY:1,blinds:t()>.55,blindDepth:.3,warm:t()>.74,sill:!1,streak:t()}),r.fillStyle="rgba(38,45,52,0.42)",r.fillRect(0,222,R,34),s.fillStyle="rgb(150,150,150)",s.fillRect(0,222,R,34),o.fillStyle=Nt(.32,.55),o.fillRect(0,222,R,34),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(126,0,4,222);else if(e===1)qt(n,Bo,182,.84,0),Wr(n,t,128,!0),r.fillStyle="rgba(255,255,255,0.12)",r.fillRect(0,24,R,4),Ut(n,22,70,212,112,{frame:"#454d54",frameHi:"#9aa3a8",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.35,blindDepth:.35,curtain:t()>.7?"rgba(236,228,208,0.5)":null,sillColor:"#a9a69e",ac:t()>.45,warm:t()>.86}),r.fillStyle="rgba(78,82,84,0.25)",r.fillRect(0,224,R,32),s.fillStyle="rgb(110,110,110)",s.fillRect(0,224,R,4),ni(n,t);else if(e===2){qt(n,Yu,178,.5,.36);for(let a=0;a<R;a+=64)r.fillStyle="rgba(40,46,52,0.1)",r.fillRect(a,0,3,R),s.fillStyle="rgb(150,150,150)",s.fillRect(a,0,3,R);Ut(n,26,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,blindDepth:.22,warm:t()>.8,sill:!1}),Ut(n,138,22,92,210,{frame:"#363d43",frameHi:"#7d8a94",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.6,blindDepth:.15,warm:t()>.72,sill:!1}),r.fillStyle="rgba(30,34,38,0.3)",r.fillRect(0,0,R,8),r.fillRect(0,R-8,R,8)}else qt(n,nl,188,.82,0),ys(n,t,64,32),Ut(n,40,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.55?"rgba(232,222,202,0.48)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.88}),Ut(n,150,44,68,142,{frame:"#4c4136",frameHi:"#93826d",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.35,curtain:t()>.6?"rgba(226,218,202,0.42)":null,sillColor:"#c0b6a4",ac:!1,warm:t()>.85}),ni(n,t);else if(i==="commercial")e===0?(qt(n,Xr,180,.9,0),Gr(n,t,32,16),Ut(n,30,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.4,blindDepth:.3,curtain:t()>.6?"rgba(238,230,214,0.5)":null,sillColor:"#c5b8a2",ac:t()>.35,warm:t()>.86}),Ut(n,138,40,78,142,{frame:"#463b32",frameHi:"#8f8071",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.55,blindDepth:.2,curtain:t()>.5?"rgba(236,226,208,0.45)":null,sillColor:"#c5b8a2",ac:!1,warm:t()>.8}),r.fillStyle="rgba(92,84,72,0.25)",r.fillRect(0,224,R,6),ni(n,t)):e===1?(qt(n,$u,184,.78,0),Wu(n,t,32,.32),Ut(n,28,46,196,126,{frame:"#636b70",frameHi:"#b9c0c4",frameW:6,mullionsX:2,mullionsY:0,blinds:t()>.5,blindDepth:.22,curtain:t()>.5?"rgba(240,232,214,0.45)":null,sillColor:"#b9b6ae",ac:t()>.3,warm:t()>.84}),r.fillStyle="#7c8287",r.fillRect(244,0,6,R),s.fillStyle="rgb(215,215,215)",s.fillRect(244,0,6,R),ni(n,t)):e===2?(qt(n,bs,182,.88,0),Wr(n,t,128,!1),Ut(n,30,44,96,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.6,curtain:"rgba(244,236,216,0.5)",sillColor:"#cfc5b1",ac:t()>.4,warm:t()>.86}),Ut(n,152,44,72,144,{frame:"#d8d0bf",frameHi:"#f6f2e8",frameW:7,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,226,200,0.48)":null,sillColor:"#cfc5b1",warm:t()>.84}),r.fillStyle="rgba(110,100,84,0.16)",r.fillRect(0,11,R,5),ni(n,t)):(qt(n,"#dfddd7",182,.82,0),r.fillStyle="rgba(70,78,86,0.4)",r.fillRect(16,20,224,34),s.fillStyle="rgb(190,190,190)",s.fillRect(16,20,224,34),Ut(n,16,54,224,140,{frame:"#4e555b",frameHi:"#9a9fa4",frameW:6,mullionsX:3,mullionsY:0,blinds:t()>.4,blindDepth:.34,warm:t()>.8,curtain:t()>.65?"rgba(240,231,212,0.4)":null}),r.fillStyle="rgba(96,92,84,0.28)",r.fillRect(0,206,R,16),ni(n,t));else if(i==="apartment")if(e===0){qt(n,bs,184,.86,0),r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(0,0,R,18),r.fillStyle="rgba(92,82,68,0.22)",r.fillRect(0,R-42,R,16),s.fillStyle="rgb(220,220,220)",s.fillRect(0,0,R,14),s.fillRect(0,R-42,R,12),Ut(n,50,40,156,128,{frame:"#e4dccb",frameHi:"#faf7ee",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.35?"rgba(244,236,218,0.52)":null,blinds:!1,sillColor:"#c8bca7",ac:t()>.42,warm:t()>.87}),r.fillStyle="#7d766a",r.fillRect(8,176,R-16,4);for(let a=14;a<R-10;a+=17)r.fillRect(a,176,2.4,46);s.fillStyle="rgb(212,212,212)",s.fillRect(8,176,R-16,4)}else if(e===1)qt(n,Bo,182,.85,0),Wr(n,t,128,!0),Ut(n,18,66,220,106,{frame:"#d9d2c3",frameHi:"#f5f1e6",frameW:7,mullionsX:2,mullionsY:0,curtain:t()>.3?"rgba(240,232,212,0.48)":null,blinds:t()>.6,sillColor:"#bfb6a4",ac:t()>.4,warm:t()>.9}),r.fillStyle="rgba(86,78,66,0.2)",r.fillRect(0,0,R,14),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,R,12);else if(e===2){qt(n,$u,182,.8,0),Wu(n,t,32,.22),Ut(n,34,40,108,132,{frame:"#e2dbce",frameHi:"#f8f5ec",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(242,234,214,0.5)",sillColor:"#c4bba8",warm:t()>.86}),Ut(n,164,40,58,184,{frame:"#5c6470",frameHi:"#a8b0b8",frameW:5,mullionsX:0,mullionsY:1,glass:["#a9c1d4","#65849c","#3c5568"],sill:!1,blinds:!1}),r.fillStyle="#8a8377",r.fillRect(12,232,R-24,4);for(let a=18;a<R-12;a+=16)r.fillRect(a,196,2.4,36);r.fillRect(12,194,R-24,4)}else qt(n,bs,184,.88,0),Ut(n,28,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,curtain:"rgba(240,230,208,0.48)",sillColor:"#c7bba5",ac:t()>.3,warm:t()>.87}),Ut(n,144,48,84,130,{frame:"#dcd5c6",frameHi:"#f7f4eb",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(236,228,212,0.42)":null,sillColor:"#c7bba5",warm:t()>.85}),ni(n,t);else if(i==="house")e===0?(qt(n,Xr,180,.9,0),Gr(n,t,24,12),Ut(n,74,54,108,122,{frame:"#e9e4d8",frameHi:"#fbf9f2",frameW:7,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.5)":null,sillColor:"#cfc6b5",ac:t()>.4,warm:t()>.85}),r.fillStyle="#8a7b68",r.fillRect(58,188,140,7),s.fillStyle="rgb(220,220,220)",s.fillRect(58,188,140,7),ni(n,t)):e===1?(qt(n,bs,184,.9,0),Wr(n,t,128,!1),Ut(n,48,50,160,120,{frame:"#777c7f",frameHi:"#b9bfc2",frameW:6,mullionsX:1,mullionsY:0,blinds:t()>.5,blindDepth:.32,curtain:t()>.5?"rgba(242,232,210,0.45)":null,sillColor:"#bdb5a6",ac:t()>.35,warm:t()>.84}),r.fillStyle="rgba(84,78,68,0.2)",r.fillRect(0,R-14,R,14),ni(n,t)):e===2?(qt(n,Bo,183,.88,0),ys(n,t,64,32),Ut(n,28,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.4?"rgba(238,230,212,0.45)":null,sillColor:"#b9b2a4",ac:t()>.45,warm:t()>.84}),Ut(n,148,54,76,112,{frame:"#4b4640",frameHi:"#8d867d",frameW:5,mullionsX:1,mullionsY:1,blinds:t()>.35,sillColor:"#b9b2a4",warm:t()>.88}),r.fillStyle="rgba(120,132,140,0.28)",r.fillRect(0,196,R,8),ni(n,t)):(qt(n,Xr,180,.9,0),Gr(n,t,32,16),r.fillStyle="rgba(105,96,84,0.28)",r.fillRect(0,184,R,22),s.fillStyle="rgb(150,150,150)",s.fillRect(0,184,R,22),Ut(n,72,48,112,108,{frame:"#e4dfd3",frameHi:"#f9f6ee",frameW:6,mullionsX:1,mullionsY:1,curtain:t()>.4?"rgba(244,234,214,0.55)":null,sillColor:"#c6bca9",warm:t()>.86}),r.fillStyle="#8e8371",r.fillRect(58,170,142,6),r.fillStyle="#5a6166",r.fillRect(198,196,38,56),ni(n,t));else if(i==="hanok"){qt(n,"#e8e1d3",184,.9,0);const a=e===3?"#4f3424":"#5b3c2a";if(e===0||e===3){r.fillStyle=a,r.fillRect(0,0,20,R),r.fillRect(R-20,0,20,R),r.fillStyle="#6b4630",r.fillRect(0,0,R,18),r.fillRect(0,R-22,R,22),s.fillStyle="rgb(210,210,210)",s.fillRect(0,0,20,R),s.fillRect(R-20,0,20,R),o.fillStyle=Nt(.62,.02),o.fillRect(0,0,20,R),o.fillRect(R-20,0,20,R);const c=28,l=28,u=200,f=196;r.fillStyle=a,r.fillRect(c,l,u,f),r.fillStyle="#f1e9d9",r.fillRect(c+7,l+7,u-14,f-14),r.strokeStyle=e===3?"#4a3022":"#60412c",r.lineWidth=5;for(let h=c+7;h<=c+u-7;h+=25)r.beginPath(),r.moveTo(h,l+7),r.lineTo(h,l+f-7),r.stroke();for(let h=l+7;h<=l+f-7;h+=24)r.beginPath(),r.moveTo(c+7,h),r.lineTo(c+u-7,h),r.stroke();r.fillStyle=a,r.fillRect(c+u/2-5,l,10,f),s.fillStyle="rgb(64,64,64)",s.fillRect(c+7,l+7,u-14,f-14),s.fillStyle="rgb(206,206,206)";for(let h=c+7;h<=c+u-7;h+=25)s.fillRect(h-3,l+7,6,f-14);for(let h=l+7;h<=l+f-7;h+=24)s.fillRect(c+7,h-3,u-14,6);o.fillStyle=Nt(.9,0),o.fillRect(c+9,l+9,u-18,f-18)}else r.fillStyle=a,r.fillRect(0,0,R,22),r.fillRect(0,R-24,R,16),r.fillRect(0,102,R,12),r.fillRect(0,0,16,R),r.fillRect(R-16,0,16,R),e===2&&(r.fillStyle="rgba(120,112,100,0.24)",r.fillRect(0,R-70,R,46),ys(n,t,64,32),r.fillStyle="rgba(232,225,211,0.72)",r.fillRect(16,22,R-32,106)),s.fillStyle="rgb(205,205,205)",s.fillRect(0,0,R,22),s.fillRect(0,0,16,R),s.fillRect(R-16,0,16,R),Ut(n,64,132,128,84,{frame:a,frameHi:"#8a6a4e",frameW:5,mullionsX:3,mullionsY:2,glass:["#e8dfcd","#cdbfa5","#9d8c72"],sill:!1,warm:!1})}else if(i==="church")if(e===0){qt(n,nl,188,.88,0),ys(n,t,64,32);const a=90,c=76,l=36,u=196,f=(p,g=0)=>{p.beginPath(),p.moveTo(a-g,l+u),p.lineTo(a-g,l+c/2),p.arc(a+c/2,l+c/2,c/2+g,Math.PI,0),p.lineTo(a+c+g,l+u),p.closePath()};r.fillStyle="#6f675b",f(r,9),r.fill(),s.fillStyle="rgb(214,214,214)",f(s,9),s.fill();const h=r.createLinearGradient(a,l,a,l+u);h.addColorStop(0,"#6d8fb0"),h.addColorStop(.5,"#4a6582"),h.addColorStop(1,"#8a5560"),r.fillStyle=h,f(r,0),r.fill(),r.strokeStyle="#5f574b",r.lineWidth=4,r.beginPath(),r.moveTo(a+c/2,l+2),r.lineTo(a+c/2,l+u),r.moveTo(a,l+106),r.lineTo(a+c,l+106),r.stroke(),s.fillStyle="rgb(60,60,60)",f(s,0),s.fill(),o.fillStyle=Nt(.14,.45),f(o,0),o.fill()}else if(e===1)qt(n,"#e9e5dc",186,.9,0),r.fillStyle="rgba(92,88,78,0.35)",r.fillRect(0,0,R,12),r.fillRect(0,R-16,R,16),Ut(n,82,32,92,180,{frame:"#6f6a61",frameHi:"#a9a49a",frameW:6,mullionsX:1,mullionsY:2,glass:["#7d9db9","#4f6d8b","#6a5260"],sill:!1,warm:t()>.7}),r.fillStyle="rgba(120,110,96,0.15)",r.fillRect(0,224,R,32);else if(e===2)qt(n,Xr,181,.9,0),Gr(n,t,32,16),Ut(n,80,30,96,188,{frame:"#40362f",frameHi:"#82766b",frameW:6,mullionsX:1,mullionsY:3,glass:["#85a6bf","#56728b","#3d4e5e"],sill:!1,warm:t()>.75});else{qt(n,nl,188,.86,0),ys(n,t,64,32),r.fillStyle="#6e675c",r.beginPath(),r.arc(128,128,74,0,Math.PI*2),r.fill(),s.fillStyle="rgb(208,208,208)",s.beginPath(),s.arc(128,128,74,0,Math.PI*2),s.fill();const a=r.createRadialGradient(128,128,8,128,128,62);a.addColorStop(0,"#8faac0"),a.addColorStop(1,"#46607a"),r.fillStyle=a,r.beginPath(),r.arc(128,128,62,0,Math.PI*2),r.fill(),r.strokeStyle="#5d574e",r.lineWidth=4,r.beginPath(),r.moveTo(128,66),r.lineTo(128,190),r.moveTo(66,128),r.lineTo(190,128),r.stroke(),s.fillStyle="rgb(58,58,58)",s.beginPath(),s.arc(128,128,62,0,Math.PI*2),s.fill(),o.fillStyle=Nt(.14,.45),o.beginPath(),o.arc(128,128,62,0,Math.PI*2),o.fill()}else if(i==="school")if(e===0)qt(n,Bo,184,.86,0),Wr(n,t,128,!0),Ut(n,20,70,216,110,{frame:"#505b62",frameHi:"#a3adb3",frameW:6,mullionsX:2,mullionsY:1,blinds:t()>.4,warm:t()>.85}),r.fillStyle="rgba(90,86,76,0.24)",r.fillRect(0,218,R,38),s.fillStyle="rgb(112,112,112)",s.fillRect(0,218,R,4);else if(e===1)qt(n,Xr,180,.9,0),Gr(n,t,32,16),r.fillStyle="rgba(236,233,225,0.65)",r.fillRect(0,0,R,22),r.fillRect(0,206,R,18),s.fillStyle="rgb(196,196,196)",s.fillRect(0,0,R,22),Ut(n,30,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.45,warm:t()>.88}),Ut(n,136,56,92,116,{frame:"#ece7dc",frameHi:"#fbf9f3",frameW:6,mullionsX:1,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(240,232,214,0.45)":null});else if(e===2)qt(n,bs,184,.88,0),r.fillStyle="rgba(250,248,240,0.3)",r.fillRect(0,0,R,16),Ut(n,26,52,204,132,{frame:"#6d7478",frameHi:"#b4bbbf",frameW:7,mullionsX:2,mullionsY:1,blinds:t()>.5,curtain:t()>.6?"rgba(242,234,214,0.4)":null}),r.fillStyle="rgba(104,98,86,0.22)",r.fillRect(0,222,R,34);else{qt(n,Yu,180,.58,.28);for(let a=0;a<R;a+=64)r.fillStyle="rgba(50,56,62,0.12)",r.fillRect(a,0,2,R);Ut(n,32,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.5,warm:t()>.8,sill:!1}),Ut(n,140,32,84,188,{frame:"#454d53",frameHi:"#96a1a8",frameW:6,mullionsX:0,mullionsY:2,blinds:t()>.45,warm:t()>.82,sill:!1})}else if(e===0)qt(n,"#d2d7db",182,.52,.28),Xu(n,t),Ut(n,24,46,208,56,{frame:"#3f484e",frameHi:"#8b969d",frameW:5,mullionsX:3,mullionsY:0,sillColor:"#9fa6ab",warm:t()>.85}),r.fillStyle="rgba(70,78,84,0.3)",r.fillRect(0,R-22,R,22),s.fillStyle="rgb(180,180,180)",s.fillRect(0,R-22,R,22);else if(e===1){qt(n,"#dad9d3",184,.72,.12),Wr(n,t,128,!0);for(let a=0;a<3;a++)Ut(n,28+a*70,66,54,42,{frame:"#515960",frameHi:"#a6afb4",frameW:4,mullionsX:1,mullionsY:0,sillColor:"#a8a69d",warm:t()>.88});r.fillStyle="rgba(84,86,82,0.2)",r.fillRect(0,150,R,6)}else if(e===2)qt(n,Xr,180,.9,0),Gr(n,t,32,16),Ut(n,26,48,200,132,{frame:"#3f474c",frameHi:"#8b969c",frameW:6,mullionsX:4,mullionsY:2,sillColor:"#b3a999",warm:t()>.86}),ni(n,t);else{qt(n,"#d4d9dc",182,.5,.3),Xu(n,t),r.fillStyle="#7d858a",r.fillRect(60,96,136,150),r.strokeStyle="rgba(46,52,56,0.4)",r.lineWidth=2;for(let a=104;a<244;a+=10)r.beginPath(),r.moveTo(62,a),r.lineTo(194,a),r.stroke();s.fillStyle="rgb(198,198,198)",s.fillRect(60,96,136,150),r.fillStyle="rgba(30,34,38,0.4)",r.fillRect(56,90,144,7),Ut(n,30,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1}),Ut(n,154,32,72,42,{frame:"#4a5359",frameHi:"#98a3aa",frameW:4,mullionsX:1,mullionsY:0,sill:!1})}return tr(r,R,R,t,280,.045),n}const J_=6;function il(i,e=J_){const t=i.getContext("2d");t.drawImage(i,e,0,1,R,0,0,e,R),t.drawImage(i,R-e-1,0,1,R,R-e,0,e,R),t.drawImage(i,0,e,R,1,0,0,R,e),t.drawImage(i,0,R-e-1,R,1,0,R-e,R,e)}function Q_(i){const e=R*Yr,t=R*Zo,n=Rn(e,t),r=Rn(e,t),s=Rn(e,t),o=n.getContext("2d"),a=r.getContext("2d"),c=s.getContext("2d");for(let u=0;u<Yr*Zo;u++){const f=Tc(i.charCodeAt(0)*733+i.length*59+u*1013+7),h=Z_(i,u,f);il(h.A),il(h.H),il(h.O);const p=u%Yr,g=Math.floor(u/Yr);o.drawImage(h.A,p*R,g*R),a.drawImage(h.H,p*R,g*R),c.drawImage(h.O,p*R,g*R)}return{albedo:n,height:r,orm:s,normalCanvas:Js(r,i==="commercial"||i==="house"||i==="office"?2.2:1.8,{cols:Yr,rows:Zo})}}function ex(i,e,t,n,r,s,o,a,c,l={}){const{warm:u=!0,shelf:f=!0,frame:h="#2e3336",frameHi:p="#5b6368",frameRough:g=.44,frameMetal:v=.4,glass:m=["#7f9cb4","#4d6a82","#2c4052"],warmColors:d=["rgba(246,214,154,0.78)","rgba(205,140,76,0.55)","rgba(78,50,30,0.62)"],emissiveWarm:M=["rgba(255,222,164,0.92)","rgba(228,158,86,0.55)","rgba(120,74,38,0.2)"],shelfGap:x=26,shelfPalette:_=["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:A=!1,poster:b=!0,transom:w=!1}=l;i.fillStyle=h,i.fillRect(r-5,s-5,o+10,a+10),i.fillStyle=p,i.fillRect(r-5,s-5,o+10,2),i.fillRect(r-5,s-5,2,a+10);const C=i.createLinearGradient(0,s,0,s+a);if(C.addColorStop(0,m[0]),C.addColorStop(.48,m[1]),C.addColorStop(1,m[2]),i.fillStyle=C,i.fillRect(r,s,o,a),u){const U=i.createLinearGradient(0,s,0,s+a);U.addColorStop(0,d[0]),U.addColorStop(.5,d[1]),U.addColorStop(1,d[2]),i.fillStyle=U,i.fillRect(r,s,o,a)}const y=o>140?[r+o/3,r+2*o/3]:o>58?[r+o/2]:[],S=w?s+a*.2:null;i.save(),i.beginPath(),i.rect(r,s,o,a),i.clip(),i.globalAlpha=.18,i.fillStyle="#eef7ff";const D=r+o*(.15+c()*.25);if(i.beginPath(),i.moveTo(D,s),i.lineTo(D+o*.2,s),i.lineTo(D-o*.12,s+a),i.lineTo(D-o*.34,s+a),i.closePath(),i.fill(),i.globalAlpha=1,u){i.fillStyle="rgba(255,246,220,0.42)";const U=Math.max(1,Math.round(o/80));for(let O=0;O<U;O++){const N=o/(U*2);i.fillRect(r+(O+.5)*o/U-N/2,s+5,N,4)}}if(A)for(let U=r+o*.28;U<r+o-12;U+=o*.44)i.strokeStyle="rgba(30,26,22,0.55)",i.lineWidth=1.4,i.beginPath(),i.moveTo(U,s),i.lineTo(U,s+22),i.stroke(),i.fillStyle="rgba(255,232,184,0.85)",i.beginPath(),i.arc(U,s+25,5.5,0,Math.PI*2),i.fill(),i.fillStyle="rgba(60,44,28,0.75)",i.fillRect(U-6,s+18,12,3);if(f){const U=u?"rgba(60,38,22,0.42)":"rgba(40,48,52,0.38)";i.fillStyle=U;for(let N=s+a*.36;N<s+a-8;N+=x){i.fillRect(r+6,N,o-12,3);for(let F=r+10;F<r+o-16;F+=14+c()*10){const ee=8+c()*12;i.fillStyle=_[Math.floor(c()*_.length)],i.fillRect(F,N-ee,8+c()*5,ee)}i.fillStyle=U}i.fillStyle="rgba(40,28,20,0.34)",i.fillRect(r,s+a*.82,o,a*.18),i.fillStyle="rgba(32,24,18,0.4)";const O=r+o*(.55+c()*.2);i.fillRect(O,s+a*.68,o*.18,a*.14),i.fillRect(O+o*.04,s+a*.62,o*.09,a*.07)}b&&c()>.15&&(i.fillStyle="rgba(246,236,212,0.55)",i.fillRect(r+o*.1,s+a*.1,o*.2,a*.22),i.fillStyle=_[0],i.fillRect(r+o*.12,s+a*.14,o*.16,a*.06)),i.restore(),i.strokeStyle=h,i.lineWidth=6,i.strokeRect(r-2,s-2,o+4,a+4),i.fillStyle=h;for(const U of y)i.fillRect(U-3,s,6,a);S!==null&&i.fillRect(r,S-3,o,6),e.fillStyle="rgb(54,54,54)",e.fillRect(r,s,o,a),e.fillStyle="rgb(212,212,212)";const I=5;e.fillRect(r-I,s-I,o+2*I,I),e.fillRect(r-I,s-I,I,a+2*I),e.fillRect(r+o,s-I,I,a+2*I),e.fillRect(r-I,s+a,o+2*I,I);for(const U of y)e.fillRect(U-3,s,6,a);S!==null&&e.fillRect(r,S-3,o,6),t.fillStyle=Nt(g,v),t.fillRect(r-I,s-I,o+2*I,a+2*I),t.fillStyle=Nt(.09,.62),t.fillRect(r,s,o,a),t.fillStyle=Nt(g,v);for(const U of y)t.fillRect(U-3,s,6,a);if(S!==null&&t.fillRect(r,S-3,o,6),n){if(u){const U=n.createLinearGradient(0,s,0,s+a);U.addColorStop(0,M[0]),U.addColorStop(.55,M[1]),U.addColorStop(1,M[2]),n.fillStyle=U,n.fillRect(r,s,o,a),n.fillStyle="rgba(40,20,6,0.36)";for(let N=s+a*.36;N<s+a-8;N+=x)n.fillRect(r+6,N,o-12,3);n.fillStyle="rgba(255,246,220,0.6)";const O=Math.max(1,Math.round(o/80));for(let N=0;N<O;N++){const F=o/(O*2);n.fillRect(r+(N+.5)*o/O-F/2,s+5,F,4)}}else n.fillStyle="rgba(150,176,196,0.14)",n.fillRect(r,s,o,a);n.fillStyle="rgba(18,16,14,0.85)",n.fillRect(r-6,s-6,6,a+12),n.fillRect(r+o,s-6,6,a+12);for(const U of y)n.fillRect(U-3,s-6,6,a+12);S!==null&&n.fillRect(r,S-3,o,6)}}function tx(i,e,t,n,r,s,o,a,c){const u=Math.max(3,o-5);for(let h=n,p=0;h<n+s-.5;h+=14,p++){const g=Math.min(14,n+s-h);i.fillStyle=a[p%a.length],i.fillRect(h,r,g,u),i.beginPath(),i.arc(h+g/2,r+u,g/2,0,Math.PI),i.fill()}const f=i.createLinearGradient(0,r,0,r+o);f.addColorStop(0,"rgba(255,255,255,0.2)"),f.addColorStop(.4,"rgba(255,255,255,0)"),f.addColorStop(1,"rgba(0,0,0,0.24)"),i.fillStyle=f,i.fillRect(n,r,s,o),i.fillStyle="rgba(28,22,16,0.3)",i.fillRect(n,r+o,s,4),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(n,r,s,2),e.fillStyle="rgb(206,206,206)",e.fillRect(n,r,s,o),t.fillStyle=Nt(.88,0),t.fillRect(n,r,s,o+4)}function nx(i,e,t,n,r,s,o,a,c={}){const u=236-s,{frame:f="#2e3336",frameHi:h="#5b6368",frameRough:p=.44,frameMetal:g=.4,glass:v=["#86a4ba","#506f88","#34495c"],glassRough:m=.13,glassMetal:d=.5,panel:M="#4a5054",handle:x="#c9b27a",double:_=!1,warm:A=!0}=c,b=s+6,w=u*(_?.56:.62),C=r+4,y=o-8,S=_?5:0,D=_?2:1,I=(y-S*(D-1))/D,U=b+w+3,O=u-w-12;i.fillStyle=f,i.fillRect(r-4,s-4,o+8,u+6),i.fillStyle=h,i.fillRect(r-4,s-4,o+8,2),i.fillRect(r-4,s-4,2,u+6),_&&i.fillRect(C+I,s-4,S,u+6);for(let N=0;N<D;N++){const F=C+N*(I+S),ee=i.createLinearGradient(0,b,0,b+w);if(ee.addColorStop(0,v[0]),ee.addColorStop(.5,v[1]),ee.addColorStop(1,v[2]),i.fillStyle=ee,i.fillRect(F,b,I,w),A){const ae=i.createLinearGradient(0,b,0,b+w);ae.addColorStop(0,"rgba(248,216,156,0.44)"),ae.addColorStop(1,"rgba(110,72,40,0.3)"),i.fillStyle=ae,i.fillRect(F,b,I,w)}i.fillStyle=M,i.fillRect(F,U,I,O),i.fillStyle="rgba(255,255,255,0.08)",i.fillRect(F+3,U+4,Math.max(2,I-6),4);const q=_?N===0?F+I-12:F+8:F+I-12;i.fillStyle=x,i.fillRect(q,b+w*.72,4,22)}e.fillStyle="rgb(196,196,196)",e.fillRect(r-4,s-4,o+8,5),e.fillRect(r-4,s-4,5,u+6),e.fillRect(r+o-1,s-4,5,u+6),e.fillRect(r-4,233,o+8,5),_&&e.fillRect(C+I,s-4,S,u+6),e.fillStyle="rgb(70,70,70)";for(let N=0;N<D;N++){const F=C+N*(I+S);e.fillRect(F,b,I,w)}e.fillStyle="rgb(150,150,150)";for(let N=0;N<D;N++){const F=C+N*(I+S);e.fillRect(F,U,I,O)}e.fillStyle="rgb(214,214,214)";for(let N=0;N<D;N++){const F=C+N*(I+S),ee=_?N===0?F+I-12:F+8:F+I-12;e.fillRect(ee,b+w*.72,4,22)}t.fillStyle=Nt(p,g),t.fillRect(r-4,s-4,o+8,u+6),t.fillStyle=Nt(m,d);for(let N=0;N<D;N++){const F=C+N*(I+S);t.fillRect(F,b,I,w)}t.fillStyle=Nt(.58,.06);for(let N=0;N<D;N++){const F=C+N*(I+S);t.fillRect(F,U,I,O)}t.fillStyle=Nt(p,g),_&&t.fillRect(C+I,s-4,S,u+6),t.fillStyle=Nt(.28,.88);for(let N=0;N<D;N++){const F=C+N*(I+S),ee=_?N===0?F+I-12:F+8:F+I-12;t.fillRect(ee,b+w*.72,4,22)}if(n){for(let N=0;N<D;N++){const F=C+N*(I+S);n.fillStyle=A?"rgba(255,208,140,0.52)":"rgba(150,176,196,0.18)",n.fillRect(F,b,I,w)}n.fillStyle="rgba(16,14,12,0.8)",n.fillRect(r-4,s-4,o+8,4),n.fillRect(r-4,s-4,4,u),n.fillRect(r+o,s-4,4,u),n.fillRect(r-4,232,o+8,4),_&&n.fillRect(C+I,s-4,S,u+6)}}const qu=[{frame:"#2e3336",frameHi:"#5e676d",frameRough:.44,frameMetal:.4,glass:["#86a6c0","#52718a","#2e4356"],doorGlass:["#8aa8be","#53718a","#34495c"],panel:"#4a5054",handle:"#c9b27a",warmColors:["rgba(248,218,160,0.8)","rgba(208,144,78,0.56)","rgba(82,52,30,0.6)"],emissiveWarm:["rgba(255,224,168,0.92)","rgba(230,160,88,0.55)","rgba(122,76,38,0.2)"],shelfGap:26,shelfPalette:["rgba(232,196,142,0.75)","rgba(196,98,74,0.65)","rgba(238,232,218,0.65)","rgba(110,146,118,0.6)"],lamps:!0,double:!1,transom:!1,warm:!0,awnings:[{x:8,y:68,w:154,h:16,colors:["#b6402f","#efe4cf"]}]},{frame:"#33443c",frameHi:"#627a70",frameRough:.42,frameMetal:.3,glass:["#8fb2aa","#587e78","#324f4c"],doorGlass:["#8fb0a6","#577d76","#344f4a"],panel:"#5a5f52",handle:"#b9bcc0",warmColors:["rgba(250,222,164,0.74)","rgba(214,158,92,0.5)","rgba(92,62,36,0.56)"],emissiveWarm:["rgba(255,226,172,0.9)","rgba(232,168,96,0.5)","rgba(128,82,42,0.2)"],shelfGap:22,shelfPalette:["rgba(236,206,156,0.72)","rgba(176,112,72,0.62)","rgba(238,224,196,0.68)","rgba(210,150,120,0.58)"],lamps:!1,double:!1,transom:!1,warm:!0,awnings:[]},{frame:"#7c8389",frameHi:"#ccd2d6",frameRough:.38,frameMetal:.55,glass:["#98b8cc","#60849c","#3c5568"],doorGlass:["#9abbd0","#63869e","#3e586c"],panel:"#6b7276",handle:"#d8dce0",warmColors:["rgba(250,236,206,0.72)","rgba(220,180,124,0.46)","rgba(110,84,54,0.5)"],emissiveWarm:["rgba(255,238,198,0.88)","rgba(236,190,128,0.48)","rgba(140,100,56,0.18)"],shelfGap:30,shelfPalette:["rgba(238,228,196,0.72)","rgba(214,84,74,0.6)","rgba(120,164,126,0.62)","rgba(240,206,96,0.66)"],lamps:!1,double:!1,transom:!0,warm:!0,awnings:[{x:6,y:68,w:192,h:15,colors:["#2f6a4e","#eee6d2"]}]},{frame:"#5a4530",frameHi:"#947656",frameRough:.6,frameMetal:.1,glass:["#9ab2b2","#5f7c7a","#3b5354"],doorGlass:["#9db4b4","#617e7c","#3d5556"],panel:"#6a5138",handle:"#d4b36a",warmColors:["rgba(248,212,154,0.76)","rgba(206,142,80,0.52)","rgba(84,54,32,0.58)"],emissiveWarm:["rgba(255,220,164,0.9)","rgba(228,158,90,0.52)","rgba(120,78,40,0.2)"],shelfGap:24,shelfPalette:["rgba(230,192,140,0.72)","rgba(148,104,72,0.62)","rgba(236,226,206,0.66)","rgba(96,132,112,0.58)"],lamps:!0,double:!0,transom:!1,warm:!0,awnings:[{x:8,y:70,w:90,h:14,colors:["#27486f","#e9e2d2"]},{x:178,y:72,w:60,h:14,colors:["#27486f","#e9e2d2"]}]}];function ix(i){const e=qu[i%qu.length],t=Tc(700+i*37),n=Rn(),r=Rn(),s=Rn(),o=Rn(),a=n.getContext("2d"),c=r.getContext("2d"),l=s.getContext("2d"),u=o.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,R,R),a.fillStyle="#e6e1d8",a.fillRect(0,0,R,R),c.fillStyle="#b8b8b8",c.fillRect(0,0,R,R),l.fillStyle=Nt(.86,0),l.fillRect(0,0,R,R),a.fillStyle="#3c4044",a.fillRect(0,0,R,66),a.fillStyle="rgba(255,255,255,0.06)",a.fillRect(0,0,R,4),a.fillStyle="rgba(18,20,22,0.4)",a.fillRect(0,62,R,6),c.fillStyle="rgb(132,132,132)",c.fillRect(0,0,R,66),c.fillStyle="rgb(90,90,90)",c.fillRect(0,62,R,5),l.fillStyle=Nt(.52,.22),l.fillRect(0,0,R,66),a.fillStyle="#706d66",a.fillRect(0,236,R,20),a.fillStyle="rgba(34,32,28,0.28)",a.fillRect(0,232,R,5),c.fillStyle="rgb(150,150,150)",c.fillRect(0,236,R,20),l.fillStyle=Nt(.9,0),l.fillRect(0,236,R,20),a.fillStyle="#d9d4ca",a.fillRect(0,66,12,170),a.fillRect(R-12,66,12,170),a.fillStyle="rgba(255,255,255,0.14)",a.fillRect(0,66,2,170),a.fillRect(R-12,66,2,170),c.fillStyle="rgb(196,196,196)",c.fillRect(0,66,12,170),c.fillRect(R-12,66,12,170),l.fillStyle=Nt(.82,.02),l.fillRect(0,66,12,170),l.fillRect(R-12,66,12,170),l.fillStyle=Nt(.86,0),l.fillRect(12,66,R-24,170);const f=[{panes:[[16,78,140,150]],door:[174,84,62]},{panes:[[14,80,110,148],[196,88,44,138]],door:[136,86,50]},{panes:[[12,76,182,152]],door:[204,80,40]},{panes:[[14,82,80,146],[180,84,56,146]],door:[100,86,60]}],h=f[i%f.length];for(const[p,g,v,m]of h.panes)ex(a,c,l,u,p,g,v,m,t,{warm:e.warm&&(i!==1||t()>.25),shelf:!0,frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.glass,warmColors:e.warmColors,emissiveWarm:e.emissiveWarm,shelfGap:e.shelfGap,shelfPalette:e.shelfPalette,lamps:e.lamps,transom:e.transom&&v>100});if(nx(a,c,l,u,h.door[0],h.door[1],h.door[2],t,{frame:e.frame,frameHi:e.frameHi,frameRough:e.frameRough,frameMetal:e.frameMetal,glass:e.doorGlass,panel:e.panel,handle:e.handle,double:e.double,warm:e.warm}),i===1){a.fillStyle="rgba(150,96,78,0.32)",a.fillRect(12,214,116,18),a.fillStyle="rgba(70,50,40,0.35)";for(let p=214;p<232;p+=6)a.fillRect(12,p,116,1.5);l.fillStyle=Nt(.9,0),l.fillRect(12,214,116,18)}if(i===2){a.fillStyle="rgba(38,32,26,0.55)",a.fillRect(36,92,36,48),a.fillStyle="rgba(238,214,160,0.62)";for(let p=100;p<136;p+=10)a.fillRect(40,p,28,4)}for(const p of e.awnings)tx(a,c,l,p.x,p.y,p.w,p.h,p.colors);return tr(a,R,R,t,260,.045),{albedo:n,height:r,orm:s,emissive:o}}const ju=[{word:"카페",sub:"CAFE"},{word:"약국",sub:"PHARMACY"},{word:"PC방",sub:"PC"},{word:"부동산",sub:"REALTY"},{word:"편의점",sub:"24H"},{word:"치킨",sub:"CHICKEN"},{word:"미용실",sub:"HAIR"},{word:"노래방",sub:"KARAOKE"},{word:"휴대폰",sub:"MOBILE"},{word:"안경",sub:"OPTICAL"},{word:"꽃집",sub:"FLOWER"},{word:"베이커리",sub:"BAKERY"},{word:"피자",sub:"PIZZA"},{word:"고기",sub:"BBQ"},{word:"국밥",sub:"SOUP"},{word:"분식",sub:"SNACK"},{word:"세탁",sub:"LAUNDRY"},{word:"마트",sub:"MART"},{word:"식당",sub:"RESTAURANT"},{word:"디저트",sub:"DESSERT"},{word:"서점",sub:"BOOKS"},{word:"커피",sub:"COFFEE"},{word:"헤어샵",sub:"HAIR"},{word:"네일",sub:"NAIL"},{word:"사진관",sub:"STUDIO"},{word:"문구",sub:"STATIONERY"},{word:"떡볶이",sub:"TTEOKBOKKI"},{word:"순대",sub:"SUNDAE"},{word:"족발",sub:"PORK"},{word:"호프",sub:"PUB"},{word:"맥주",sub:"BEER"},{word:"삼겹살",sub:"BBQ"}],Ku=[{bg:"#c9382c",fg:"#fff7e8",accent:"#ffe14a",side:"#8f241d"},{bg:"#f2c522",fg:"#1a1a1a",accent:"#c9382c",side:"#d9ad12"},{bg:"#f4f0e6",fg:"#1e4c93",accent:"#c9382c",side:"#dcd5c4"},{bg:"#1e4c93",fg:"#ffffff",accent:"#ffe14a",side:"#163a72"},{bg:"#1f7449",fg:"#fff7e8",accent:"#ffd84a",side:"#155737"},{bg:"#dd6526",fg:"#ffffff",accent:"#1c222a",side:"#b54f1b"},{bg:"#d94a7e",fg:"#ffffff",accent:"#ffe14a",side:"#ad3861"},{bg:"#22262b",fg:"#ffe14a",accent:"#d94a4a",side:"#15181b"},{bg:"#0f6772",fg:"#ffffff",accent:"#ffd84a",side:"#0b4f57"},{bg:"#f1ede2",fg:"#2c2118",accent:"#1f7449",side:"#ded8c8"},{bg:"#1b2f5c",fg:"#ffe14a",accent:"#ffffff",side:"#142345"},{bg:"#f2c522",fg:"#b3261e",accent:"#1c222a",side:"#d9ad12"},{bg:"#8e2d62",fg:"#fff7e8",accent:"#ffd84a",side:"#6f224c"},{bg:"#f4f0e6",fg:"#b3261e",accent:"#1e4c93",side:"#dcd5c4"},{bg:"#b3261e",fg:"#ffe14a",accent:"#ffffff",side:"#8a1c16"},{bg:"#4a392c",fg:"#fff4dc",accent:"#e0a72b",side:"#36291f"},{bg:"#2a68ad",fg:"#ffffff",accent:"#ffd84a",side:"#20528a"},{bg:"#e37b24",fg:"#1c222a",accent:"#ffffff",side:"#bd6219"},{bg:"#f7f3ea",fg:"#1c222a",accent:"#dd6526",side:"#e3dccd"},{bg:"#2c7557",fg:"#ffe14a",accent:"#ffffff",side:"#205a42"},{bg:"#23272c",fg:"#ffffff",accent:"#e0a72b",side:"#171a1d"},{bg:"#c9382c",fg:"#ffffff",accent:"#1e4c93",side:"#9c2a21"},{bg:"#f2c522",fg:"#1c222a",accent:"#1f7449",side:"#d9ad12"},{bg:"#bb3a6e",fg:"#ffe14a",accent:"#ffffff",side:"#922c55"}],rx=["#fff7e8","#fff1c9","#ffffff","#ffe14a"],sx=["#1c222a","#2c2118"],ox="'Noto Serif KR','Nanum Myeongjo','Batang',serif";function ax(i){const e=i.replace("#",""),t=parseInt(e.slice(0,2),16),n=parseInt(e.slice(2,4),16),r=parseInt(e.slice(4,6),16);return(.299*t+.587*n+.114*r)/255}function lx(i,e,t,n,r,s="900",o=Ni){let a=n;for(;a>r&&(i.font=`${s} ${a}px ${o}`,!(i.measureText(e).width<=t));)a-=2;return a}function Ki(i,e,t,n,r,s){const o=Math.max(0,Math.min(s,n/2,r/2));i.beginPath(),i.moveTo(e+o,t),i.lineTo(e+n-o,t),i.arcTo(e+n,t,e+n,t+o,o),i.lineTo(e+n,t+r-o),i.arcTo(e+n,t+r,e+n-o,t+r,o),i.lineTo(e+o,t+r),i.arcTo(e,t+r,e,t+r-o,o),i.lineTo(e,t+o),i.arcTo(e,t,e+o,t,o),i.closePath()}function Qn(i,e,t,n,r,s,o,a,c,l,u=!0){if(!e)return;const f=lx(i,e,r,s,o,a,l);i.font=`${a} ${f}px ${l}`,i.textAlign="center",i.textBaseline="middle",u&&(i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2),i.fillStyle=c,i.fillText(e,t,n),i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0}function lh(i,e,t,n,r,s,o){const a=s.bg,c=ax(a)>.62,l=s.fg||(c?sx[0]:rx[0]),u=s.accent||(c?"#3a2b20":"#ffe14a"),f=s.side||a,h=s.weight||"900",p=s.serif?ox:Ni,g=s.shape||(o?"plain":"wide");i.save(),i.beginPath(),i.rect(e,t,n,r),i.clip(),i.fillStyle=a,i.fillRect(e,t,n,r);const v=i.createLinearGradient(0,t,0,t+r);if(v.addColorStop(0,"rgba(255,255,255,0.16)"),v.addColorStop(.45,"rgba(255,255,255,0)"),v.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=v,i.fillRect(e,t,n,r),o){const m=s.word,d=s.sub||"";g==="frame"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,Ki(i,e+8,t+8,n-16,r-16,7),i.fill(),i.strokeStyle=u,i.lineWidth=3,Ki(i,e+8,t+8,n-16,r-16,7),i.stroke()):g==="stripe"?(i.fillStyle=u,i.fillRect(e,t,n,18),i.fillRect(e,t+r-18,n,18),i.fillStyle="rgba(0,0,0,0.22)",i.fillRect(e,t+r-24,n,6),i.strokeStyle=c?"rgba(30,30,30,0.5)":"rgba(255,250,240,0.65)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8)):g==="pill"?(i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle=a,Ki(i,e+8,t+12,n-16,r-24,16),i.fill(),i.strokeStyle=u,i.lineWidth=3,Ki(i,e+8,t+12,n-16,r-24,16),i.stroke()):(i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,n*.025),i.strokeRect(e+4,t+4,n-8,r-8),i.fillStyle=u,s.accentBar!==!1&&i.fillRect(e+8,t+8,8,r-16));const M=[...String(m)].slice(0,4),x=Math.max(M.length,1),_=g==="frame"||g==="pill"?16:10,A=d?24:0,b=g==="stripe"?22:0,w=r-_*2-A-b,C=Math.min((n-_*2)*.82,w/x*.86);i.font=`${h} ${C}px ${p}`,i.textAlign="center",i.textBaseline="middle",i.fillStyle=l,i.shadowColor="rgba(0,0,0,0.28)",i.shadowBlur=2,i.shadowOffsetY=2;const S=t+b+(r-b*2-A)/2-(x-1)*C*1.03/2;for(let D=0;D<x;D++)i.fillText(M[D],e+n/2,S+D*C*1.03);if(i.shadowColor="transparent",i.shadowBlur=0,i.shadowOffsetY=0,d){i.globalAlpha=.9;const D=g==="frame"||g==="pill"?t+r-25:t+r-b-13;Qn(i,d,e+n/2,D,n-_*2,13,8,"800",l,Ni,!1),i.globalAlpha=1}}else{const m=s.word,d=s.sub||"";if(g==="square"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r),i.fillStyle="rgba(255,255,255,0.1)",i.fillRect(e+n*.07,t+10,3,r-20),i.fillRect(e+n*.93-3,t+10,3,r-20);const M=r-16,x=e+(n-M)/2,_=t+8;i.fillStyle=a,Ki(i,x,_,M,M,8),i.fill(),i.strokeStyle=u,i.lineWidth=4,Ki(i,x+4,_+4,M-8,M-8,6),i.stroke(),Qn(i,m,x+M/2,_+(d?M*.37:M*.5),M*.76,M*.4,15,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,x+M/2,_+M*.72,M*.74,M*.16,9,"800",l,Ni,!1),i.globalAlpha=1)}else if(g==="split"){const M=e+n*.67;i.fillStyle=f,i.fillRect(M,t,n-(M-e),r),i.fillStyle=v,i.fillRect(M,t,n-(M-e),r),i.fillStyle=u,i.fillRect(M-3,t,6,r);const x=e+n*.335;Qn(i,m,x,t+r*(d?.43:.5),n*.52,r*.48,16,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,x,t+r*.76,n*.56,r*.17,10,"800",l,Ni,!1),i.globalAlpha=1),i.fillStyle=l;const _=M+(e+n-M)/2;i.globalAlpha=.85,i.fillRect(_-18,t+r*.36,36,5),i.fillStyle=u,i.fillRect(_-26,t+r*.48,52,5),i.fillStyle=l,i.fillRect(_-12,t+r*.6,24,5),i.globalAlpha=1}else if(g==="banner")i.fillStyle=u,i.fillRect(e,t,n,r*.13),i.fillStyle="rgba(0,0,0,0.3)",i.fillRect(e,t+r*.87,n,r*.13),i.strokeStyle="rgba(255,250,240,0.35)",i.lineWidth=2,i.strokeRect(e+4,t+4,n-8,r-8),Qn(i,m,e+n/2,t+r*(d?.45:.52),n*.78,r*.44,16,h,l,p),d&&(i.globalAlpha=.92,Qn(i,d,e+n/2,t+r*.74,n*.74,r*.16,9,"800",l,Ni,!1),i.globalAlpha=1);else if(g==="panel")i.fillStyle="rgba(255,255,255,0.06)",i.fillRect(e+8,t+8,n-16,r-16),i.strokeStyle=u,i.lineWidth=s.borderDouble?5:3,i.strokeRect(e+8,t+8,n-16,r-16),s.borderDouble&&(i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=1.5,i.strokeRect(e+14,t+14,n-28,r-28)),i.fillStyle=u,i.fillRect(e+14,t+14,10,10),i.fillRect(e+n-24,t+r-24,10,10),Qn(i,m,e+n/2,t+r*(d?.43:.5),n*.72,r*.46,16,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n/2,t+r*.76,n*.7,r*.16,9,"800",l,Ni,!1),i.globalAlpha=1);else if(g==="pill"){i.fillStyle=f,i.fillRect(e,t,n,r),i.fillStyle=v,i.fillRect(e,t,n,r);const M=t+10,x=r-20;i.fillStyle=a,Ki(i,e+10,M,n-20,x,x/2),i.fill(),i.strokeStyle=u,i.lineWidth=3,Ki(i,e+13,M+3,n-26,x-6,(x-6)/2),i.stroke(),Qn(i,m,e+n/2,t+r*(d?.43:.51),n*.68,r*.42,15,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n/2,t+r*.72,n*.62,r*.15,9,"800",l,Ni,!1),i.globalAlpha=1)}else{i.strokeStyle=c?"rgba(30,30,30,0.55)":"rgba(255,250,240,0.72)",i.lineWidth=Math.max(2,r*.03),i.strokeRect(e+4,t+4,n-8,r-8);const M=s.accentBar!==!1;M&&(i.fillStyle=u,i.fillRect(e+8,t+r*.18,8,r*.64)),Qn(i,m,e+n*(M?.54:.5),t+r*(d?.44:.5),n*.76,r*.52,18,h,l,p),d&&(i.globalAlpha=.9,Qn(i,d,e+n*(M?.54:.5),t+r*.83,n*.76,r*.17,10,"800",l,Ni,!1),i.globalAlpha=1)}}i.globalAlpha=.12,i.fillStyle="#1a1510";for(let m=0;m<5;m++){const d=e+(m*53+17)%n;i.fillRect(d,t,2,r)}i.globalAlpha=1,i.restore()}function ch(i,e,t=null){const n=Ku[(i*5+(e?11:0))%Ku.length];if(t!==null)return{word:t,bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,sub:"",shape:["wide","panel","banner"][i%3],weight:["900","800","700"][i%3],serif:i%5===3,borderDouble:i%4===3,accentBar:i%2===0};const r=ju[(i+(e?16:0))%ju.length];return{word:r.word,sub:r.sub||"",bg:n.bg,fg:n.fg,accent:n.accent,side:n.side,shape:e?["plain","frame","stripe","pill"][(i+1)%4]:["wide","split","square","banner","panel","pill"][(i+2)%6],weight:["900","800","700"][i%3],serif:i%5===2,borderDouble:i%4===3,accentBar:i%3!==0}}function Zu(i,e,t){const n=i?128:256,r=i?256:128,s=Rn(e*n,t*r),o=s.getContext("2d"),a=e*t;for(let c=0;c<a;c++){const l=c%e,u=Math.floor(c/e),f=ch(c,i);lh(o,l*n,u*r,n,r,f,i)}return s}function cx(i,e){const t=(Array.isArray(e)?e:[]).map(c=>String(c??"").trim()).filter(c=>c.length>0).slice(0,Ss*tl);if(!t.length)return null;const n=256,r=128,s=Rn(Ss*n,tl*r),o=s.getContext("2d");for(let c=0;c<t.length;c++){const l=c%Ss,u=Math.floor(c/Ss),f=ch(c+11,!1,t[c]);f.sub=c%5===0?"OPEN":"",lh(o,l*n,u*r,n,r,f,!1)}return{texture:Fi(s,i,{srgb:!0,repeat:!1}),cols:Ss,rows:tl,count:t.length}}function Ju(i){const e=Tc(i.length*977+i.charCodeAt(0)*31),t=Rn(),n=Rn(),r=Rn(),s=t.getContext("2d"),o=n.getContext("2d"),a=r.getContext("2d");if(i==="asphalt"){s.fillStyle="#44484e",s.fillRect(0,0,R,R),o.fillStyle="#808080",o.fillRect(0,0,R,R),a.fillStyle=Nt(.84,0),a.fillRect(0,0,R,R);for(let l=0;l<9e3;l++){const u=e()*R,f=e()*R,h=1+e()*2,p=40+e()*62;s.fillStyle=`rgba(${p},${p},${p+2},${.25+e()*.35})`,s.fillRect(u,f,h,h);const g=Math.round(100+e()*80);o.fillStyle=`rgba(${g},${g},${g},0.4)`,o.fillRect(u,f,h,h)}s.strokeStyle="rgba(18,20,22,0.5)",s.lineWidth=1.6,o.strokeStyle="rgba(44,44,44,0.65)",o.lineWidth=1.6;for(let l=0;l<4;l++){let u=e()*R,f=0;for(s.beginPath(),o.beginPath(),s.moveTo(u,f),o.moveTo(u,f);f<R;)u+=(e()-.5)*18,f+=12+e()*22,s.lineTo(u,f),o.lineTo(u,f);s.stroke(),o.stroke()}for(let l=0;l<180;l++){const u=e()*38;s.fillStyle=`rgba(${u},${u},${u},0.24)`,s.beginPath(),s.arc(e()*R,e()*R,2+e()*10,0,Math.PI*2),s.fill()}}else if(i==="ground"){s.fillStyle="#76746e",s.fillRect(0,0,R,R),o.fillStyle="#aeaeae",o.fillRect(0,0,R,R),a.fillStyle=Nt(.9,0),a.fillRect(0,0,R,R),tr(s,R,R,e,3e3,.11),tr(o,R,R,e,1600,.22),s.strokeStyle="rgba(40,36,30,0.55)",s.lineWidth=4,o.strokeStyle="rgba(70,70,70,0.75)",o.lineWidth=4;for(let l=0;l<=R;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,R),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(R,l),s.stroke(),o.beginPath(),o.moveTo(l,0),o.lineTo(l,R),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(R,l),o.stroke();for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(50,46,40,0.14)":"rgba(160,152,136,0.1)",s.beginPath(),s.arc(e()*R,e()*R,16+e()*46,0,Math.PI*2),s.fill();s.strokeStyle="rgba(26,24,20,0.4)",s.lineWidth=1.4;for(let l=0;l<3;l++){let u=e()*R,f=e()*R;s.beginPath(),s.moveTo(u,f);for(let h=0;h<6;h++)u+=(e()-.5)*40,f+=(e()-.5)*40,s.lineTo(u,f);s.stroke()}}else if(i==="sidewalk"){s.fillStyle="#5f5b54",s.fillRect(0,0,R,R),o.fillStyle="#3c3c3c",o.fillRect(0,0,R,R),a.fillStyle=Nt(.88,0),a.fillRect(0,0,R,R);for(let l=0;l<4;l++){const u=l%2?64:0;for(let f=-128;f<R+64;f+=128){const h=122+e()*78,p=e()*16;s.fillStyle=`rgb(${Math.round(h+p)},${Math.round(h-1)},${Math.round(h-13-p*.3)})`,s.fillRect(f+u+3,l*64+4,122,56),s.fillStyle="rgba(255,250,238,0.16)",s.fillRect(f+u+3,l*64+4,122,3),s.fillStyle="rgba(30,26,20,0.22)",s.fillRect(f+u+3,l*64+57,122,3);const g=Math.round(125+e()*100);o.fillStyle=`rgb(${g},${g},${g})`,o.fillRect(f+u+3,l*64+4,122,56),e()>.55&&(s.fillStyle=`rgba(58,48,36,${.08+e()*.18})`,s.fillRect(f+u+3,l*64+4,122,56)),e()>.7&&(s.fillStyle="rgba(250,244,232,0.22)",s.fillRect(f+u+6,l*64+8,24+e()*30,3));for(let v=0;v<22;v++){const m=f+u+4+e()*116,d=l*64+5+e()*52,M=e()>.5;s.fillStyle=M?"rgba(255,250,240,0.16)":"rgba(28,24,20,0.16)",s.fillRect(m,d,1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(28,25,20,0.8)",o.fillStyle="rgb(24,24,24)";for(let l=0;l<R;l+=64)s.fillRect(0,l,R,4),o.fillRect(0,l,R,5);for(let l=0;l<4;l++){const u=l%2?64:0;s.fillStyle="rgba(28,25,20,0.76)";for(let f=u;f<R+u;f+=128)s.fillRect((f%R+R)%R,l*64,4,64),o.fillStyle="rgb(26,26,26)",o.fillRect((f%R+R)%R,l*64,5,64)}for(let l=0;l<12;l++){const u=e()*R,f=e()*R,h=16+e()*40,p=s.createRadialGradient(u,f,2,u,f,h);p.addColorStop(0,e()>.5?"rgba(40,34,26,0.18)":"rgba(90,84,72,0.16)"),p.addColorStop(1,"rgba(60,54,46,0)"),s.fillStyle=p,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()}tr(s,R,R,e,1100,.08)}else if(i==="pedestrian"){s.fillStyle="#4d4a44",s.fillRect(0,0,R,R),o.fillStyle="#323232",o.fillRect(0,0,R,R),a.fillStyle=Nt(.82,0),a.fillRect(0,0,R,R);const l=64,u=32;for(let f=0;f<8;f++){const h=f%2?32:0;for(let p=-l;p<R+l;p+=l){const g=p+h,v=112+e()*78,m=4+e()*18,d=e(),M=Math.round(v+m+(d>.82?10:0)),x=Math.round(v+m*.4-(d>.9?10:0)),_=Math.round(v-8-m*.2+(d>.82?14:0));s.fillStyle=`rgb(${M},${x},${_})`,s.fillRect(g+2,f*u+2,l-4,u-4),s.fillStyle="rgba(255,250,238,0.14)",s.fillRect(g+2,f*u+2,l-4,2.5),s.fillStyle="rgba(28,24,20,0.2)",s.fillRect(g+2,f*u+u-4,l-4,2.5);const A=Math.round(130+e()*100);o.fillStyle=`rgb(${A},${A},${A})`,o.fillRect(g+2,f*u+2,l-4,u-4);for(let b=0;b<14;b++){const w=e()>.5;s.fillStyle=w?"rgba(255,250,240,0.14)":"rgba(26,22,18,0.16)",s.fillRect(g+3+e()*(l-8),f*u+3+e()*(u-8),1.5+e()*2,1.5+e()*2)}}}s.fillStyle="rgba(26,23,18,0.85)",o.fillStyle="rgb(20,20,20)";for(let f=0;f<R;f+=u)s.fillRect(0,f,R,3.4),o.fillRect(0,f,R,4.5);for(let f=0;f<8;f++){const h=f%2?32:0;s.fillStyle="rgba(26,23,18,0.82)";for(let p=h;p<R+h;p+=l){const g=(p%R+R)%R;s.fillRect(g,f*u,3.2,u),o.fillStyle="rgb(22,22,22)",o.fillRect(g,f*u,4,u)}}for(let f=0;f<14;f++){const h=e()*R,p=e()*R,g=18+e()*42,v=s.createRadialGradient(h,p,2,h,p,g);v.addColorStop(0,e()>.5?"rgba(36,30,24,0.2)":"rgba(92,84,72,0.14)"),v.addColorStop(1,"rgba(50,44,38,0)"),s.fillStyle=v,s.beginPath(),s.arc(h,p,g,0,Math.PI*2),s.fill()}tr(s,R,R,e,900,.07)}else if(i==="grass"){s.fillStyle="#688654",s.fillRect(0,0,R,R),o.fillStyle="#909090",o.fillRect(0,0,R,R),a.fillStyle=Nt(.9,0),a.fillRect(0,0,R,R);for(let l=0;l<5200;l++){const u=e()*R,f=e()*R,h=90+e()*80;s.fillStyle=`rgba(${h*.62},${h},${h*.5},${.25+e()*.5})`,s.fillRect(u,f,1.4,3+e()*4);const p=Math.round(90+e()*120);o.fillStyle=`rgba(${p},${p},${p},0.5)`,o.fillRect(u,f,1.5,2.5)}for(let l=0;l<20;l++)s.fillStyle=e()>.5?"rgba(40,64,32,0.16)":"rgba(150,176,104,0.15)",s.beginPath(),s.arc(e()*R,e()*R,16+e()*42,0,Math.PI*2),s.fill()}else if(i==="roof_flat"){s.fillStyle="#5b5d59",s.fillRect(0,0,R,R),o.fillStyle="#9a9a9a",o.fillRect(0,0,R,R),a.fillStyle=Nt(.9,0),a.fillRect(0,0,R,R);for(let l=0;l<6500;l++){const u=52+e()*76;s.fillStyle=`rgba(${u},${u},${u-2},0.42)`;const f=e()*R,h=e()*R;s.fillRect(f,h,1.5+e()*2,1.5+e()*2);const p=Math.round(100+e()*120);o.fillStyle=`rgba(${p},${p},${p},0.5)`,o.fillRect(f,h,2,2)}s.strokeStyle="rgba(22,23,22,0.42)",s.lineWidth=2.4;for(let l=0;l<=R;l+=128)s.beginPath(),s.moveTo(l,0),s.lineTo(l,R),s.stroke(),s.beginPath(),s.moveTo(0,l),s.lineTo(R,l),s.stroke();o.strokeStyle="rgb(88,88,88)",o.lineWidth=2.4;for(let l=0;l<=R;l+=128)o.beginPath(),o.moveTo(l,0),o.lineTo(l,R),o.stroke(),o.beginPath(),o.moveTo(0,l),o.lineTo(R,l),o.stroke();ux(s,e)}else if(i==="roof_tile"){s.fillStyle="#303438",s.fillRect(0,0,R,R),o.fillStyle="#8a8a8a",o.fillRect(0,0,R,R),a.fillStyle=Nt(.68,.04),a.fillRect(0,0,R,R);for(let l=0;l<8;l++){const u=l*32;for(let f=0;f<8;f++){const h=f*32+(l%2?16:0),p=38+e()*24,g=s.createLinearGradient(h,u,h+32,u);g.addColorStop(0,`rgba(${p},${p+2},${p+5},1)`),g.addColorStop(.5,`rgba(${p+46},${p+50},${p+56},1)`),g.addColorStop(1,`rgba(${p},${p+2},${p+5},1)`),s.fillStyle=g,s.fillRect(h,u+2,31,29);const v=Math.round(110+e()*130);o.fillStyle=`rgb(${v},${v},${v})`,o.fillRect(h,u+2,31,29)}s.fillStyle="rgba(12,13,15,0.65)",s.fillRect(0,u,R,3),o.fillStyle="rgb(42,42,42)",o.fillRect(0,u,R,4)}}else if(i==="bark"){s.fillStyle="#755a44",s.fillRect(0,0,R,R),o.fillStyle="#8e8e8e",o.fillRect(0,0,R,R),a.fillStyle=Nt(.92,0),a.fillRect(0,0,R,R);for(let l=0;l<60;l++){const u=e()*R;s.strokeStyle=e()>.5?"rgba(50,34,22,0.42)":"rgba(170,142,110,0.28)",s.lineWidth=1+e()*3,s.beginPath(),s.moveTo(u,0);for(let f=0;f<R;f+=16)s.lineTo(u+(e()-.5)*10,f);s.stroke()}}else if(i==="metal"){s.fillStyle="#8f979e",s.fillRect(0,0,R,R),o.fillStyle="#a4a4a4",o.fillRect(0,0,R,R),a.fillStyle=Nt(.4,.62),a.fillRect(0,0,R,R);for(let l=0;l<R;l+=32)s.fillStyle="rgba(255,255,255,0.13)",s.fillRect(l,0,12,R),s.fillStyle="rgba(24,28,32,0.18)",s.fillRect(l+20,0,12,R),o.fillStyle="#e0e0e0",o.fillRect(l,0,12,R),o.fillStyle="#707070",o.fillRect(l+20,0,12,R);s.fillStyle="rgba(26,30,34,0.28)";for(let l=0;l<R;l+=64)s.fillRect(0,l,R,3)}else if(i==="trim")s.fillStyle="#d3ccbe",s.fillRect(0,0,R,R),o.fillStyle="#b6b6b6",o.fillRect(0,0,R,R),a.fillStyle=Nt(.78,0),a.fillRect(0,0,R,R),tr(s,R,R,e,1400,.06),tr(o,R,R,e,900,.15),s.fillStyle="rgba(120,110,96,0.24)",s.fillRect(0,0,R,6),s.fillRect(0,R-10,R,10);else if(i==="water_normal"){o.fillStyle="#808080",o.fillRect(0,0,R,R);const l=o.createImageData?o.getImageData(0,0,R,R):null;if(l){for(let u=0;u<R;u++)for(let f=0;f<R;f++){const h=f/R*Math.PI*2,p=u/R*Math.PI*2,g=.5+.16*Math.sin(h*3+p*2)+.11*Math.sin(h*5-p*3+1.2)+.07*Math.sin(h*8+p*5)+.05*Math.sin(h*13-p*7+2.1),v=Math.round(sa.clamp(g,0,1)*255),m=(u*R+f)*4;l.data[m]=v,l.data[m+1]=v,l.data[m+2]=v,l.data[m+3]=255}return o.putImageData(l,0,0),{normalCanvas:Js(o.canvas,1.5)}}}return{albedo:t,normalCanvas:Js(n,i==="roof_tile"||i==="bark"?2.6:i==="sidewalk"||i==="pedestrian"||i==="asphalt"?2.2:1.6),orm:r}}function ux(i,e){for(let t=0;t<14;t++)i.fillStyle=e()>.5?"rgba(75,66,52,0.1)":"rgba(250,246,236,0.12)",i.beginPath(),i.arc(e()*R,e()*R,14+e()*48,0,Math.PI*2),i.fill()}function fx(i){const e=[],t=d=>(d&&e.push(d),d),n=(d,{srgb:M=!0}={})=>{const x=t(Fi(d.albedo,i,{srgb:M})),_=d.normalCanvas||Js(d.height,2.2),A=t(Fi(_,i,{srgb:!1})),b=t(Fi(d.orm,i,{srgb:!1})),w={map:x,normalMap:A,ormMap:b};return d.emissive&&(w.emissiveMap=t(Fi(d.emissive,i,{srgb:!0}))),w},r=["office","commercial","apartment","house","hanok","church","school","industrial"],s={};for(const d of r){const M=Q_(d);s[d]={...n(M),cols:Yr,rows:Zo}}const o=[];for(let d=0;d<4;d++)o.push(n(ix(d)));const a={};for(const d of["asphalt","ground","sidewalk","pedestrian","grass","roof_flat","roof_tile","bark","metal","trim"]){const M=Ju(d);a[d]=n(M)}const c=Zu(!1,zu,Hu),l=Zu(!0,Vu,Gu),u={horizontal:{map:t(Fi(c,i,{srgb:!0,repeat:!1})),cols:zu,rows:Hu},vertical:{map:t(Fi(l,i,{srgb:!0,repeat:!1})),cols:Vu,rows:Gu}},h=Ju("water_normal").normalCanvas||Js(hx(),1.5),p=t(Fi(h,i,{srgb:!1})),g=Rn(64,64),v=g.getContext("2d");v.fillStyle="#d8e4cc",v.fillRect(0,0,64,64);for(let d=0;d<600;d++){const M=150+d%80;v.fillStyle=`rgba(${M},${M+20},${M-20},0.4)`,v.fillRect(d*37%64,d*53%64,2,3)}const m=t(Fi(g,i,{srgb:!0}));return{facades:s,storefronts:o,surfaces:a,signs:u,waterNormal:p,leafMap:m,dispose(){for(const d of e)d.dispose()}}}function hx(){const i=Rn(64,64),e=i.getContext("2d"),t=e.createImageData(64,64);for(let n=0;n<64;n++)for(let r=0;r<64;r++){const s=r/64*Math.PI*2,o=n/64*Math.PI*2,a=.5+.2*Math.sin(s*2+o)+.14*Math.sin(s*3-o*2+1.1),c=Math.round(sa.clamp(a,0,1)*255),l=(n*64+r)*4;t.data[l]=c,t.data[l+1]=c,t.data[l+2]=c,t.data[l+3]=255}return e.putImageData(t,0,0),i}const Sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const dx=new bc(-1,1,1,-1,0,1);class px extends cn{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const mx=new px;class to{constructor(e){this._mesh=new an(mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gx extends bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new to(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qu extends bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class vx extends bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _x{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gx(Sr),this.copyPass.material.blending=mn,this.clock=new fm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qu!==void 0&&(o instanceof Qu?n=!0:o instanceof vx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const pi={defines:{MAX_STEP:0,PERSPECTIVE_CAMERA:!0,DISTANCE_ATTENUATION:!0,FRESNEL:!0,INFINITE_THICK:!1,SELECTIVE:!1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tMetalness:{value:null},tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Te},cameraProjectionMatrix:{value:new Tt},cameraInverseProjectionMatrix:{value:new Tt},opacity:{value:.5},maxDistance:{value:180},cameraRange:{value:0},thickness:{value:.018}},vertexShader:`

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
	`},ko={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`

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

	`},Zi={uniforms:{tDiffuse:{value:null},resolution:{value:new Te},opacity:{value:.5}},vertexShader:`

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
	`};class vi extends bi{constructor({renderer:e,scene:t,camera:n,width:r=512,height:s=512,selects:o=null,bouncing:a=!1,groundReflector:c=null}){super(),this.width=r,this.height=s,this.clear=!0,this.renderer=e,this.scene=t,this.camera=n,this.groundReflector=c,this.opacity=pi.uniforms.opacity.value,this.output=0,this.maxDistance=pi.uniforms.maxDistance.value,this.thickness=pi.uniforms.thickness.value,this.tempColor=new tt,this._selects=o,this._resolutionScale=1,this.selective=Array.isArray(this._selects),Object.defineProperty(this,"selects",{get(){return this._selects},set(u){this._selects!==u&&(this._selects=u,Array.isArray(u)?(this.selective=!0,this.ssrMaterial.defines.SELECTIVE=!0,this.ssrMaterial.needsUpdate=!0):(this.selective=!1,this.ssrMaterial.defines.SELECTIVE=!1,this.ssrMaterial.needsUpdate=!0))}}),this._bouncing=a,Object.defineProperty(this,"bouncing",{get(){return this._bouncing},set(u){this._bouncing!==u&&(this._bouncing=u,u?this.ssrMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture:this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture)}}),this.blur=!0,this._distanceAttenuation=pi.defines.DISTANCE_ATTENUATION,Object.defineProperty(this,"distanceAttenuation",{get(){return this._distanceAttenuation},set(u){this._distanceAttenuation!==u&&(this._distanceAttenuation=u,this.ssrMaterial.defines.DISTANCE_ATTENUATION=u,this.ssrMaterial.needsUpdate=!0)}}),this._fresnel=pi.defines.FRESNEL,Object.defineProperty(this,"fresnel",{get(){return this._fresnel},set(u){this._fresnel!==u&&(this._fresnel=u,this.ssrMaterial.defines.FRESNEL=u,this.ssrMaterial.needsUpdate=!0)}}),this._infiniteThick=pi.defines.INFINITE_THICK,Object.defineProperty(this,"infiniteThick",{get(){return this._infiniteThick},set(u){this._infiniteThick!==u&&(this._infiniteThick=u,this.ssrMaterial.defines.INFINITE_THICK=u,this.ssrMaterial.needsUpdate=!0)}});const l=new ua;l.type=es,l.minFilter=Kt,l.magFilter=Kt,this.beautyRenderTarget=new vn(this.width,this.height,{minFilter:Kt,magFilter:Kt,type:hn,depthTexture:l,depthBuffer:!0}),this.prevRenderTarget=new vn(this.width,this.height,{minFilter:Kt,magFilter:Kt}),this.normalRenderTarget=new vn(this.width,this.height,{minFilter:Kt,magFilter:Kt,type:hn}),this.metalnessRenderTarget=new vn(this.width,this.height,{minFilter:Kt,magFilter:Kt,type:hn}),this.ssrRenderTarget=new vn(this.width,this.height,{minFilter:Kt,magFilter:Kt}),this.blurRenderTarget=this.ssrRenderTarget.clone(),this.blurRenderTarget2=this.ssrRenderTarget.clone(),this.ssrMaterial=new pn({defines:Object.assign({},pi.defines,{MAX_STEP:Math.sqrt(this.width*this.width+this.height*this.height)}),uniforms:_i.clone(pi.uniforms),vertexShader:pi.vertexShader,fragmentShader:pi.fragmentShader,blending:mn}),this.ssrMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssrMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssrMaterial.defines.SELECTIVE=this.selective,this.ssrMaterial.needsUpdate=!0,this.ssrMaterial.uniforms.tMetalness.value=this.metalnessRenderTarget.texture,this.ssrMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.ssrMaterial.uniforms.cameraNear.value=this.camera.near,this.ssrMaterial.uniforms.cameraFar.value=this.camera.far,this.ssrMaterial.uniforms.thickness.value=this.thickness,this.ssrMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new em,this.normalMaterial.blending=mn,this.metalnessOnMaterial=new qs({color:"white"}),this.metalnessOffMaterial=new qs({color:"black"}),this.blurMaterial=new pn({defines:Object.assign({},Zi.defines),uniforms:_i.clone(Zi.uniforms),vertexShader:Zi.vertexShader,fragmentShader:Zi.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.blurMaterial2=new pn({defines:Object.assign({},Zi.defines),uniforms:_i.clone(Zi.uniforms),vertexShader:Zi.vertexShader,fragmentShader:Zi.fragmentShader}),this.blurMaterial2.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.blurMaterial2.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new pn({defines:Object.assign({},ko.defines),uniforms:_i.clone(ko.uniforms),vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader,blending:mn}),this.depthRenderMaterial.uniforms.tDepth.value=this.beautyRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new pn({uniforms:_i.clone(Sr.uniforms),vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zs,blendDst:Hs,blendEquation:Bi,blendSrcAlpha:zs,blendDstAlpha:Hs,blendEquationAlpha:Bi}),this.fsQuad=new to(null),this.originalClearColor=new tt}get resolutionScale(){return this._resolutionScale}set resolutionScale(e){this._resolutionScale=e,this.setSize(this.width,this.height)}dispose(){this.beautyRenderTarget.dispose(),this.prevRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.metalnessRenderTarget.dispose(),this.ssrRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.blurRenderTarget2.dispose(),this.normalMaterial.dispose(),this.metalnessOnMaterial.dispose(),this.metalnessOffMaterial.dispose(),this.blurMaterial.dispose(),this.blurMaterial2.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t){switch(e.setRenderTarget(this.beautyRenderTarget),e.clear(),this.groundReflector&&(this.groundReflector.visible=!1,this.groundReflector.doRender(this.renderer,this.scene,this.camera),this.groundReflector.visible=!0),e.render(this.scene,this.camera),this.groundReflector&&(this.groundReflector.visible=!1),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,0,0),this.selective&&this._renderMetalness(e,this.metalnessOnMaterial,this.metalnessRenderTarget,0,0),this.ssrMaterial.uniforms.opacity.value=this.opacity,this.ssrMaterial.uniforms.maxDistance.value=this.maxDistance,this.ssrMaterial.uniforms.thickness.value=this.thickness,this._renderPass(e,this.ssrMaterial,this.ssrRenderTarget),this.blur&&(this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this._renderPass(e,this.blurMaterial2,this.blurRenderTarget2)),this.output){case vi.OUTPUT.Default:this.bouncing?(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Hi,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.prevRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t)):(this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Hi,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t));break;case vi.OUTPUT.SSR:this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.bouncing&&(this.blur?this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget2.texture:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.prevRenderTarget),this.copyMaterial.uniforms.tDiffuse.value=this.ssrRenderTarget.texture,this.copyMaterial.blending=Hi,this._renderPass(e,this.copyMaterial,this.prevRenderTarget));break;case vi.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vi.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case vi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case vi.OUTPUT.Metalness:this.copyMaterial.uniforms.tDiffuse.value=this.metalnessRenderTarget.texture,this.copyMaterial.blending=mn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSRPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t;const n=Math.round(this.resolutionScale*e),r=Math.round(this.resolutionScale*t);this.ssrMaterial.defines.MAX_STEP=Math.sqrt(n*n+r*r),this.ssrMaterial.needsUpdate=!0,this.beautyRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.metalnessRenderTarget.setSize(e,t),this.ssrRenderTarget.setSize(n,r),this.prevRenderTarget.setSize(n,r),this.blurRenderTarget.setSize(n,r),this.blurRenderTarget2.setSize(n,r),this.ssrMaterial.uniforms.resolution.value.set(n,r),this.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(n,r),this.blurMaterial2.uniforms.resolution.value.set(n,r)}_renderPass(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderOverride(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}_renderMetalness(e,t,n,r,s){this.originalClearColor.copy(e.getClearColor(this.tempColor));const o=e.getClearAlpha(this.tempColor),a=e.autoClear,c=this.scene.background,l=this.scene.fog;e.setRenderTarget(n),e.autoClear=!1,this.scene.background=null,this.scene.fog=null,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.traverseVisible(u=>{u._SSRPassBackupMaterial=u.material,this._selects.includes(u)?u.material=this.metalnessOnMaterial:u.material=this.metalnessOffMaterial}),e.render(this.scene,this.camera),this.scene.traverseVisible(u=>{u.material=u._SSRPassBackupMaterial}),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o),this.scene.background=c,this.scene.fog=l}}vi.OUTPUT={Default:0,SSR:1,Beauty:3,Depth:4,Normal:5,Metalness:7};const xx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class is extends bi{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new tt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(s,o,{type:hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new vn(s,o,{type:hn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new vn(s,o,{type:hn});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=xx;this.highPassUniforms=_i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Te(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_i.clone(Sr.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,blending:ml,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new tt,this._oldClearAlpha=1,this._basic=new qs,this._fsQuad=new to(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Te(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new pn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}is.BlurDirectionX=new Te(1,0);is.BlurDirectionY=new Te(0,1);const zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Mx extends bi{constructor(){super(),this.uniforms=_i.clone(zo.uniforms),this.material=new Jp({name:zo.name,uniforms:this.uniforms,vertexShader:zo.vertexShader,fragmentShader:zo.fragmentShader}),this._fsQuad=new to(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===la?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ef&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Sx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;function rs(i,e,t={}){return new pn({defines:t,uniforms:e,vertexShader:Sx,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:mn})}function ss(i){return new to(i)}function os(i,e,t){i.setRenderTarget(t),e.render(i)}function ef(i,e){let t=0,n=1/e,r=i;for(;r>0;)t+=n*(r%e),r=Math.floor(r/e),n/=e;return t}const yx=`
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
`,bx=`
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
`;class Ex extends bi{constructor(e,t,n){super(),this.camera=e,this.needsSwap=!1,this.renderToScreen=!1,this.scale=.5,this.depthTexture=null;const r=Math.max(2,Math.round(t*this.scale)),s=Math.max(2,Math.round(n*this.scale)),o={type:Gn,depthBuffer:!1,stencilBuffer:!1};this.rtA=new vn(r,s,o),this.rtB=new vn(r,s,o),this.material=rs(yx,{tDepth:{value:null},uInvProj:{value:new Tt},uProj:{value:new Tt},uFullRes:{value:new Te(t,n)},uNear:{value:.3},uFar:{value:2e3}}),this.blurMaterial=rs(bx,{tDiffuse:{value:null},uTexel:{value:new Te(1/r,1/s)}}),this.quad=ss(this.material),this.blurQuad=ss(this.blurMaterial),this.texture=this.rtB.texture}setSize(e,t){const n=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(t*this.scale));this.rtA.setSize(n,r),this.rtB.setSize(n,r),this.material.uniforms.uFullRes.value.set(e,t),this.blurMaterial.uniforms.uTexel.value.set(1/n,1/r)}render(e){this.depthTexture&&(this.material.uniforms.tDepth.value=this.depthTexture,os(e,this.quad,this.rtA),this.blurMaterial.uniforms.tDiffuse.value=this.rtA.texture,os(e,this.blurQuad,this.rtB))}dispose(){this.rtA.dispose(),this.rtB.dispose(),this.material.dispose(),this.blurMaterial.dispose(),this.quad.dispose(),this.blurQuad.dispose()}}const Tx=`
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
`;class wx extends bi{constructor(e,t,n=hn){super(),this.needsSwap=!0,this.historyValid=!1,this.rtHistory=new vn(e,t,{type:n,depthBuffer:!1,stencilBuffer:!1}),this.material=rs(Tx,{tDiffuse:{value:null},tDepth:{value:null},tPrev:{value:null},uResolution:{value:new Te(e,t)},uCurrInvViewProj:{value:new Tt},uPrevViewProj:{value:new Tt},uCurrViewProjUnjittered:{value:new Tt},uPrevViewProjUnjittered:{value:new Tt},uSkipHistory:{value:1},uBaseWeight:{value:.1}}),this.copyMaterial=rs(`
        varying vec2 vUv;
        uniform sampler2D tDiffuse;
        void main() { gl_FragColor = texture2D(tDiffuse, vUv); }
      `,{tDiffuse:{value:null}}),this.quad=ss(this.material),this.copyQuad=ss(this.copyMaterial)}reset(){this.historyValid=!1}setSize(e,t){const n=Math.max(2,Math.round(e)),r=Math.max(2,Math.round(t));this.rtHistory.width===n&&this.rtHistory.height===r||(this.rtHistory.setSize(n,r),this.material.uniforms.uResolution.value.set(n,r),this.historyValid=!1)}render(e,t,n){const r=this.material.uniforms;r.tDiffuse.value=n.texture,r.tPrev.value=this.rtHistory.texture,r.uSkipHistory.value=this.historyValid?0:1;const s=this.renderToScreen?null:t;os(e,this.quad,s),this.renderToScreen||(this.copyMaterial.uniforms.tDiffuse.value=t.texture,os(e,this.copyQuad,this.rtHistory),this.historyValid=!0)}dispose(){this.rtHistory.dispose(),this.material.dispose(),this.copyMaterial.dispose(),this.quad.dispose(),this.copyQuad.dispose()}}const Ax=`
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
`;class Rx extends bi{constructor(e,t){super(),this.needsSwap=!0,this.material=rs(Ax,{tDiffuse:{value:null},tDepth:{value:null},uResolution:{value:new Te(e,t)},uCurrInvViewProj:{value:new Tt},uCurrViewProj:{value:new Tt},uPrevViewProj:{value:new Tt},uNear:{value:.5},uFar:{value:2600},uStrength:{value:.55}}),this.quad=ss(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;os(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}const Cx=`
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
`;class Px extends bi{constructor(e,t){super(),this.needsSwap=!0,this.material=rs(Cx,{tDiffuse:{value:null},tDepth:{value:null},tAO:{value:null},uInvProj:{value:new Tt},uResolution:{value:new Te(e,t)},uTime:{value:0},uNear:{value:.3},uFar:{value:2e3},uAerialDensity:{value:27e-5},uAOStrength:{value:1},uHazeColor:{value:new tt(.33,.46,.63)},uHazeWarm:{value:new tt(.78,.71,.6)}}),this.quad=ss(this.material)}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture;const r=this.renderToScreen?null:t;os(e,this.quad,r)}setSize(e,t){this.material.uniforms.uResolution.value.set(e,t)}dispose(){this.material.dispose(),this.quad.dispose()}}function Dx(i){try{const e=i.extensions;if(e&&typeof e.has=="function")return e.has("EXT_color_buffer_float")||e.has("EXT_color_buffer_half_float")}catch{}return!1}function Lx({renderer:i,scene:e,camera:t,width:n,height:r,mobile:s=!1}){i.toneMapping=la,i.toneMappingExposure=1;const a=Dx(i)?hn:Gn,c=new vn(n,r,{type:a,depthBuffer:!1,stencilBuffer:!1});c.texture.name="EffectComposer.rt1";const l=new _x(i,c);l.renderTarget2.depthBuffer=!1,l.renderTarget2.stencilBuffer=!1,l.setPixelRatio(1);const u={renderer:i,scene:e,camera:t,width:n,height:r,selects:[]},f=new vi(u);f.output=vi.OUTPUT.Default,f.opacity=.48,f.maxDistance=130,f.thickness=.022,f.blur=!0,f.resolutionScale=s?.5:.75,f.needsSwap=!0;for(const ze of[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2,f.prevRenderTarget])ze&&(ze.depthBuffer=!1,ze.stencilBuffer=!1);const h=a===hn?hn:Gn;for(const ze of[f.ssrRenderTarget,f.blurRenderTarget,f.blurRenderTarget2,f.prevRenderTarget])ze?.texture&&(ze.texture.type=h);a!==hn?(f.beautyRenderTarget.texture.type=a,f.normalRenderTarget.texture.type=a,f.metalnessRenderTarget.texture.type=a):s&&(f.normalRenderTarget.texture.type=Gn,f.metalnessRenderTarget.texture.type=Gn);for(const ze of[f.blurMaterial,f.blurMaterial2]){if(!ze||typeof ze.fragmentShader!="string")continue;const it=ze.fragmentShader.replace(/\/\s*a\s*;/g,"/ max(a, 1e-4);");it===ze.fragmentShader?console.warn("postfx: SSR blur shader alpha guard pattern not found; skipping patch"):(ze.fragmentShader=it,ze.needsUpdate=!0)}if(f.ssrMaterial&&typeof f.ssrMaterial.fragmentShader=="string"){const ze=f.ssrMaterial.fragmentShader.replace("void main(){","void main(){ gl_FragColor = vec4(0.0);");ze===f.ssrMaterial.fragmentShader?console.warn("postfx: SSR shader main guard pattern not found; skipping patch"):(f.ssrMaterial.fragmentShader=ze,f.ssrMaterial.needsUpdate=!0)}const p=f.beautyRenderTarget.depthTexture;p&&p.dispose();const g=new ua(n,r);g.type=sr,g.minFilter=Kt,g.magFilter=Kt,f.beautyRenderTarget.depthTexture=g,f.ssrMaterial.uniforms.tDepth.value=g,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.tDepth.value=g),l.addPass(f);const v=new Ex(t,n,r);v.depthTexture=g,l.addPass(v);const m=new wx(n,r,a);m.material.uniforms.tDepth.value=g,l.addPass(m);const d=new Rx(n,r);d.material.uniforms.tDepth.value=g,d.enabled=!s,l.addPass(d);const M=new is(new Te(n,r),s?.055:.07,.46,.86);for(const ze of[M.renderTargetBright,...M.renderTargetsHorizontal,...M.renderTargetsVertical])ze&&(ze.depthBuffer=!1,ze.stencilBuffer=!1,a!==hn&&ze.texture&&(ze.texture.type=a));l.addPass(M);const x=new Px(n,r);x.material.uniforms.tDepth.value=g,x.material.uniforms.tAO.value=v.texture,l.addPass(x);const _=new Mx;l.addPass(_);let A=!1,b=0,w=!0,C=!1,y=Math.max(2,Math.round(n)),S=Math.max(2,Math.round(r));const D=new Tt,I=new Tt,U=new Tt,O=new Tt,N=new Tt,F=new tt,ee=.5;function q(ze,it){if(!s)return;const K=Math.max(2,Math.round(ze*ee)),oe=Math.max(2,Math.round(it*ee));for(const de of[f.normalRenderTarget,f.metalnessRenderTarget])de&&(de.width!==K||de.height!==oe)&&de.setSize(K,oe)}q(n,r);function ae(ze,it){if(A)return;const K=Math.max(2,Math.round(ze)),oe=Math.max(2,Math.round(it));if(C&&K===y&&oe===S)return;const de=K!==y||oe!==S;y=K,S=oe,l.setSize(y,S),q(y,S),f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(t.projectionMatrix),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),(de||!C)&&(w=!0,m.reset()),C=!0}function ve(ze){const it=Array.isArray(ze)?ze:[];f.selective&&Array.isArray(f._selects)?f._selects=it:f.selects=it}function Ie(){w=!0,b=0,D.identity(),I.identity(),U.identity(),O.identity(),N.identity(),m.reset(),v.depthTexture=g}function Ue(ze=.016,it=0){if(A)return;t.updateMatrixWorld(!0);const K=y,oe=S,de=t.projectionMatrix;O.multiplyMatrices(de,t.matrixWorldInverse);const Ve=w?O:N,Fe=ef(b+1,2)-.5,$=ef(b+1,3)-.5;b=(b+1)%8;const _e=2*Fe/K,P=2*$/oe;de.elements[8]-=_e,de.elements[9]-=P,t.projectionMatrixInverse.copy(de).invert(),I.multiplyMatrices(de,t.matrixWorldInverse),U.copy(I).invert();const we=w?I:D;f.ssrMaterial.uniforms.cameraProjectionMatrix.value.copy(de),f.ssrMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(t.projectionMatrixInverse),f.ssrMaterial.uniforms.cameraNear.value=t.near,f.ssrMaterial.uniforms.cameraFar.value=t.far,f.depthRenderMaterial&&(f.depthRenderMaterial.uniforms.cameraNear.value=t.near,f.depthRenderMaterial.uniforms.cameraFar.value=t.far),v.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),v.material.uniforms.uProj.value.copy(de),v.material.uniforms.uNear.value=t.near,v.material.uniforms.uFar.value=t.far,v.depthTexture=g;const Re=m.material.uniforms;Re.tDepth.value=g,Re.uCurrInvViewProj.value.copy(U),Re.uPrevViewProj.value.copy(we),Re.uCurrViewProjUnjittered.value.copy(O),Re.uPrevViewProjUnjittered.value.copy(Ve),Re.uBaseWeight.value=s?.13:.1,x.material.uniforms.tDepth.value=g,x.material.uniforms.tAO.value=v.texture,x.material.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),x.material.uniforms.uNear.value=t.near,x.material.uniforms.uFar.value=t.far,x.material.uniforms.uTime.value=it/1e3;const De=d.material.uniforms;De.tDepth.value=g,De.uCurrInvViewProj.value.copy(U),De.uCurrViewProj.value.copy(O),De.uPrevViewProj.value.copy(Ve),De.uNear.value=t.near,De.uFar.value=t.far,De.uStrength.value=s?.45:.55,f.ssrMaterial.uniforms.tDepth.value=g,i.getClearColor(F);const ye=i.getClearAlpha(),Ft=i.getRenderTarget();i.setRenderTarget(f.ssrRenderTarget),i.setClearColor(0,0),i.clear(),i.setClearColor(F,ye),i.setRenderTarget(Ft);try{l.render(ze)}finally{de.elements[8]+=_e,de.elements[9]+=P,t.projectionMatrixInverse.copy(de).invert()}D.copy(I),N.copy(O),w=!1}function nt(){A||(A=!0,f.beautyRenderTarget&&(f.beautyRenderTarget.depthTexture=null),l.dispose(),f.ssrMaterial?.dispose?.(),f.dispose?.(),v.dispose(),m.dispose(),M.dispose(),x.dispose(),d.dispose(),_.dispose?.(),g.dispose())}return{composer:l,ssrPass:f,aoPass:v,taaPass:m,bloomPass:M,gradePass:x,motionBlurPass:d,outputPass:_,resize:ae,setSSRSelects:ve,reset:Ie,render:Ue,dispose:nt,get depthTexture(){return g}}}const Ho=2600,Ix=1500,tf=1.5,Ux=320,Nx={office:[3.5,4.1],commercial:[3.15,4.05],apartment:[2.9,3.25],house:[2.85,3.4],hanok:[2.75,3.2],church:[4,5],school:[3.45,3.9],industrial:[4.3,5.2]},Fx={office:[2.3,3.2],commercial:[2.6,4.3],apartment:[2.8,3.6],house:[2.2,3.4],hanok:[2,2.8],church:[3,4],school:[3.8,5.2],industrial:[3.8,5.2]},Ox={unknown:9,commercial:12,retail:9,office:18,house:6,apartments:28,hotel:22,school:10,hospital:16,church:10,industrial:8,roof:4},Bx=[11101522,10246731,11890264,9326143,11827811,12614234,11897186,13210987,14206888,14865853,13219994,14074528,12562068,12169893,10986138,13619920,10068390,9410203,15000284,14277334,11056546,10399928,12042953,12826025,13216162,13944497,10530481,8678488,7363917,7301731,8363944,10135679,12755066,11569524].map(i=>new tt(i)),kx=[10405080,15185849,12179106,15324570,12824788,15785152,11126720,15115661].map(i=>new tt(i)),zx=[10131343,8684412,7633522,6254179,6976636,10720386,9142901,8159098].map(i=>new tt(i)),Hx=[4541006,3948354,5200482,5917250,7229766,4608090].map(i=>new tt(i)),Vx=[14209734,13090994,12038306,13617339,10462374,14605268,9407104].map(i=>new tt(i)),Gx=[16777215,15789284,14868698,14207928,13423317,14930884,12831942,13615288].map(i=>new tt(i)),Wx=[14263361,13224645,5997731,15131092,12086076,9083516].map(i=>new tt(i)),Xx=[14868956,13619663,12172994,15262936].map(i=>new tt(i)),$x=[12170408,10920602,13090994,9343380].map(i=>new tt(i)),Yx={motorway:"major",motorway_link:"major",trunk:"major",trunk_link:"major",primary:"major",primary_link:"major",secondary:"secondary",secondary_link:"secondary",tertiary:"secondary",tertiary_link:"secondary",residential:"minor",unclassified:"minor",living_street:"minor",service:"minor",pedestrian:"paved",footway:"paved",path:"paved",steps:"paved",cycleway:"paved",track:"minor"},qx=new Set(["pedestrian","footway","path","steps","cycleway"]),jx=new Set(["quarter","neighbourhood","neighborhood","suburb","city","town","village","hamlet","locality","isolated_dwelling","road","street","residential","pedestrian_street","footway"]),nf=new W(.42,.8,.34).normalize();function Vn(i,e,t){return i<e?e:i>t?t:i}function Ii(i,e){const t=Vn(Math.floor(e*i.length),0,i.length-1);return i[t]}function uh(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],r=i[(t+1)%i.length],s=n[0],o=-n[1],a=r[0],c=-r[1];e+=s*c-a*o}return e/2}function $t(i){const e=String(i);let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}function rl(i){if(!Array.isArray(i)||i.length<3)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))return null;const n=e[e.length-1];n&&n[0]===t[0]&&n[1]===t[1]||e.push([t[0],t[1]])}if(e.length>1){const t=e[0],n=e[e.length-1];Math.abs(t[0]-n[0])<1e-6&&Math.abs(t[1]-n[1])<1e-6&&e.pop()}return e.length>=3?e:null}function Jo(i){let e=0;for(let t=0,n=i.length-1;t<i.length;n=t++)e+=(i[n][0]+i[t][0])*(i[n][1]-i[t][1]);return Math.abs(e)/2}function ar(i){if(!Array.isArray(i)||i.length<2)return null;const e=[];for(const t of i){if(!t||!Number.isFinite(t[0])||!Number.isFinite(t[1]))continue;const n=e[e.length-1];n&&Math.hypot(n[0]-t[0],n[1]-t[1])<1e-4||e.push([t[0],t[1]])}return e.length>=2?e:null}function Vo(i,e,t){const n=i.getAttribute("uv");if(!n)return i;for(let r=0;r<n.count;r++)n.setXY(r,n.getX(r)*e,n.getY(r)*t);return n.needsUpdate=!0,i}function sl(i){const e=i.index?i.toNonIndexed():i;return e!==i&&i.dispose(),e}function Kx(i,e,t=null){const n=i.index?i.toNonIndexed():i;n!==i&&i.dispose();const r=n.getAttribute("position").count,s=new Float32Array(r*3);for(let o=0;o<r;o++)s[o*3]=e.r,s[o*3+1]=e.g,s[o*3+2]=e.b;if(n.setAttribute("color",new In(s,3)),t){const o=new Float32Array(r*4);for(let a=0;a<r;a++)o[a*4]=t[0],o[a*4+1]=t[1],o[a*4+2]=t[2],o[a*4+3]=t[3];n.setAttribute("aAtlas",new In(o,4))}else n.getAttribute("aAtlas")&&n.deleteAttribute("aAtlas");return n}const Zx={position:3,normal:3,uv:2,color:3,aAtlas:4};function Ji(i){if(!i.length)return null;const e=[];let t=0;for(const o of i){if(!o)continue;const a=o.index?o.toNonIndexed():o;a!==o&&o.dispose(),e.push(a),t+=a.getAttribute("position").count}if(!e.length||t===0){for(const o of e)o.dispose();return null}const n=e[0],r=["position","normal","uv","color","aAtlas"].filter(o=>n.getAttribute(o)),s=new cn;for(const o of r){const a=Zx[o],c=new Float32Array(t*a),l=o==="color"?[1,1,1]:o==="aAtlas"?[0,0,1,1]:o==="normal"?[0,1,0]:[0,0];let u=0;for(const f of e){const h=f.getAttribute("position").count,p=f.getAttribute(o);if(p&&p.array.length===h*a)c.set(p.array,u*a);else if(p)for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=p.array[g*p.itemSize+v]??l[v];else for(let g=0;g<h;g++)for(let v=0;v<a;v++)c[(u+g)*a+v]=l[v];u+=h}s.setAttribute(o,new In(c,a))}for(const o of e)o.dispose();return s}function Jx(i){const e=String(i?.name||""),t=i?.center||{},n=(o,a,c=.03)=>{const l=Number(t.lat),u=Number(t.lon);return Number.isFinite(l)&&Number.isFinite(u)&&Math.abs(l-o)<c&&Math.abs(u-a)<c},r=/홍대/.test(e)||n(37.5563,126.9236,.04),s=/명동/.test(e)||n(37.5636,126.985,.03);return{hanok:/전주|한옥|hanok/i.test(e)||n(35.8159,127.153),gamcheon:/감천/.test(e)||n(35.0975,129.0105),hongdae:r,myeongdong:s}}function Es(i,e){let t=0;for(let n=0;n<e.length;n++)if(t+=e[n],i<=t)return n+1;return e.length}function Qx(i,e,t,n,r,s){const o=String(i?.kind||"unknown").toLowerCase(),a=`${i?.id??""}:${i?.kind??""}`,c=b=>$t(`${a}:${b}`);let l=o,u=Number(i?.height);const f=Number.isFinite(u)&&u>0,h=Ox[l]??-1,p=!f||h>0&&Math.abs(u-h)<.05,g=Jo(e),v=t.nearMajor?t.nearMajor(r,s,16):!1;if(l==="unknown")if(t.hongdae)if(v){const b=g,w=c("hk");b>=260&&w>.78?l=c("hk2")>.35?"office":"apartments":w>.965?l="hotel":b<70&&w>.86?l="house":l=c("hk3")>.28?"commercial":"retail"}else{const b=c("hk");g<42?l=b<.48?"house":b<.78?"commercial":b<.9?"hanok":b<.96?"industrial":"commercial":g<120?l=b<.42?"house":b<.74?"commercial":b<.83?"retail":b<.91?"hanok":b<.96?"industrial":b<.985?"office":"apartments":g<280?l=b<.52?"commercial":b<.7?"house":b<.83?"office":b<.93?"apartments":b<.975?"retail":"industrial":l=b<.45?"commercial":b<.68?"office":b<.92?"apartments":"industrial"}else if(t.myeongdong)if(v){const b=c("mk");g>=320&&b>.8?l="office":b>.96?l="hotel":l=c("mk2")>.3?"commercial":"retail"}else{const b=c("mk");g<60?l=b<.42?"house":b<.72?"commercial":b<.84?"hanok":b<.92?"industrial":"retail":g<220?l=b<.5?"commercial":b<.68?"house":b<.82?"office":b<.92?"apartments":"retail":l=b<.55?"commercial":b<.78?"office":b<.95?"apartments":"industrial"}else{const b=c("uk");g<55?l=b<.48?"house":b<.86?"commercial":b<.94?"hanok":"industrial":g<160?l=b<.42?"house":b<.8?"commercial":b<.9?"office":b<.96?"apartments":"industrial":g<420?l=b<.6?"commercial":b<.76?"office":b<.9?"apartments":"industrial":g<1e3?l=b<.45?"office":b<.78?"apartments":b<.92?"commercial":"industrial":l=b<.5?"apartments":"office"}else t.hongdae&&(l==="roof"?l=c("rk")<.6?"commercial":"house":l==="commercial"&&!v&&g<85&&c("rc")<.32&&(l="house"));let m;switch(l){case"office":m="office";break;case"apartments":m="apartment";break;case"hotel":m=u>28?"office":"commercial";break;case"commercial":case"retail":case"roof":m="commercial";break;case"house":m=t.hanok&&g<240?"hanok":"house";break;case"church":m="church";break;case"school":case"hospital":m="school";break;case"industrial":m="industrial";break;default:m="commercial"}t.hongdae&&l==="house"&&c("hkh")<.12&&(m="hanok");const d=Nx[m]||[3,3.6],M=Fx[m]||[2.4,3.6];let x=d[0]+c("fh")*(d[1]-d[0]);const _=M[0]+c("bw")*(M[1]-M[0]);if(p){const b=t.hongdae||t.myeongdong;if(t.hongdae){let w=2;switch(l){case"commercial":case"retail":if(v)w=Es(c("fl"),[.18,.36,.28,.18]),x=3.35+c("fh2")*.85;else{const C=c("fl");g<55?w=C<.35?1:2:g<180?w=C<.18?1:C<.68?2:3:w=C<.12?1:C<.5?2:C<.84?3:4,x=3.05+c("fh2")*.9}l==="retail"&&(w=Math.min(w,3));break;case"house":w=Es(c("fl"),[.24,.49,.27]),x=2.85+c("fh2")*.55;break;case"hanok":w=c("fl")<.14?2:1,x=2.75+c("fh2")*.45;break;case"office":w=v?Es(c("fl"),[.18,.28,.28,.18,.08])+4:Es(c("fl"),[.35,.35,.2,.1])+2,x=3.55+c("fh2")*.45;break;case"apartments":w=v?8+Math.floor(c("fl")*7):4+Math.floor(c("fl")*6),x=2.9+c("fh2")*.25;break;case"hotel":w=4+Math.floor(c("fl")*5),x=3.3+c("fh2")*.4;break;case"industrial":w=c("fl")<.75?1:2,x=4.5+c("fh2")*.9;break;case"church":w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8;break;case"school":case"hospital":w=2+Math.floor(c("fl")*3),x=3.5+c("fh2")*.35;break;default:w=2+Math.floor(c("fl")*2)}u=w*x}else if(b){let w=3;l==="commercial"||l==="retail"?(w=v?Es(c("fl"),[.2,.33,.27,.14,.06])+1:2+Math.floor(c("fl")*4),x=3.25+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.55):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*6),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*9),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.7?1:2,x=4.4+c("fh2")*.9):w=2+Math.floor(c("fl")*3),u=w*x}else{let w=3;l==="commercial"||l==="retail"?(w=2+Math.floor(c("fl")*(g>300?5:4)),x=3.2+c("fh2")*.75):l==="house"?(w=1+Math.floor(c("fl")*3),x=2.85+c("fh2")*.5):l==="hanok"?(w=1,x=2.75+c("fh2")*.4):l==="office"?(w=4+Math.floor(c("fl")*8),x=3.55+c("fh2")*.45):l==="apartments"?(w=5+Math.floor(c("fl")*10),x=2.9+c("fh2")*.25):l==="hotel"?(w=4+Math.floor(c("fl")*7),x=3.3+c("fh2")*.4):l==="industrial"?(w=c("fl")<.72?1:2,x=4.4+c("fh2")*.9):l==="church"?(w=c("fl")<.8?1:2,x=4.2+c("fh2")*.8):l==="school"||l==="hospital"?(w=2+Math.floor(c("fl")*4),x=3.5+c("fh2")*.35):w=2+Math.floor(c("fl")*3),u=w*x}}u=Vn(u,3,Ux);let A=Number(i?.minHeight);return(!Number.isFinite(A)||A<0)&&(A=0),A>u-1.4&&(A=Math.max(0,u-1.4)),u-A>.6?{kind:l,style:m,height:u,minHeight:A,area:g,hash:n,floorHeight:x,bayWidth:_,defaultish:p,key:a}:null}function Ts(i,e,t,n=.25,r=.25,s=0){const o=ar(i);if(!o)return null;const a=[],c=[],l=[],u=o.length,f=new Array(u),h=new Array(u),p=new Array(u).fill(0);for(let v=0;v<u;v++){const m=o[v];v>0&&(p[v]=p[v-1]+Math.hypot(m[0]-o[v-1][0],m[1]-o[v-1][1]));const d=o[Math.max(0,v-1)],M=o[Math.min(u-1,v+1)];let x=M[0]-d[0],_=M[1]-d[1];const A=Math.hypot(x,_);if(!(A>1e-6))return null;x/=A,_/=A;const b=_,w=-x;f[v]=[m[0]+b*e,m[1]+w*e],h[v]=[m[0]-b*e,m[1]-w*e]}for(let v=0;v<u-1;v++){const m=f[v],d=h[v],M=f[v+1],x=h[v+1];if(!m||!d||!M||!x)continue;const _=0,A=2*e*n,b=(p[v]+s)*r,w=(p[v+1]+s)*r,C=[[m,_,b],[x,A,w],[d,A,b],[m,_,b],[M,_,w],[x,A,w]];for(const[y,S,D]of C)a.push(y[0],t,-y[1]),c.push(0,1,0),l.push(S,D)}if(!a.length)return null;const g=new cn;return g.setAttribute("position",new dt(a,3)),g.setAttribute("normal",new dt(c,3)),g.setAttribute("uv",new dt(l,2)),g}function ol(i,e){const t=ar(i);if(!t)return null;const n=[];for(let r=0;r<t.length;r++){const s=t[r],o=t[Math.max(0,r-1)],a=t[Math.min(t.length-1,r+1)];let c=a[0]-o[0],l=a[1]-o[1];const u=Math.hypot(c,l);u>1e-6&&(c/=u,l/=u,n.push([s[0]+l*e,s[1]-c*e]))}return n.length>=2?n:null}function eM(i,e,t,n,r,s=0){const o=ar(i);if(!o)return null;const a=e/2,c=[],l=[],u=t+n,f=(s%u+u)%u;let h=f<t,p=h?t-f:u-f;for(let d=0;d<o.length-1;d++){const M=o[d],x=o[d+1];let _=Math.hypot(x[0]-M[0],x[1]-M[1]);if(_<1e-5)continue;let A=M[0],b=M[1];const w=(x[0]-M[0])/_,C=(x[1]-M[1])/_;let y=_;for(;y>1e-4;){const S=Math.min(p,y),D=A+w*S,I=b+C*S;if(h){const U=C,O=-w,N=[A+U*a,b+O*a],F=[A-U*a,b-O*a],ee=[D+U*a,I+O*a],q=[D-U*a,I-O*a];for(const ae of[N,q,F,N,ee,q])c.push(ae[0],r,-ae[1]),l.push(0,0)}A=D,b=I,y-=S,p-=S,p<=1e-4&&(h=!h,p=h?t:n)}}if(!c.length)return null;const g=new cn;g.setAttribute("position",new dt(c,3));const v=c.length/3,m=new Float32Array(v*3);for(let d=0;d<v;d++)m[d*3+1]=1;return g.setAttribute("normal",new In(m,3)),g.setAttribute("uv",new dt(l,2)),g}function tM(i,e,t,n){const r=ar(i);if(!r)return null;const s=[],o=[],a=[];let c=0;for(let u=0;u<r.length-1;u++){const f=r[u],h=r[u+1],p=Math.hypot(h[0]-f[0],h[1]-f[1]);if(p<1e-4)continue;const g=(h[0]-f[0])/p,v=(h[1]-f[1])/p,m=-v*n,d=g*n,M=m,x=-d,_=c*.58,A=(c+p)*.58,b=[f[0],e,-f[1],_,0],w=[h[0],e,-h[1],A,0],C=[h[0],t,-h[1],A,.09],y=[f[0],t,-f[1],_,.09],D=v*M+g*x<0?[[b,C,w],[b,y,C]]:[[b,w,C],[b,C,y]];for(const I of D)for(const U of I)s.push(U[0],U[1],U[2]),o.push(M,0,x),a.push(U[3],U[4]);c+=p}if(!s.length)return null;const l=new cn;return l.setAttribute("position",new dt(s,3)),l.setAttribute("normal",new dt(o,3)),l.setAttribute("uv",new dt(a,2)),l}function Qo(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c<1e-9)return{dist:Math.hypot(i-t,e-n),x:t,y:n};const l=Vn(((i-t)*o+(e-n)*a)/c,0,1),u=t+o*l,f=n+a*l;return{dist:Math.hypot(i-u,e-f),x:u,y:f}}function nM(i,e,t){let n=1/0;for(let r=0;r<t.length;r++){const s=t[r],o=t[(r+1)%t.length],a=Qo(i,e,s[0],s[1],o[0],o[1]).dist;a<n&&(n=a)}return n}function al(i,e,t=0,n=2){const r=ar(i);if(!r)return[];let s=0;for(let f=0;f<r.length-1;f++)s+=Math.hypot(r[f+1][0]-r[f][0],r[f+1][1]-r[f][1]);if(!(s>1e-4))return[];const o=[];let a=[],c=0;const l=()=>{a.length>=2&&o.push(a),a=[]},u=(f,h,p)=>{if(p<t||p>s-t||!e(f,h)){l();return}const g=a[a.length-1];g&&Math.abs(g[0]-f)<1e-5&&Math.abs(g[1]-h)<1e-5||a.push([f,h])};for(let f=0;f<r.length-1;f++){const h=r[f],p=r[f+1],g=Math.hypot(p[0]-h[0],p[1]-h[1]);if(g<1e-4)continue;const v=(p[0]-h[0])/g,m=(p[1]-h[1])/g,d=Math.max(1,Math.ceil(g/n));for(let M=0;M<=d;M++){const x=M/d;u(h[0]+v*g*x,h[1]+m*g*x,c+g*x)}c+=g}return l(),o}function ws(i,e,t=0){const n=ar(i);if(!n)return[];const r=[];let s=t,o=0;for(let a=0;a<n.length-1;a++){const c=n[a],l=n[a+1],u=Math.hypot(l[0]-c[0],l[1]-c[1]);if(u<1e-4)continue;const f=(l[0]-c[0])/u,h=(l[1]-c[1])/u;let p=s;for(;p<=u;)r.push({e:c[0]+f*p,n:c[1]+h*p,de:f,dn:h,dist:o+p}),p+=e;s=p-u,o+=u}return r}function fh(i,e,t,n,r,s,o=null,a=.25){const c=[e,t,n,r].map(u=>[u[0],s,-u[1]]),l=[[0,1,2],[0,2,3]];for(let u=0;u<2;u++){let[f,h,p]=l[u];const g=c[f],v=c[h],m=c[p],d=v[0]-g[0];v[1]-g[1];const M=v[2]-g[2],x=m[0]-g[0];m[1]-g[1];const _=m[2]-g[2];if(M*x-d*_<0){const b=h;h=p,p=b}for(const b of[f,h,p]){const w=c[b];i.positions.push(w[0],w[1],w[2]),i.normals.push(0,1,0),i.uvs.push(w[0]*a,-w[2]*a),o&&i.colors&&i.colors.push(o.r,o.g,o.b)}}}function iM(i,e,t=.25){if(!i.length)return null;const n={positions:[],normals:[],uvs:[]};for(const s of i)fh(n,s[0],s[1],s[2],s[3],e,null,t);const r=new cn;return r.setAttribute("position",new dt(n.positions,3)),r.setAttribute("normal",new dt(n.normals,3)),r.setAttribute("uv",new dt(n.uvs,2)),r}function rM(i){if(!i.length)return null;const e={positions:[],normals:[],uvs:[],colors:[]};for(const n of i)fh(e,n.corners[0],n.corners[1],n.corners[2],n.corners[3],n.y,n.color,.26);if(!e.positions.length)return null;const t=new cn;return t.setAttribute("position",new dt(e.positions,3)),t.setAttribute("normal",new dt(e.normals,3)),t.setAttribute("uv",new dt(e.uvs,2)),t.setAttribute("color",new dt(e.colors,3)),t}function Go(i,e,t,n,r,s){const o=new Tr(n,r,s);return o.translate(i,t+r/2,-e),o}function As(i,e,t,n,r,s,o=0){const a=new Tr(n,r,s);return o&&a.rotateY(o),a.translate(i,t,-e),a}function ui(i,e,t,n,r,s,o=8){const a=new fa(n,r,s,o,1,!1);return a.translate(i,t+s/2,-e),a}function wc(i){let e=0,t=0;for(const p of i)e+=p[0],t+=p[1];e/=i.length,t/=i.length;let n=0,r=1,s=0;for(let p=0;p<i.length;p++){const g=i[p],v=i[(p+1)%i.length],m=Math.hypot(v[0]-g[0],v[1]-g[1]);m>n&&(n=m,r=(v[0]-g[0])/m,s=(v[1]-g[1])/m)}const o=-s,a=r;let c=1/0,l=-1/0,u=1/0,f=-1/0;for(const p of i){const g=(p[0]-e)*r+(p[1]-t)*s,v=(p[0]-e)*o+(p[1]-t)*a;g<c&&(c=g),g>l&&(l=g),v<u&&(u=v),v>f&&(f=v)}return{cx:e,cy:t,de:r,dn:s,pe:o,pn:a,minU:c,maxU:l,minV:u,maxV:f,toWorld:(p,g,v)=>{const m=e+p*r+g*o,d=t+p*s+g*a;return[m,v,-d]}}}function sM(i){const e=i.length;if(e<3)return!1;const t=uh(i);if(Math.abs(t)<1e-6)return!1;const n=t>0?1:-1;for(let r=0;r<e;r++){const s=i[r],o=i[(r+1)%e],a=i[(r+2)%e],c=o[0]-s[0],l=-(o[1]-s[1]),u=a[0]-o[0],f=-(a[1]-o[1]);if((c*f-u*l)*n<-1e-6)return!1}return!0}function oM(i,e,t=.12){if(!sM(i))return!1;const n=e.minU+t,r=e.maxU-t,s=e.minV+t,o=e.maxV-t;if(r<=n||o<=s)return!1;const a=[[n,s],[r,s],[r,o],[n,o]];for(const[c,l]of a){const u=e.cx+c*e.de+l*e.pe,f=e.cy+c*e.dn+l*e.pn;if(!Mr(u,f,i))return!1}for(const c of i){const l=(c[0]-e.cx)*e.de+(c[1]-e.cy)*e.dn,u=(c[0]-e.cx)*e.pe+(c[1]-e.cy)*e.pn,f=Math.min(Math.abs(l-e.minU),Math.abs(l-e.maxU)),h=Math.min(Math.abs(u-e.minV),Math.abs(u-e.maxV));if(Math.min(f,h)>.4)return!1}return!0}function aM(i,e,t,n){const r=wc(i),s=r.minU-t,o=r.maxU+t,a=r.minV-t,c=r.maxV+t,l=(a+c)/2,u=e+n,f=[],h=[],p=[],g=r.toWorld(s,a,e),v=r.toWorld(o,a,e),m=r.toWorld(o,c,e),d=r.toWorld(s,c,e),M=r.toWorld(s,l,u),x=r.toWorld(o,l,u),_=(N,F,ee,q,ae,ve,Ie)=>{let Ue=F,nt=ee,ze=ae,it=ve;const K=Ue[0]-N[0],oe=Ue[1]-N[1],de=Ue[2]-N[2],Ve=nt[0]-N[0],Fe=nt[1]-N[1],$=nt[2]-N[2];let _e=oe*$-de*Fe,P=de*Ve-K*$,we=K*Fe-oe*Ve,Re=Math.hypot(_e,P,we)||1;_e/=Re,P/=Re,we/=Re,(Ie==="up"?P<0:_e*Ie[0]+we*Ie[2]<0)&&(Ue=ee,nt=F,ze=ve,it=ae,_e=-_e,P=-P,we=-we);for(const[De,ye]of[[N,q],[Ue,ze],[nt,it]])f.push(De[0],De[1],De[2]),h.push(_e,P,we),p.push(ye[0],ye[1])},A=Math.hypot(l-a,n)/2.2,b=(o-s)/2.2,w=e/2.2,C=[0,0],y=[b,0],S=[b,A],D=[0,A];_(g,v,x,C,y,S,"up"),_(g,x,M,C,S,D,"up"),_(d,M,x,[0,0],[0,A],[b,A],"up"),_(d,x,m,[0,0],[b,A],[b,0],"up");const I=r.toWorld(s-1,(a+c)/2,e),U=r.toWorld(o+1,(a+c)/2,e);_(g,d,M,[0,w],[0,w+(c-a)/2.2],[(c-a)/4.4,w+n/2.2],[I[0]-r.cx,0,I[2]+r.cy]),_(v,x,m,[0,w],[(c-a)/4.4,w+n/2.2],[0,w+(c-a)/2.2],[U[0]-r.cx,0,U[2]+r.cy]);const O=new cn;return O.setAttribute("position",new dt(f,3)),O.setAttribute("normal",new dt(h,3)),O.setAttribute("uv",new dt(p,2)),O}function lM(i,e,t,n){const r=wc(i),s=r.minU-.2,o=r.maxU+.2,a=r.minV-.2,c=r.maxV+.2,l=[],u=[],f=[],h=(m,d,M,x)=>{let _=d,A=M;const b=_[0]-m[0],w=_[1]-m[1],C=_[2]-m[2],y=A[0]-m[0],S=A[1]-m[1],D=A[2]-m[2];let I=w*D-C*S,U=C*y-b*D,O=b*S-w*y;(x==="up"?U<0:I*x[0]+U*x[1]+O*x[2]<0)&&(_=M,A=d,I=-I,U=-U,O=-O);const N=Math.hypot(I,U,O)||1;I/=N,U/=N,O/=N;for(const F of[m,_,A])l.push(F[0],F[1],F[2]),u.push(I,U,O),f.push(F[0]/2.6,-F[2]/2.6)},p=[r.de,0,-r.dn],g=Vn(Math.round(t),2,5);for(let m=0;m<g;m++){const d=s+(o-s)*m/g,M=s+(o-s)*(m+1)/g,x=r.toWorld(d,a,e),_=r.toWorld(d,c,e),A=r.toWorld(M,c,e+n),b=r.toWorld(M,a,e+n),w=r.toWorld(M,a,e),C=r.toWorld(M,c,e);h(x,_,A,"up"),h(x,A,b,"up"),h(b,A,C,p),h(b,C,w,p)}const v=new cn;return v.setAttribute("position",new dt(l,3)),v.setAttribute("normal",new dt(u,3)),v.setAttribute("uv",new dt(f,2)),v}function cM({canvas:i}={}){if(!i)throw new Error("createStreetScene: canvas is required");const e=typeof window<"u"&&window.matchMedia?.("(max-width: 720px)").matches||typeof navigator<"u"&&navigator.maxTouchPoints>0&&window.innerWidth<900,t=new q_({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});t.outputColorSpace=Kn,t.toneMapping=la,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=xf,t.shadowMap.autoUpdate=!1;const n=new pp;n.background=new tt(12046308),n.fog=null;const r=new ii(58,1,.5,2600);r.position.set(0,1.7,0),r.lookAt(0,1.7,-1);const s=fx(t),o=new Map,a=[],c=new Ps;c.name="world",n.add(c);let l=null,u=null;function f(le,Me){if(!o.has(le)){const Qe=Me();o.set(le,Qe)}return o.get(le)}function h(le){return le.onBeforeCompile=Me=>{Me.vertexShader=`attribute vec4 aAtlas;
varying vec4 vAtlas;
`+Me.vertexShader,Me.vertexShader=Me.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vAtlas = aAtlas;`),Me.fragmentShader=`varying vec4 vAtlas;
`+Me.fragmentShader,Me.fragmentShader=Me.fragmentShader.replace("void main() {",`vec2 atlasTileUv( vec2 tile ) {
          vec2 t = fract( tile );
          return vAtlas.xy + t * vAtlas.zw;
        }
        void main() {`),Me.fragmentShader=Me.fragmentShader.replace("texture2D( map, vMapUv )","texture2D( map, atlasTileUv( vMapUv ) )").replace(/texture2D\( normalMap, vNormalMapUv \)/g,"texture2D( normalMap, atlasTileUv( vMapUv ) )").replace("texture2D( roughnessMap, vRoughnessMapUv )","texture2D( roughnessMap, atlasTileUv( vMapUv ) )").replace("texture2D( metalnessMap, vMetalnessMapUv )","texture2D( metalnessMap, atlasTileUv( vMapUv ) )")},le.customProgramCacheKey=()=>"facade-atlas-v1",le}function p(le,Me={}){const{color:Qe=16777215,normalScale:pt=1,roughness:ut=1,metalness:ft=1,envMapIntensity:Ze=1,side:kt=Mi,transparent:Vt=!1,opacity:T=1,vertexColors:z=!1,emissive:B=0,emissiveMap:X=null,emissiveIntensity:V=1}=Me,ie={color:Qe,map:le.map,normalMap:le.normalMap,normalScale:new Te(pt,pt),roughnessMap:le.ormMap,metalnessMap:le.ormMap,roughness:ut,metalness:ft,envMapIntensity:Ze,side:kt,transparent:Vt,opacity:T,vertexColors:z};return X&&(ie.emissive=new tt(B),ie.emissiveMap=X,ie.emissiveIntensity=V),new er(ie)}const g={office:1.18,commercial:1.12,apartment:.98,house:.85,hanok:.8,church:.88,school:.92,industrial:.98};function v(le){const Me=`wall:${le}`;return f(Me,()=>{const Qe=s.facades[le],pt=p(Qe,{normalScale:1.55,envMapIntensity:g[le]||1,vertexColors:!0});return h(pt),pt})}function m(le){const Me=`store:${le}`;return f(Me,()=>{const Qe=s.storefronts[le];return p(Qe,{normalScale:1.2,envMapIntensity:.95,vertexColors:!0,emissive:16777215,emissiveMap:Qe.emissiveMap,emissiveIntensity:.48})})}function d(le){const Me=`roof:${le}`;return f(Me,()=>p(s.surfaces[le],{normalScale:le==="roof_tile"?1.7:1.15,envMapIntensity:.72,vertexColors:!0,side:An}))}function M(){return f("trim",()=>p(s.surfaces.trim,{normalScale:1,envMapIntensity:.66,vertexColors:!0}))}function x(){return f("prop:concrete",()=>p(s.surfaces.trim,{normalScale:.9,envMapIntensity:.55,vertexColors:!0}))}function _(){return f("metal",()=>p(s.surfaces.metal,{normalScale:1.2,envMapIntensity:1.1,vertexColors:!0}))}function A(){return f("prop:paint",()=>new er({color:16777215,vertexColors:!0,roughness:.58,metalness:.08,envMapIntensity:.55}))}function b(){return f("prop:foliage",()=>new er({color:16777215,vertexColors:!0,roughness:.86,metalness:0,envMapIntensity:.5}))}function w(le){const Me=`sign:${le}`;return f(Me,()=>{const Qe=s.signs[le];return new er({map:Qe.map,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:Qe.map,emissiveIntensity:.3,envMapIntensity:.55,side:Mi})})}function C(){return f("ground",()=>p(s.surfaces.ground,{normalScale:1.25,envMapIntensity:.6,side:An}))}function y(le){return f(`asphalt:${le}`,()=>{const Me=le==="major"?16777215:le==="secondary"?15329250:14605268,Qe=p(s.surfaces.asphalt,{color:Me,normalScale:1.65,envMapIntensity:.55,side:An});return Qe.polygonOffset=!0,Qe.polygonOffsetFactor=-1,Qe.polygonOffsetUnits=-1,Qe})}function S(){return f("asphalt:patch",()=>{const le=p(s.surfaces.asphalt,{normalScale:1.4,envMapIntensity:.5,vertexColors:!0,side:An});return le.polygonOffset=!0,le.polygonOffsetFactor=-1,le.polygonOffsetUnits=-1,le})}function D(){return f("sidewalk",()=>{const le=p(s.surfaces.sidewalk,{color:15920612,normalScale:1.85,envMapIntensity:.55,side:An});return le.polygonOffset=!0,le.polygonOffsetFactor=-1,le.polygonOffsetUnits=-1,le})}function I(){return f("pedestrian",()=>{const le=p(s.surfaces.pedestrian,{color:15920870,normalScale:1.9,envMapIntensity:.55,side:An});return le.polygonOffset=!0,le.polygonOffsetFactor=-1,le.polygonOffsetUnits=-1,le})}function U(le=0){return f(`grass:${le}`,()=>{const Me=p(s.surfaces.grass,{normalScale:1.25,envMapIntensity:.5,side:An});return Me.color.setHex(le===1?14280904:16777215),Me})}function O(){return f("water",()=>new Qp({color:3235192,roughness:.07,metalness:.08,normalMap:s.waterNormal,normalScale:new Te(.75,.75),clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.65,side:An}))}function N(le){return f(`lane:${le}`,()=>new er({color:le,roughness:.58,metalness:0,envMapIntensity:.4,side:An,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))}function F(){return f("bark",()=>p(s.surfaces.bark,{normalScale:1.4,envMapIntensity:.45}))}function ee(){return f("leaf",()=>new er({color:16777215,map:s.leafMap,roughness:.86,metalness:0,envMapIntensity:.55}))}const q=new am(15135231,9340277,.16),ae=new mu(16773336,3.35);ae.castShadow=!0;const ve=e?1024:2048;ae.shadow.mapSize.set(ve,ve),ae.shadow.camera.left=-140,ae.shadow.camera.right=140,ae.shadow.camera.top=140,ae.shadow.camera.bottom=-140,ae.shadow.camera.near=10,ae.shadow.camera.far=700,ae.shadow.camera.updateProjectionMatrix(),ae.shadow.bias=-35e-5,ae.shadow.normalBias=.07;const Ie=new Cn;ae.target=Ie,n.add(q,ae,Ie);const Ue=nf.clone().multiplyScalar(260),nt=new eo(Ho,Ho,1,1);nt.rotateX(-Math.PI/2),Vo(nt,Ho/6,Ho/6);const ze=C(),it=new an(nt,ze);it.name="ground",it.receiveShadow=!0,n.add(it);let K=!1;const oe=new Sc(1800,64,32),de=new pn({uniforms:{uSunDir:{value:nf.clone()}},vertexShader:`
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
    `,side:Wn,depthWrite:!1,depthTest:!1,fog:!1}),Ve=new an(oe,de);Ve.name="sky-dome",Ve.frustumCulled=!1,Ve.renderOrder=-1e3,Ve.position.copy(r.position),n.add(Ve);let Fe=null,$=null,_e;const P=new Promise(le=>{_e=le});let we=!1;const Re=()=>{we||(we=!0,_e())};let De=!1;const ye=()=>{if(!De){De=!0;try{Ft.dispose()}catch{}}},Ft=new tc(t);Ft.compileEquirectangularShader();const Ge=new URL("hdri/sky.hdr",document.baseURI).href,gt=new th;new j_(gt).load(Ge,le=>{if(K){le.dispose(),ye(),Re();return}try{le.mapping=na,le.colorSpace=or,Fe=le,$=Ft.fromEquirectangular(le),n.environment=$.texture,n.environmentIntensity=.8}catch(Me){K||console.warn("HDRI setup failed",Me),le.dispose(),Fe=null}finally{ye(),Re()}},void 0,le=>{if(K){ye(),Re();return}console.warn("HDRI load failed",le),ye(),Re()});const Wt=new mu(14674687,.3);Wt.position.set(-140,90,-110),n.add(Wt);let L=1,E=1,Y=1,re=1,ce=0,ne=!1,xe=e?.8:1;const $e=e?.55:.7;let Ke=0,he=0,Pe=0;const et=Lx({renderer:t,scene:n,camera:r,width:2,height:2,mobile:e});let Ye=!0,Ce=NaN,st=NaN;function k(le,Me){if(K)return;const Qe=Math.max(1,Math.floor(Number(le)||1)),pt=Math.max(1,Math.floor(Number(Me)||1)),ut=Math.min(globalThis.devicePixelRatio||1,e?1.5:2),ft=1920;let Ze=Qe*ut*xe,kt=pt*ut*xe;if(Ze>ft){const z=ft/Ze;Ze*=z,kt*=z}const Vt=Math.max(2,Math.round(Ze)),T=Math.max(2,Math.round(kt));ne&&Qe===L&&pt===E&&ut===ce&&Vt===Y&&T===re||(L=Qe,E=pt,ce=ut,Y=Vt,re=T,ne=!0,t.setPixelRatio(ce),t.setSize(L,E,!1),r.aspect=L/E,r.updateProjectionMatrix(),et.resize(Y,re))}let fe=null;function Se(){for(const le of[...c.children])c.remove(le),Be(le);a.length=0,fe=null,u&&(u.dispose(),u=null),l&&(l.dispose(),l=null),Ce=NaN,st=NaN,Ye=!0,et.setSSRSelects([])}function Be(le){le.traverse(Me=>{Me.geometry&&Me.geometry.dispose(),Me.isInstancedMesh&&Me.dispose()})}function ue(le,Me,Qe,{castShadow:pt=!0,receiveShadow:ut=!0}={}){if(!le)return null;const ft=Ji(le.geometries);if(!ft)return null;const Ze=new an(ft,Qe);return Ze.castShadow=pt,Ze.receiveShadow=ut,Ze.name=Me,c.add(Ze),le.mesh=Ze,Ze}function Q(le,Me,Qe,pt,ut,ft=null){const Ze=Kx(pt,ut,ft);let kt=le.get(Me);kt||(kt={material:Qe,geometries:[]},le.set(Me,kt)),kt.geometries.push(Ze)}function Xe(le,Me,Qe,pt){let ut=le.get(Me);ut||(ut={material:Qe,geometries:[]},le.set(Me,ut)),ut.geometries.push(pt)}function ot(le,Me,Qe,pt,ut,ft,Ze,kt,Vt,T,z,B,X,V,ie=null,pe=null){if(V){const lt=pt;pt=ft,ft=lt;const Xt=ut;ut=Ze,Ze=Xt}const Ne=ft-pt;let be=-(Ze-ut),He=Ne;const ke=Math.hypot(be,He)||1;be/=ke,He/=ke;const ht=[pt,kt,ut,ft,kt,Ze,ft,Vt,Ze,pt,kt,ut,ft,Vt,Ze,pt,Vt,ut],vt=[be,0,He,be,0,He,be,0,He,be,0,He,be,0,He,be,0,He],Dt=[T,B,z,B,z,X,T,B,z,X,T,X],at=new cn;at.setAttribute("position",new dt(ht,3)),at.setAttribute("normal",new dt(vt,3)),at.setAttribute("uv",new dt(Dt,2));const _t=ie||new tt(1,1,1),Oe=new Float32Array(18);for(let lt=0;lt<6;lt++)Oe[lt*3]=_t.r,Oe[lt*3+1]=_t.g,Oe[lt*3+2]=_t.b;if(at.setAttribute("color",new In(Oe,3)),pe){const lt=new Float32Array(24);for(let Xt=0;Xt<6;Xt++)lt[Xt*4]=pe[0],lt[Xt*4+1]=pe[1],lt[Xt*4+2]=pe[2],lt[Xt*4+3]=pe[3];at.setAttribute("aAtlas",new In(lt,4))}let Lt=le.get(Me);Lt||(Lt={material:Qe,geometries:[]},le.set(Me,Lt)),Lt.geometries.push(at)}function j(le,Me,Qe,pt){const ut=pt%Me,ft=Math.floor(pt/Me)%Qe;return{u0:ut/Me,u1:(ut+1)/Me,v0:1-(ft+1)/Qe,v1:1-ft/Qe}}function me(le,Me,Qe,pt,ut,ft,Ze,kt,Vt,T,z,B,X,V=.075){if(X){const Lt=pt;pt=ft,ft=Lt;const lt=ut;ut=Ze,Ze=lt}const ie=ft-pt,pe=Ze-ut,Ne=Math.hypot(ie,pe)||1,J=-pe/Ne,be=ie/Ne,He=pt+ie*kt+J*V,ke=ut+pe*kt+be*V,ht=pt+ie*Vt+J*V,vt=ut+pe*Vt+be*V,Dt=[He,T,ke,ht,T,vt,ht,z,vt,He,T,ke,ht,z,vt,He,z,ke],at=[J,0,be,J,0,be,J,0,be,J,0,be,J,0,be,J,0,be],_t=[B.u0,B.v0,B.u1,B.v0,B.u1,B.v1,B.u0,B.v0,B.u1,B.v1,B.u0,B.v1],Oe=new cn;Oe.setAttribute("position",new dt(Dt,3)),Oe.setAttribute("normal",new dt(at,3)),Oe.setAttribute("uv",new dt(_t,2)),Xe(le,Me,Qe,Oe)}function qe(le,Me,Qe,pt,ut,ft,Ze,kt=.85){const Vt=Math.hypot(Qe,pt)||1,T=Qe/Vt,z=pt/Vt,B=le+T*.08,X=Me+z*.08,V=B+T*kt,ie=X+z*kt,pe=[B,ut,-X],Ne=[V,ut,-ie],J=[V,ft,-ie],be=[B,ft,-X],He=[],ke=[],ht=[],vt=(at,_t,Oe,Lt,lt,Xt)=>{const zt=_t[0]-at[0],tn=_t[1]-at[1],_n=_t[2]-at[2],St=Oe[0]-at[0],un=Oe[1]-at[1],Qt=Oe[2]-at[2];let nn=tn*Qt-_n*un,yt=_n*St-zt*Qt,Xn=zt*un-tn*St;const Un=Math.hypot(nn,yt,Xn)||1;nn/=Un,yt/=Un,Xn/=Un;for(const[Gi,Ti]of[[at,Lt],[_t,lt],[Oe,Xt]])He.push(Gi[0],Gi[1],Gi[2]),ke.push(nn,yt,Xn),ht.push(Ti[0],Ti[1])};vt(pe,Ne,J,[Ze.u0,Ze.v0],[Ze.u1,Ze.v0],[Ze.u1,Ze.v1]),vt(pe,J,be,[Ze.u0,Ze.v0],[Ze.u1,Ze.v1],[Ze.u0,Ze.v1]),vt(pe,J,Ne,[Ze.u1,Ze.v0],[Ze.u0,Ze.v1],[Ze.u0,Ze.v0]),vt(pe,be,J,[Ze.u1,Ze.v0],[Ze.u1,Ze.v1],[Ze.u0,Ze.v1]);const Dt=new cn;return Dt.setAttribute("position",new dt(He,3)),Dt.setAttribute("normal",new dt(ke,3)),Dt.setAttribute("uv",new dt(ht,2)),Dt}function Ot(le,Me,Qe,pt){const{building:ut,ring:ft,area:Ze,cx:kt,cy:Vt}=le,T=$t(`${ut?.id??""}:${ut?.kind??""}`),z=Qx(ut,ft,Me,T,kt,Vt);if(!z)return;const{style:B,height:X,minHeight:V,floorHeight:ie,bayWidth:pe,key:Ne}=z,J=bt=>$t(`${Ne}:${bt}`),be=uh(ft)>0,{wallGroups:He,roofGroups:ke,storeGroups:ht,trimGroups:vt,propGroups:Dt,signGroups:at}=Qe;let _t=Ii(Bx,J("color"));Me.gamcheon&&(B==="house"||B==="apartment")&&J("gc")<.78&&(_t=Ii(kx,J("gccolor")));const Oe=Ii(Vx,J("trim")),Lt=Ii(zx,J("roofflat")),lt=Ii(Hx,J("rooftile"));let Xt=B==="commercial"||B==="office";if(B==="house"&&(Me.hongdae||Me.myeongdong)){const bt=Me.hongdae?.52:.35;J("shop")<bt&&(Xt=!0)}let zt=0;if(V<.5&&Xt&&X>=2.8){const bt=2.9+J("fh1")*1.5;X<=bt+1.55?zt=X:zt=Math.min(bt,X-2)}const tn=X-zt>.45,_n=3+J("shopw")*1.6,St=s.facades[B],un=St.cols*St.rows,Qt=Math.floor(J("cell")*un)%un,nn=Qt%St.cols,yt=Math.floor(Qt/St.cols),Xn=[nn/St.cols,1-(yt+1)/St.rows,1/St.cols,1/St.rows],Un=v(B),Gi=`wall:${B}`,Ti=Math.floor(J("store")*4)%4,da=m(Ti),io=`store:${Ti}`,pa=Ii(Gx,J("storecolor")),ma=zt>0?zt:Math.max(.02,V),ro=Math.max(1,Math.round((X-ma)/ie)),so=Math.max(1,Math.round((X-Math.max(.02,V))/ie)),wr=J("rooftype"),fs=wc(ft);let $n="flat";B==="hanok"?$n="gable":B==="church"?$n=wr<.72?"gable":"flat":B==="house"?$n=X<=11.5&&wr<.62?"gable":"flat":B==="commercial"&&X<=5.4&&J("lowroof")<.4?$n="gable":B==="industrial"&&wr<.55&&($n="sawtooth"),($n==="gable"||$n==="sawtooth")&&!oM(ft,fs,.12)&&($n="flat");let wi=.25+J("parapet")*.4;$n==="gable"?wi=.1+J("parapet")*.12:B==="house"?wi=.15+J("parapet")*.25:B==="office"?wi=.45+J("parapet")*.45:B==="commercial"?wi=.3+J("parapet")*.45:B==="industrial"&&(wi=.2+J("parapet")*.25);const ga=M(),hs=Me.labelCellByBuilding?Me.labelCellByBuilding.get(pt):void 0,oo=w("horizontal"),ao=w("vertical"),Ar=Me.hongdae||Me.myeongdong,lo=Ar?.94:.78,va=Ar?.62:.28,co=Ar?.48:.14;let uo=!1;for(let bt=0;bt<ft.length;bt++){const Nn=ft[bt],xn=ft[(bt+1)%ft.length];if(!Nn||!xn)continue;const Dn=Nn[0],Mn=-Nn[1],Yn=xn[0],Rt=-xn[1],ct=Math.hypot(Yn-Dn,Rt-Mn);if(ct<.3)continue;let rn=1;if(zt>0?(rn=Math.max(1,Math.round(ct/_n)),ot(ht,io,da,Dn,Mn,Yn,Rt,.02,zt,0,rn,0,1,be,pa,null),tn&&ot(He,Gi,Un,Dn,Mn,Yn,Rt,zt,X,0,Math.max(1,Math.round(ct/pe)),0,ro,be,_t,Xn)):ot(He,Gi,Un,Dn,Mn,Yn,Rt,Math.max(.02,V),X,0,Math.max(1,Math.round(ct/pe)),0,so,be,_t,Xn),ot(vt,"trim",ga,Dn,Mn,Yn,Rt,X,X+wi,0,Math.max(1,ct/2.4),0,Math.max(.12,wi/2),be,Oe,null),zt>0){const En=ct/rn,Yt=Vn(zt*(.26+J(`sh${bt}`)*.06),.78,1.25),Ln=zt-.17,oi=Math.max(.42,Ln-Yt);for(let sn=0;sn<rn;sn++){const Sn=J(`sg${bt}:${sn}`),Tn=!uo&&sn===0&&hs!==void 0&&Me.labelAtlas&&u;if(!Tn&&Sn>lo)continue;const G=En*.06,H=(sn*En+G)/ct,Z=((sn+1)*En-G)/ct;if(Tn){uo=!0;const se=j(Me.labelAtlas,Me.labelAtlas.cols,Me.labelAtlas.rows,hs);me(at,"sign:label",u,Dn,Mn,Yn,Rt,H,Z,oi,Ln,se,be)}else{const se=s.signs.horizontal,te=se.cols*se.rows,Ee=Math.floor(J(`sch${bt}:${sn}`)*te)%te,ge=j(se,se.cols,se.rows,Ee);me(at,"sign:h",oo,Dn,Mn,Yn,Rt,H,Z,oi,Ln,ge,be)}}if(tn&&X-zt>=2.6&&(B==="commercial"||B==="office")&&J(`s2${bt}`)<va){const sn=Math.max(1,Math.round(ct/3.7)),Sn=ct/sn,Tn=Math.min(X-.55,zt+1),G=Vn(.68+J(`s2h${bt}`)*.28,.58,.98),H=Tn-G,Z=s.signs.horizontal,se=Z.cols*Z.rows;if(Tn-H>.4)for(let te=0;te<sn;te++){if(J(`s2k${bt}:${te}`)>.74)continue;const Ee=Sn*.05,ge=(te*Sn+Ee)/ct,Ae=((te+1)*Sn-Ee)/ct,It=Math.floor(J(`s2c${bt}:${te}`)*se)%se,Et=j(Z,Z.cols,Z.rows,It);me(at,"sign:h",oo,Dn,Mn,Yn,Rt,ge,Ae,H,Tn,Et,be,.07)}}if((B==="commercial"||B==="office")&&ct>3&&X>zt+2.1&&J(`vs${bt}`)<co){const sn=J(`vsp${bt}`)<.5?.12:.88;let Sn=Dn,Tn=Mn,G=Yn,H=Rt;if(be){const mt=Sn;Sn=G,G=mt;const Mt=Tn;Tn=H,H=Mt}const Z=G-Sn,se=H-Tn,te=Math.hypot(Z,se)||1,Ee=-se/te,ge=Z/te,Ae=Sn+Z*sn,It=-(Tn+se*sn),Et=Ee,xt=-ge,rt=zt+.95+J(`vsy${bt}`)*1.25,We=Vn(1.9+J(`vsh${bt}`)*.9,1.6,3),Je=Math.min(X-.2,rt+We);if(Je-rt>1.2){const mt=s.signs.vertical,Mt=mt.cols*mt.rows,wt=Math.floor(J(`vsc${bt}`)*Mt)%Mt,Ht=j(mt,mt.cols,mt.rows,wt),Gt=qe(Ae,It,Et,xt,rt,Je,Ht,.68+J(`vsw${bt}`)*.28);Xe(at,"sign:v",ao,Gt)}}}}if($n==="gable"){const bt=fs.maxV-fs.minV,Nn=B==="hanok"?.55+J("ov")*.25:B==="church"?.3:.32+J("ov")*.18,xn=B==="church"?Vn(bt*.45,1.4,4.2):B==="hanok"?Vn(bt*.32,1,2.6):Vn(bt*.28,.7,2.2),Dn=aM(ft,X+.02,Nn,xn);Q(ke,"roof:roof_tile",d("roof_tile"),Dn,lt)}else if($n==="sawtooth"){const bt=lM(ft,X+.04,2+Math.floor(J("teeth")*3),.9+J("sawr")*.7);Q(ke,"roof:roof_flat",d("roof_flat"),bt,Lt)}else try{const bt=new jo;bt.moveTo(ft[0][0],ft[0][1]);for(let xn=1;xn<ft.length;xn++)bt.lineTo(ft[xn][0],ft[xn][1]);bt.closePath();const Nn=new ks(bt,1);Nn.rotateX(-Math.PI/2),Nn.translate(0,X+.1,0),Vo(Nn,1/(B==="hanok"||B==="house"?2.8:6.5),1/(B==="hanok"||B==="house"?2.8:6.5)),Q(ke,"roof:roof_flat",d("roof_flat"),Nn,Lt)}catch{}if($n==="flat"&&Ze>=40){const bt=_(),Nn=x(),xn=X+.14,Dn=(Rt,ct,rn,En)=>{const Yt=rn/2,Ln=En/2,oi=[[Rt,ct],[Rt-Yt,ct-Ln],[Rt+Yt,ct-Ln],[Rt+Yt,ct+Ln],[Rt-Yt,ct+Ln],[Rt-Yt,ct],[Rt+Yt,ct],[Rt,ct-Ln],[Rt,ct+Ln]];for(const[sn,Sn]of oi)if(!Mr(sn,Sn,ft))return!1;return!0},Mn=(Rt,ct,rn)=>{if(Dn(kt,Vt,Rt,ct))return{e:kt,n:Vt,bw:Rt,bd:ct};const En=.27*Math.sqrt(Ze);for(let Yt=0;Yt<8;Yt++){const Ln=J(`${rn}:a${Yt}`)*Math.PI*2,oi=Math.sqrt(J(`${rn}:r${Yt}`))*En,sn=kt+Math.cos(Ln)*oi,Sn=Vt+Math.sin(Ln)*oi;for(const Tn of[1,.62,.4])if(Dn(sn,Sn,Rt*Tn,ct*Tn))return{e:sn,n:Sn,bw:Rt*Tn,bd:ct*Tn}}return null};if(Ze>=120&&X>=7&&J("pent")<.52){const Rt=Mn(1.8+J("pw")*1.2,1.5+J("pd")*1,"pent");if(Rt){const ct=2.1+J("ph")*.8,rn=Go(Rt.e,Rt.n,xn,Rt.bw,ct,Rt.bd);Q(Dt,"prop:concrete",Nn,rn,Ii($x,J("pentc")))}}const Yn=B==="office"||B==="apartment"?.46:.32;if(J("tank")<Yn){const Rt=1.3+J("td")*.7,ct=Mn(Rt,Rt,"tank");if(ct){const rn=1.05+J("th")*1,En=Math.min(ct.bw,ct.bd)*.5,Yt=ui(ct.e,ct.n,xn,En,En,rn,10);Q(Dt,"prop:metal",bt,Yt,Ii(Wx,J("tc")))}}if(Ze>=70){const Rt=Vn(Math.round(Ze/130+J("acn")*1.2),1,4);for(let ct=0;ct<Rt;ct++){const rn=.85+J(`acw${ct}`)*.55,En=.6+J(`acd${ct}`)*.4,Yt=Mn(rn,En,`ac${ct}`);if(!Yt)continue;const Ln=.55+J(`ach${ct}`)*.35,oi=Go(Yt.e,Yt.n,xn,Yt.bw,Ln,Yt.bd);Q(Dt,"prop:metal",bt,oi,Ii(Xx,J(`acc${ct}`)))}}if(J("vent")<.4){const Rt=1+Math.floor(J("ventn")*2);for(let ct=0;ct<Rt;ct++){const rn=Mn(.36,.36,`vent${ct}`);if(!rn)continue;const En=.55+J(`vh${ct}`)*.55,Yt=ui(rn.e,rn.n,xn,.09,.11,En,6);Q(Dt,"prop:metal",bt,Yt,new tt(10133668))}}}}function en(le){if(K)return;if(Se(),!le||typeof le!="object"){et.reset();return}const Me=Jx(le),Qe=[],pt=[];for(const G of le.roads||[])try{const H=ar(G?.points);if(!H)continue;const Z=String(G?.type||"").toLowerCase(),se=Number(G?.width);let te=Number.isFinite(se)&&se>0?se:6;const Ee=qx.has(Z);Ee?te=Vn(te,2.5,9):te=Vn(te,4.5,24);const ge=Yx[Z]||"minor",Ae={road:G,id:G?.id,pts:H,type:Z,width:te,half:te/2,ped:Ee,matKey:ge};if(Qe.push(Ae),!Ee&&te>=6.4&&(ge==="major"||ge==="secondary"))for(let It=0;It<H.length-1;It++){const Et=H[It],xt=H[It+1];pt.push({ax:Et[0],ay:Et[1],bx:xt[0],by:xt[1]})}}catch{}Me.roadInfos=Qe,Me.nearMajor=(G,H,Z=16)=>{for(let se=0;se<pt.length;se++){const te=pt[se],Ee=Math.min(te.ax,te.bx)-Z,ge=Math.max(te.ax,te.bx)+Z;if(G<Ee||G>ge)continue;const Ae=Math.min(te.ay,te.by)-Z,It=Math.max(te.ay,te.by)+Z;if(!(H<Ae||H>It)&&Qo(G,H,te.ax,te.ay,te.bx,te.by).dist<=Z)return!0}return!1};const ut=32,ft=2.4,Ze=new Map;for(let G=0;G<Qe.length;G++){const H=Qe[G],Z=H.pts;for(let se=0;se<Z.length-1;se++){const te=Z[se],Ee=Z[se+1];if(Math.hypot(Ee[0]-te[0],Ee[1]-te[1])<1e-4)continue;const ge={ax:te[0],ay:te[1],bx:Ee[0],by:Ee[1],half:H.half,roadIdx:G,ped:H.ped},Ae=H.half+ft,It=Math.floor((Math.min(te[0],Ee[0])-Ae)/ut),Et=Math.floor((Math.max(te[0],Ee[0])+Ae)/ut),xt=Math.floor((Math.min(te[1],Ee[1])-Ae)/ut),rt=Math.floor((Math.max(te[1],Ee[1])+Ae)/ut);for(let We=It;We<=Et;We++)for(let Je=xt;Je<=rt;Je++){const mt=`${We}:${Je}`;let Mt=Ze.get(mt);Mt||(Mt=[],Ze.set(mt,Mt)),Mt.push(ge)}}}const kt=(G,H,Z,se,te=!0)=>{const Ee=Ze.get(`${Math.floor(G/ut)}:${Math.floor(H/ut)}`);if(!Ee)return!1;for(let ge=0;ge<Ee.length;ge++){const Ae=Ee[ge];if(!(Z>=0&&Ae.roadIdx===Z)&&!(!te&&Ae.ped)&&Qo(G,H,Ae.ax,Ae.ay,Ae.bx,Ae.by).dist<Ae.half+se)return!0}return!1},Vt=[];for(let G=0;G<(le.buildings||[]).length;G++)try{const H=le.buildings[G],Z=rl(H?.outline);if(!Z)continue;const se=Jo(Z);if(se<tf)continue;let te=0,Ee=0,ge=1/0,Ae=-1/0,It=1/0,Et=-1/0;for(const xt of Z)te+=xt[0],Ee+=xt[1],xt[0]<ge&&(ge=xt[0]),xt[0]>Ae&&(Ae=xt[0]),xt[1]<It&&(It=xt[1]),xt[1]>Et&&(Et=xt[1]);Vt.push({index:G,building:H,ring:Z,area:se,cx:te/Z.length,cy:Ee/Z.length,minE:ge,maxE:Ae,minN:It,maxN:Et})}catch{}const T=new Map;if(Me.labelByBuilding=T,Me.labelCellByBuilding=T,Me.labelAtlas=null,le.labels?.length&&Vt.length){const G=[],H=new Set;for(const Z of le.labels)try{const se=String(Z?.name||"").trim();if(!se||se.length>26)continue;const te=String(Z?.kind||"").toLowerCase();if(jx.has(te))continue;const Ee=Number(Z?.x),ge=Number(Z?.y);if(!Number.isFinite(Ee)||!Number.isFinite(ge))continue;let Ae=-1,It=1/0,Et=-1,xt=14;for(let We=0;We<Vt.length;We++){const Je=Vt[We];if(Ee<Je.minE-14||Ee>Je.maxE+14||ge<Je.minN-14||ge>Je.maxN+14)continue;Ee>=Je.minE&&Ee<=Je.maxE&&ge>=Je.minN&&ge<=Je.maxN&&Mr(Ee,ge,Je.ring)&&Je.area<It&&(It=Je.area,Ae=We);const mt=nM(Ee,ge,Je.ring);mt<xt&&(xt=mt,Et=We)}const rt=Ae>=0?Ae:Et;if(rt<0||H.has(rt))continue;H.add(rt),G.push({ei:rt,name:se})}catch{}if(G.length){const Z=[],se=new Map;for(const te of G)if(!se.has(te.name)){if(Z.length>=32)continue;se.set(te.name,Z.length),Z.push(te.name)}if(Z.length){const te=cx(t,Z);if(te){Me.labelAtlas=te,l=te.texture,u=new er({map:te.texture,roughness:.56,metalness:.04,emissive:16777215,emissiveMap:te.texture,emissiveIntensity:.3,envMapIntensity:.55});for(const Ee of G){const ge=se.get(Ee.name);ge!==void 0&&ge<te.count&&T.set(Ee.ei,ge)}}}}}const z=new Map,B=new Map,X=new Map,V=new Map,ie=new Map,pe=new Map,Ne={wallGroups:z,roofGroups:B,storeGroups:X,trimGroups:V,propGroups:ie,signGroups:pe};for(let G=0;G<Vt.length;G++)try{Ot(Vt[G],Me,Ne,G)}catch{}const J=new Map,be=[],He=[],ke=[],ht=[],vt=[],Dt=[],at=[],_t=e?70:170;for(let G=0;G<Qe.length;G++)try{const H=Qe[G],{pts:Z,width:se,half:te,ped:Ee,matKey:ge,id:Ae}=H;if(Ee){const Je=Math.floor($t(`${G}:${Ae}:py`)*4)%4,mt=Ts(Z,te,.082+Je*.003,.72,.72);mt&&He.push(mt);continue}const It=Math.floor($t(`${G}:${Ae}:ry`)*6)%6,xt=(ge==="major"?.048:ge==="secondary"?.03:.012)+It*.003,rt=Ts(Z,te,xt,.24,.24);if(rt){let Je=J.get(ge);Je||(Je={material:y(ge),geometries:[]}),Je.geometries.push(rt),J.set(ge,Je)}for(const Je of[-1,1]){const mt=ol(Z,Je*te);if(!mt)continue;const wt=al(mt,(Ht,Gt)=>!kt(Ht,Gt,G,1.7,!1),1.5);for(const Ht of wt){const Gt=tM(Ht,0,.14,Je);Gt&&be.push(Gt);const fn=ol(Ht,Je*.75),qn=fn?Ts(fn,.75,.14,.58,.52):null;qn&&be.push(qn)}}const We=xt+.01;if(se>=6.4){const mt=al(Z,(Mt,wt)=>!kt(Mt,wt,G,1,!1),2);for(const Mt of mt){const wt=eM(Mt,.16,2.6,2.8,We,$t(Ae)*4);wt&&ke.push(wt)}}if(se>=10.5)for(const Je of[-1,1]){const mt=ol(Z,Je*(te-.55));if(!mt)continue;const wt=al(mt,(Ht,Gt)=>!kt(Ht,Gt,G,1,!1),2);for(const Ht of wt){const Gt=Ts(Ht,.065,We,1,1);Gt&&ht.push(Gt)}}if(se>=6&&vt.length<_t){const Je=e?64:36,mt=ws(Z,Je,$t(`${Ae}:patch`)*Je);for(let Mt=0;Mt<mt.length&&vt.length<_t;Mt++){const wt=mt[Mt];if(wt.dist<6||$t(`${Ae}:ph:${Mt}`)>.55)continue;const Ht=wt.dn,Gt=-wt.de,fn=se*(.18+$t(`${Ae}:pw:${Mt}`)*.26),qn=2+$t(`${Ae}:pl:${Mt}`)*4.5,cr=wt.e+Ht*($t(`${Ae}:po:${Mt}`)-.5)*se*.34,ds=wt.n+Gt*($t(`${Ae}:po:${Mt}`)-.5)*se*.34;if(kt(cr,ds,G,2,!1))continue;const ph=[[cr-wt.de*qn/2-Ht*fn/2,ds-wt.dn*qn/2-Gt*fn/2],[cr+wt.de*qn/2-Ht*fn/2,ds+wt.dn*qn/2-Gt*fn/2],[cr+wt.de*qn/2+Ht*fn/2,ds+wt.dn*qn/2+Gt*fn/2],[cr-wt.de*qn/2+Ht*fn/2,ds-wt.dn*qn/2+Gt*fn/2]],_a=.72+$t(`${Ae}:ps:${Mt}`)*.34,xa=$t(`${Ae}:pd:${Mt}`)>.5,mh=new tt(_a*(xa?1.02:.87),_a*(xa?1:.87),_a*(xa?.97:.9));vt.push({corners:ph,y:xt+.005,color:mh})}}}catch{}const Oe=Qe.filter(G=>!G.ped&&G.width>=5.5),Lt=(G,H,Z,se,te)=>{if(!(at.length>=(e?40:90))){for(const Ee of at)if(Math.hypot(Ee.e-G,Ee.n-H)<11)return;at.push({e:G,n:H,de:Z,dn:se,width:te})}};for(const G of Oe){if(G.width<6)continue;const H=G.pts;for(let Z=0;Z<H.length;Z++){const se=H[Z],te=H[Math.max(0,Z-1)],Ee=H[Math.min(H.length-1,Z+1)];let ge=Ee[0]-te[0],Ae=Ee[1]-te[1];const It=Math.hypot(ge,Ae);if(It<1e-5)continue;ge/=It,Ae/=It;let Et=null,xt=3.6;for(const rt of Oe)if(rt!==G)for(let We=0;We<rt.pts.length-1;We++){const Je=rt.pts[We],mt=rt.pts[We+1];if(se[0]<Math.min(Je[0],mt[0])-4||se[0]>Math.max(Je[0],mt[0])+4||se[1]<Math.min(Je[1],mt[1])-4||se[1]>Math.max(Je[1],mt[1])+4)continue;const Mt=Qo(se[0],se[1],Je[0],Je[1],mt[0],mt[1]);if(Mt.dist<xt){const wt=mt[0]-Je[0],Ht=mt[1]-Je[1],Gt=Math.hypot(wt,Ht)||1;Math.abs(ge*(Ht/Gt)-Ae*(wt/Gt))>.4&&(xt=Mt.dist,Et={width:rt.width})}}if(Et){const rt=$t(`${G.id}:cs:${Z}`)>.5?1:-1,We=Et.width*.5+2.6;Lt(se[0]+ge*We*rt,se[1]+Ae*We*rt,ge,Ae,G.width)}}}const lt=Number(le.radius)||300;for(const G of Oe)if(!(G.width<7))for(const H of[0,G.pts.length-1]){const Z=G.pts[H];if(Math.hypot(Z[0],Z[1])<lt*.78)continue;const se=G.pts[H===0?1:G.pts.length-2],te=Z[0]-se[0],Ee=Z[1]-se[1],ge=Math.hypot(te,Ee)||1;Lt(Z[0]-te/ge*5,Z[1]-Ee/ge*5,-te/ge,-Ee/ge,G.width)}for(const G of at){const H=-G.dn,Z=G.de,se=G.width*.84,te=.5,Ee=.5,ge=3,Ae=Math.max(2,Math.floor((se+Ee)/(te+Ee))),It=Ae*te+(Ae-1)*Ee;for(let Et=0;Et<Ae;Et++){const xt=-It/2+te/2+Et*(te+Ee),rt=G.e+H*xt,We=G.n+Z*xt;Dt.push([[rt-G.de*ge/2-H*te/2,We-G.dn*ge/2-Z*te/2],[rt+G.de*ge/2-H*te/2,We+G.dn*ge/2-Z*te/2],[rt+G.de*ge/2+H*te/2,We+G.dn*ge/2+Z*te/2],[rt-G.de*ge/2+H*te/2,We-G.dn*ge/2+Z*te/2]])}}const Xt=iM(Dt,.078,.4);Xt&&ht.push(Xt);const zt=24,tn=new Map;for(let G=0;G<Vt.length;G++){const H=Vt[G],Z=Math.floor(H.minE/zt),se=Math.floor(H.maxE/zt),te=Math.floor(H.minN/zt),Ee=Math.floor(H.maxN/zt);for(let ge=Z;ge<=se;ge++)for(let Ae=te;Ae<=Ee;Ae++){const It=`${ge}:${Ae}`;let Et=tn.get(It);Et||(Et=[],tn.set(It,Et)),Et.push(G)}}const _n=(G,H)=>{const Z=tn.get(`${Math.floor(G/zt)}:${Math.floor(H/zt)}`);if(!Z)return!1;for(const se of Z)if(Mr(G,H,Vt[se].ring))return!0;return!1},St=_(),un=x(),Qt=A(),nn=b(),yt=G=>new tt(G),Xn=yt(4541523),Un=yt(15261640),Gi=yt(9407620),Ti=yt(5593695),da=yt(4015178),io=yt(13082938),pa=yt(9998984),ma=yt(8025452),ro=[yt(3103301),yt(3693170),yt(5922659),yt(8010547)],so=[yt(2842536),yt(11745838),yt(15263456),yt(3109965)],wr=[yt(6193224),yt(7311963),yt(5402945),yt(8034914)],fs=(G,H,Z,se)=>{Q(ie,"prop:metal",St,ui(G,H,.1,.065,.095,5.4,6),Xn),Q(ie,"prop:metal",St,ui(G,H,.1,.115,.13,.32,6),Xn);const te=Math.atan2(se,Z);Q(ie,"prop:metal",St,As(G+Z*.62,H+se*.62,5.42,1.3,.075,.075,te),Xn),Q(ie,"prop:paint",Qt,As(G+Z*1.25,H+se*1.25,5.34,.5,.14,.22,te),Un)},$n=(G,H,Z)=>{Q(ie,"prop:concrete",un,ui(G,H,.1,.1,.15,8,7),Gi),Q(ie,"prop:metal",St,As(G,H,7.1,1.9,.1,.1,Z),Ti),Q(ie,"prop:metal",St,As(G,H,7.55,1.3,.08,.08,Z),Ti),Q(ie,"prop:metal",St,ui(G,H,6,.2,.2,.5,7),yt(9278617))},wi=(G,H,Z)=>{Q(ie,"prop:paint",Qt,ui(G,H,.08,.07,.085,.78,6),Z?io:da),Z||Q(ie,"prop:paint",Qt,ui(G,H,.62,.079,.079,.1,6),io)},ga=(G,H,Z)=>{Q(ie,"prop:concrete",un,Go(G,H,.1,1,.52,.56),pa),Q(ie,"prop:concrete",un,Go(G,H,.56,1.06,.07,.62),ma);for(let se=0;se<2;se++){const te=new aa(.25+Z*.1,0);te.scale(1,.82,1),te.translate(G+(se?.18:-.16),.85+Z*.14,-H+(se?-.05:.05)),Q(ie,"prop:foliage",nn,te,wr[(Math.floor(Z*37)+se)%wr.length])}},hs=(G,H,Z)=>{Q(ie,"prop:paint",Qt,ui(G,H,.1,.2,.22,.82,8),ro[Z%ro.length]),Q(ie,"prop:paint",Qt,ui(G,H,.9,.23,.23,.08,8),yt(4080455))},oo=(G,H,Z,se)=>{Q(ie,"prop:metal",St,ui(G,H,.1,.045,.055,2.85,6),Ti),Q(ie,"prop:paint",Qt,As(G,H,2.72,.62,.62,.045,Z),so[se%so.length])},ao=e?110:240,Ar=e?90:200,lo=e?150:340,va=e?45:110,co=e?35:80,uo=e?20:48;let bt=0,Nn=0,xn=0,Dn=0,Mn=0,Yn=0;for(const G of Qe){const{pts:H,width:Z,half:se,ped:te,matKey:Ee,type:ge,id:Ae}=G;if(te){if(ge==="pedestrian"&&Z>=3&&xn<lo)for(const Et of[-1,1]){const xt=ws(H,e?8.5:5.8,$t(`${Ae}:b${Et}`)*5);for(let rt=0;rt<xt.length&&xn<lo;rt++){const We=xt[rt];if(We.dist<2.5)continue;const Je=We.dn,mt=-We.de,Mt=We.e+Je*Et*(se-.35),wt=We.n+mt*Et*(se-.35);_n(Mt,wt)||(wi(Mt,wt,$t(`${Ae}:by:${rt}`)>.72),xn++)}}if(ge==="pedestrian"||ge==="footway"){const Et=e?26:17,xt=ws(H,Et,$t(`${Ae}:pf`)*Et);for(let rt=0;rt<xt.length;rt++){const We=xt[rt];if(We.dist<4)continue;const Je=rt%2?1:-1,mt=We.dn,Mt=-We.de,wt=Math.max(.65,se-.85),Ht=We.e+mt*Je*wt,Gt=We.n+Mt*Je*wt;if(_n(Ht,Gt))continue;const fn=$t(`${Ae}:pfr:${rt}`);fn<.5&&Dn<va&&Z>=3.4?(ga(Ht,Gt,$t(`${Ae}:pl:${rt}`)),Dn++):fn<.78&&Mn<co&&(hs(Ht,Gt,rt),Mn++)}}continue}const It=Ee==="major"||Ee==="secondary"||ge==="tertiary";if(It&&Z>=6&&bt<ao){const Et=e?42:28,xt=ws(H,Et,$t(`${Ae}:lp`)*Et);for(let rt=0;rt<xt.length&&bt<ao;rt++){const We=xt[rt];if(We.dist<6)continue;const Je=rt%2?1:-1,mt=We.dn,Mt=-We.de,wt=We.e+mt*Je*(se+.55),Ht=We.n+Mt*Je*(se+.55);if(!_n(wt,Ht)&&(fs(wt,Ht,-Je*mt,-Je*Mt),bt++,$t(`${Ae}:bin:${rt}`)>.78&&Mn<co)){const Gt=We.e+mt*Je*(se+1.15),fn=We.n+Mt*Je*(se+1.15);_n(Gt,fn)||(hs(Gt,fn,rt),Mn++)}}}if(!It&&Ee==="minor"&&Z>=4&&Nn<Ar){const Et=(e?52:34)+$t(`${Ae}:pol`)*12,xt=ws(H,Et,$t(`${Ae}:polp`)*10);for(let rt=0;rt<xt.length&&Nn<Ar;rt++){const We=xt[rt];if(We.dist<5)continue;const Je=rt%2?1:-1,mt=We.dn,Mt=-We.de,wt=We.e+mt*Je*(se+.62),Ht=We.n+Mt*Je*(se+.62);if(_n(wt,Ht))continue;const Gt=Math.atan2(We.dn,We.de)+Math.PI/2;$n(wt,Ht,Gt),Nn++}}}for(let G=0;G<at.length&&Yn<uo;G++){if(G%2===1)continue;const H=at[G],Z=-H.dn,se=H.de,te=G%4===0?1:-1,Ee=H.width*.5+.65,ge=H.e+Z*te*Ee-H.de*2.4,Ae=H.n+se*te*Ee-H.dn*2.4;_n(ge,Ae)||(oo(ge,Ae,Math.atan2(H.dn,H.de)+Math.PI/2,G),Yn++)}const Rt=[];for(const[G,H]of z){const Z=ue(H,G,H.material,{castShadow:!0,receiveShadow:!0});Z&&Rt.push({key:G,mesh:Z})}for(const[G,H]of X){const Z=ue(H,G,H.material,{castShadow:!0,receiveShadow:!0});Z&&(a.push(Z),Z.userData.storefront=!0)}for(const[G,H]of B)ue(H,G,H.material,{castShadow:!0,receiveShadow:!0});for(const[G,H]of V)ue(H,G,H.material,{castShadow:!1,receiveShadow:!0});for(const[G,H]of ie)ue(H,G,H.material,{castShadow:!0,receiveShadow:!0});for(const[G,H]of pe)ue(H,G,H.material,{castShadow:!1,receiveShadow:!1});for(const{key:G,mesh:H}of Rt)(G==="wall:office"||G==="wall:commercial")&&a.push(H);const ct=new Map;for(const G of le.parks||[])try{const H=rl(G?.outline);if(!H||Jo(H)<tf)continue;const Z=new jo;Z.moveTo(H[0][0],H[0][1]);for(let ge=1;ge<H.length;ge++)Z.lineTo(H[ge][0],H[ge][1]);Z.closePath();const se=new ks(Z,1);se.rotateX(-Math.PI/2),se.translate(0,.006,0),Vo(se,1/5.5,1/5.5);const te=Math.floor($t(G?.id??H.length)*2);let Ee=ct.get(te);Ee||(Ee={material:U(te),geometries:[]}),Ee.geometries.push(sl(se)),ct.set(te,Ee)}catch{}for(const[G,H]of ct){const Z=Ji(H.geometries);if(!Z)continue;const se=new an(Z,H.material);se.receiveShadow=!0,se.name=`parks-${G}`,c.add(se)}fe=O();const rn=[];for(const G of le.water||[])try{const H=rl(G?.outline);if(!H||Jo(H)<4)continue;const Z=new jo;Z.moveTo(H[0][0],H[0][1]);for(let te=1;te<H.length;te++)Z.lineTo(H[te][0],H[te][1]);Z.closePath();const se=new ks(Z,1);se.rotateX(-Math.PI/2),se.translate(0,.004,0),Vo(se,1/9,1/9),rn.push(sl(se))}catch{}if(rn.length){const G=Ji(rn);if(G){const H=new an(G,fe);H.name="water",H.receiveShadow=!0,c.add(H),a.push(H)}}for(const[G,H]of J){const Z=ue(H,`road:${G}`,H.material,{castShadow:!1,receiveShadow:!0});Z&&(Z.renderOrder=1)}if(be.length){const G=Ji(be);if(G){const H=new an(G,D());H.receiveShadow=!0,H.name="sidewalks",c.add(H)}}if(He.length){const G=Ji(He);if(G){const H=new an(G,I());H.receiveShadow=!0,H.name="pedestrian-streets",c.add(H)}}if(vt.length){const G=rM(vt);if(G){const H=new an(G,S());H.receiveShadow=!0,H.name="road-patches",H.renderOrder=1,c.add(H)}}if(ke.length){const G=Ji(ke);if(G){const H=new an(G,N(14267212));H.name="lanes-yellow",H.receiveShadow=!0,H.renderOrder=2,c.add(H)}}if(ht.length){const G=Ji(ht);if(G){const H=new an(G,N(14210766));H.name="lanes-white",H.receiveShadow=!0,H.renderOrder=2,c.add(H)}}const En=[];for(const G of le.waterways||[])try{const H=ar(G?.points);if(!H)continue;const Z=Number(G?.width),se=Vn(Number.isFinite(Z)&&Z>0?Z:8,1.5,48),te=Ts(H,se/2,.008,.12,.12);if(te){const Ee=sl(te),ge=Ee.getAttribute("uv");if(ge)for(let Ae=0;Ae<ge.count;Ae++)ge.setXY(Ae,ge.getX(Ae)*4,ge.getY(Ae)*4);En.push(Ee)}}catch{}if(En.length){const G=Ji(En);if(G){const H=new an(G,fe);H.name="waterways",H.receiveShadow=!0,c.add(H),a.push(H)}}const Yt=[],Ln=e?1e3:Ix,oi=2.6,sn=4,Sn=new Map,Tn=(G,H)=>{if(_n(G,H))return!1;for(const[te,Ee]of[[.7,0],[-.7,0],[0,.7],[0,-.7]])if(_n(G+te,H+Ee))return!1;if(kt(G,H,-1,.5,!0))return!1;const Z=Math.floor(G/sn),se=Math.floor(H/sn);for(let te=-1;te<=1;te++)for(let Ee=-1;Ee<=1;Ee++){const ge=Sn.get(`${Z+te}:${se+Ee}`);if(ge){for(let Ae=0;Ae<ge.length;Ae++)if(Math.hypot(ge[Ae][0]-G,ge[Ae][1]-H)<oi)return!1}}return!0};for(const G of le.trees||[]){if(Yt.length>=Ln)break;const H=Number(G?.x),Z=Number(G?.y);if(!Number.isFinite(H)||!Number.isFinite(Z)||!Tn(H,Z))continue;Yt.push([H,Z]);const se=`${Math.floor(H/sn)}:${Math.floor(Z/sn)}`;let te=Sn.get(se);te||(te=[],Sn.set(se,te)),te.push([H,Z])}if(Yt.length){const G=Yt.length,H=new fa(.13,.22,1,6,1,!1);H.translate(0,.5,0);const Z=new aa(1,0),se=new su(H,F(),G),te=new su(Z,ee(),G);se.name="tree-trunks",te.name="tree-leaves",se.castShadow=!0,se.receiveShadow=!0,te.castShadow=!0,te.receiveShadow=!0;const Ee=new Tt,ge=new W,Ae=new ls,It=new W,Et=new W(0,1,0),xt=new tt,rt=[7311963,8234341,9088115,6390865,10139261];for(let We=0;We<G;We++){const[Je,mt]=Yt[We],Mt=4.2+$t(`tree:h:${We}`)*4.2,wt=Mt*.42,Ht=.85+$t(`tree:t:${We}`)*.4,Gt=$t(`tree:y:${We}`)*Math.PI*2;Ae.setFromAxisAngle(Et,Gt),ge.set(Je,0,-mt),It.set(Ht,wt,Ht),Ee.compose(ge,Ae,It),se.setMatrixAt(We,Ee);const fn=Mt*(.27+$t(`tree:r:${We}`)*.06),qn=fn*1.12,cr=Math.max(wt*.92,Mt-qn);ge.set(Je,cr,-mt),It.set(fn,qn,fn*(.88+$t(`tree:w:${We}`)*.24)),Ee.compose(ge,Ae,It),te.setMatrixAt(We,Ee),xt.setHex(rt[We%rt.length]),te.setColorAt(We,xt)}se.instanceMatrix.needsUpdate=!0,te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0),c.add(se,te)}et.setSSRSelects(a),et.reset(),Ce=NaN,st=NaN,Pn(),Ye=!0}const Jt=new W;function Pn(){r.getWorldDirection(Jt);let Me=55;Jt.y<-.04&&(Me=Vn(r.position.y/-Jt.y,0,280));const Qe=r.position.x+Jt.x*Me,pt=r.position.z+Jt.z*Me,ut=Math.round(Qe/8)*8,ft=Math.round(pt/8)*8;(ut!==Ce||ft!==st)&&(Ce=ut,st=ft,Ye=!0),Ie.position.set(ut,0,ft),ae.position.set(ut+Ue.x,Ue.y,ft+Ue.z),Ie.updateMatrixWorld()}function lr(le,Me){if(!K){if(fe){const Qe=fe.normalMap;Qe&&(Qe.offset.x=Me/1e3*.018,Qe.offset.y=Me/1e3*.011)}Ve.position.copy(r.position),Pn()}}function Ei(le=.016,Me=0){if(K)return;const Qe=performance.now();if(Pe>0){const pt=Qe-Pe;pt<500&&(Ke+=pt,he++)}if(Pe=Qe,he>=120){const pt=Ke/he;Ke=0,he=0,pt>34&&xe>$e&&(xe=Math.max($e,xe*.86),k(L,E))}Ye&&(t.shadowMap.needsUpdate=!0,Ye=!1),Ve.position.copy(r.position),et.render(le,Me)}function si(){if(!K){K=!0;try{gt.abort?.()}catch{}Se(),nt.dispose();for(const le of o.values())le.dispose();o.clear(),s.dispose(),et.dispose(),oe.dispose(),de.dispose(),n.environment=null,n.remove(it,q,ae,Ie,Wt,Ve),ae.dispose?.(),Wt.dispose?.(),$&&$.dispose(),Fe&&Fe.dispose(),ye(),t.dispose()}}function no(){et.reset()}return{renderer:t,scene:n,camera:r,resize:k,resetTemporal:no,setWorld:en,clearWorld:Se,update:lr,render:Ei,dispose:si,ready:P,get isMobile(){return e},get renderSize(){return{width:Y,height:re,cssWidth:L,cssHeight:E}},postfx:et}}const uM=1.7,fM=4,hM=8,dM=.1,rf=.45,sf=.0025,of=1.45,af=175,pM=25,mM=320,lf=.84,gM=.15,vM=1.45,cf=0,ll=2,uf=.005,_M=.001,xM=16,MM=100,cl=120,ul=52,ff={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run"},hf={w:"forward",arrowup:"forward",s:"back",arrowdown:"back",a:"left",arrowleft:"left",d:"right",arrowright:"right",shift:"run"};function Is(i,e,t){return i<e?e:i>t?t:i}function df(i){if(i.code&&ff[i.code])return{id:i.code,action:ff[i.code]};const e=typeof i.key=="string"?i.key.toLowerCase():"";return hf[e]?{id:`key:${e}`,action:hf[e]}:null}function SM(i){if(!i||typeof i!="object")return!1;if(i.isContentEditable===!0)return!0;const e=typeof i.tagName=="string"?i.tagName.toUpperCase():"";return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"}function yM(i,e,t,n,r,s){const o=r-t,a=s-n,c=o*o+a*a;if(c===0){const g=i-t,v=e-n;return g*g+v*v}let l=((i-t)*o+(e-n)*a)/c;l=Is(l,0,1);const u=t+l*o,f=n+l*a,h=i-u,p=e-f;return h*h+p*p}function bM(i,e,t){let n=1/0;for(let r=0,s=t.length-1;r<t.length;s=r++){const o=t[s][0],a=t[s][1],c=t[r][0],l=t[r][1],u=yM(i,e,o,a,c,l);u<n&&(n=u)}return n}function EM(i){const e=Array.isArray(i)?i:[],t=[];for(const n of e){const r=n&&Array.isArray(n.outline)?n.outline:null;if(!r||r.length<3)continue;let s=1/0,o=-1/0,a=1/0,c=-1/0;for(const l of r){if(!l||l.length<2)continue;const u=Number(l[0]),f=Number(l[1]);!Number.isFinite(u)||!Number.isFinite(f)||(u<s&&(s=u),u>o&&(o=u),f<a&&(a=f),f>c&&(c=f))}!Number.isFinite(s)||!Number.isFinite(a)||t.push({outline:r,minE:s,maxE:o,minN:a,maxN:c})}return t}function TM({camera:i,domElement:e}){let t="walk",n=!1;const r={x:0,z:0,yaw:0,pitch:0},s={target:{x:0,y:ll,z:0},distance:af,polar:lf,azimuth:cf};let o=[],a=!1;const c=new Map;let l=null,u=0,f=0;const h={base:null,knob:null,pointerId:null,centerX:0,centerY:0,max:1,x:0,y:0};let p=!1;typeof window<"u"&&(p="ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches);function g(){return typeof window>"u"?p:p?!0:typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches}const v=[];function m($,_e,P,we){!$||typeof $.addEventListener!="function"||($.addEventListener(_e,P,we),v.push([$,_e,P,we]))}function d(){for(const[$,_e,P,we]of v)try{$.removeEventListener(_e,P,we)}catch{}v.length=0}const M=e&&e.style?e.style.touchAction:null;e&&e.style&&(e.style.touchAction="none");function x(){i.position.set(r.x,uM,r.z),i.rotation.order="YXZ",i.rotation.x=r.pitch,i.rotation.y=r.yaw,i.rotation.z=0}function _(){const $=Math.sin(s.polar),_e=Math.cos(s.polar),P=Math.sin(s.azimuth),we=Math.cos(s.azimuth);i.position.set(s.target.x+s.distance*$*P,s.target.y+s.distance*_e,s.target.z+s.distance*$*we),i.lookAt(s.target.x,s.target.y,s.target.z)}function A($,_e){const P=-_e;for(const we of o)if(!($<we.minE||$>we.maxE||P<we.minN||P>we.maxN)&&Mr($,P,we.outline))return!0;return!1}function b($,_e,P=rf){const we=-_e;for(const Re of o)if(!($<Re.minE-P||$>Re.maxE+P||we<Re.minN-P||we>Re.maxN+P)&&(Mr($,we,Re.outline)||P>0&&bM($,we,Re.outline)<P*P))return!0;return!1}function w($,_e){if($===0&&_e===0)return;const P=r.x,we=r.z,Re=P+$,De=we+_e;if(a||A(P,we)){r.x=Re,r.z=De,a=A(r.x,r.z)||b(r.x,r.z,rf);return}a=!1,b(Re,De)?b(Re,we)?b(P,De)||(r.z=De):r.x=Re:(r.x=Re,r.z=De)}function C($){if(n)return;const _e=Is(Number.isFinite($)?$:0,0,dM);if(t==="walk"){let P=0,we=0,Re=!1;for(const ye of c.values())ye==="forward"?P+=1:ye==="back"?P-=1:ye==="right"?we+=1:ye==="left"?we-=1:ye==="run"&&(Re=!0);P-=h.y,we+=h.x;const De=Math.hypot(P,we);if(De>1&&(P/=De,we/=De),De>1e-4){const ye=Re?hM:fM,Ft=Math.sin(r.yaw),Ge=Math.cos(r.yaw),gt=(-Ft*P+Ge*we)*ye*_e,Zt=(-Ge*P-Ft*we)*ye*_e;w(gt,Zt)}x()}else _()}function y($){return $!=="walk"&&$!=="orbit"||(t=$,t==="orbit"?(s.target.x=r.x,s.target.y=ll,s.target.z=r.z,de(),_()):x(),nt()),t}function S(){return t}function D($){return o=EM($),a=!1,o.length}function I($={}){const _e=Number.isFinite($&&$.x)?$.x:0,P=Number.isFinite($&&$.z)?$.z:0,we=Number.isFinite($&&$.yaw)?$.yaw:0;r.x=_e,r.z=P,r.yaw=we,r.pitch=0,a=!1,s.target.x=0,s.target.y=ll,s.target.z=0,s.distance=af,s.polar=lf,s.azimuth=cf,de(),t==="orbit"?_():x()}function U($){if(!n&&!($.pointerType==="mouse"&&$.button!==0)&&($.pointerType==="touch"&&(p||(p=!0),Ve(),nt()),l===null)){l=$.pointerId,u=$.clientX,f=$.clientY;try{typeof e.setPointerCapture=="function"&&e.setPointerCapture($.pointerId)}catch{}$.cancelable!==!1&&typeof $.preventDefault=="function"&&$.preventDefault()}}function O($){if(n||$.pointerId!==l)return;const _e=$.clientX-u,P=$.clientY-f;u=$.clientX,f=$.clientY,!(_e===0&&P===0)&&(t==="walk"?(r.yaw-=_e*sf,r.pitch=Is(r.pitch-P*sf,-of,of),x()):(s.azimuth-=_e*uf,s.polar=Is(s.polar-P*uf,gM,vM),_()))}function N($){if(l===null||$&&$.pointerId!==void 0&&$.pointerId!==l)return;const _e=l;l=null;try{typeof e.hasPointerCapture=="function"&&e.hasPointerCapture(_e)&&typeof e.releasePointerCapture=="function"&&e.releasePointerCapture(_e)}catch{}}function F($){$.pointerId===l&&N($)}function ee($){if(n||t!=="orbit")return;typeof $.preventDefault=="function"&&$.preventDefault();let _e=Number($.deltaY)||0;$.deltaMode===1?_e*=xM:$.deltaMode===2&&(_e*=MM),s.distance=Is(s.distance*Math.exp(_e*_M),pM,mM),_()}function q($){typeof $.preventDefault=="function"&&$.preventDefault()}function ae($){if(n||SM($.target)||$.ctrlKey||$.metaKey||$.altKey)return;const _e=df($);_e&&(c.set(_e.id,_e.action),t==="walk"&&_e.action!=="run"&&$.cancelable!==!1&&typeof $.preventDefault=="function"&&$.preventDefault())}function ve($){const _e=df($);_e&&c.delete(_e.id)}function Ie(){c.clear(),N(),de()}function Ue(){if(!h.base||typeof window>"u")return;const $=g()&&window.innerWidth>720;h.base.classList.toggle("walk-joystick--right",$)}function nt(){h.base&&(h.base.style.display=p&&t==="walk"&&!n?"block":"none",Ue())}function ze($){if(n||t!=="walk"||$.pointerType==="mouse"&&$.button!==0||h.pointerId!==null)return;const _e=h.base.getBoundingClientRect(),P=_e.width||cl;h.centerX=_e.left+_e.width/2,h.centerY=_e.top+_e.height/2,h.max=Math.max(1,P/2-ul/2),h.pointerId=$.pointerId;try{typeof h.base.setPointerCapture=="function"&&h.base.setPointerCapture($.pointerId)}catch{}typeof $.stopPropagation=="function"&&$.stopPropagation(),typeof $.preventDefault=="function"&&$.preventDefault(),oe($.clientX,$.clientY)}function it($){n||$.pointerId!==h.pointerId||(typeof $.preventDefault=="function"&&$.preventDefault(),oe($.clientX,$.clientY))}function K($){if($.pointerId!==h.pointerId)return;const _e=h.pointerId;h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)");try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture(_e)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture(_e)}catch{}}function oe($,_e){let P=$-h.centerX,we=_e-h.centerY;const Re=Math.hypot(P,we);Re>h.max&&(P=P/Re*h.max,we=we/Re*h.max),h.x=P/h.max,h.y=we/h.max,h.knob&&(h.knob.style.transform=`translate(-50%, -50%) translate(${P}px, ${we}px)`)}function de(){const $=h.pointerId;if(h.pointerId=null,h.x=0,h.y=0,h.knob&&(h.knob.style.transform="translate(-50%, -50%)"),$!==null&&h.base)try{typeof h.base.hasPointerCapture=="function"&&h.base.hasPointerCapture($)&&typeof h.base.releasePointerCapture=="function"&&h.base.releasePointerCapture($)}catch{}}function Ve(){if(h.base||n||typeof document>"u"||!document.body)return;const $=document.createElement("div");$.className="walk-joystick",$.setAttribute("aria-hidden","true"),$.style.cssText=["position:fixed","left:24px","bottom:24px",`width:${cl}px`,`height:${cl}px`,"border-radius:50%","background:rgba(16,20,28,0.35)","border:1px solid rgba(255,255,255,0.35)","box-shadow:0 6px 18px rgba(0,0,0,0.25)","touch-action:none","user-select:none","-webkit-user-select:none","z-index:5","display:none","pointer-events:auto"].join(";");const _e=document.createElement("div");_e.style.cssText=["position:absolute","left:50%","top:50%","transform:translate(-50%, -50%)",`width:${ul}px`,`height:${ul}px`,"border-radius:50%","background:rgba(255,255,255,0.78)","box-shadow:0 2px 8px rgba(0,0,0,0.3)","pointer-events:none"].join(";"),$.appendChild(_e),(document.getElementById("app")||document.body).appendChild($),h.base=$,h.knob=_e,m($,"pointerdown",ze),m($,"pointermove",it),m($,"pointerup",K),m($,"pointercancel",K),m($,"lostpointercapture",K),nt()}m(e,"pointerdown",U),m(e,"pointermove",O),m(e,"pointerup",F),m(e,"pointercancel",F),m(e,"lostpointercapture",F),m(e,"wheel",ee,{passive:!1}),m(e,"contextmenu",q),typeof window<"u"&&(m(window,"keydown",ae),m(window,"keyup",ve),m(window,"blur",Ie),m(window,"resize",Ue)),p&&Ve(),x();function Fe(){n||(N(),de(),c.clear(),d(),h.base&&h.base.parentNode&&h.base.parentNode.removeChild(h.base),h.base=null,h.knob=null,e&&e.style&&M!==null&&(e.style.touchAction=M),n=!0)}return{update:C,setMode:y,getMode:S,setColliders:D,resetPose:I,dispose:Fe}}const wM=`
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
`,AM=`
  <svg class="landmark-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
`,RM=new Set(["ok","warn","error"]),CM="검색에 실패했어요. 잠시 뒤 다시 시도해 주세요.",pf="지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.",PM="알 수 없는 문제가 생겼어요. 잠시 뒤 다시 시도해 주세요.",hh=/[(){}[\]]|https?:\/\/|\b(?:HTTP|Overpass|JSON|TypeError|NetworkError|AbortError|Failed to fetch|Load failed|timeout)\b/i;function Qi(i,e){const t=document.createElement("span");return t.className=i,e!=null&&(t.textContent=String(e)),t}function dh(i){return new DOMParser().parseFromString(`<body>${i}</body>`,"text/html").body}function DM(i){return document.importNode(dh(i).firstElementChild,!0)}function LM(i){const e=dh(i),t=document.createDocumentFragment();for(;e.firstChild;){const n=e.firstChild;t.appendChild(document.importNode(n,!0)),e.removeChild(n)}return t}function IM(i){const e=i&&typeof i.message=="string"?i.message.trim():"";return!/[가-힣]/.test(e)||hh.test(e)?"":e}function UM(i){const e=i==null?"":String(i).trim();return e?!/[가-힣]/.test(e)||hh.test(e)?pf:e:PM}function mi(i){if(!i||typeof i.focus!="function")return!1;try{i.focus({preventScroll:!0})}catch{try{i.focus()}catch{return!1}}return document.activeElement===i}function NM(i){switch(i&&i.code){case 1:return"위치 권한이 거부됐어요. 브라우저 설정에서 이 사이트의 위치 권한을 허용해 주세요.";case 2:return"현재 위치를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.";case 3:return"위치를 찾는 데 시간이 오래 걸려요. 다시 시도해 주세요.";default:return"현재 위치를 가져오지 못했어요."}}function FM(){const i=document.createElement("div");return i.id="ui",document.body.appendChild(i),i}function OM(i={}){const{landmarks:e=[],onSelectLandmark:t,onSearch:n,onPickResult:r,onCoord:s,onModeChange:o,onRetry:a}=i||{},c=document.getElementById("ui")||FM();c.replaceChildren(LM(wM)),typeof window<"u"&&("ontouchstart"in window||typeof navigator<"u"&&navigator.maxTouchPoints>0||typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches)&&(c.dataset.touch="true");const u=c.querySelector("#panel"),f=c.querySelector("#panel-body"),h=c.querySelector("#sheet-toggle"),p=c.querySelector("#sheet-toggle-label"),g=c.querySelector("#help-btn"),v=c.querySelector("#search-form"),m=c.querySelector("#search-input"),d=c.querySelector("#search-submit"),M=c.querySelector("#status-line"),x=c.querySelector("#search-results"),_=c.querySelector("#loc-btn"),A=c.querySelector("#loc-label"),b=Array.from(c.querySelectorAll(".mode-btn")),w=c.querySelector("#quick-count"),C=c.querySelector("#landmark-list"),y=c.querySelector("#info-card"),S=c.querySelector("#info-name"),D=c.querySelector("#info-buildings"),I=c.querySelector("#info-roads"),U=c.querySelector("#info-source"),O=c.querySelector("#error-box"),N=c.querySelector("#error-msg"),F=c.querySelector("#error-retry"),ee=c.querySelector("#place-chip-name"),q=c.querySelector(".place-chip"),ae=c.querySelector("#hint-bar"),ve=c.querySelector("#hint-drag-label"),Ie=c.querySelector("#toast"),Ue=c.querySelector("#welcome-backdrop"),nt=c.querySelector("#welcome-sheet"),ze=c.querySelector("#welcome-close"),it=c.querySelector("#welcome-start"),K=c.querySelector("#loading-overlay"),oe=c.querySelector("#loading-msg"),de=new Map;let Ve="walk",Fe=0,$=!1,_e=!1,P=null,we=null,Re=0;function De(){const j=document.activeElement;return!j||j===document.body||j===document.documentElement?null:j.classList&&j.classList.contains("landmark-card")&&j.dataset.id!=null?{kind:"landmark",id:j.dataset.id}:x.contains(j)?{kind:"fallback"}:j===m||v.contains(j)?{kind:"search"}:{kind:"element",el:j}}function ye(j){we=De()||j||null}function Ft(){we||(we=De())}function Ge(j){if(!j||j===document.body||j===document.documentElement||!document.contains(j)||j.hidden||typeof j.closest=="function"&&j.closest("[inert]"))return!1;let me;try{me=j.getClientRects()}catch{return!1}return!!(me&&me.length>0)}function gt(){const j=we;if(we=null,!j)return;if(j.kind==="landmark"){const qe=de.get(String(j.id));if(Ge(qe)&&mi(qe))return}else if(j.kind==="search"){if(Ge(m)&&mi(m))return}else if(j.kind==="element"&&Ge(j.el)&&mi(j.el))return;const me=document.getElementById("scene");me&&(me.hasAttribute("tabindex")||me.setAttribute("tabindex","-1"),mi(me))||(M.hasAttribute("tabindex")||M.setAttribute("tabindex","-1"),mi(M))}function Zt(j){const me=j==null?"":String(j);de.forEach((qe,Ot)=>{const en=me!==""&&Ot===me;qe.classList.toggle("is-active",en),en?qe.setAttribute("aria-current","true"):qe.removeAttribute("aria-current")})}function Wt(){fe()&&!_e&&Se(!0)}function L(){fe()&&_e&&Se(!1)}function E(j){ye({kind:"landmark",id:String(j)}),Zt(j),je(),Wt(),typeof t=="function"&&t(j)}function Y(j){C.replaceChildren(),de.clear();const me=Array.isArray(j)?j:[];w.textContent=`${me.length}곳`,me.forEach((qe,Ot)=>{if(!qe||qe.id==null)return;const en=String(qe.id),Jt=document.createElement("li"),Pn=document.createElement("button");Pn.type="button",Pn.className="landmark-card",Pn.dataset.id=en;const lr=Qi("landmark-index",String(Ot+1).padStart(2,"0"));lr.setAttribute("aria-hidden","true");const Ei=document.createElement("span");Ei.className="landmark-main";const si=document.createElement("span");si.className="landmark-top",si.appendChild(Qi("landmark-name",qe.name||"이름 없는 장소")),qe.region&&si.appendChild(Qi("landmark-region",qe.region)),Ei.appendChild(si),qe.blurb&&Ei.appendChild(Qi("landmark-blurb",qe.blurb)),Pn.append(lr,Ei,DM(AM)),Pn.addEventListener("click",()=>E(en)),de.set(en,Pn),Jt.appendChild(Pn),C.appendChild(Jt)})}function re(j){d.disabled=j,d.classList.toggle("is-busy",j),d.setAttribute("aria-busy",j?"true":"false"),d.setAttribute("aria-label",j?"검색 중":"검색"),m.setAttribute("aria-busy",j?"true":"false")}function ce(){x.hidden=!1,x.setAttribute("aria-busy","true");const j=document.createElement("div");j.className="result-pending";const me=Qi("mini-spinner");me.setAttribute("aria-hidden","true"),j.append(me,document.createTextNode("장소를 찾는 중…")),x.replaceChildren(j)}function ne(j,me){const qe=Array.isArray(j)?j:[];x.setAttribute("aria-busy","false"),x.replaceChildren(),x.hidden=!1;const Ot=typeof me=="function"?me:typeof r=="function"?r:null;if(!qe.length){x.appendChild(Qi("result-empty","검색 결과가 없어요. 다른 이름으로 검색해 보세요."));return}qe.forEach(en=>{if(!en)return;const Jt=document.createElement("button");Jt.type="button",Jt.className="result-item";const Pn=en.name||en.displayName||"이름 없는 장소";Jt.appendChild(Qi("result-name",Pn)),en.displayName&&String(en.displayName)!==String(Pn)&&Jt.appendChild(Qi("result-detail",en.displayName)),Jt.addEventListener("click",()=>{ye({kind:"fallback"}),je(),Ot&&Ot(en)}),x.appendChild(Jt)})}function je(){Fe+=1,re(!1),x.hidden=!0,x.setAttribute("aria-busy","false"),x.replaceChildren()}function xe(j){j&&(we||ye({kind:"fallback"}),j.name&&(m.value=String(j.name)),m.blur(),Wt(),typeof r=="function"&&r(j))}v.addEventListener("submit",async j=>{j.preventDefault();const me=m.value.trim();if(!me){st("검색어를 입력해 주세요."),m.focus();return}const qe=++Fe;re(!0),ce();try{const Ot=typeof n=="function"?await n(me):[];if(qe!==Fe)return;re(!1),ne(Array.isArray(Ot)?Ot:[],xe)}catch(Ot){if(qe!==Fe)return;je(),st(IM(Ot)||CM)}}),m.addEventListener("keydown",j=>{j.key==="Escape"&&!x.hidden&&(j.preventDefault(),je())}),m.addEventListener("search",()=>{m.value.trim()===""&&!x.hidden&&je()});function $e(j){$=j,_.disabled=j,_.classList.toggle("is-busy",j),_.setAttribute("aria-busy",j?"true":"false"),A.textContent=j?"위치 찾는 중…":"내 위치로"}function Ke(){if(!$){if(!navigator.geolocation||typeof navigator.geolocation.getCurrentPosition!="function"){st("이 브라우저에서는 위치 기능을 사용할 수 없어요.");return}$e(!0);try{navigator.geolocation.getCurrentPosition(j=>{$e(!1);const me=j&&j.coords,qe=me?me.latitude:NaN,Ot=me?me.longitude:NaN;if(!Number.isFinite(qe)||!Number.isFinite(Ot)){st("현재 위치를 가져오지 못했어요.");return}ye({kind:"element",el:_}),Wt(),typeof s=="function"&&s(qe,Ot)},j=>{$e(!1),st(NM(j))},{enableHighAccuracy:!1,timeout:12e3,maximumAge:6e4})}catch{$e(!1),st("현재 위치를 가져오지 못했어요.")}}}_.addEventListener("click",Ke);function he(j){Ve=j==="orbit"?"orbit":"walk",b.forEach(me=>{const qe=me.dataset.mode===Ve;me.setAttribute("aria-pressed",qe?"true":"false"),me.classList.toggle("is-active",qe)}),ae.dataset.mode=Ve,ve.textContent=Ve==="orbit"?"회전":"둘러보기"}b.forEach(j=>{j.addEventListener("click",()=>{const me=j.dataset.mode==="orbit"?"orbit":"walk";me!==Ve&&(he(me),typeof o=="function"&&o(me))})});function Pe(j,me){const qe=j==null?"":String(j);M.textContent=qe,M.dataset.kind=RM.has(me)?me:""}function et(j,me){const qe=!!j;qe&&(Ft(),typeof me=="string"&&me.trim()&&(oe.textContent=me),O.hidden=!0),K.classList.toggle("is-hidden",!qe),K.setAttribute("aria-hidden",qe?"false":"true"),Q(),qe||gt()}function Ye(j){if(!j)return;y.hidden=!1,S.textContent=j.name?String(j.name):"선택한 장소";const me=Number(j.buildings),qe=Number(j.roads);D.textContent=Number.isFinite(me)?me.toLocaleString("ko-KR"):"0",I.textContent=Number.isFinite(qe)?qe.toLocaleString("ko-KR"):"0",U.textContent=j.source?String(j.source):"OpenStreetMap"}function Ce(j){K.classList.add("is-hidden"),K.setAttribute("aria-hidden","true"),Q(),we=null,N.textContent=UM(j),O.hidden=!1,L(),f.scrollTop=f.scrollHeight,mi(F)}function st(j){if(j==null||j==="")return;const me=String(j);Ie.textContent=me,Ie.classList.add("is-visible"),window.clearTimeout(Re),Re=window.setTimeout(()=>{Ie.classList.remove("is-visible")},Math.min(5200,2800+me.length*25))}function k(j){const me=j==null?"":String(j).trim();ee.textContent=me||"장소를 고르세요"}F.addEventListener("click",()=>{ye({kind:"fallback"}),O.hidden=!0,typeof a=="function"&&a()});function fe(){return typeof window.matchMedia=="function"&&window.matchMedia("(max-width: 720px)").matches}function Se(j){_e=!!j,u.classList.toggle("is-collapsed",_e),c.classList.toggle("is-sheet-collapsed",_e),h.setAttribute("aria-expanded",_e?"false":"true"),p.textContent=_e?"펼치기":"접기"}h.addEventListener("click",()=>{Se(!_e)});const Be=new Map;function ue(j){const me=[document.getElementById("scene"),u,ae,q];for(const qe of me)if(qe){if("inert"in qe&&(qe.inert=j),j)Be.has(qe)||Be.set(qe,qe.getAttribute("aria-hidden")),qe.setAttribute("aria-hidden","true");else if(Be.has(qe)){const Ot=Be.get(qe);Be.delete(qe),Ot===null?qe.removeAttribute("aria-hidden"):qe.setAttribute("aria-hidden",Ot)}}}function Q(){const j=!K.classList.contains("is-hidden")&&K.getAttribute("aria-hidden")!=="true";ue(j||!Ue.hidden)}function Xe(){if(!Ue.hidden){mi(it)||mi(ze);return}P=document.activeElement&&document.activeElement!==document.body?document.activeElement:null,Ue.hidden=!1,Q(),mi(it)||mi(ze)}function ot(){if(!Ue.hidden){if(Ue.hidden=!0,Q(),P&&document.contains(P)&&typeof P.focus=="function")P.focus({preventScroll:!0});else if(Ue.contains(document.activeElement))try{document.activeElement.blur()}catch{}P=null}}return ze.addEventListener("click",ot),it.addEventListener("click",ot),Ue.addEventListener("click",j=>{j.target===Ue&&ot()}),Ue.addEventListener("keydown",j=>{if(Ue.hidden)return;if(j.key==="Escape"){j.preventDefault(),ot();return}if(j.key!=="Tab")return;const me=Array.from(nt.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(Jt=>Jt.offsetParent!==null);if(!me.length)return;const qe=me[0],Ot=me[me.length-1],en=document.activeElement;j.shiftKey&&(en===qe||!nt.contains(en))?(j.preventDefault(),Ot.focus()):!j.shiftKey&&en===Ot&&(j.preventDefault(),qe.focus())}),g.addEventListener("click",Xe),Y(e),he("walk"),Se(fe()),Zt(null),Xe(),{setStatus:Pe,setLoading:et,setReady:Ye,showSearchResults:ne,clearSearchResults:je,setMode:he,setActiveLandmark:Zt,showError:Ce,toast:st,showWelcome:Xe,hideWelcome:ot,setCurrentPlace:k}}const mf=document.getElementById("scene");let jn,Oi,on,ic=null,ea=null,fl=0,Kr=null,rc=0,Wo=!0,hl=0,gr=0,gf=!1;function sc(){rc+=1,Kr&&(Kr.abort(),Kr=null)}async function BM(i,e){const t=i.trim();if(!t)return[];const n=new URL(vh);n.searchParams.set("format","jsonv2"),n.searchParams.set("q",t),n.searchParams.set("countrycodes","kr"),n.searchParams.set("limit","6"),n.searchParams.set("accept-language","ko");const r=await fetch(n,{headers:{Accept:"application/json"},signal:e});if(!r.ok)throw new Error("장소 검색 서버가 응답하지 않아요.");return(await r.json()).map(o=>{const a=String(o.display_name||"").split(",").map(l=>l.trim());return{name:o.name||a[0]||t,lat:Number(o.lat),lon:Number(o.lon),displayName:a.slice(0,4).join(", ")}})}function kM(i){if(i.kind==="landmark"){const e=Cs.find(t=>t.id===i.id);return e?`${e.name}`:i.id}return i.name||"선택한 장소"}function zM(i){return i.live?"OpenStreetMap · 실시간":"OpenStreetMap · 미리 받은 데이터"}async function Rs(i,{fromRetry:e=!1}={}){ic=i,sc(),ea&&ea.abort();const t=new AbortController;ea=t;const n=++fl,r=kM(i);on.clearSearchResults(),on.setCurrentPlace(r),i.kind==="landmark"?on.setActiveLandmark(i.id):on.setActiveLandmark(null),on.setLoading(!0,i.kind==="landmark"?`${r} 거리를 준비하는 중…`:`${r} 주변 지도를 불러오는 중…`),on.setStatus("지도 데이터를 요청했어요","");try{const s=await Gh({lat:i.lat,lon:i.lon,radius:i.radius||dl,signal:t.signal,file:i.kind==="landmark"?i.id:void 0});if(n!==fl)return;jn.setWorld(s),Oi.setColliders(s.buildings||[]),Oi.setMode("walk");const o=Sh(s);Oi.resetPose(o),jn.resetTemporal?.(),on.setMode("walk"),on.setReady({name:r,buildings:s.buildings?.length||0,roads:s.roads?.length||0,source:zM(s)}),on.setLoading(!1);const a=s.buildings?.length?`건물 ${s.buildings.length}채를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.`:"지도 데이터를 세웠어요. 드래그로 둘러보고 WASD로 걸어보세요.";on.setStatus(a,"ok"),on.toast(`${r} 도착! 걸어보거나 조감으로 넓게 볼 수 있어요.`)}catch(s){if(n!==fl||s?.name==="AbortError")return;console.error("[loadPlace]",s),on.setLoading(!1),on.setStatus("장소를 불러오지 못했어요","error"),on.showError("지도 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.")}}async function HM(){jn=cM({canvas:mf}),Oi=TM({camera:jn.camera,domElement:mf}),Oi.setMode("walk"),Oi.resetPose({x:0,z:0,yaw:0});const i=()=>{Wo&&jn.resize(window.innerWidth,window.innerHeight)},e=()=>{gr&&clearTimeout(gr),gr=setTimeout(()=>{gr=0,i()},120)};i(),window.addEventListener("resize",e),on=OM({landmarks:Cs,onSelectLandmark:o=>{const a=Cs.find(c=>c.id===o);a&&Rs({kind:"landmark",id:o,lat:a.lat,lon:a.lon,radius:a.radius,name:a.name})},onSearch:async o=>{if(!o.trim())return[];sc();const a=rc,c=new AbortController;Kr=c;let l=!1;const u=setTimeout(()=>{l=!0,c.abort()},9e3),f=()=>a!==rc;on.setStatus("검색 중…","");try{const h=await BM(o,c.signal);if(f())return[];if(l)throw new Error("timeout");return h.length?on.setStatus(`후보 ${h.length}곳을 찾았어요`,""):(on.setStatus("검색 결과가 없어요. 다른 이름을 넣어보세요.","warn"),on.toast("검색 결과가 없어요.")),h}catch{if(f())return[];throw l?(on.setStatus("검색 서버가 응답하지 않아요","error"),new Error("검색 서버가 응답하지 않아요. 잠시 뒤 다시 시도해 주세요.")):(on.setStatus("검색 서버에 연결하지 못했어요","error"),new Error("검색 서버에 연결하지 못했어요. 잠시 뒤 다시 시도해 주세요."))}finally{clearTimeout(u),Kr===c&&(Kr=null)}},onPickResult:o=>{Rs({kind:"coord",lat:o.lat,lon:o.lon,name:o.name,radius:dl})},onCoord:(o,a)=>{Rs({kind:"coord",lat:o,lon:a,name:"내 주변",radius:dl})},onModeChange:o=>{Oi.setMode(o),jn.resetTemporal?.(),on.setMode(o)},onRetry:()=>{ic&&Rs(ic,{fromRetry:!0})}}),on.hideWelcome?.();const t=Cs.find(o=>o.id==="myeongdong")||Cs[0];try{await Promise.race([jn.ready.catch(()=>{}),new Promise(o=>setTimeout(o,2500))])}catch{}if(!Wo)return;Rs({kind:"landmark",id:t.id,lat:t.lat,lon:t.lon,radius:t.radius,name:t.name});let n=performance.now();function r(o){if(!Wo)return;const a=Math.min(.05,Math.max(.001,(o-n)/1e3));n=o,Oi.update(a),jn.update?.(a,o),typeof jn.render=="function"?jn.render(a,o):jn.renderer.render(jn.scene,jn.camera),hl=requestAnimationFrame(r)}hl=requestAnimationFrame(r);const s=()=>{gf||(gf=!0,Wo=!1,gr&&(clearTimeout(gr),gr=0),cancelAnimationFrame(hl),sc(),ea?.abort(),window.removeEventListener("resize",e),Oi?.dispose?.(),jn?.dispose?.())};window.addEventListener("beforeunload",s),window.addEventListener("pagehide",s)}HM();
